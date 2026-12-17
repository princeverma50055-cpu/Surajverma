"use client";

import React, { useState } from "react";
import { skillCategories, skillsSectionMeta } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";
import { SkillCard } from "./SkillCard";

export function Skills() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    skillCategories[0].id
  );

  const activeCategory =
    skillCategories.find((cat) => cat.id === activeCategoryId) ??
    skillCategories[0];

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="py-24 sm:py-28 lg:py-36 border-b border-hairline bg-charcoal"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={skillsSectionMeta.eyebrow}
          heading={skillsSectionMeta.heading}
          description={skillsSectionMeta.supportingText}
          align="split"
        />

        <div id="expertise-heading" className="sr-only">
          {skillsSectionMeta.heading}
        </div>

        <ScrollReveal>
          <div
            role="tablist"
            aria-label="Expertise categories"
            className="flex flex-wrap gap-2.5 pb-8 border-b border-hairline"
          >
            {skillCategories.map((category) => {
              const isSelected = category.id === activeCategory.id;

              return (
                <button
                  key={category.id}
                  id={"tab-" + category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={"panel-" + category.id}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={[
                    "inline-flex items-center gap-2.5 border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                    isSelected
                      ? "border-ink bg-ink text-obsidian"
                      : "border-hairline bg-card text-silver hover:border-silver/60 hover:text-ink",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "font-display text-[10px]",
                      isSelected ? "text-obsidian/70" : "text-muted",
                    ].join(" ")}
                  >
                    {category.code}
                  </span>
                  <span>{category.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div
          id={"panel-" + activeCategory.id}
          role="tabpanel"
          aria-labelledby={"tab-" + activeCategory.id}
          className="mt-10"
        >
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-eyebrow text-muted">
                Category {activeCategory.code}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                {activeCategory.title}
              </h3>
            </div>
            <p className="text-sm text-silver max-w-xl leading-relaxed">
              {activeCategory.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCategory.skills.map((skill, index) => (
              <SkillCard key={skill.id} skill={skill} index={index} />
            ))}
          </div>

          <p className="mt-8 text-xs text-muted">
            Select any capability above to expand its operational context.
            Groupings reflect confirmed professional responsibilities rather than
            additional certifications.
          </p>
        </div>
      </div>
    </section>
  );
}
