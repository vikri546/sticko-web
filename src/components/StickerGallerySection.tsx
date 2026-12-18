"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  BUILTIN_CATEGORIES,
  CURATED_STICKERS,
  type PackFilter,
  type StickerItem,
} from "@/src/data/sticko";
import { StickerTile } from "@/src/components/motion/StickerTile";
import { WebGLStudioShader } from "@/src/components/motion/WebGLStudioShader";

interface PackMeta {
  id: PackFilter;
  label: string;
  spec: string;
}

const PACK_FILTERS: PackMeta[] = [
  {
    id: "Semua",
    label: "Semua",
    spec: "4 paket kurasi · 30 stiker per paket",
  },
  {
    id: "Stiker-Kucing-1",
    label: "Stiker-Kucing-1",
    spec: "Statis · 30 stiker · oleh pkri",
  },
  {
    id: "Stiker-Kartun-1",
    label: "Stiker-Kartun-1",
    spec: "Statis · 30 stiker · oleh pkri",
  },
  {
    id: "Stiker-Anime-1",
    label: "Stiker-Anime-1",
    spec: "Statis · 30 stiker · oleh pkri",
  },
  {
    id: "Stiker-Gif-1/2",
    label: "Stiker-Gif-1/2",
    spec: "Animasi GIF · 30 stiker · oleh pkri",
  },
];

const ALL_CONTACT_SHEET_IDS = [
  "cat-wkwkwk",
  "kartun-peduli",
  "anime-dipikir",
  "gif-cat-phone",
  "cat-becanda",
  "kartun-cabut",
  "anime-shikatanai",
  "gif-cat-wow",
  "cat-reaksi-jujur",
  "kartun-mencurigakan",
  "anime-selatan",
  "gif-cat-night",
];

function getVisibleStickers(selectedPack: PackFilter): StickerItem[] {
  if (selectedPack === "Semua") {
    return ALL_CONTACT_SHEET_IDS.map((id) =>
      CURATED_STICKERS.find((item) => item.id === id)
    ).filter((item): item is StickerItem => Boolean(item));
  }

  const matches = CURATED_STICKERS.filter((item) => item.pack === selectedPack);
  if (matches.length > 4) {
    return matches.slice(0, 4);
  }
  return matches;
}

export function StickerGallerySection() {
  const [selectedPack, setSelectedPack] = useState<PackFilter>("Semua");
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  const visibleStickers = getVisibleStickers(selectedPack);
  const activeMeta =
    PACK_FILTERS.find((item) => item.id === selectedPack) ?? PACK_FILTERS[0];

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const gridEl = gridRef.current;
    if (!gridEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-gallery-tile]",
        { y: 10, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.3,
          stagger: 0.028,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, gridEl);

    return () => ctx.revert();
  }, [selectedPack]);

  const gridColumnsClass =
    selectedPack === "Semua"
      ? "grid-cols-3 sm:grid-cols-4 lg:grid-cols-6"
      : visibleStickers.length === 4
        ? "grid-cols-2 sm:grid-cols-4"
        : "grid-cols-3";

  const stickerSizes =
    selectedPack === "Semua"
      ? "(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 184px"
      : visibleStickers.length === 4
        ? "(max-width: 640px) 44vw, 265px"
        : "(max-width: 640px) 30vw, 355px";

  return (
    <section
      id="fitur"
      data-header-theme="dark"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-[#09090B] pt-24 pb-20 text-white md:pt-24 md:pb-20"
    >
      <WebGLStudioShader variant="obsidian-gallery" />

      <div className="relative z-10 mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Clean Sentence-Case Dark Gallery Header */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="gallery-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-bold tracking-[-0.032em] text-white"
            >
              Paket kurasi developer,
              <br />
              siap unduh on-demand.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-1">
            <p className="max-w-[46ch] text-base leading-[1.6] text-[#A1A1AA]">
              Unduh paket stiker resmi langsung dari beranda Sticko tanpa membebani
              memori awal, lalu kelola koleksi pribadimu lewat tampilan Grid dan List.
            </p>
          </div>
        </div>

        {/* Single-Accent Filter Row */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter paket kurasi developer"
          >
            {PACK_FILTERS.map((pack) => {
              const active = selectedPack === pack.id;
              return (
                <button
                  key={pack.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedPack(pack.id)}
                  className={`min-h-[44px] rounded-[7px] border px-4 text-xs font-semibold transition-colors active:scale-[0.98] ${
                    active
                      ? "border-[#C8F900] bg-[#C8F900] text-[#09090B]"
                      : "border-white/12 bg-[#121215]/90 text-[#E4E4E7] hover:border-white/35 hover:text-white"
                  }`}
                >
                  {pack.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#A1A1AA]">{activeMeta.spec}</p>
        </div>

        {/* Clean Carbon Contact Sheet (7px radius, 1px border; stickers inside strictly 0px radius / 0px border) */}
        <div className="mt-5 rounded-[7px] border border-white/10 bg-[#121215]/90 p-4 sm:p-5">
          <div ref={gridRef} className={`grid gap-3.5 sm:gap-4 ${gridColumnsClass}`}>
            {visibleStickers.map((sticker) => (
              <div key={sticker.id} data-gallery-tile>
                <StickerTile
                  src={sticker.src}
                  alt={sticker.alt}
                  eager
                  animated={Boolean(sticker.animated)}
                  sizes={stickerSizes}
                  className="aspect-square w-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Quiet 3-Column Architectural Metadata Strip */}
        <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">30 stiker per paket</p>
            <p className="mt-1 text-xs leading-[1.6] text-[#A1A1AA]">
              Semua paket bawaan otomatis disesuaikan ke rasio 1:1 dan siap disalin ke
              paket pribadi.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">Tampilan Grid &amp; List</p>
            <p className="mt-1 text-xs leading-[1.6] text-[#A1A1AA]">
              Cari berdasarkan nama paket, kreator, atau tagar lalu sinkronkan ulang ke
              WhatsApp kapan saja.
            </p>
          </div>
          <div className="md:col-span-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-white">16 kategori bawaan</p>
              <span className="text-xs font-semibold text-[#C8F900]">
                + Tagar custom
              </span>
            </div>
            <p className="mt-1 text-xs leading-[1.7] text-[#A1A1AA]">
              {BUILTIN_CATEGORIES.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
