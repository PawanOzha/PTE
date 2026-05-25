import Link from "next/link";
import { siteConfig } from "@/lib/landing-data";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const ctaPerks = [
  "Free diagnostic mock — no credit card",
  "AI speaking feedback in minutes",
  "Personalised plan for your target score",
];

export function CTASection() {
  return (
    <Section id="cta" tone="transparent" size="compact" className="pb-8 md:pb-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] bg-surface-dark text-white premium-shadow-dark">
          {/* Radial glow — top right */}
          <div
            aria-hidden
            className="absolute -top-24 -right-24 h-[400px] w-[400px] rounded-full bg-accent/15 blur-[90px]"
          />
          {/* Radial glow — bottom left */}
          <div
            aria-hidden
            className="absolute -bottom-16 -left-16 h-[300px] w-[300px] rounded-full bg-accent/8 blur-[70px]"
          />

          {/* Shimmer strip at top */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
          />

          <div className="relative grid gap-10 p-8 md:grid-cols-[1.1fr_0.9fr] md:p-12 lg:p-16">
            <div>
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-soft animate-pulse-glow" aria-hidden />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
                  Start today — it&apos;s free
                </span>
              </div>

              {/* Headline with gradient accent on key phrase */}
              <h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-5xl">
                Run your first AI mock session free —{" "}
                <span className="text-gradient-accent">
                  then build your PR-ready score path.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-8 text-white/60">
                No spam. No static PDFs. Just a diagnostic mock, a speaking
                drill, and a personalised plan from your agent within minutes.
              </p>

              {/* Email form */}
              <form className="mt-8 flex flex-col gap-3 sm:flex-row" aria-label="Get free access">
                <label htmlFor="cta-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="cta-email"
                  type="email"
                  placeholder="Enter your email"
                  className="h-12 flex-1 rounded-full border border-white/12 bg-white/6 px-5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-accent/50 focus:bg-white/8"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 rounded-full bg-accent px-7 text-sm font-medium text-white shadow-[0_8px_24px_rgba(207,82,54,0.35)] transition hover:bg-accent/90 hover:shadow-[0_12px_32px_rgba(207,82,54,0.45)] active:scale-[0.98]"
                >
                  Get free access
                </button>
              </form>

              {/* Perks checklist */}
              <ul className="mt-5 space-y-2">
                {ctaPerks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-sm text-white/55">
                    <svg
                      aria-hidden
                      className="h-4 w-4 shrink-0 text-accent-soft"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <ImageSlot
              src="/images/cta-visual.jpg"
              alt="Agentic PTE platform preview — AI tutor session, speaking feedback, and score dashboard"
              label="CTA visual — product dashboard preview or student success story"
              className="min-h-[20rem] rounded-[28px] md:min-h-full"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </Reveal>

      {/* Secondary strip */}
      <Reveal className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[28px] border border-border bg-surface px-6 py-5 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-medium">Already preparing elsewhere?</p>
          <p className="mt-0.5 text-sm text-muted">
            Import your target score and let the agent map your next mock cycle.
          </p>
        </div>
        <Link
          href="#mock-tests"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-border px-5 text-sm font-medium transition hover:bg-surface-muted"
        >
          Compare modules
        </Link>
      </Reveal>

      <p className="mt-6 text-center text-xs text-muted-soft">
        Questions? Email{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="underline underline-offset-4 transition hover:text-foreground"
        >
          {siteConfig.email}
        </a>
      </p>
    </Section>
  );
}
