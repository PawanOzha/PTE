import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/landing/CTASection";
import { FAQSection } from "@/components/landing/FAQSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Footer } from "@/components/landing/Footer";
import { GuidesSection } from "@/components/landing/GuidesSection";
import { Hero } from "@/components/landing/Hero";
import { MockModulesSection } from "@/components/landing/MockModulesSection";
import { Navbar } from "@/components/landing/Navbar";
import { ProcessSection } from "@/components/landing/ProcessSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { TrustMarquee } from "@/components/landing/TrustMarquee";
import { FaqSchema, SoftwareAppSchema, EducationalServiceSchema } from "@/components/seo/JsonLd";
import { faqs } from "@/lib/landing-data";

export const metadata: Metadata = {
  title: "Agentic PTE – Free AI PTE Practice, Mock Tests & Speaking Feedback",
  description:
    "Practice PTE Academic free with a real-time AI tutor. Get instant speaking feedback, writing coaching, full mock tests, and PR-score pathways — built for Nepali and Indian students.",
  alternates: {
    canonical: "https://agenticpte.com",
  },
  openGraph: {
    title: "Agentic PTE – Free AI PTE Practice, Mock Tests & Speaking Feedback",
    description:
      "Practice PTE Academic free with a real-time AI tutor. Instant speaking feedback, writing coaching, full mock tests, and PR-score pathways for Nepali and Indian students.",
    url: "https://agenticpte.com",
  },
};

export default function Home() {
  return (
    <>
      {/* ─── Structured data ────────────────────────────────────────────────
          FAQSchema            → Google FAQ rich snippets in search results
          SoftwareAppSchema    → Shows as education app with pricing in results
          EducationalServiceSchema → Targets "PTE coaching Nepal / India" searches
      ──────────────────────────────────────────────────────────────────── */}
      <FaqSchema faqs={faqs} />
      <SoftwareAppSchema />
      <EducationalServiceSchema />

      <Navbar />
      <div className="overflow-x-clip">
        <main className="relative">
          <Hero />
          <TrustMarquee />
          <ProcessSection />
          <MockModulesSection />
          <StatsSection />
          <FeaturesSection />
          <GuidesSection />
          <TestimonialsSection />
          <FAQSection />
          <CTASection />
        </main>
        <Reveal>
          <Footer />
        </Reveal>
      </div>
    </>
  );
}
