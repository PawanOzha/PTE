import type { ReactNode } from "react";

type SectionTone = "default" | "muted" | "dark" | "transparent";
type SectionSize = "default" | "compact" | "tight";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: SectionTone;
  size?: SectionSize;
  bordered?: boolean;
};

const toneClasses: Record<SectionTone, string> = {
  default: "bg-background text-foreground",
  muted: "bg-surface-muted text-foreground",
  dark: "bg-surface-dark text-white",
  transparent: "bg-transparent",
};

const sizeClasses: Record<SectionSize, string> = {
  default: "py-24 md:py-32",
  compact: "py-20 md:py-24",
  tight: "py-16 md:py-20",
};

export function Section({
  id,
  children,
  className = "",
  innerClassName = "",
  tone = "default",
  size = "default",
  bordered = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${toneClasses[tone]} ${sizeClasses[size]} ${
        bordered ? "border-y border-border" : ""
      } ${className}`}
    >
      <div className={`site-shell ${innerClassName}`}>{children}</div>
    </section>
  );
}
