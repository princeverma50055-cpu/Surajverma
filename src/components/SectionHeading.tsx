import React from "react";
import { ScrollReveal } from "./ScrollReveal";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: "left" | "split";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  if (align === "split") {
    return (
      <ScrollReveal
        className={[
          "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-hairline pb-10 mb-14",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium uppercase tracking-eyebrow text-muted mb-4">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-editorial text-ink leading-[1.12]">
            {heading}
          </h2>
        </div>
        {description ? (
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-silver leading-relaxed">
              {description}
            </p>
          </div>
        ) : null}
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal
      className={["max-w-3xl mb-14", className].filter(Boolean).join(" ")}
    >
      <p className="text-[11px] font-medium uppercase tracking-eyebrow text-muted mb-4">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-editorial text-ink leading-[1.12]">
        {heading}
      </h2>
      {description ? (
        <p className="mt-5 text-sm sm:text-base text-silver leading-relaxed max-w-2xl">
          {description}
        </p>
      ) : null}
    </ScrollReveal>
  );
}
