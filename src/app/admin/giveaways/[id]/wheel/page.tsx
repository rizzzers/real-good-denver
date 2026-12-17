"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// On-air spinning wheel for a giveaway. Each slice is one entrant, sized by
// their points (one point = one ticket), so the wheel shows the real odds.
// Practice spins pick in the browser and save nothing. A live spin calls the
// same weighted draw as the admin page (/draw), which records the winner,
// then the wheel animates to land on the person the server picked.

interface Score {
  entrant_id: string;
  first_name: string;
  last_name: string;
  disqualified: boolean;
  total_points: number;
}

interface Giveaway {
  id: number;
  slug: string;
  title: string;
  prize: string;
  winner_entrant_id: string | null;
}

interface Slice {
  id: string;
  name: string;
  points: number;
  start: number; // radians, clockwise from the pointer at 12 o'clock
  size: number;
  color: string;
}

const COLORS = ["#1a6dff", "#ff4d4d", "#ffc531", "#16b67f", "#8b5cf6", "#ff8a1f", "#0ea5c6", "#e84393"];
const TAU = Math.PI * 2;
const SPIN_MS = 9000;

const DEMO_NAMES = [
  "Ava M.", "Jordan K.", "Priya S.", "Marcus T.", "Elena R.", "Sam W.", "Chloe D.", "Diego L.", "Hannah B.", "Noah P.",
  "Grace H.", "Leo C.", "Maya G.", "Owen F.", "Zoe A.", "Eli N.", "Isla V.", "Caleb J.", "Nora Q.", "Felix Y.",
  "Ruby E.", "Theo Z.", "Lucy O.", "Miles U.", "Iris X.", "Jonah I.",
];

function displayName(first: string, last: string): string {
  const f = first.trim().split(/\s+/)[0] || "Someone";
  const l = last.trim().charAt(0).toUpperCase();
  return l ? `${f} ${l}.` : f;
}

// Stable pseudo-shuffle so big and small slices mix around the wheel.
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function buildSlices(entrants: { id: string; name: string; points: number }[]): Slice[] {
  const pool = entrants.filter((e) => e.points > 0).sort((a, b) => hash(a.id) - hash(b.id));
  const total = pool.reduce((n, e) => n + e.points, 0);
  let at = 0;
  return pool.map((e, i) => {
    let color = COLORS[i % COLORS.length];
    // Avoid the last slice matching the first when the wheel wraps around.
    if (i === pool.length - 1 && i % COLORS.length === 0 && pool.length > 1) color = COLORS[3];
    const size = (e.points / total) * TAU;
    const s = { ...e, start: at, size, color };
    at += size;
    return s;
  });
}

function sliceAt(slices: Slice[], angle: number): Slice | undefined {
  const a = ((angle % TAU) + TAU) % TAU;
  return slices.find((s) => a >= s.start && a < s.start + s.size) ?? slices[slices.length - 1];
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

export default function GiveawayWheelPage({ params, searchParams }: { params: { id: string }; searchParams: { demo?: string } }) {
  const router = useRouter();
  const demo = searchParams.demo === "1";
  const api = `/api/admin/giveaways/${params.id}`;

  const [g, setG] = useState<Giveaway | null>(null);
  const [scores, setScores] = useState<Score[]>([]);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"practice" | "live">("practice");
  const [spinning, setSpinning] = useState(false);
  const [current, setCurrent] = useState("");
  const [winner, setWinner] = useState<{ name: string; points: number; live: boolean } | null>(null);
  const [sound, setSound] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const confettiRef = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(0);
  const audio = useRef<AudioContext | null>(null);

  const load = useCallback(async () => {
    if (demo) {
      setG({ id: 0, slug: "demo", title: "Dazzle Jazz Brunch Giveaway", prize: "6 tickets to Dazzle jazz brunch", winner_entrant_id: null });
      setScores(
        DEMO_NAMES.map((n, i) => {
          const [first, last] = n.split(" ");
          return { entrant_id: `demo-${i}`, first_name: first, last_name: last, disqualified: false, total_points: [1, 1, 2, 3, 1, 5, 2, 1, 8, 3, 1, 2][i % 12] };
        })
      );
      return;
    }
    const res = await fetch(api);
    if (res.status === 401) return router.push("/admin/login");
    if (!res.ok) return setError("Couldn't load this giveaway.");
    const data = await res.json();
    setG(data.giveaway);
    setScores(data.scores);
  }, [api, demo, router]);

  useEffect(() => {
    load();
  }, [load]);

  const slices = useMemo(
    () =>
      buildSlices(
        scores
          .filter((s) => !s.disqualified)
          .map((s) => ({ id: s.entrant_id, name: displayName(s.first_name, s.last_name), points: s.total_points }))
      ),
    [scores]
  );
  const tickets = useMemo(() => slices.reduce((n, s) => n + s.points, 0), [slices]);
  const existingWinner = g?.winner_entrant_id ? slices.find((s) => s.id === g.winner_entrant_id) : null;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !slices.length) return;
    const dpr = window.devicePixelRatio || 1;
    const css = canvas.clientWidth;
    if (canvas.width !== Math.round(css * dpr)) {
      canvas.width = Math.round(css * dpr);
      canvas.height = Math.round(css * dpr);
    }
    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = css / 2;
    ctx.clearRect(0, 0, css, css);
    ctx.save();
    ctx.translate(r, r);
    ctx.rotate(rotation.current);

    for (const s of slices) {
      const a0 = -Math.PI / 2 + s.start;
      const a1 = a0 + s.size;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r - 6, a0, a1);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      if (slices.length < 400) {
        ctx.strokeStyle = "rgba(255,255,255,0.55)";
        ctx.lineWidth = slices.length > 120 ? 0.5 : 1.5;
        ctx.stroke();
      }
      // Label only when the slice is wide enough to read.
      const arcPx = s.size * (r * 0.62);
      if (arcPx >= 11) {
        const fontPx = Math.min(22, Math.max(10, arcPx * 0.7));
        ctx.save();
        ctx.rotate(a0 + s.size / 2);
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillStyle = s.color === "#ffc531" ? "#1a1a1a" : "#fff";
        ctx.font = `700 ${fontPx}px system-ui, -apple-system, sans-serif`;
        ctx.fillText(s.name, r - 22, 0, r * 0.62);
        ctx.restore();
      }
    }
    ctx.restore();

    // Rim and hub
    ctx.beginPath();
    ctx.arc(r, r, r - 4, 0, TAU);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r, r, r * 0.13, 0, TAU);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#0b0b0f";
    ctx.stroke();
  }, [slices]);

  useEffect(() => {
    draw();
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [draw]);

  function tick() {
    if (!sound) return;
    try {
      audio.current ??= new AudioContext();
      const ctx = audio.current;
      const o = ctx.createOscillator();
      const gain = ctx.createGain();
      o.type = "triangle";
      o.frequency.value = 1400;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
      o.connect(gain).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.05);
    } catch {}
  }

  function confetti() {
    const c = confettiRef.current;
    if (!c) return;
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    const ctx = c.getContext("2d")!;
    const bits = Array.from({ length: 260 }, () => ({
      x: c.width / 2 + (Math.random() - 0.5) * 200,
      y: c.height / 2.2,
      vx: (Math.random() - 0.5) * 22,
      vy: -Math.random() * 22 - 6,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      rot: Math.random() * TAU,
      vr: (Math.random() - 0.5) * 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    const t0 = performance.now();
    const frame = (t: number) => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const b of bits) {
        b.vy += 0.45;
        b.vx *= 0.99;
        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vr;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      }
      if (t - t0 < 6000) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, c.width, c.height);
    };
    requestAnimationFrame(frame);
  }

  function animateTo(target: Slice, onDone: () => void) {
    // Land somewhere inside the target slice, away from its edges.
    const inside = target.start + target.size * (0.15 + Math.random() * 0.7);
    const from = rotation.current;
    const needed = (((-inside - from) % TAU) + TAU) % TAU;
    const to = from + TAU * (7 + Math.floor(Math.random() * 3)) + needed;
    const t0 = performance.now();
    let last = "";
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / SPIN_MS);
      rotation.current = from + (to - from) * easeOut(p);
      draw();
      const under = sliceAt(slices, -rotation.current);
      if (under && under.id !== last) {
        last = under.id;
        setCurrent(under.name);
        tick();
      }
      if (p < 1) requestAnimationFrame(step);
      else onDone();
    };
    requestAnimationFrame(step);
  }

  async function spin() {
    if (spinning || !slices.length) return;
    setWinner(null);
    setError("");
    let target: Slice | undefined;
    const live = mode === "live" && !demo;

    if (live) {
      setSpinning(true);
      const res = await fetch(`${api}/draw`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exclude: [] }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.winner) {
        setSpinning(false);
        return setError(data.error || "The draw failed. Nothing was saved.");
      }
      target = slices.find((s) => s.id === data.winner.id);
      if (!target) {
        setSpinning(false);
        return setError("A winner was drawn but isn't on this wheel. Reload the page and check the admin page.");
      }
    } else {
      let pick = Math.floor(Math.random() * tickets);
      target = slices.find((s) => (pick -= s.points) < 0) ?? slices[slices.length - 1];
      setSpinning(true);
    }

    const t = target;
    animateTo(t, () => {
      setSpinning(false);
      setWinner({ name: t.name, points: t.points, live });
      confetti();
      if (live) setG((prev) => (prev ? { ...prev, winner_entrant_id: t.id } : prev));
    });
  }

  if (error && !g) return <div className="p-12 text-center text-sm text-gray-400">{error}</div>;
  if (!g) return <div className="min-h-screen bg-[#0b0b0f] p-12 text-center text-sm text-white/40">Loading...</div>;

  const liveLocked = mode === "live" && (!!g.winner_entrant_id || demo);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0f] text-white">
      <canvas ref={confettiRef} className="pointer-events-none fixed inset-0 z-30" />

      <div className="flex items-center justify-between px-6 py-4 text-sm">
        <Link href={demo ? "/admin/giveaways" : `/admin/giveaways/${g.id}`} className="text-white/40 hover:text-white">
          ← Back to admin
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={() => setSound((s) => !s)} className="rounded-full border border-white/15 px-3 py-1 text-white/60 hover:text-white">
            Sound {sound ? "on" : "off"}
          </button>
          <div className="flex rounded-full border border-white/15 p-0.5">
            {(["practice", "live"] as const).map((m) => (
              <button
                key={m}
                disabled={spinning}
                onClick={() => {
                  setMode(m);
                  setWinner(null);
                }}
                className={`rounded-full px-3 py-1 capitalize ${mode === m ? (m === "live" ? "bg-[#ff4d4d] text-white" : "bg-white text-black") : "text-white/60"}`}
              >
                {m === "live" ? "Live draw" : "Practice"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 pb-10 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
        <div className="relative w-full max-w-[min(82vh,640px)]">
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1">
            <div className="h-0 w-0 border-x-[18px] border-t-[34px] border-x-transparent border-t-white drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" />
          </div>
          <canvas ref={canvasRef} className="aspect-square w-full" />
          <img src="/real-good-denver-logo.png" alt="Real Good Denver" className="pointer-events-none absolute left-1/2 top-1/2 w-[18%] -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="w-full max-w-sm text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ffc531]">Real Good Denver Giveaway</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">{g.title}</h1>
          <p className="mt-2 text-white/60">{g.prize}</p>
          <p className="mt-4 text-sm text-white/40">
            {slices.length} entrants · {tickets} tickets. Every point is one ticket, so bigger slices mean better odds.
          </p>

          <div className="mt-8 min-h-[110px] rounded-2xl border border-white/10 bg-white/5 p-5">
            {winner ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ffc531]">{winner.live ? "Winner" : "Practice winner"}</p>
                <p className="mt-1 text-4xl font-black md:text-5xl">{winner.name}</p>
                <p className="mt-1 text-sm text-white/50">
                  {winner.points} of {tickets} tickets
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">{spinning ? "Spinning" : "Ready"}</p>
                <p className="mt-1 text-3xl font-bold text-white/80">{spinning ? current || "..." : "Who's it going to be?"}</p>
              </>
            )}
          </div>

          <button
            onClick={spin}
            disabled={spinning || liveLocked || !slices.length}
            className={`mt-6 w-full rounded-2xl py-5 text-xl font-black uppercase tracking-wider transition disabled:cursor-not-allowed disabled:opacity-40 ${
              mode === "live" ? "bg-[#ff4d4d] hover:bg-[#ff3333]" : "bg-[#1a6dff] hover:bg-[#0f5ee8]"
            }`}
          >
            {spinning ? "Spinning..." : mode === "live" ? "Spin for real" : "Practice spin"}
          </button>

          <p className="mt-3 text-xs text-white/40">
            {mode === "practice"
              ? "Practice spins are random and saved nowhere. Spin as many times as you like."
              : demo
                ? "Live draws are off in demo mode."
                : g.winner_entrant_id
                  ? `A winner is already recorded${existingWinner ? ` (${existingWinner.name})` : ""}. Clear or redraw it from the admin page first.`
                  : "This records the winner. The server picks with the same weighted draw as the admin page, then the wheel lands on them."}
          </p>
          {error && <p className="mt-3 text-sm text-[#ff4d4d]">{error}</p>}
        </div>
      </div>
    </div>
  );
}
