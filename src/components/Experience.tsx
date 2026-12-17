import React from "react";
import { experienceData } from "@/data/experience";
import { profileData } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";
import { EditorialImage } from "./EditorialImage";
import { ScrollReveal } from "./ScrollReveal";
import { ExperienceCard } from "./ExperienceCard";

export function Experience() {
  const { images, monogram } = profileData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 sm:py-28 lg:py-36 border-b border-hairline bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="CAREER TIMELINE"
          heading="Professional Experience."
          description="Operational, commercial, and retail analytics responsibilities across multi-store jewellery retail and mobile sales operations."
          align="split"
        />

        <div id="experience-heading" className="sr-only">
          Professional Experience
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-8 space-y-14">
            {experienceData.map((company, companyIndex) => {
              const companyNumber = "0" + String(companyIndex + 1);

              return (
                <ScrollReveal key={company.id} delayMs={companyIndex * 90}>
                  <div className="relative">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-5 mb-7">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-hairline bg-charcoal font-display text-xs font-semibold tracking-[0.14em] text-ink">
                          {company.companyMonogram}
                        </div>
                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-eyebrow text-muted">
                            Organization {companyNumber}
                          </p>
                          <h3 className="mt-1 font-display text-2xl sm:text-[1.75rem] font-medium tracking-tight text-ink">
                            {company.companyName}
                          </h3>
                        </div>
                      </div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-silver">
                        {company.companyTenure}
                      </p>
                    </div>

                    <div className="relative md:pl-8">
                      <div
                        aria-hidden="true"
                        className="hidden md:block absolute left-2 top-2 bottom-2 w-px bg-hairline"
                      />

                      <div className="space-y-5">
                        {company.roles.map((role, roleIndex) => (
                          <div key={role.id} className="relative">
                            <span
                              aria-hidden="true"
                              className={[
                                "hidden md:block absolute -left-[29px] top-8 h-2.5 w-2.5 border",
                                role.isCurrent
                                  ? "border-ink bg-ink"
                                  : "border-silver/60 bg-obsidian",
                              ].join(" ")}
                            />
                            <ExperienceCard
                              role={role}
                              defaultExpanded={
                                companyIndex === 0 && roleIndex === 0
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <ScrollReveal delayMs={160}>
              <EditorialImage
                src={images.professional.src}
                alt={images.professional.alt}
                caption={images.professional.caption}
                fallbackLabel={images.professional.fallbackLabel}
                monogram={monogram}
                aspectClassName="aspect-[4/5]"
              />
            </ScrollReveal>

            <ScrollReveal delayMs={220}>
              <div className="border border-hairline bg-card p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-eyebrow text-muted">
                    Verified Career Profile
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ink">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.25 6.25L4.75 8.75L9.75 3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="square"
                      />
                    </svg>
                    <span>Verified</span>
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-silver">
                  Spanning retail MIS reporting across 8 jewellery stores,
                  commercial operations, financial reconciliation, and sales
                  management.
                </p>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
