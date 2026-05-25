"use client";

import Image from "next/image";
import { useState } from "react";

type ImageSlotProps = {
  src: string;
  alt: string;
  label: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function ImageSlot({
  src,
  alt,
  label,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ImageSlotProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[linear-gradient(135deg,#2a2420_0%,#3d2f28_45%,#2a2420_100%)] ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(207,82,54,0.2),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(227,226,222,0.08),transparent_35%)]"
      />

      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}

      {!loaded || failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">
            Image slot
          </div>
          <p className="max-w-[18rem] text-sm leading-relaxed text-white/55">
            {label}
          </p>
          <p className="font-mono text-[11px] text-white/35">{src}</p>
        </div>
      ) : null}
    </div>
  );
}
