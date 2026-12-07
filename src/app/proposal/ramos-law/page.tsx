import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Mic, Users, Share2, Megaphone, Gift, Sparkles, KeyRound, ShieldCheck } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Giveaway sponsorship proposal for Ramos Law. Context: Fathom call with Kaleb Hilton (Ramos Law marketing),
// 2026-10-13, https://fathom.video/calls/857647990. Dr. Joseph Ramos was on the RGD podcast ("The Most Interesting
// Man in Denver"); Ryan pitched the "Do I call a doctor or a lawyer?" bit and the standard $2,000/month package.
// Research: brand gold #F5B111 on slate #2A393E; socials @ramoslawfirm (IG), RamosInjuryFirm (FB/YT), @ramoslaw (TikTok).
// Kaleb is the internal champion; Tracy (CMO) decides. Ramos Law's brand never talks settlement amounts or money:
// keep it warm and authentic, never "ambulance chaser". Unlinked and noindex; /proposal/ is disallowed in robots.ts.

export const metadata: Metadata = {
  title: "Ramos Law x Real Good Denver | Giveaway Partnership",
  robots: { index: false, follow: false },
};

const LOOM_ID = "dbe74b2175ec428c86bfde20d8a73ec7";
const CONTACT = "ryan@ryanestes.info";

const wins = [
  {
    icon: Megaphone,
    title: "Reach",
    body: "Ramos Law in front of about 20,000 Denver newsletter readers every week, plus host-read mentions on the Real Good Denver podcast and our social channels for the whole run.",
  },
  {
    icon: Mail,
    title: "Emails",
    body: "Every entrant who opts in to hear from Ramos Law, with first name, last name, email and ZIP code. Real Denver locals, not a bought list.",
  },
  {
    icon: Share2,
    title: "Social followers",
    body: "Entrants earn bonus points for following Ramos Law on each channel you choose, so the giveaway grows your accounts while it runs.",
  },
  {
    icon: Users,
    title: "Word of mouth",
    body: "Every entrant gets a personal link and earns points for each friend who enters, so your name travels through group chats across the city.",
  },
];

const points = [
  { pts: "+100", label: "Enter the giveaway", icon: Gift },
  { pts: "+1,000", label: "Each friend who enters with your link", icon: Users },
  { pts: "+500", label: "Follow Ramos Law on each social channel", icon: Share2 },
  { pts: "+1,000", label: "Follow the Real Good Denver podcast", icon: Mic },
  { pts: "+500", label: "Secret code words hidden in the newsletter and podcast", icon: KeyRound },
];

const prizeIdeas = [
  {
    title: "Fly with the most interesting man in Denver",
    body: "Dr. Ramos is a helicopter pilot. A Front Range helicopter tour is the kind of prize people tell their friends about.",
  },
  {
    title: "Game day with the Broncos' injury law firm",
    body: "Ramos Law is already the Broncos' official injury law firm partner. A game day package for the winner and friends is built for sharing.",
  },
  {
    title: "Something only Ramos Law could give",
    body: "We'll shape it with your team so it feels like the firm: generous, a little over the top, and all heart.",
  },
];

export default function RamosLawProposalPage() {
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
            Giveaway partnership for Ramos Law · Prepared for Kaleb and Tracy · December 2026
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-background leading-[0.95] tracking-tight text-center mb-8">
            Do I call a doctor or a lawyer? <span className="text-primary">Denver calls Ramos.</span>
          </h1>
          <p className="text-lg md:text-xl text-background/60 max-w-2xl mx-auto text-center mb-10 leading-relaxed">
            A Ramos Law giveaway on Real Good Denver that puts the firm in front of thousands of locals, grows your social
            following, and hands you every email it collects.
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

      {/* The idea */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">The idea</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-8">
            The most interesting man in Denver gives something away.
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              Our listeners already met Dr. Ramos: physician, attorney, helicopter pilot, Taekwondo black belt and Olympic
              trap shooting hopeful. The short where Ryan asked &ldquo;Do I call a doctor or a lawyer?&rdquo; got comments
              from people saying it was low key hilarious.
            </p>
            <p>
              A Ramos Law giveaway turns that into a campaign. Readers enter in 20 seconds, then rack up bonus points by
              following Ramos Law, sharing their link and listening for secret code words. Every point is another ticket in
              the drawing, so the people who spread the word most have the best shot.
            </p>
            <p>
              It fits what Ramos Law already does with the Broncos, the Rockies, Fiddler&apos;s Green and the St. Patrick&apos;s
              Day Parade: show up where Denver has fun. We keep it fun, local and kind, the way Real Good Denver always is. No politics, no pressure, nothing about
              cases or settlements. Just Denver getting to know the firm that cares.
            </p>
          </div>
        </div>
      </section>

      {/* What Ramos gets */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">What Ramos Law gets</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-10">
            Reach, emails and followers from one campaign.
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {wins.map((w) => (
              <div key={w.title} className="rounded-2xl bg-background p-7">
                <w.icon className="w-6 h-6 text-primary mb-4" />
                <p className="text-xl font-bold mb-2">{w.title}</p>
                <p className="text-muted-foreground leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">How it works</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">More points, more chances.</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10 leading-relaxed">
            The winner is drawn at random, weighted by points. Entrants see a live leaderboard, which keeps them sharing
            until the day the giveaway closes.
          </p>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              {points.map((p) => (
                <div key={p.label} className="flex items-center gap-4 rounded-xl border border-border p-4">
                  <p.icon className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-xl font-black text-primary w-20 shrink-0">{p.pts}</span>
                  <span className="text-sm">{p.label}</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-foreground p-7 md:p-8 text-background">
              <Sparkles className="w-6 h-6 text-primary mb-4" />
              <p className="text-xl font-bold mb-3">See it running right now</p>
              <p className="text-background/65 leading-relaxed mb-6">
                Our Dazzle jazz brunch giveaway uses this exact system: entry, referral links, follow bonuses, secret code
                words and a live leaderboard. The Ramos Law version gets its own page, artwork and sponsor logo.
              </p>
              <Link
                href="/giveaway/dazzle-brunch"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                View the live giveaway <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Prize */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">The prize</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-10">A prize worth talking about.</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {prizeIdeas.map((p) => (
              <div key={p.title} className="rounded-2xl bg-background p-7">
                <p className="font-bold mb-2">{p.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package */}
      <section className="py-20 md:py-28 bg-foreground">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">The partnership</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-background mb-3">$2,000 a month.</h2>
          <p className="text-background/55 mb-10">The package we talked about, with the giveaway built in.</p>
          <ul className="space-y-5 text-background/75">
            {[
              "A Ramos Law giveaway page on Real Good Denver, with your logo, artwork and follow links",
              "Ramos Law featured in the weekly newsletter throughout the giveaway",
              "Host-read mentions on the Real Good Denver podcast, with secret code words that send listeners back to enter",
              "Social posts announcing the giveaway and the winner",
              "Every opted-in entrant's name, email and ZIP code delivered to your team",
              "A report on entries, referrals, follows and newsletter opens when the giveaway closes",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <ArrowRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex gap-3 rounded-2xl border border-background/15 p-5 text-sm text-background/55">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
            <span>
              No purchase necessary, 18 and over, with official rules on every giveaway. Entry is never tied to legal services,
              and your team approves the rules and every piece of copy before launch.
            </span>
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">Let&apos;s make Denver call Ramos.</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Pick a prize with us, and we&apos;ll have the giveaway page, artwork and launch plan ready for your review within
            a week. Happy to walk Tracy and the team through it.
          </p>
          <a
            href={`mailto:${CONTACT}?subject=${encodeURIComponent("Ramos Law x Real Good Denver giveaway")}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground hover:opacity-90"
          >
            Email Ryan <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-sm text-muted-foreground mt-6">Ryan Estes, Real Good Denver</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
