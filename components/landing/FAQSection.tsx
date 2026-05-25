"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { faqs } from "@/lib/landing-data";
import { easePremium } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <Section id="faq">
      {/*
        ── SEO: hidden FAQ content ──────────────────────────────────────────
        All answers are always in the DOM so Google and AI engines index them.
        The accordion above only renders the open answer visually.
        aria-hidden keeps screen-readers from double-reading.
      */}
      <dl aria-hidden="true" className="sr-only">
        {faqs.map((faq) => (
          <div key={faq.question} itemScope itemType="https://schema.org/Question">
            <dt itemProp="name">{faq.question}</dt>
            <dd itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
              <span itemProp="text">{faq.answer}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal direction="right">
          <SectionHeading
            eyebrow="FAQ"
            title="Still deciding between another mock bundle and an AI tutor?"
            description="Clear answers on how Agentic PTE compares to traditional PTE prep platforms."
          />
        </Reveal>

        <Stagger className="space-y-3" stagger={0.06}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <StaggerItem key={faq.question}>
                <motion.article
                  layout={!reduceMotion}
                  className={`overflow-hidden rounded-[24px] border bg-surface transition-colors ${
                    isOpen ? "border-accent/25 shadow-[0_16px_48px_rgba(207,82,54,0.08)]" : "border-border"
                  }`}
                >
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-medium leading-7">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: easePremium }}
                      className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-sm text-muted"
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: easePremium }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-7 text-muted">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
