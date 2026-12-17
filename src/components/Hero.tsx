import React from "react";
import { profileData } from "@/data/profile";
import { EditorialImage } from "./EditorialImage";
import { ScrollReveal } from "./ScrollReveal";

export function Hero() {
  const { hero, images, linkedinUrl, resumeUrl, location, currentCompany } =
    profileData;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36 pb-12 border-b border-hairline bg-obsidian overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <ScrollReveal delayMs={40}>
              <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-eyebrow text-silver">
                <span className="h-px w-6 bg-hairline" aria-hidden="true" />
                <span>{hero.eyebrow}</span>
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={120}>
              <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-[4.75rem] font-medium tracking-editorial text-ink leading-[1.02]">
                {hero.heading}
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={190}>
              <p className="mt-4 font-display text-lg sm:text-xl text-highlight font-normal tracking-tight">
                {hero.designation}
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={260}>
              <p className="mt-7 font-display text-2xl sm:text-3xl text-ink/95 leading-[1.24] tracking-tight max-w-2xl">
                {hero.statement}
              </p>
              <p className="mt-5 text-sm sm:text-base text-silver leading-relaxed max-w-xl">
                {hero.supportingParagraph}
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={340} className="mt-9 w-full">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center gap-2.5 border border-ink bg-ink px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-highlight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>Explore My Experience</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 2V10M6 10L2.5 6.5M6 10L9.5 6.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="square"
                    />
                  </svg>
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 border border-hairline bg-card px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>View Professional Profile</span>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="square"
                    />
                  </svg>
                </a>

                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    download
                    className="inline-flex items-center justify-center gap-2 border border-hairline px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-silver transition-colors hover:border-ink hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <span>Download Resume</span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 2V8M6 8L3.5 5.5M6 8L8.5 5.5M2 10.5H10"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="square"
                      />
                    </svg>
                  </a>
                ) : null}
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={420} className="mt-12 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-hairline pt-6 max-w-xl">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-eyebrow text-muted">
                    Current Organization
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    {currentCompany}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-eyebrow text-muted">
                    Location
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    {location}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal delayMs={220}>
              <div className="mx-auto max-w-md lg:max-w-none">
                <EditorialImage
                  src={images.hero.src}
                  alt={images.hero.alt}
                  caption={images.hero.caption}
                  fallbackLabel={images.hero.fallbackLabel}
                  monogram={profileData.monogram}
                  aspectClassName="aspect-[4/5]"
                  priority={true}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-t border-hairline/70 pt-5">
          <p className="hidden md:block text-[11px] tracking-wide text-muted max-w-2xl truncate">
            {profileData.positioningLine}
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-eyebrow text-muted transition-colors hover:text-ink ml-auto"
          >
            <span>Scroll</span>
            <span
              aria-hidden="true"
              className="flex h-6 w-4 items-start justify-center border border-hairline p-1"
            >
              <span className="h-1.5 w-0.5 bg-silver animate-scroll-pulse" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
