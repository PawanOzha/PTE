"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useEffect, useState } from "react";
import { easePremium } from "@/lib/motion";
import { navLinks, siteConfig } from "@/lib/landing-data";

function NavLink({
  href,
  label,
  lightText,
  onClick,
}: {
  href: string;
  label: string;
  lightText: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-500 ${
        lightText
          ? "text-white/75 hover:bg-white/10 hover:text-white"
          : "text-foreground/65 hover:bg-foreground/5 hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <div className="relative h-3.5 w-[18px]">
      <motion.span
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
        className="absolute left-0 top-1/2 block h-[1.5px] w-full rounded-full bg-current"
        transition={{ duration: 0.32, ease: easePremium }}
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        className="absolute left-0 top-1/2 block h-[1.5px] w-full rounded-full bg-current"
        transition={{ duration: 0.2, ease: easePremium }}
      />
      <motion.span
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
        className="absolute left-0 top-1/2 block h-[1.5px] w-full rounded-full bg-current"
        transition={{ duration: 0.32, ease: easePremium }}
      />
    </div>
  );
}

export function Navbar() {
  const [overHero, setOverHero] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [heroNavTheme, setHeroNavTheme] = useState<"light" | "dark">("light");
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 48);
  });

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const syncHeroTheme = () => {
      setHeroNavTheme(hero.dataset.navTheme === "dark" ? "dark" : "light");
    };

    syncHeroTheme();

    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const lightText = overHero && !scrolled && heroNavTheme === "dark";
  const showSurface = scrolled || !overHero;
  const showDarkTint = overHero && !scrolled && heroNavTheme === "dark";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] h-[var(--nav-height)]">
        {/* Frosted surface — fades in on scroll, no hard border */}
        <div
          className={`absolute inset-0 transition-[opacity,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showSurface
              ? "bg-background/82 opacity-100 shadow-[var(--shadow-nav)] backdrop-blur-2xl backdrop-saturate-150"
              : "pointer-events-none opacity-0"
          }`}
          aria-hidden
        />

        {/* Dark hero tint — visible only at top of hero */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            overHero && !scrolled && showDarkTint
              ? "bg-[linear-gradient(to_bottom,rgba(42,36,32,0.45)_0%,rgba(42,36,32,0)_100%)] opacity-100"
              : "pointer-events-none opacity-0"
          }`}
          aria-hidden
        />

        <div className="site-shell relative flex h-full items-center justify-between gap-6">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white shadow-[0_6px_20px_rgba(207,82,54,0.3)] transition-transform duration-300 group-hover:scale-[1.03]">
              AP
            </span>
            <div className="hidden min-w-0 sm:block">
              <p
                className={`truncate text-sm font-semibold tracking-tight transition-colors duration-500 ${
                  lightText ? "text-white" : "text-foreground"
                }`}
              >
                {siteConfig.name}
              </p>
              <p
                className={`truncate text-[11px] transition-colors duration-500 ${
                  lightText ? "text-white/50" : "text-muted-soft"
                }`}
              >
                Agentic PTE tutor
              </p>
            </div>
          </Link>

          <nav className="hidden items-center lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                lightText={lightText}
              />
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="#cta"
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-500 ${
                lightText
                  ? "text-white/75 hover:text-white"
                  : "text-foreground/65 hover:text-foreground"
              }`}
            >
              Log in
            </Link>
            <Link
              href="#cta"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-accent px-5 text-sm font-medium text-white shadow-[0_8px_24px_rgba(207,82,54,0.25)] transition-[transform,background-color] duration-300 hover:bg-accent/92 active:scale-[0.98]"
            >
              Start free
              <span aria-hidden className="text-white/80">
                →
              </span>
            </Link>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 md:hidden ${
              lightText
                ? "text-white hover:bg-white/10"
                : "text-foreground hover:bg-foreground/5"
            }`}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[90] bg-surface-dark/30 backdrop-blur-md md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: easePremium }}
              className="site-shell fixed inset-x-0 top-[var(--nav-height)] z-[100] md:hidden"
            >
              <div className="mt-2 overflow-hidden rounded-[20px] border border-border/80 bg-background/95 p-3 shadow-[var(--shadow-elevated)] backdrop-blur-2xl">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-xl px-4 py-3.5 text-sm font-medium text-foreground/80 transition hover:bg-surface"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-2 grid gap-2 border-t border-border pt-3">
                  <Link
                    href="#cta"
                    className="inline-flex h-11 items-center justify-center rounded-full text-sm font-medium text-foreground/70"
                    onClick={() => setOpen(false)}
                  >
                    Log in
                  </Link>
                  <Link
                    href="#cta"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-accent text-sm font-medium text-white"
                    onClick={() => setOpen(false)}
                  >
                    Start free mock session
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
