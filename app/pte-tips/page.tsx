import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "PTE Tips & Guides for Nepali Students | Agentic PTE",
  description:
    "Free PTE Academic guides written specifically for Nepali and Indian students — preparation plans, speaking tips, writing templates, and expert comparisons.",
  alternates: { canonical: "https://agenticpte.com/pte-tips" },
  openGraph: {
    title: "PTE Tips & Guides for Nepali Students",
    description: "Free PTE Academic guides for Nepali and Indian students — preparation, speaking, writing, and exam comparisons.",
    url: "https://agenticpte.com/pte-tips",
  },
};

const guides = [
  {
    href: "/pte-preparation-nepal",
    eyebrow: "Nepal Guide",
    title: "PTE Preparation in Nepal: Complete 2025 Guide",
    description: "Test centers, fees, common mistakes, and a 30/60/90-day study plan to hit 65+ or 79+.",
    readTime: "9 min",
    tags: ["Nepal", "Study plan", "Beginner-friendly"],
  },
  {
    href: "/pte-vs-ielts-nepal",
    eyebrow: "Comparison",
    title: "PTE vs IELTS for Nepal: Which Should You Choose?",
    description: "Full cost, difficulty, and acceptance comparison to help Nepali students pick the right exam.",
    readTime: "7 min",
    tags: ["Nepal", "IELTS", "Australian PR"],
  },
  {
    href: "/pte-speaking-tips-nepali-accent",
    eyebrow: "Speaking",
    title: "PTE Speaking Tips for Nepali Students: Score 79+",
    description: "Task-by-task strategies — pronunciation fixes, fluency habits, and Describe Image templates.",
    readTime: "8 min",
    tags: ["Speaking", "Pronunciation", "79+ target"],
  },
  {
    href: "/pte-writing-templates",
    eyebrow: "Writing",
    title: "PTE Writing Templates 2025: Essay & Summary for 79+",
    description: "Copy-and-adapt essay and summary structures used by students scoring 79+ consistently.",
    readTime: "10 min",
    tags: ["Writing", "Templates", "79+ target"],
  },
  {
    href: "/pte-tips/nepali-students",
    eyebrow: "All skills",
    title: "PTE Tips for Nepali Students: All Four Skills",
    description: "How Nepali English differs from exam English — and how to close the gap across all four PTE sections.",
    readTime: "7 min",
    tags: ["Nepal", "All skills", "Common mistakes"],
  },
];

export default function PteTipsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://agenticpte.com" },
          { name: "PTE Guides", url: "https://agenticpte.com/pte-tips" },
        ]}
      />

      <Navbar />

      <main className="min-h-screen bg-background">
        {/* Hero */}
        <div className="border-b border-border bg-surface py-20 md:py-28">
          <div className="site-shell max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/6 px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                Free PTE guides
              </span>
            </div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.03em] md:text-5xl">
              PTE Tips & Guides for Nepali Students
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Practical, specific, and free guides written for Nepali and Indian students
              preparing for PTE Academic — from first mock to target score.
            </p>
          </div>
        </div>

        {/* Guide cards */}
        <div className="site-shell py-16 md:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            {guides.map((guide, i) => (
              <Link
                key={guide.href}
                href={guide.href}
                className={`group flex flex-col rounded-3xl border border-border bg-surface p-7 transition-all hover:border-accent/30 hover:bg-accent/[0.03] hover:shadow-[0_12px_40px_rgba(42,36,32,0.1)] ${
                  i === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/6 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {guide.eyebrow}
                  </span>
                </div>
                <h2 className="text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent md:text-2xl">
                  {guide.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                  {guide.description}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {guide.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="shrink-0 text-sm text-muted-soft">{guide.readTime}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA block */}
          <div className="mt-16 rounded-3xl bg-surface-dark p-8 text-white md:p-10">
            <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top_right,rgba(207,82,54,0.2),transparent_50%)]" aria-hidden />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
              Practice with AI
            </p>
            <h2 className="mt-3 max-w-lg text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
              Reading guides is one thing. Practising with AI feedback is how you actually improve.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-white/60">
              Agentic PTE combines everything in these guides into a live AI tutor — speaking
              drills, writing coach, mock tests, and a personalised plan for your target score.
            </p>
            <Link
              href="/#cta"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-white shadow-[0_8px_24px_rgba(207,82,54,0.3)] transition hover:bg-accent/90"
            >
              Start free session →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
