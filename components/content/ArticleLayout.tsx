import type { ReactNode } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export type Breadcrumb  = { label: string; href: string };
export type TocItem     = { id: string; label: string; depth?: 2 | 3 };
export type RelatedArticle = { title: string; href: string; description: string };

type ArticleLayoutProps = {
  children: ReactNode;
  breadcrumbs: Breadcrumb[];
  eyebrow?: string;
  title: string;
  description: string;
  lastUpdated?: string;
  readTime?: string;
  toc?: TocItem[];
  relatedArticles?: RelatedArticle[];
};

function ChevronRight() {
  return (
    <svg aria-hidden className="h-3 w-3 text-muted-soft" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function ArticleLayout({
  children,
  breadcrumbs,
  eyebrow,
  title,
  description,
  lastUpdated,
  readTime,
  toc,
  relatedArticles,
}: ArticleLayoutProps) {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-background">
        {/* ── Breadcrumb bar ─────────────────────────────────────────────── */}
        <div className="border-b border-border bg-surface-muted">
          <div className="site-shell py-3">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
                {breadcrumbs.map((crumb, i) => (
                  <li key={crumb.href} className="flex items-center gap-2">
                    {i > 0 && <ChevronRight />}
                    {i === breadcrumbs.length - 1 ? (
                      <span className="text-foreground/70 line-clamp-1">{crumb.label}</span>
                    ) : (
                      <Link href={crumb.href} className="transition-colors hover:text-foreground">
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>

        {/* ── Article header ─────────────────────────────────────────────── */}
        <div className="border-b border-border bg-surface py-16 md:py-20">
          <div className="site-shell max-w-4xl">
            {eyebrow && (
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/6 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  {eyebrow}
                </span>
              </div>
            )}
            <h1 className="mt-2 text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.03em] md:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-soft">
              {lastUpdated && <time>{lastUpdated}</time>}
              {lastUpdated && readTime && <span aria-hidden>·</span>}
              {readTime && <span>{readTime} read</span>}
              <span aria-hidden>·</span>
              <Link href="/#cta" className="font-medium text-accent transition hover:text-accent-soft">
                Try Agentic PTE free →
              </Link>
            </div>
          </div>
        </div>

        {/* ── Main content area ──────────────────────────────────────────── */}
        <div className="site-shell py-16 md:py-20">
          <div
            className={
              toc && toc.length > 0
                ? "grid gap-16 lg:grid-cols-[1fr_260px]"
                : "max-w-3xl"
            }
          >
            {/* Article body */}
            <article className="article-body min-w-0">{children}</article>

            {/* Sticky TOC sidebar */}
            {toc && toc.length > 0 && (
              <aside className="hidden lg:block">
                <div className="sticky top-[calc(var(--nav-height)+2rem)] space-y-8">
                  <div>
                    <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-soft">
                      On this page
                    </p>
                    <nav>
                      <ol className="space-y-2.5 border-l border-border pl-4">
                        {toc.map((item) => (
                          <li key={item.id} className={item.depth === 3 ? "pl-3" : ""}>
                            <a
                              href={`#${item.id}`}
                              className="text-sm leading-6 text-muted transition-colors hover:text-foreground"
                            >
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>
                  </div>

                  {/* Sidebar CTA */}
                  <div className="rounded-2xl border border-accent/20 bg-accent/5 p-5">
                    <p className="text-sm font-semibold">Ready to practice?</p>
                    <p className="mt-1.5 text-xs leading-5 text-muted">
                      AI feedback, mock tests, personal plan — start free.
                    </p>
                    <Link
                      href="/#cta"
                      className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-full bg-accent text-sm font-medium text-white transition hover:bg-accent/90"
                    >
                      Start free →
                    </Link>
                  </div>
                </div>
              </aside>
            )}
          </div>

          {/* Related articles */}
          {relatedArticles && relatedArticles.length > 0 && (
            <div className="mt-16 border-t border-border pt-12">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted-soft">
                Related guides
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((article) => (
                  <Link
                    key={article.href}
                    href={article.href}
                    className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:border-accent/30 hover:bg-accent/[0.03] hover:shadow-[0_8px_24px_rgba(42,36,32,0.08)]"
                  >
                    <p className="font-medium leading-6 transition-colors group-hover:text-accent">
                      {article.title}
                    </p>
                    <p className="mt-1.5 text-sm text-muted">{article.description}</p>
                    <p className="mt-3 text-sm font-medium text-accent">
                      Read guide →
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
