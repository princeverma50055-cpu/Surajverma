import React from "react";
import { profileData } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";
import { EditorialImage } from "./EditorialImage";
import { ScrollReveal } from "./ScrollReveal";

export function About() {
  const { about, images, monogram } = profileData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-28 lg:py-36 border-b border-hairline bg-charcoal"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={about.eyebrow}
          heading={about.heading}
          description={profileData.hero.brandPositioning}
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <ScrollReveal delayMs={80}>
              <EditorialImage
                src={images.about.src}
                alt={images.about.alt}
                caption={images.about.caption}
                fallbackLabel={images.about.fallbackLabel}
                monogram={monogram}
                aspectClassName="aspect-[4/5]"
              />
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <ScrollReveal delayMs={140}>
              <div id="about-heading" className="sr-only">
                {about.heading}
              </div>
              <div className="space-y-6 text-base sm:text-[1.0625rem] leading-[1.78] text-silver">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0 ? "text-ink/95 text-lg sm:text-xl leading-relaxed" : ""
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={220} className="mt-12 pt-10 border-t border-hairline">
              <p className="text-[11px] font-medium uppercase tracking-eyebrow text-muted mb-6">
                Core Professional Themes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {about.themes.map((theme, index) => {
                  const numberLabel = "0" + String(index + 1);
                  return (
                    <div
                      key={theme}
                      className="flex items-center gap-4 border border-hairline bg-card px-4 py-3.5 transition-colors hover:border-silver/50"
                    >
                      <span className="font-display text-[11px] font-medium text-muted">
                        {numberLabel}
                      </span>
                      <span className="text-sm font-medium text-ink">
                        {theme}
                      </span>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
