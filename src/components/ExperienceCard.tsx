"use client";

import React, { useState } from "react";
import type { ExperienceRole } from "@/data/experience";

interface ExperienceCardProps {
  role: ExperienceRole;
  defaultExpanded?: boolean;
}

export function ExperienceCard({
  role,
  defaultExpanded = false,
}: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const panelId = "role-panel-" + role.id;

  return (
    <article
      className={[
        "relative border transition-colors duration-300",
        role.isCurrent
          ? "border-silver/45 bg-elevated"
          : "border-hairline bg-card hover:border-silver/35",
      ].join(" ")}
    >
      <div className="p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              {role.isCurrent ? (
                <span className="inline-flex items-center gap-1.5 border border-ink/40 bg-ink px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-eyebrow text-obsidian">
                  <span className="h-1.5 w-1.5 bg-obsidian" aria-hidden="true" />
                  Current Role
                </span>
              ) : null}

              {role.verification?.flagged ? (
                <span className="inline-flex items-center border border-hairline bg-charcoal px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-silver">
                  Record Overlap — Verify
                </span>
              ) : null}
            </div>

            <h4 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-ink">
              {role.designation}
            </h4>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="text-silver font-medium">{role.dateRange}</span>
              {role.employmentType ? (
                <>
                  <span aria-hidden="true">•</span>
                  <span>{role.employmentType}</span>
                </>
              ) : null}
              {role.location ? (
                <>
                  <span aria-hidden="true">•</span>
                  <span>{role.location}</span>
                </>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className="inline-flex shrink-0 items-center gap-2 self-start border border-hairline bg-charcoal px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-silver transition-colors hover:border-ink hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>{isExpanded ? "Hide Details" : "View Details"}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
              className={[
                "transition-transform duration-300",
                isExpanded ? "rotate-180" : "rotate-0",
              ].join(" ")}
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-silver">
          {role.description}
        </p>

        {role.verification?.flagged ? (
          <p className="mt-4 border-l-2 border-hairline pl-3.5 text-xs leading-relaxed text-muted">
            Verification note: {role.verification.note}
          </p>
        ) : null}

        <div
          id={panelId}
          hidden={!isExpanded}
          className="mt-6 border-t border-hairline pt-6"
        >
          <div>
            <p className="text-[10px] font-medium uppercase tracking-eyebrow text-muted mb-3.5">
              Key Responsibilities
            </p>
            <ul className="space-y-2.5">
              {role.responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-relaxed text-silver"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 bg-silver"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {role.skills.length > 0 ? (
            <div className="mt-6 pt-5 border-t border-hairline/70">
              <p className="text-[10px] font-medium uppercase tracking-eyebrow text-muted mb-3">
                Applied Capabilities
              </p>
              <div className="flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-hairline bg-charcoal px-2.5 py-1 text-[11px] text-silver"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
