"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { heroContent } from "@/lib/landing-data";
import { easePremium, staggerContainer } from "@/lib/motion";

const HERO_IMAGE = "/Herosection.png";

const heroStagger = staggerContainer(0.07, 0.08);

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easePremium },
  },
};

/* Five filled star icons */
function StarRow() {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden
          className="h-3.5 w-3.5 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function HeroContent({ animated = false }: { animated?: boolean }) {
  const Wrapper = animated ? motion.div : "div";
  const wrapperProps = animated
    ? { initial: "hidden" as const, animate: "visible" as const, variants: heroStagger }
    : {};

  const Item = animated ? motion.div : "div";
  const itemProps = animated ? { variants: heroItem } : {};
  const TextItem = animated ? motion.p : "p";
  const HeadingItem = animated ? motion.h1 : "h1";

  return (
    <Wrapper {...wrapperProps} className="max-w-xl lg:max-w-[34rem] xl:max-w-[36rem]">

      {/* Eyebrow pill */}
      <TextItem
        {...(animated ? { variants: heroItem } : {})}
        className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white/45 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent backdrop-blur-sm"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" aria-hidden />
        {heroContent.eyebrow}
      </TextItem>

      {/* Main headline */}
      <HeadingItem
        {...(animated ? { variants: heroItem } : {})}
        className="mt-6 text-balance font-display text-[2.2rem] leading-[1.04] tracking-[-0.035em] text-foreground sm:text-[2.5rem] lg:text-[3rem] xl:text-[3.25rem]"
      >
        Practice PTE like{" "}
        <span className="italic text-foreground/85">real life</span> — with an
        AI tutor that listens, teaches, and adapts.
      </HeadingItem>

      {/* Subheadline */}
      <TextItem
        {...(animated ? { variants: heroItem } : {})}
        className="mt-5 max-w-lg text-base leading-8 text-muted md:mt-6 md:text-[1.0625rem]"
      >
        {heroContent.subheadline}
      </TextItem>

      {/* CTAs */}
      <Item
        {...itemProps}
        className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-9"
      >
        <Link
          href="#cta"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-[15px] font-medium text-white shadow-[0_10px_28px_rgba(207,82,54,0.28)] transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_14px_36px_rgba(207,82,54,0.36)] active:scale-[0.98]"
        >
          {heroContent.primaryCta}
          <svg
            aria-hidden
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
        <Link
          href="#process"
          className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/10 bg-white/50 px-7 text-[15px] font-medium text-foreground/85 backdrop-blur-sm transition hover:bg-white/70"
        >
          {heroContent.secondaryCta}
        </Link>
      </Item>

      {/* Social proof strip */}
      <Item
        {...itemProps}
        className="mt-7 flex items-center gap-3 md:mt-8"
      >
        {/* Avatar stack */}
        <div className="flex -space-x-2" aria-hidden>
          {["#c97b5a", "#a0856e", "#7a6358", "#d4a08a"].map((color, i) => (
            <div
              key={i}
              className="h-7 w-7 rounded-full border-2 border-white/60 ring-0"
              style={{ backgroundColor: color, zIndex: 4 - i }}
            />
          ))}
        </div>
        <div className="flex flex-col gap-0.5">
          <StarRow />
          <p className="text-[13px] text-muted">
            <span className="font-semibold text-foreground">2,400+</span> students preparing
          </p>
        </div>
      </Item>
    </Wrapper>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      data-nav-theme="light"
      className="relative h-svh max-h-svh w-full overflow-hidden"
    >
      {/* Background image */}
      <Image
        src={HERO_IMAGE}
        alt="AI-powered PTE learning with study agent, speaking practice, writing tasks, mock tests, and score prediction"
        fill
        priority
        quality={90}
        className="object-cover object-[42%_center] sm:object-[45%_center] lg:object-center"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/30 via-background/5 to-transparent lg:from-background/15"
        aria-hidden
      />

      {/* Ambient glow — reinforces brand accent in the hero */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-[480px] w-[480px] rounded-full bg-accent/10 blur-[120px] animate-pulse-glow"
        aria-hidden
      />

      <div className="site-shell relative z-10 flex h-full max-h-full items-center pt-[var(--nav-height)] pb-8 md:pb-10">
        <HeroContent animated={!reduceMotion} />
      </div>
    </section>
  );
}
