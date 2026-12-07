import type { Metadata } from "next";
import Link from "next/link";
import { Mic, Mail, Video, Gift, Users, Share2, MousePointerClick, CalendarDays, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Sponsor proposal for Outskill (contact: Sowmya C), from the Fathom call on 2026-12-07:
// https://fathom.video/calls/925856076
// Outskill is promoting its free 7-Day Challenge (live weekly workshops) to professionals with 5+ years of
// experience, founders and CEOs. KPI: click-to-lead (registrations). Sowmya asked for a one-pager covering the
// platforms and the giveaway idea to share with her team, then a follow-up call next week.
// Unlinked and noindex; /proposal/ is disallowed in robots.ts.

export const metadata: Metadata = {
  title: "Outskill x AI for Founders | Partnership Proposal",
  robots: { index: false, follow: false },
};

const LOOM_ID = "dbe74b2175ec428c86bfde20d8a73ec7";
const CONTACT = "ryan@aifoundermedia.com";

const channels = [
  {
    icon: Mail,
    title: "Weekly newsletter",
    body: "A recommendation with custom artwork for the 7-Day Challenge in every issue, sent once a week on Wednesday or Thursday.",
  },
  {
    icon: Mic,
    title: "Host-read podcast ads",
    body: "Ryan reads the Outskill spot himself across the AI for Founders podcast, about three or four episodes a week.",
  },
  {
    icon: Video,
    title: "Video and workshops",
    body: "The same audience on YouTube and at our workshops, where we're growing fastest, so the message shows up wherever founders find us.",
  },
];

const stats = [
  { value: "50,000+", label: "Newsletter subscribers" },
  { value: "47%", label: "Open rate" },
  { value: "3.4%", label: "Click-through" },
  { value: "3 to 4", label: "Podcast episodes a week" },
];

const points = [
  { pts: "+100", label: "Enter the giveaway" },
  { pts: "+500", label: "Follow Outskill on each social channel" },
  { pts: "+1,000", label: "Every friend who enters with your link" },
];

export default function OutskillProposalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden bg-foreground pt-28 pb-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-background/50 mb-6 text-center">
            Partnership proposal for Outskill · Prepared for Sowmya C · December 7, 2026
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-background leading-[0.95] tracking-tight text-center mb-8">
            More founders and CEOs <span className="text-primary">in the 7-Day Challenge.</span>
          </h1>
          <p className="text-lg md:text-xl text-background/60 max-w-2xl mx-auto text-center mb-10 leading-relaxed">
            A January campaign across the AI for Founders newsletter, podcast and video, measured on the number you care
            about: click-to-lead. Plus a giveaway that hands you every email and every new follower it brings in.
          </p>
          <div className="w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src={`https://www.loom.com/embed/${LOOM_ID}?hideEmbedTopBar=true`}
                title="A quick walkthrough from Ryan"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What we heard */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">What we heard</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-8">
            Free challenge in, flagship programs out.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-border p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">The offer</p>
              <p className="font-bold mb-2">The 7-Day Challenge</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Free for learners, with mentors from different backgrounds and live workshops every week. It&apos;s how people
                get to know Outskill before the flagship programs.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">The audience</p>
              <p className="font-bold mb-2">Experienced professionals</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                People with five or more years of industry experience, plus founders and CEOs. Focused on AI and
                productivity.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">The KPI</p>
              <p className="font-bold mb-2">Click-to-lead</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Registrations for the live workshop. That&apos;s what we&apos;ll track and report on, alongside verified unique
                clicks for every placement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Audience and channels */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">Where Outskill shows up</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            50,000 to 60,000 founders, investors and creators a month.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10 leading-relaxed">
            AI for Founders reaches people building AI companies, many of them around Series A, who come to us for stories,
            inspiration and what to do next in their business. The newsletter has driven most of our growth over the last
            two years.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-background p-5 text-center">
                <p className="text-3xl md:text-4xl font-black text-primary">{s.value}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {channels.map((c) => (
              <div key={c.title} className="rounded-2xl bg-background p-6">
                <c.icon className="w-6 h-6 text-primary mb-4" />
                <p className="font-bold mb-2">{c.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package */}
      <section className="py-20 md:py-28 bg-foreground">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">The package</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-background mb-10">
            $750 a week, every channel.
          </h2>
          <ul className="space-y-5 text-background/75">
            {[
              "Host-read ads in the AI for Founders podcast, about three or four episodes a week",
              "A weekly recommendation with custom artwork in the newsletter",
              "A follow-up send later in the week to readers who engaged with the Outskill link, with an extra reason to register",
              "Reporting on reach, verified unique clicks and click-to-lead, so your team sees exactly what each placement drove",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <ArrowRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-3 text-background/60">
            <CalendarDays className="w-5 h-5 text-primary" />
            <span>Ready to start in January.</span>
          </div>
        </div>
      </section>

      {/* Giveaway */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">The creative add-on</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            An Outskill giveaway that pays you in leads and followers.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10 leading-relaxed">
            The first question every reader asks is what&apos;s in it for me. A giveaway answers it, then turns each entrant into
            a promoter. We built this system for our Denver newsletter, and it&apos;s running right now.
          </p>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <p className="font-bold mb-4">How entrants earn points</p>
              <div className="space-y-3 mb-8">
                {points.map((p) => (
                  <div key={p.label} className="flex items-center gap-4 rounded-xl border border-border p-4">
                    <span className="text-xl font-black text-primary w-20 shrink-0">{p.pts}</span>
                    <span className="text-sm">{p.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                More points mean more chances in a random drawing. Every entrant gets a personal referral link, so someone who
                runs a group or a community can bring in dozens of people at a time.
              </p>
            </div>

            <div className="rounded-2xl bg-muted p-6 md:p-8">
              <p className="font-bold mb-5">What Outskill gets</p>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <Users className="w-5 h-5 text-primary shrink-0" />
                  <span>Every entrant&apos;s name and email, from people who agreed to hear from Outskill</span>
                </li>
                <li className="flex gap-3">
                  <Share2 className="w-5 h-5 text-primary shrink-0" />
                  <span>New followers on each social channel you choose, from LinkedIn to Instagram to YouTube</span>
                </li>
                <li className="flex gap-3">
                  <MousePointerClick className="w-5 h-5 text-primary shrink-0" />
                  <span>A direct path from the giveaway to registering for the 7-Day Challenge</span>
                </li>
                <li className="flex gap-3">
                  <Gift className="w-5 h-5 text-primary shrink-0" />
                  <span>A prize we pick together, so it attracts the professionals you want in the challenge</span>
                </li>
              </ul>
              <Link
                href="/giveaway/dazzle-brunch"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                See the live example: our Dazzle jazz brunch giveaway
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">Next steps</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Share this with your team. When we talk next week, let&apos;s hold a short creative session to shape the giveaway and
            plan a January launch that does something extraordinary right out of the gate.
          </p>
          <a
            href={`mailto:${CONTACT}?subject=${encodeURIComponent("Outskill x AI for Founders")}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground hover:opacity-90"
          >
            Email Ryan <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-sm text-muted-foreground mt-6">Ryan Estes, AI for Founders and Real Good Denver · {CONTACT}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
