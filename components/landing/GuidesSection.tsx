import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

const guides = [
  {
    href: "/pte-preparation-nepal",
    tag: "Nepal Guide",
    title: "PTE Preparation in Nepal",
    description: "Test centers, fees, common mistakes, and a full 30/60/90-day study plan for 65+ or 79+.",
    readTime: "9 min",
  },
  {
    href: "/pte-vs-ielts-nepal",
    tag: "Comparison",
    title: "PTE vs IELTS for Nepal",
    description: "Which English test is better for Australian PR, UK, and NZ? Honest breakdown for Nepali students.",
    readTime: "7 min",
  },
  {
    href: "/pte-speaking-tips-nepali-accent",
    tag: "Speaking",
    title: "PTE Speaking: Nepali Accent Guide",
    description: "Pronunciation fixes, Describe Image templates, and daily habits to reach 79+ in speaking.",
    readTime: "8 min",
  },
  {
    href: "/pte-writing-templates",
    tag: "Writing",
    title: "PTE Writing Templates for 79+",
    description: "Copy-and-adapt essay and summary structures used by high scorers — with examples.",
    readTime: "10 min",
  },
];

export function GuidesSection() {
  return (
    <Section id="guides" tone="muted">
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Free guides"
            title="Resources built for Nepali & Indian students"
            description="Specific, honest guides that cover what other PTE sites ignore — accent issues, Nepal test centers, and PR-focused strategies."
          />
          <Link
            href="/pte-tips"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-medium transition hover:border-accent/30 hover:bg-accent/5"
          >
            View all guides →
          </Link>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-4 md:grid-cols-2" stagger={0.08}>
        {guides.map((guide) => (
          <StaggerItem key={guide.href}>
            <Link
              href={guide.href}
              className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-all hover:border-accent/30 hover:bg-accent/[0.03] hover:shadow-[0_8px_32px_rgba(42,36,32,0.09)] premium-shadow"
            >
              <div className="mb-4 inline-flex items-center gap-2 self-start rounded-full border border-accent/20 bg-accent/6 px-3 py-1">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                  {guide.tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">
                {guide.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-muted">{guide.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-medium text-accent">Read guide →</span>
                <span className="text-xs text-muted-soft">{guide.readTime}</span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
