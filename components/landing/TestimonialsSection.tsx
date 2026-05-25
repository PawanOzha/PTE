import { testimonials } from "@/lib/landing-data";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          aria-hidden
          className="h-3.5 w-3.5 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <Section
      tone="dark"
      className="relative overflow-hidden"
      innerClassName="relative"
    >
      {/* Background radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(207,82,54,0.2),transparent_35%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_100%,rgba(207,82,54,0.1),transparent_30%)]"
      />

      <Reveal>
        <SectionHeading
          eyebrow="Students say"
          title="Real scores from real students — not marketing copy"
          dark
        />
      </Reveal>

      {/* Social proof summary bar */}
      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <StarRating />
            <span className="text-sm text-white/55">4.9 average rating</span>
          </div>
          <div className="h-4 w-px bg-white/15" aria-hidden />
          <span className="text-sm text-white/55">
            <strong className="text-white">2,400+</strong> students enrolled
          </span>
          <div className="h-4 w-px bg-white/15" aria-hidden />
          <span className="text-sm text-white/55">
            <strong className="text-white">89%</strong> hit their target score
          </span>
        </div>
      </Reveal>

      <Stagger className="relative mt-12 grid gap-6 lg:grid-cols-3" stagger={0.1}>
        {testimonials.map((item) => (
          <StaggerItem key={item.name}>
            <article className="group flex h-full flex-col rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:border-accent/25 hover:bg-white/[0.07]">

              {/* Stars */}
              <StarRating />

              {/* Large decorative quote mark */}
              <div
                aria-hidden
                className="mt-5 font-display text-6xl leading-none text-accent/30 select-none"
              >
                &ldquo;
              </div>

              {/* Quote */}
              <p className="mt-1 flex-1 text-base leading-8 text-white/80">
                {item.quote}
              </p>

              {/* Author */}
              <div className="mt-7 flex items-center gap-4 border-t border-white/8 pt-6">
                <ImageSlot
                  src={item.image}
                  alt={item.name}
                  label={`Portrait — ${item.name}`}
                  className="h-12 w-12 shrink-0 rounded-full"
                  sizes="48px"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-white/45">{item.role}</p>
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
