import React from "react";
import { highlightsData, highlightsSectionMeta } from "@/data/highlights";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

export function Highlights() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="py-24 sm:py-28 lg:py-36 border-b border-hairline bg-charcoal"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={highlightsSectionMeta.eyebrow}
          heading={highlightsSectionMeta.heading}
          description={highlightsSectionMeta.supportingText}
          align="split"
        />

        <div id="highlights-heading" className="sr-only">
          {highlightsSectionMeta.heading}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlightsData.map((item, index) => (
            <ScrollReveal key={item.id} delayMs={index * 65} className="h-full">
              <article className="group flex h-full flex-col justify-between border border-hairline bg-card p-7 transition-colors duration-300 hover:border-silver/50 hover:bg-elevated">
                <div>
                  <div className="flex items-center justify-between border-b border-hairline pb-4">
                    <span className="font-display text-xs font-medium text-muted">
                      {item.index}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-eyebrow text-muted transition-colors group-hover:text-silver">
                      {item.domain}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-silver">
                    {item.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-8 h-px w-8 bg-hairline transition-all duration-300 group-hover:w-16 group-hover:bg-ink"
                />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
