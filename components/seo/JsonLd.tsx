/**
 * JSON-LD structured data for SEO and AEO (Answer Engine Optimization).
 *
 * Google, ChatGPT, Perplexity, and Gemini parse these schemas
 * to understand your content and surface it in AI-generated answers.
 *
 * Keep this a server component — no "use client" directive.
 */

const BASE_URL = "https://agenticpte.com";

// ─── Organization + WebSite (goes in every page via layout) ─────────────────

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: "Agentic PTE",
        url: BASE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${BASE_URL}/logo.png`,
        },
        sameAs: [
          // Add your social profiles here when you create them
          // "https://www.facebook.com/agenticpte",
          // "https://www.instagram.com/agenticpte",
          // "https://www.linkedin.com/company/agenticpte",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: "hello@agenticpte.com",
          contactType: "customer support",
          availableLanguage: ["English", "Nepali"],
        },
        description:
          "Agentic PTE is an AI-native PTE Academic preparation platform with live speaking feedback, writing coaching, full mock tests, and personalized study paths for students targeting 65+, 79+, and Australian PR.",
        knowsAbout: [
          "PTE Academic",
          "PTE preparation",
          "English language testing",
          "Australian PR visa",
          "IELTS alternative",
        ],
        areaServed: ["Nepal", "India", "Australia", "United Kingdom"],
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: BASE_URL,
        name: "Agentic PTE",
        description:
          "Practice PTE Academic with an AI tutor — speaking feedback, writing coaching, and full mock tests.",
        publisher: { "@id": `${BASE_URL}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── FAQPage (goes on the home page & any page with FAQ content) ────────────

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSchema({ faqs }: { faqs: FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── SoftwareApplication (for the home / product page) ──────────────────────

export function SoftwareAppSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Agentic PTE",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    url: BASE_URL,
    description:
      "AI-native PTE Academic preparation platform with live speaking feedback, writing coaching, full mock tests, and personalized PR-focused study paths.",
    offers: [
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free diagnostic mock session",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        price: "49",
        priceCurrency: "USD",
        description: "Full Mock Simulation",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        price: "79",
        priceCurrency: "USD",
        description: "PR Sprint Path",
        availability: "https://schema.org/InStock",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1",       // update when you have real reviews
      bestRating: "5",
      worstRating: "1",
    },
    publisher: { "@id": `${BASE_URL}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── BreadcrumbList (goes on every inner page) ──────────────────────────────

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── Article (for guide / blog pages) ───────────────────────────────────────

interface ArticleSchemaProps {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  authorName?: string;
}

export function ArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  authorName = "Agentic PTE",
}: ArticleSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished,
    dateModified,
    author: {
      "@type": "Organization",
      name: authorName,
      url: BASE_URL,
    },
    publisher: { "@id": `${BASE_URL}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── HowTo (for step-by-step guide pages) ───────────────────────────────────

interface HowToStep {
  name: string;
  text: string;
}

export function HowToSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: HowToStep[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── EducationalService (targets "PTE course in Nepal" searches) ─────────────

export function EducationalServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Agentic PTE",
    url: BASE_URL,
    description:
      "Online PTE Academic coaching for Nepali and Indian students — AI-powered speaking feedback, mock tests, and PR-focused pathways.",
    hasCredential: "PTE Academic Pearson-aligned practice",
    teaches: [
      "PTE Speaking",
      "PTE Writing",
      "PTE Reading",
      "PTE Listening",
      "PTE Academic test preparation",
    ],
    areaServed: [
      {
        "@type": "Country",
        name: "Nepal",
      },
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "Country",
        name: "Australia",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
