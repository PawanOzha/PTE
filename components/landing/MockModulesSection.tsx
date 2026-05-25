"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { mockModules } from "@/lib/landing-data";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function MockModulesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="mock-tests" tone="muted">
      <Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Mock tests & modules"
            title="Choose your practice path — skill drills or full exam simulations"
            description="Presented like premium PTE course bundles, but every module is powered by a live AI tutor that scores, explains, and adapts."
          />
          <Link
            href="#cta"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-border bg-surface px-6 text-sm font-medium transition hover:border-accent/30 hover:bg-accent/5"
          >
            View all modules
          </Link>
        </div>
      </Reveal>

      <Stagger className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4" stagger={0.1}>
        {mockModules.map((module) => (
          <StaggerItem key={module.id}>
            <motion.article
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -6, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
              }
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-border bg-surface premium-shadow"
            >
              <div className="relative">
                <ImageSlot
                  src={module.image}
                  alt={module.imageAlt}
                  label={module.imageAlt}
                  className="min-h-[14rem] rounded-none"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  {module.category}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-muted-soft">{module.price}</p>
                  <p className="text-sm text-muted">★ {module.rating}</p>
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                  {module.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                  {module.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {module.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#cta"
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-accent text-sm font-medium text-white transition group-hover:bg-accent/90"
                >
                  Start module
                </Link>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
