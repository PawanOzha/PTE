import Link from "next/link";
import { footerLinks, siteConfig } from "@/lib/landing-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted py-16">
      <div className="site-shell">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr_0.9fr_0.7fr]">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-sm font-semibold text-white shadow-[0_6px_20px_rgba(207,82,54,0.25)]">
                AP
              </span>
              <div>
                <p className="font-semibold">{siteConfig.name}</p>
                <p className="text-sm text-muted">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
              AI-native PTE preparation for students targeting Australian PR, UK visas, and
              university admission — real-time coaching, not passive content.
            </p>
            <p className="mt-4 text-sm text-muted">
              Built for Nepal &amp; India.{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-accent underline underline-offset-4 transition hover:text-accent-soft"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          {/* Product */}
          <div>
            <p className="text-sm font-semibold">Product</p>
            <ul className="mt-4 space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides — creates crawlable internal links for SEO */}
          <div>
            <p className="text-sm font-semibold">Free Guides</p>
            <ul className="mt-4 space-y-3">
              {footerLinks.guides.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-sm font-semibold">Company</p>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-soft md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Built for Pearson PTE Academic preparation · Nepal &amp; India</p>
        </div>
      </div>
    </footer>
  );
}
