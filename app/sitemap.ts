import type { MetadataRoute } from "next";

const BASE_URL = "https://agenticpte.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    // ─── Core marketing pages ───────────────────────────────────────────────
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // ─── Practice modules (add real routes as you build them) ───────────────
    {
      url: `${BASE_URL}/pte-speaking-practice`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-writing-practice`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-reading-practice`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-listening-practice`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-mock-test`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-mock-test/full`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },

    // ─── PR / migration focused ──────────────────────────────────────────────
    {
      url: `${BASE_URL}/pte-for-australian-pr`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // ─── Guides & blog (add as you publish) ─────────────────────────────────
    {
      url: `${BASE_URL}/pte-tips`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/pte-tips/nepali-students`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/pte-preparation-nepal`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/pte-vs-ielts-nepal`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/pte-writing-templates`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/pte-speaking-tips-nepali-accent`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },

    // ─── Utility ─────────────────────────────────────────────────────────────
    {
      url: `${BASE_URL}/pricing`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
