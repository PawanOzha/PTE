import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { OrganizationSchema } from "@/components/seo/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

// ─── Base metadata (each page can override individual fields) ─────────────────
// Keep the title concise — Google truncates at ~60 chars.
// Description should be 140-160 chars, plain sentence, include primary keyword.

const BASE_URL = "https://agenticpte.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  // ─── Title template — child pages use `title.template` ───────────────────
  title: {
    default: "Agentic PTE – Free AI PTE Practice & Mock Tests",
    template: "%s | Agentic PTE",
  },

  // 155 chars, primary keywords early
  description:
    "Practice PTE Academic free with a real-time AI tutor. Speaking feedback, writing coaching, full mock tests, and PR-score pathways for Nepali and Indian students.",

  // ─── Keywords (still used by Bing/Yandex; Google ignores but harmless) ────
  keywords: [
    // Core product
    "PTE practice",
    "PTE mock test",
    "PTE mock test free",
    "AI PTE tutor",
    "PTE preparation",
    "PTE Academic",

    // Skills
    "PTE speaking practice",
    "PTE writing practice",
    "PTE reading practice",
    "PTE listening practice",
    "PTE repeat sentence",
    "PTE describe image",

    // Score targets
    "PTE 79+ preparation",
    "PTE 65 score",
    "PTE band 79",

    // Geo — your competitive advantage
    "PTE preparation Nepal",
    "PTE practice for Nepali students",
    "PTE coaching Nepal",
    "PTE preparation India",
    "PTE mock test Nepal",

    // Migration
    "PTE Australian PR",
    "PTE for Australian visa",
    "PTE PR points",

    // Brand / differentiator
    "agentic PTE",
    "PTE AI tutor",
    "PTE online coaching",
  ],

  // ─── Canonical & alternates ──────────────────────────────────────────────
  alternates: {
    canonical: "/",
  },

  // ─── OpenGraph (Facebook, LinkedIn, WhatsApp previews) ───────────────────
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "Agentic PTE",
    title: "Agentic PTE – Free AI PTE Practice & Mock Tests",
    description:
      "Practice PTE Academic free with a real-time AI tutor. Speaking feedback, writing coaching, full mock tests, and PR-score pathways for Nepali and Indian students.",
    images: [
      {
        url: "/og-image.png",          // create a 1200×630 branded image
        width: 1200,
        height: 630,
        alt: "Agentic PTE – AI-native PTE practice platform",
      },
    ],
    locale: "en_US",
  },

  // ─── Twitter / X card ────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "Agentic PTE – Free AI PTE Practice & Mock Tests",
    description:
      "Practice PTE Academic free with a real-time AI tutor. Speaking feedback, writing coaching, and full mock tests.",
    images: ["/og-image.png"],
    // creator: "@agenticpte",   // add when you have a Twitter account
  },

  // ─── Robots ──────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ─── Verification (add tokens from Google Search Console, Bing) ──────────
  // verification: {
  //   google: "YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN",
  //   other: { "msvalidate.01": "YOUR_BING_TOKEN" },
  // },

  // ─── App / PWA metadata ──────────────────────────────────────────────────
  applicationName: "Agentic PTE",
  category: "education",
  creator: "Agentic PTE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        {/* Site-wide structured data — Organization + WebSite schema */}
        <OrganizationSchema />
      </head>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
