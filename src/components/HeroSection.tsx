"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { FaAndroid, FaApple } from "react-icons/fa6";
import { STICKO_LINKS } from "@/src/data/sticko";
import {
  VERIFIED_RELEASES_SNAPSHOT,
  type ReleaseStatsPayload,
} from "@/src/lib/releases";
import { StickerTile } from "@/src/components/motion/StickerTile";
import { WebGLStudioShader } from "@/src/components/motion/WebGLStudioShader";

const HERO_STICKERS = [
  {
    src: "/stickers/cat-wkwkwk.jpg",
    alt: "Stiker kucing Sticko 1:1",
    animated: false,
  },
  {
    src: "/stickers/anime-dipikir.jpg",
    alt: "Stiker anime Sticko 1:1",
    animated: false,
  },
  {
    src: "/stickers/kartun-peduli.png",
    alt: "Stiker kartun Sticko 1:1",
    animated: false,
  },
  {
    src: "/stickers/gif-cat-phone.gif",
    alt: "Stiker animasi GIF Sticko",
    animated: true,
  },
] as const;

const HERO_FORMAT_ROWS = [
  { name: "Stiker Statis", spec: "PNG · JPG · WebP 1:1" },
  { name: "Stiker Animasi", spec: "GIF → WebP ≤ 500 KB" },
  { name: "Stiker Audio", spec: "MP4 10s aplikasi / 30s Bot" },
  { name: "Stiker Brat", spec: "Teks 1:1 putih & hitam", isNew: true },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [downloadStats, setDownloadStats] = useState<
    Pick<
      ReleaseStatsPayload,
      "totalDownloads" | "nextMilestone" | "milestoneProgress"
    >
  >({
    totalDownloads: VERIFIED_RELEASES_SNAPSHOT.totalDownloads,
    nextMilestone: VERIFIED_RELEASES_SNAPSHOT.nextMilestone,
    milestoneProgress: VERIFIED_RELEASES_SNAPSHOT.milestoneProgress,
  });

  useEffect(() => {
    let active = true;

    const refreshDownloads = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/releases", { cache: "no-store" });
        if (!res.ok) return;
        const payload = (await res.json()) as ReleaseStatsPayload;
        if (active && typeof payload?.totalDownloads === "number") {
          setDownloadStats({
            totalDownloads: payload.totalDownloads,
            nextMilestone: payload.nextMilestone,
            milestoneProgress: payload.milestoneProgress,
          });
        }
      } catch {
        // Keep last verified count silently when offline
      }
    };

    void refreshDownloads();
    const intervalId = window.setInterval(() => {
      void refreshDownloads();
    }, 60_000);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void refreshDownloads();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(
        "[data-hero-enter]",
        {
          y: 16,
          opacity: 0,
          duration: 0.48,
          stagger: 0.06,
          clearProps: "transform,opacity",
        },
        0
      )
        .from(
          "[data-hero-stage]",
          {
            y: 22,
            opacity: 0,
            duration: 0.56,
            clearProps: "transform,opacity",
          },
          0.16
        )
        .from(
          "[data-hero-phone]",
          {
            y: 28,
            duration: 0.62,
            clearProps: "transform",
          },
          0.2
        )
        .from(
          "[data-hero-sticker]",
          {
            scale: 0.92,
            opacity: 0,
            duration: 0.36,
            stagger: 0.045,
            ease: "back.out(1.3)",
            clearProps: "transform,opacity",
          },
          0.28
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FFFFFF] pt-[92px] pb-10 sm:pt-[98px] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pt-[86px] lg:pb-8"
    >
      <WebGLStudioShader variant="hero-light" />

      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-6 md:px-10">
        {/* Centered Flagship Headline Stack */}
        <div className="mx-auto max-w-[780px] text-center">
          <h1
            id="hero-heading"
            data-hero-enter
            className="font-display text-[clamp(2.35rem,5vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.038em] text-[#09090B]"
          >
            Studio stiker WhatsApp
            <br />
            yang rapi untuk Android.
          </h1>

          <p
            data-hero-enter
            className="mx-auto mt-4 max-w-[56ch] text-base leading-[1.6] text-[#52525B] sm:text-[17px]"
          >
            Buat paket stiker statis, animasi GIF, audio MP4, dan teks Brat 1:1. Unduh
            paket kurasi developer lalu sinkronkan dalam satu ketuk ke WhatsApp.
          </p>

          {/* Centered Action Pair */}
          <div
            data-hero-enter
            className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row"
          >
            <a
              href={STICKO_LINKS.downloadAndroidApk}
              download="sticko-app-2.0.2.apk"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[7px] border border-[#09090B] bg-[#09090B] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#16A34A] hover:bg-[#16A34A] active:scale-[0.98] sm:w-auto"
            >
              <FaAndroid className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span>Download for Android</span>
            </a>

            <span
              aria-disabled="true"
              className="inline-flex min-h-[48px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-[7px] border border-[#E6E6E2] bg-white/90 px-5 text-sm font-semibold text-[#52525B] sm:w-auto"
            >
              <FaApple className="h-[16px] w-[16px] shrink-0 text-[#52525B]" aria-hidden="true" />
              <span>Download for iOS (Upcoming)</span>
            </span>
          </div>

          <p
            data-hero-enter
            aria-live="polite"
            className="mt-3 text-center text-[13px] font-semibold text-[#15803D] tabular-nums"
          >
            {downloadStats.totalDownloads.toLocaleString("id-ID")} kali diunduh ·{" "}
            {downloadStats.milestoneProgress}% menuju{" "}
            {downloadStats.nextMilestone.toLocaleString("id-ID")} unduhan
          </p>

          <p
            data-hero-enter
            className="mt-1.5 text-xs font-medium text-[#71717A]"
          >
            Gratis tanpa login · 4 format paket · 16 kategori bawaan · Backup ZIP lokal
          </p>
        </div>

        {/* Full-Width 3-Zone Architectural Product Showcase Stage */}
        <div
          data-hero-stage
          className="mt-6 grid grid-cols-1 overflow-hidden rounded-[7px] border border-[#E6E6E2] bg-[#F8F8F6] md:grid-cols-12 lg:mt-6 lg:h-[396px] lg:grid-cols-[296px_1fr_316px] xl:grid-cols-[316px_1fr_360px]"
        >
          {/* Left Zone: Real 2x2 Borderless Sticker Grid + 1-Tap Sync Status */}
          <div className="hidden flex-col justify-between border-r border-[#E6E6E2] p-5 md:col-span-5 md:flex lg:col-span-1">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#52525B]">
                <span>Paket kurasi developer</span>
                <span className="text-[#09090B]">1:1</span>
              </div>

              {/* 2x2 Sharp Borderless Stickers (strictly 0px radius, 0px border, zero badges over stickers) */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {HERO_STICKERS.map((sticker) => (
                  <div key={sticker.src} data-hero-sticker>
                    <StickerTile
                      src={sticker.src}
                      alt={sticker.alt}
                      sizes="132px"
                      priority
                      animated={sticker.animated}
                      className="aspect-square w-full"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E6E6E2] pt-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap text-[#09090B]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
                  aria-hidden="true"
                />
                Sinkron 1-ketuk
              </span>
              <span className="truncate text-[#52525B]">WA · Business · Dual</span>
            </div>
          </div>

          {/* Center Zone: Unobstructed Real Sticko Beranda UI Docked at Bottom */}
          <div className="relative flex h-[360px] items-end justify-center bg-[#FFFFFF]/65 px-5 pt-5 md:col-span-7 md:h-auto lg:col-span-1 lg:px-6 lg:pt-6">
            <div
              data-hero-phone
              className="relative h-full w-full max-w-[262px] overflow-hidden rounded-t-[28px] border-x-[6px] border-t-[6px] border-[#09090B] bg-[#09090B] shadow-[0_20px_50px_rgba(9,9,11,0.12)] sm:max-w-[274px]"
            >
              <div className="flex h-full w-full flex-col overflow-hidden rounded-t-[22px] bg-[#FFFFFF]">
                <div className="flex shrink-0 items-center justify-between bg-[#FFFFFF] px-4 pt-2.5 pb-1.5">
                  <span className="text-[10px] font-bold text-[#09090B]">09:41</span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#09090B]"
                  />
                  <span className="text-[10px] font-bold text-[#09090B]">5G</span>
                </div>

                <div className="relative flex-1 overflow-hidden bg-[#FFFFFF]">
                  <Image
                    src="/media/ui-beranda.jpg"
                    alt="Tampilan Beranda aplikasi Sticko Android"
                    fill
                    priority
                    sizes="(max-width: 640px) 262px, 274px"
                    className="object-contain object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Zone: Clean 4-Format Spec Sheet */}
          <div className="hidden flex-col justify-between border-l border-[#E6E6E2] p-5 lg:col-span-1 lg:flex">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#52525B]">
                <span>Empat format studio</span>
                <span className="text-[#16A34A]">Siap kirim</span>
              </div>

              <dl className="mt-3.5 divide-y divide-[#E6E6E2] border-y border-[#E6E6E2]">
                {HERO_FORMAT_ROWS.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <dt className="flex items-center gap-2 text-sm font-semibold text-[#09090B]">
                      <span>{row.name}</span>
                      {"isNew" in row && row.isNew && (
                        <span className="rounded-[7px] bg-[#09090B] px-1.5 py-0.5 text-[10px] font-bold text-[#C8F900]">
                          Baru
                        </span>
                      )}
                    </dt>
                    <dd className="text-right text-xs font-medium text-[#52525B]">
                      {row.spec}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex items-center justify-between border-t border-[#E6E6E2] pt-3.5 text-xs">
              <span className="font-semibold text-[#09090B]">30 stiker per paket</span>
              <span className="text-[#52525B]">Unduh on-demand</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
