"use client";

import React, { useState } from "react";

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  fallbackLabel: string;
  monogram?: string;
  aspectClassName?: string;
  priority?: boolean;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  fallbackLabel,
  monogram = "SV",
  aspectClassName = "aspect-[4/5]",
  priority = false,
  className = "",
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <figure className={["group relative w-full", className].filter(Boolean).join(" ")}>
      <div
        className={[
          "relative w-full overflow-hidden border border-hairline bg-card",
          aspectClassName,
        ].join(" ")}
      >
        {!hasError ? (
          <>
            <img
              src={src}
              alt={alt}
              loading={priority ? "eager" : "lazy"}
              decoding={priority ? "sync" : "async"}
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className={[
                "h-full w-full object-cover object-center grayscale contrast-[1.06] transition-[opacity,transform,filter] duration-1000 ease-editorial",
                "group-hover:scale-[1.02] group-hover:grayscale-0",
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]",
              ].join(" ")}
            />
            {!isLoaded ? (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-charcoal animate-pulse"
              />
            ) : null}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent"
            />
          </>
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="relative flex h-full w-full flex-col justify-between bg-charcoal p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            <div className="relative z-10 flex items-center justify-between border-b border-hairline pb-4">
              <span className="text-[10px] font-medium uppercase tracking-eyebrow text-muted">
                {fallbackLabel}
              </span>
              <span className="h-2 w-2 bg-highlight/80" aria-hidden="true" />
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8 text-center">
              <div className="flex h-24 w-24 items-center justify-center border border-hairline bg-obsidian">
                <span className="font-display text-3xl font-medium tracking-[0.16em] text-ink">
                  {monogram}
                </span>
              </div>
              <p className="mt-5 font-display text-xs uppercase tracking-eyebrow text-silver">
                Suraj Verma
              </p>
              <p className="mt-2 max-w-[220px] text-[11px] leading-relaxed text-muted">
                Portrait asset configured at {src}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-hairline pt-4 text-[10px] uppercase tracking-eyebrow text-muted">
              <span>Business Operations</span>
              <span>MIS &amp; BI</span>
            </div>
          </div>
        )}
      </div>

      {caption ? (
        <figcaption className="mt-3 flex items-center justify-between gap-4 text-[11px] tracking-wide text-muted">
          <span>{caption}</span>
          <span className="hidden sm:inline-block h-px flex-1 bg-hairline max-w-[64px]" />
        </figcaption>
      ) : null}
    </figure>
  );
}
