"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Fixed top scroll-progress loading bar positioned above the header.
 * Expands smoothly when scrolling down and retracts smoothly when scrolling back up,
 * using GPU-composited scaleX via GSAP quickTo and adapting color over dark sections.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const barEl = barRef.current;
    if (!barEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const setScaleX = prefersReduced
      ? (value: number) => gsap.set(barEl, { scaleX: value })
      : gsap.quickTo(barEl, "scaleX", {
          duration: 0.14,
          ease: "power2.out",
        });

    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
      const ratio =
        maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;

      setScaleX(ratio);

      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-header-theme="dark"]'
      );
      let isDark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 4 && rect.bottom >= 4) {
          isDark = true;
        }
      });
      setOverDark(isDark);
    };

    gsap.set(barEl, { scaleX: 0, transformOrigin: "left center" });
    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    const resizeObserver = new ResizeObserver(() => {
      updateProgress();
    });
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] w-full bg-transparent"
    >
      <div
        ref={barRef}
        className={`h-full w-full origin-left will-change-transform transition-colors duration-200 ${
          overDark ? "bg-[#C8F900]" : "bg-[#16A34A]"
        }`}
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
