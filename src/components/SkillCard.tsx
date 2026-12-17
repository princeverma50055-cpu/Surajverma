"use client";

import React, { useState } from "react";
import type { SkillItem } from "@/data/skills";

interface SkillCardProps {
  skill: SkillItem;
  index: number;
}

export function SkillCard({ skill, index }: SkillCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = "skill-desc-" + skill.id;
  const numberLabel = index < 9 ? "0" + String(index + 1) : String(index + 1);

  return (
    <div
      className={[
        "group border transition-colors duration-300",
        isOpen
          ? "border-silver/50 bg-elevated"
          : "border-hairline bg-card hover:border-silver/40 hover:bg-elevated/60",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={detailsId}
        className="flex w-full items-center justify-between gap-4 p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="font-display text-[11px] font-medium text-muted shrink-0">
            {numberLabel}
          </span>
          <span className="font-display text-sm sm:text-base font-medium text-ink truncate">
            {skill.name}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="flex h-6 w-6 shrink-0 items-center justify-center border border-hairline text-silver transition-colors group-hover:border-silver/60 group-hover:text-ink"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className={[
              "transition-transform duration-300",
              isOpen ? "rotate-45" : "rotate-0",
            ].join(" ")}
          >
            <path
              d="M5 1V9M1 5H9"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="square"
            />
          </svg>
        </span>
      </button>

      <div id={detailsId} hidden={!isOpen} className="px-5 pb-5 pt-0">
        <div className="border-t border-hairline/80 pt-3.5">
          <p className="text-xs sm:text-sm leading-relaxed text-silver">
            {skill.description}
          </p>
        </div>
      </div>
    </div>
  );
}
