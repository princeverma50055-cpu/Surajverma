import React from "react";
import { approachSectionMeta, approachStages } from "@/data/highlights";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

export function ProfessionalApproach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="py-24 sm:py-28 lg:py-36 border-b border-hairline bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={approachSectionMeta.eyebrow}
          heading={approachSectionMeta.heading}
          description={approachSectionMeta.supportingText}
          align="split"
        />

        <div id="approach-heading" className="sr-only">
          {approachSectionMeta.heading}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline">
          {approachStages.map((stage, index) => (
            <ScrollReveal
              key={stage.id}
              delayMs={index * 80}
              className="border-r border-b border-hairline bg-card/60 p-7 sm:p-8 transition-colors duration-300 hover:bg-elevated"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl sm:text-4xl font-light tracking-editorial text-muted">
                  {stage.step}
                </span>
                <span className="text-[10px] uppercase tracking-eyebrow text-muted">
                  Stage
                </span>
              </div>

              <h3 className="mt-10 font-display text-xl font-medium tracking-tight text-ink">
                {stage.title}
              </h3>

              <p className="mt-3.5 text-sm leading-relaxed text-silver">
                {stage.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
