import React from "react";
import { profileData } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-obsidian py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-hairline">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-hairline bg-charcoal font-display text-xs font-semibold tracking-[0.14em] text-ink">
                {profileData.monogram}
              </span>
              <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink">
                SURAJ VERMA
              </span>
            </div>
            <p className="text-sm text-silver">{profileData.identity}</p>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              &ldquo;{profileData.footer.tagline}&rdquo;
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col md:items-end justify-between gap-6">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {profileData.footer.navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="text-xs font-medium tracking-wide text-silver transition-colors hover:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={profileData.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-ink transition-opacity hover:opacity-80"
                  >
                    <span>LinkedIn</span>
                    <svg
                      width="10"
                      height="10"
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
                </li>
              </ul>
            </nav>

            <p className="text-xs text-muted">{profileData.location}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-muted">
          <p>
            &copy; {currentYear} {profileData.fullName}. All rights reserved.
          </p>
          <p>Business Operations &amp; Business Intelligence Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
