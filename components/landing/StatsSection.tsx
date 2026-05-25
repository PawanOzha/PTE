"use client";

import { motion, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/landing-data";
import { Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function StatsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section tone="dark" size="compact" className="relative overflow-hidden">
      {/* Ambient glow orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px] animate-pulse-glow" />
        <div className="absolute -bottom-24 right-0 h-[320px] w-[320px] rounded-full bg-accent/6 blur-[80px]" />
      </div>

      <Stagger
        className="relative grid gap-px overflow-hidden rounded-[32px] border border-white/8 sm:grid-cols-2 lg:grid-cols-4"
        stagger={0.1}
      >
        {stats.map((stat, i) => (
          <StaggerItem key={stat.label}>
            <motion.div
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      backgroundColor: "rgba(255,255,255,0.07)",
                      transition: { duration: 0.25 },
                    }
              }
              className="flex flex-col items-center justify-center gap-3 bg-white/[0.035] px-8 py-10 text-center backdrop-blur-sm transition-colors"
            >
              {/* Subtle top accent line — only on first card */}
              {i === 0 && (
                <div
                  aria-hidden
                  className="absolute top-0 left-1/2 h-px w-16 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/60 to-transparent"
                />
              )}

              <p className="text-gradient-accent text-5xl font-semibold tracking-[-0.05em] md:text-6xl">
                {stat.value}
              </p>

              <div className="h-px w-8 bg-white/15" aria-hidden />

              <p className="text-sm leading-6 text-white/55 max-w-[12ch]">
                {stat.label}
              </p>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
