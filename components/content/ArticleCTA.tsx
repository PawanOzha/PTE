import Link from "next/link";

type ArticleCTAProps = {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function ArticleCTA({
  title = "Practice what you just learned — free",
  description = "Agentic PTE gives you AI speaking feedback, writing coaching, and full mock tests. Start your free session in 60 seconds.",
  ctaLabel = "Start free session →",
  ctaHref = "/#cta",
}: ArticleCTAProps) {
  return (
    <div className="relative my-12 overflow-hidden rounded-3xl bg-surface-dark p-8 text-white">
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-accent/20 blur-[60px]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />

      <div className="relative">
        <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" aria-hidden />
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
            Try it free
          </span>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-white/60">{description}</p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={ctaHref}
            className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-white shadow-[0_8px_24px_rgba(207,82,54,0.35)] transition hover:bg-accent/90 active:scale-[0.98]"
          >
            {ctaLabel}
          </Link>
          <span className="text-xs text-white/40">No credit card required</span>
        </div>
      </div>
    </div>
  );
}
