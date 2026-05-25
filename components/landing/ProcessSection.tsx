import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESS_IMAGE = "/image (5).png";

export function ProcessSection() {
  return (
    <section id="process" className="bg-background">
      <div className="bento-shell pt-24 pb-10 md:pt-32 md:pb-12">
        <Reveal>
          <SectionHeading
            eyebrow="Our process"
            title="How Agentic PTE prepares you — from first mock to target score"
            description="A clear path built for PTE students — not passive video courses. Set your goal, practice with AI, sit mock tests, and track real progress toward the score you need."
          />
        </Reveal>

        <Reveal className="mt-8 md:mt-10">
          <div className="flex flex-wrap gap-2.5 md:gap-3">
            {[
              "4 simple steps",
              "Built for 65+ and 79+ targets",
              "Live AI coaching",
              "PR & university pathways",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-muted md:text-[13px]"
              >
                {pill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="w-full bg-background">
          <Image
            src={PROCESS_IMAGE}
            alt="Four-step PTE preparation journey: set your goal, practice with AI, take mock tests, and reach your target score with confidence"
            width={4096}
            height={2048}
            quality={92}
            className="block h-auto w-full"
            sizes="100vw"
          />
        </div>
      </Reveal>

      <div className="bento-shell py-12 md:py-16">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] border border-border bg-surface-muted/80 p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-foreground">
                Ready to start step 1?
              </p>
              <p className="mt-1 text-sm leading-7 text-muted">
                Take a free diagnostic mock and get a personal plan in minutes — no
                credit card required.
              </p>
            </div>
            <Link
              href="#mock-tests"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-accent px-7 text-sm font-medium text-white shadow-[0_10px_28px_rgba(207,82,54,0.22)] transition hover:bg-accent/90 active:scale-[0.98]"
            >
              Explore mock test modules
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
