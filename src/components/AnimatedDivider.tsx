"use client";

import React, { useEffect, useRef, useState } from "react";

export function AnimatedDivider() {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = lineRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      className="relative h-px w-full overflow-hidden bg-hairline/40"
    >
      <div
        className={[
          "h-full w-full origin-left bg-silver/35 transition-transform duration-1000 ease-editorial",
          visible ? "scale-x-100" : "scale-x-0",
        ].join(" ")}
      />
    </div>
  );
}
