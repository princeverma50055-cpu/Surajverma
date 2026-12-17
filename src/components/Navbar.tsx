"use client";

import React, { useEffect, useState } from "react";
import { profileData } from "@/data/profile";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isChocolateTheme, setIsChocolateTheme] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("sv-portfolio-theme");
    if (savedTheme === "chocolate") {
      document.documentElement.setAttribute("data-theme", "chocolate");
      setIsChocolateTheme(true);
    }
  }, []);

  const toggleTheme = () => {
    setIsChocolateTheme((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.setAttribute("data-theme", "chocolate");
        window.localStorage.setItem("sv-portfolio-theme", "chocolate");
      } else {
        document.documentElement.removeAttribute("data-theme");
        window.localStorage.setItem("sv-portfolio-theme", "dark");
      }
      return next;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profileData.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0 && visibleEntries[0].target.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={[
          "fixed top-0 inset-x-0 z-40 transition-all duration-300",
          isScrolled
            ? "border-b border-hairline bg-obsidian/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="group flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            aria-label="Suraj Verma — Return to top"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-hairline bg-charcoal font-display text-xs font-semibold tracking-[0.14em] text-ink transition-colors group-hover:border-ink">
              {profileData.monogram}
            </span>
            <span className="hidden sm:inline font-display text-xs font-semibold uppercase tracking-[0.2em] text-ink">
              SURAJ VERMA
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {profileData.navigation.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={[
                    "relative px-3 py-2 text-xs font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                    isActive ? "text-ink" : "text-silver hover:text-ink",
                  ].join(" ")}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute bottom-0 left-3 right-3 h-px bg-ink transition-transform duration-300 origin-left",
                      isActive ? "scale-x-100" : "scale-x-0",
                    ].join(" ")}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 border border-hairline bg-charcoal px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isChocolateTheme}
              aria-label={
                isChocolateTheme
                  ? "Switch back to dark monochrome theme"
                  : "Switch to white and chocolate theme"
              }
              title={
                isChocolateTheme
                  ? "Switch to Dark Theme"
                  : "Switch to White & Chocolate Theme"
              }
              className={[
                "flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                isChocolateTheme
                  ? "border-ink bg-ink text-obsidian shadow-sm"
                  : "border-hairline bg-charcoal text-ink hover:border-ink",
              ].join(" ")}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M12 2.5V5M12 19V21.5M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2.5 12H5M19 12H21.5M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-hairline bg-charcoal text-ink transition-colors hover:border-ink md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <svg
                width="18"
                height="14"
                viewBox="0 0 18 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1H17M1 7H17M5 13H17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={profileData.navigation}
        activeSection={activeSection}
        linkedinUrl={profileData.linkedinUrl}
        fullName={profileData.fullName}
        identity={profileData.identity}
      />
    </>
  );
}
