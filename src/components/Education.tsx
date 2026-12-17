import React from "react";
import { educationData, educationSectionMeta } from "@/data/education";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

export function Education() {
  const visibleEntries = educationData.filter(
    (entry) => entry.includeInPublicView
  );

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-24 sm:py-28 lg:py-36 border-b border-hairline bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={educationSectionMeta.eyebrow}
          heading={educationSectionMeta.heading}
          description="Commerce and business analytics academic records aligned with commercial management and data-oriented operations."
          align="split"
        />

        <div id="education-heading" className="sr-only">
          {educationSectionMeta.heading}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleEntries.map((entry, index) => {
            const indexLabel = "0" + String(index + 1);

            return (
              <ScrollReveal
                key={entry.id}
                delayMs={index * 70}
                className="h-full"
              >
                <article className="flex h-full flex-col justify-between border border-hairline bg-card p-6 sm:p-8 transition-colors duration-300 hover:border-silver/45">
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                      <span className="font-display text-xs font-medium text-muted">
                        {indexLabel}
                      </span>
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-silver">
                          {entry.dateOrStatus}
                        </span>
                        {entry.verificationStatus === "needs_verification" ? (
                          <span className="border border-hairline bg-charcoal px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                            Verify Record
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-xl sm:text-2xl font-medium tracking-tight text-ink">
                      {entry.institution}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base font-medium text-highlight">
                      {entry.qualification}
                    </p>

                    {entry.specialization ? (
                      <p className="mt-1.5 text-sm text-silver leading-relaxed">
                        Specialization: {entry.specialization}
                      </p>
                    ) : null}
                  </div>

                  {entry.verificationNote ? (
                    <p className="mt-6 border-t border-hairline/70 pt-4 text-xs leading-relaxed text-muted">
                      {entry.verificationNote}
                    </p>
                  ) : null}
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delayMs={240} className="mt-8">
          <div className="border border-hairline bg-charcoal px-5 py-4">
            <p className="text-xs leading-relaxed text-muted">
              {educationSectionMeta.verificationDisclaimer}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
