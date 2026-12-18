"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface StickerTileProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  animated?: boolean;
  priority?: boolean;
  eager?: boolean;
  float?: {
    y: number;
    duration: number;
    delay: number;
  };
  shadow?: "hero" | "none";
  badge?: string;
  ariaHidden?: boolean;
}

/**
 * Sharp, borderless, zero-radius WhatsApp sticker tile with tactile GSAP hover/press
 * pop physics and optional organic idle float (Hero stage).
 */
export function StickerTile({
  src,
  alt,
  className = "",
  sizes = "192px",
  animated = false,
  priority = false,
  eager = false,
  float,
  shadow = "none",
  badge,
  ariaHidden = false,
}: StickerTileProps) {
  const tileRef = useRef<HTMLDivElement | null>(null);
  const floatTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const el = tileRef.current;
    if (!el || !float) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      floatTweenRef.current = gsap.to(el, {
        y: float.y,
        duration: float.duration,
        delay: float.delay,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, el);

    return () => {
      floatTweenRef.current = null;
      ctx.revert();
    };
  }, [float]);

  const handleEnter = () => {
    const el = tileRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    floatTweenRef.current?.pause();
    gsap.to(el, {
      scale: 1.07,
      y: -5,
      duration: 0.28,
      ease: "back.out(2.2)",
      overwrite: "auto",
    });
  };

  const handleLeave = () => {
    const el = tileRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.to(el, {
      scale: 1,
      y: 0,
      duration: 0.34,
      ease: "power3.out",
      overwrite: "auto",
      onComplete: () => {
        floatTweenRef.current?.resume();
      },
    });
  };

  const handleDown = () => {
    const el = tileRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.to(el, {
      scale: 0.96,
      duration: 0.12,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleUp = () => {
    const el = tileRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.to(el, {
      scale: 1.05,
      duration: 0.2,
      ease: "back.out(2)",
      overwrite: "auto",
    });
  };

  return (
    <div
      ref={tileRef}
      aria-hidden={ariaHidden}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      className={`group relative overflow-hidden rounded-none border-0 will-change-transform ${
        shadow === "hero" ? "shadow-[0_14px_28px_rgba(10,10,12,0.18)]" : ""
      } ${className}`}
    >
      <Image
        src={src}
        alt={ariaHidden ? "" : alt}
        fill
        priority={priority}
        loading={priority ? undefined : eager ? "eager" : undefined}
        sizes={sizes}
        unoptimized={animated}
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
      {badge && (
        <span className="pointer-events-none absolute top-2 left-2 bg-[#1E5BFF] px-1.5 py-0.5 font-sans text-[10px] font-bold tracking-wide text-white">
          {badge}
        </span>
      )}
    </div>
  );
}
