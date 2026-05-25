import { trustItems } from "@/lib/landing-data";

function CheckIcon() {
  return (
    <svg
      aria-hidden
      className="h-3.5 w-3.5 shrink-0 text-accent-soft"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function Separator() {
  return (
    <span
      aria-hidden
      className="mx-2 h-3.5 w-px shrink-0 rounded-full bg-white/18"
    />
  );
}

export function TrustMarquee() {
  /* Duplicate the array 3× so the marquee always has enough items to fill any screen */
  const items = [...trustItems, ...trustItems, ...trustItems];

  return (
    <section
      aria-label="Platform highlights"
      className="border-y border-white/8 bg-surface-elevated py-4 text-white overflow-hidden"
    >
      <div className="relative overflow-hidden">
        {/* Fade masks on both edges */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface-elevated to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface-elevated to-transparent"
        />

        <div className="animate-marquee flex w-max items-center gap-0 px-4">
          {items.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center whitespace-nowrap"
            >
              <div className="flex items-center gap-2 px-5">
                <CheckIcon />
                <span className="text-[13px] font-medium tracking-[-0.01em] text-white/70">
                  {item}
                </span>
              </div>
              <Separator />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
