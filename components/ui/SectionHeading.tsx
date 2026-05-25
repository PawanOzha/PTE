type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = dark ? "text-white" : "text-foreground";
  const descColor = dark ? "text-white/60" : "text-muted";

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {/* Eyebrow pill — more visually distinct than plain uppercase text */}
      <div
        className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 ${
          dark
            ? "border-white/15 bg-white/8 text-accent-soft"
            : "border-accent/20 bg-accent/6 text-accent"
        }`}
      >
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80"
          aria-hidden
        />
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
          {eyebrow}
        </span>
      </div>

      <h2
        className={`text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[3.35rem] ${titleColor}`}
      >
        {title}
      </h2>

      {description ? (
        <p className={`mt-5 max-w-2xl text-lg leading-8 ${descColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
