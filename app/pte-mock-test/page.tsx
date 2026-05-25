import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BreadcrumbSchema, FaqSchema, SoftwareAppSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Free PTE Mock Test Online 2025 | AI-Scored | Agentic PTE",
  description:
    "Take a free PTE Academic mock test online — AI-scored across all 4 skills, Pearson-aligned question types, and full score breakdown. No credit card required.",
  alternates: { canonical: "https://agenticpte.com/pte-mock-test" },
  openGraph: {
    title: "Free PTE Mock Test Online 2025 — AI-Scored",
    description: "Free PTE Academic mock test — AI-scored, Pearson-aligned, full score breakdown. Start in 60 seconds.",
    url: "https://agenticpte.com/pte-mock-test",
  },
};

const faqs = [
  {
    question: "Is this PTE mock test free?",
    answer: "Yes. Your first full diagnostic mock session is completely free — no credit card required. You get AI-scored results across Speaking, Writing, Reading, and Listening with a full breakdown of your strengths and weak areas.",
  },
  {
    question: "How accurate is the AI scoring compared to Pearson?",
    answer: "Our scoring is calibrated against Pearson's rubrics for each task type. The AI evaluates pronunciation, oral fluency, grammar, vocabulary, content, and spelling — the same criteria Pearson uses. For official results you still need to sit the Pearson exam.",
  },
  {
    question: "How long does the full PTE mock test take?",
    answer: "The complete exam takes approximately 3 hours. You can also run skill-specific mock sessions (Speaking only, Writing only, etc.) in 30–45 minutes if you want targeted practice.",
  },
  {
    question: "Do I need headphones and a microphone?",
    answer: "Yes. You need a working microphone for the Speaking section and headphones are strongly recommended for the Listening section. Use the same setup you plan to use on exam day.",
  },
  {
    question: "How many times can I take the free mock?",
    answer: "The free plan includes one full diagnostic mock session. Pro plans include unlimited full mock tests, skill-specific drills, and AI coaching sessions.",
  },
];

const included = [
  { icon: "🎙️", title: "Full Speaking section", detail: "Read Aloud · Repeat Sentence · Describe Image · Re-tell Lecture · Answer Short Question" },
  { icon: "✍️", title: "Full Writing section", detail: "Summarise Written Text · Write Essay" },
  { icon: "📖", title: "Full Reading section", detail: "Fill in the Blanks · Re-order Paragraphs · Multiple Choice" },
  { icon: "🎧", title: "Full Listening section", detail: "Summarise Spoken Text · Fill in the Blanks · Highlight Correct Summary · Select Missing Word" },
  { icon: "📊", title: "AI score breakdown", detail: "Overall score + skill scores + enabling skills (pronunciation, grammar, vocabulary, fluency, spelling)" },
  { icon: "🎯", title: "Personal improvement plan", detail: "AI identifies your 3 highest-impact areas and builds a practice path" },
];

export default function PteMockTestPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://agenticpte.com" },
          { name: "Free PTE Mock Test", url: "https://agenticpte.com/pte-mock-test" },
        ]}
      />
      <SoftwareAppSchema />
      <FaqSchema faqs={faqs} />

      <Navbar />

      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="border-b border-border bg-surface py-20 md:py-28">
          <div className="site-shell max-w-4xl text-center">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/6 px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                Free mock test
              </span>
            </div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.03em] md:text-5xl lg:text-6xl">
              Free PTE Academic Mock Test — AI-Scored
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted">
              Take a full Pearson-aligned PTE mock test online. Get AI-scored results across all
              four skills with a complete breakdown and personal improvement plan — free.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/#cta"
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-base font-medium text-white shadow-[0_10px_28px_rgba(207,82,54,0.28)] transition hover:bg-accent/90 active:scale-[0.98]"
              >
                Start free mock now
              </Link>
              <span className="text-sm text-muted-soft">No credit card · Results in 5 min</span>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="border-b border-border py-20 md:py-24">
          <div className="site-shell">
            <div className="mb-12 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">What&apos;s included</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                Everything in the real Pearson PTE exam
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-muted">
                All 20 question types across 4 skills — timed, scored, and followed by a full
                AI-generated analysis.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {included.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-surface p-6 premium-shadow"
                >
                  <p className="mb-3 text-3xl">{item.icon}</p>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b border-border bg-surface-muted py-20 md:py-24">
          <div className="site-shell max-w-3xl">
            <div className="mb-10 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                From sign-up to score in 3 steps
              </h2>
            </div>
            <ol className="space-y-6">
              {[
                { step: "01", title: "Create your free account", detail: "Enter your email and set your target score. Takes 60 seconds. No payment required." },
                { step: "02", title: "Complete the mock test", detail: "Sit the full 3-hour exam or a skill-specific section. All 20 question types, fully timed." },
                { step: "03", title: "Get your AI score report", detail: "Receive overall and skill scores within minutes, plus a personalised practice plan targeting your weakest areas." },
              ].map((s) => (
                <li key={s.step} className="flex gap-5 rounded-3xl border border-border bg-surface p-6">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                    {s.step}
                  </span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-1.5 text-sm leading-6 text-muted">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-24">
          <div className="site-shell max-w-3xl">
            <h2 className="mb-8 text-2xl font-semibold tracking-[-0.02em]">Frequently asked questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-border bg-surface p-6">
                  <h3 className="font-medium">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-surface-muted py-16 md:py-20">
          <div className="site-shell max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">Ready to find out your PTE score?</h2>
            <p className="mt-4 text-muted">
              Your first mock session is completely free. Get your score, your weak areas, and your
              personal practice plan in under 3 hours.
            </p>
            <Link
              href="/#cta"
              className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-base font-medium text-white shadow-[0_10px_28px_rgba(207,82,54,0.28)] transition hover:bg-accent/90"
            >
              Start your free mock test
            </Link>
            <p className="mt-4 text-sm text-muted-soft">
              Need help? Email us at{" "}
              <a href="mailto:hello@agenticpte.com" className="text-accent underline underline-offset-4">
                hello@agenticpte.com
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
