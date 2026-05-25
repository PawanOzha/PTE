import type { MetadataRoute } from "next";

const BASE_URL = "https://agenticpte.com";
const LAUNCH_DATE = new Date("2025-05-01");
const CONTENT_DATE = new Date("2025-05-25");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ─── Core ────────────────────────────────────────────────────────────────
    {
      url: BASE_URL,
      lastModified: CONTENT_DATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // ─── Practice / tool pages ────────────────────────────────────────────────
    {
      url: `${BASE_URL}/pte-mock-test`,
      lastModified: LAUNCH_DATE,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/pte-speaking-practice`,
      lastModified: LAUNCH_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-writing-practice`,
      lastModified: LAUNCH_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-reading-practice`,
      lastModified: LAUNCH_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-listening-practice`,
      lastModified: LAUNCH_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-for-australian-pr`,
      lastModified: LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // ─── Guide hub ───────────────────────────────────────────────────────────
    {
      url: `${BASE_URL}/pte-tips`,
      lastModified: CONTENT_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },

    // ─── Content pages (exist, high priority for indexing) ───────────────────
    {
      url: `${BASE_URL}/pte-preparation-nepal`,
      lastModified: CONTENT_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/pte-vs-ielts-nepal`,
      lastModified: CONTENT_DATE,
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${BASE_URL}/pte-speaking-tips-nepali-accent`,
      lastModified: CONTENT_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/pte-writing-templates`,
      lastModified: CONTENT_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/pte-tips/nepali-students`,
      lastModified: CONTENT_DATE,
      changeFrequency: "monthly",
      priority: 0.88,
    },

    // ─── Utility ─────────────────────────────────────────────────────────────
    {
      url: `${BASE_URL}/pricing`,
      lastModified: LAUNCH_DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
