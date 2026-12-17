"use client";

import React, { useEffect } from "react";
import type { NavigationItem } from "@/data/profile";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavigationItem[];
  activeSection: string;
  linkedinUrl: string;
  fullName: string;
  identity: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  items,
  activeSection,
  linkedinUrl,
  fullName,
  identity,
}: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 md:hidden"
    >
      <div
        className="fixed inset-0 bg-obsidian/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-hairline bg-charcoal p-6">
        <div>
          <div className="flex items-center justify-between border-b border-hairline pb-5">
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.14em] text-ink">
                SURAJ VERMA
              </p>
              <p className="mt-0.5 text-[11px] text-muted">{identity}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-hairline text-silver transition-colors hover:border-ink hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 3L13 13M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Primary mobile navigation" className="mt-8">
            <ul className="space-y-1">
              {items.map((item, idx) => {
                const isActive = activeSection === item.id;
                const indexLabel = idx < 9 ? "0" + String(idx + 1) : String(idx + 1);

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className={[
                        "flex items-center justify-between border-b border-hairline/60 py-3.5 text-sm transition-colors",
                        isActive
                          ? "text-ink font-medium"
                          : "text-silver hover:text-ink",
                      ].join(" ")}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-display text-[11px] text-muted">
                          {indexLabel}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isActive ? (
                        <span
                          className="h-1.5 w-1.5 bg-ink"
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="border-t border-hairline pt-6">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 border border-ink bg-ink px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-highlight"
          >
            <span>LinkedIn Profile</span>
            <svg
              width="12"
              height="12"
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
          <p className="mt-4 text-[11px] text-muted">{fullName}</p>
        </div>
      </div>
    </div>
  );
}
