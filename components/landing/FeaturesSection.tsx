"use client";

import { motion, useReducedMotion } from "framer-motion";
import { features } from "@/lib/landing-data";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

/* ── Feature icons — one inline SVG per feature (24px heroicons paths) ────── */
const featureIcons = [
  /* 0 — Agentic tutor: sparkle/wand */
  <svg key="0" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  </svg>,

  /* 1 — Real-life scenarios: globe */
  <svg key="1" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>,

  /* 2 — Real-time speaking: microphone */
  <svg key="2" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
  </svg>,

  /* 3 — Mock tests: clipboard check */
  <svg key="3" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,

  /* 4 — Score analytics: trending up */
  <svg key="4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
  </svg>,

  /* 5 — PR & migration: map/location */
  <svg key="5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>,
];

/* Gradient backgrounds per icon — subtle tinted cards feel intentional */
const featureTints = [
  "bg-[linear-gradient(135deg,rgba(207,82,54,0.07)_0%,rgba(207,82,54,0.02)_100%)]",
  "bg-[linear-gradient(135deg,rgba(99,102,241,0.07)_0%,rgba(99,102,241,0.02)_100%)]",
  "bg-[linear-gradient(135deg,rgba(16,185,129,0.07)_0%,rgba(16,185,129,0.02)_100%)]",
  "bg-[linear-gradient(135deg,rgba(245,158,11,0.07)_0%,rgba(245,158,11,0.02)_100%)]",
  "bg-[linear-gradient(135deg,rgba(59,130,246,0.07)_0%,rgba(59,130,246,0.02)_100%)]",
  "bg-[linear-gradient(135deg,rgba(168,85,247,0.07)_0%,rgba(168,85,247,0.02)_100%)]",
];

const iconColors = [
  "text-accent",
  "text-indigo-500",
  "text-emerald-600",
  "text-amber-500",
  "text-blue-500",
  "text-purple-500",
];

const iconRings = [
  "bg-accent/10 ring-accent/15",
  "bg-indigo-500/10 ring-indigo-500/15",
  "bg-emerald-600/10 ring-emerald-600/15",
  "bg-amber-500/10 ring-amber-500/15",
  "bg-blue-500/10 ring-blue-500/15",
  "bg-purple-500/10 ring-purple-500/15",
];

export function FeaturesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="features">
      <Reveal>
        <SectionHeading
          eyebrow="Why Agentic PTE"
          title="What you get beyond traditional mock test bundles"
          description="Everything PTE prep sites promise — question banks, mocks, analytics — plus an AI agent that teaches in the moment."
        />
      </Reveal>

      <Stagger className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3" stagger={0.07}>
        {features.map((feature, index) => (
          <StaggerItem key={feature.title}>
            <motion.article
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -5, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }
              }
              className={`group h-full rounded-[28px] border border-border p-8 premium-shadow transition-shadow duration-300 hover:shadow-[0_32px_80px_rgba(42,36,32,0.12)] ${featureTints[index % featureTints.length]}`}
            >
              {/* Icon container */}
              <div
                className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${iconRings[index % iconRings.length]} ${iconColors[index % iconColors.length]}`}
              >
                <div className="h-5 w-5">
                  {featureIcons[index % featureIcons.length]}
                </div>
              </div>

              <h3 className="text-xl font-semibold tracking-[-0.02em]">
                {feature.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                {feature.description}
              </p>
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
