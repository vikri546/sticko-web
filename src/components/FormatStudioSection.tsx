"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { LuPause, LuPlay } from "react-icons/lu";
import { type FormatId } from "@/src/data/sticko";

interface FormatSpec {
  id: FormatId;
  tabLabel: string;
  title: string;
  description: string;
  isNew?: boolean;
  specs: readonly { label: string; value: string }[];
  footnote: string;
}

const FORMAT_SPECS: FormatSpec[] = [
  {
    id: "statis",
    tabLabel: "Statis",
    title: "Stiker Statis 1:1",
    description:
      "Impor foto galeri atau meme lalu potong otomatis ke rasio kotak 1:1 presisi agar tidak terpotong di ruang obrolan WhatsApp.",
    specs: [
      { label: "Format file", value: "PNG · JPG · WebP" },
      { label: "Ukuran keluaran", value: "512 × 512 px (Auto-Crop 1:1)" },
      { label: "Kapasitas paket", value: "Hingga 30 stiker per paket" },
    ],
    footnote: "Ikon paket dibuat otomatis dari stiker pertama jika belum dipilih.",
  },
  {
    id: "animasi",
    tabLabel: "Animasi",
    title: "Stiker Animasi GIF",
    description:
      "Konversi file GIF bergerak otomatis menjadi format WebP animasi yang ringan mengikuti batas ukuran WhatsApp tanpa kompresi manual.",
    specs: [
      { label: "Konversi otomatis", value: "GIF → WebP animasi" },
      { label: "Batas ukuran", value: "Maksimal 500 KB per stiker" },
      { label: "Paket bawaan", value: "Stiker-Gif-1 & Stiker-Gif-2" },
    ],
    footnote: "Dapat langsung diuji jeda frame dan disinkronkan dalam satu ketuk.",
  },
  {
    id: "audio",
    tabLabel: "Audio",
    title: "Stiker Audio MP4",
    description:
      "Proses klip MP4 bersuara langsung di aplikasi Sticko hingga 10 detik, atau kirim lewat Chatbot WhatsApp Sticko untuk durasi hingga 30 detik.",
    specs: [
      { label: "Format sumber", value: "Video MP4 bersuara" },
      { label: "Di aplikasi Sticko", value: "Hingga 10 detik (lokal)" },
      { label: "Via Chatbot WA (!sa)", value: "Hingga 30 detik" },
    ],
    footnote: "Stiker audio harian juga dibagikan lewat Channel WhatsApp resmi Sticko.",
  },
  {
    id: "brat",
    tabLabel: "Brat",
    title: "Stiker Teks Brat",
    isNew: true,
    description:
      "Ketik kata atau kalimat singkat, pilih mode latar putih atau hitam pekat, lalu simpan langsung sebagai stiker teks 1:1 ke paket pilihanmu.",
    specs: [
      { label: "Mode tampilan", value: "Latar putih & hitam pekat" },
      { label: "Rasio kanvas", value: "Kotak presisi 1:1" },
      { label: "Pembuatan", value: "Langsung di aplikasi atau !brat" },
    ],
    footnote: "Tidak perlu editor pihak ketiga untuk membuat stiker teks bergaya Brat.",
  },
];

const STATIC_SAMPLES = [
  { id: "kucing", label: "Kucing", src: "/stickers/cat-becanda.jpg" },
  { id: "anime", label: "Anime", src: "/stickers/anime-shikatanai.jpg" },
  { id: "kartun", label: "Kartun", src: "/stickers/kartun-cabut.png" },
] as const;

const ANIMATED_SAMPLES = [
  { id: "phone", label: "141 KB", src: "/stickers/gif-cat-phone.gif" },
  { id: "wow", label: "469 KB", src: "/stickers/gif-cat-wow.gif" },
  { id: "night", label: "47 KB", src: "/stickers/gif-cat-night.gif" },
] as const;

const BRAT_PRESETS = [
  "sticko siap kirim",
  "tergantung orangnya",
  "otw bentar",
] as const;

const EQ_BARS = [
  { height: 34, dur: "0.95s", delay: "0.00s" },
  { height: 68, dur: "1.15s", delay: "0.12s" },
  { height: 48, dur: "0.85s", delay: "0.24s" },
  { height: 86, dur: "1.05s", delay: "0.08s" },
  { height: 60, dur: "1.20s", delay: "0.30s" },
  { height: 95, dur: "0.90s", delay: "0.16s" },
  { height: 52, dur: "1.10s", delay: "0.04s" },
  { height: 78, dur: "1.00s", delay: "0.22s" },
  { height: 42, dur: "1.25s", delay: "0.34s" },
  { height: 90, dur: "0.88s", delay: "0.10s" },
  { height: 64, dur: "1.18s", delay: "0.26s" },
  { height: 82, dur: "0.96s", delay: "0.18s" },
  { height: 46, dur: "1.08s", delay: "0.06s" },
  { height: 72, dur: "0.92s", delay: "0.28s" },
  { height: 38, dur: "1.12s", delay: "0.14s" },
  { height: 58, dur: "1.02s", delay: "0.20s" },
];

export function FormatStudioSection() {
  const [activeFormat, setActiveFormat] = useState<FormatId>("statis");

  const [staticIdx, setStaticIdx] = useState(0);
  const [cropEnabled, setCropEnabled] = useState(true);

  const [gifIdx, setGifIdx] = useState(0);
  const [gifPaused, setGifPaused] = useState(false);
  const gifImgRef = useRef<HTMLImageElement | null>(null);
  const gifCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [audioPlaying, setAudioPlaying] = useState(true);
  const [audioSource, setAudioSource] = useState<"apk" | "bot">("apk");

  const [bratText, setBratText] = useState("sticko siap kirim");
  const [bratMode, setBratMode] = useState<"light" | "dark">("light");

  const workbenchRef = useRef<HTMLDivElement | null>(null);
  const staticStickerRef = useRef<HTMLDivElement | null>(null);
  const gifStickerRef = useRef<HTMLDivElement | null>(null);
  const bratStickerRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  const currentSpec =
    FORMAT_SPECS.find((item) => item.id === activeFormat) ?? FORMAT_SPECS[0];

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const el = workbenchRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-workbench-pane]",
        { y: 8, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          duration: 0.28,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [activeFormat]);

  useEffect(() => {
    const el = staticStickerRef.current;
    if (!el || activeFormat !== "statis") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      el,
      { scale: 0.94, opacity: 0.7 },
      {
        scale: cropEnabled ? 1 : 0.88,
        opacity: 1,
        duration: 0.28,
        ease: "back.out(1.4)",
      }
    );
  }, [staticIdx, cropEnabled, activeFormat]);

  useEffect(() => {
    const el = gifStickerRef.current;
    if (!el || activeFormat !== "animasi") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      el,
      { scale: 0.94, opacity: 0.7 },
      { scale: 1, opacity: 1, duration: 0.28, ease: "back.out(1.4)" }
    );
  }, [gifIdx, activeFormat]);

  useEffect(() => {
    const el = bratStickerRef.current;
    if (!el || activeFormat !== "brat") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      el,
      { scale: 0.96 },
      { scale: 1, duration: 0.24, ease: "back.out(1.6)" }
    );
  }, [bratMode, activeFormat]);

  useEffect(() => {
    if (!gifPaused) return;
    const img = gifImgRef.current;
    const canvas = gifCanvasRef.current;
    if (!img || !canvas || !img.complete || img.naturalWidth === 0) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(img, 0, 0);
    }
  }, [gifPaused, gifIdx]);

  const displayBrat = bratText.trim().length > 0 ? bratText : "ketik teks brat";

  return (
    <section
      id="format"
      aria-labelledby="format-heading"
      className="border-t border-[#E6E6E2] bg-[#F8F8F6] pt-24 pb-20 lg:flex lg:min-h-[100svh] lg:items-center lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1220px] px-6 md:px-10">
        {/* Clean Editorial Header + Horizontal Segmented Format Control */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[560px]">
            <h2
              id="format-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-bold tracking-[-0.032em] text-[#09090B]"
            >
              Empat format stiker,
              <br />
              satu studio yang rapi.
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#52525B]">
              Coba langsung cara Sticko memproses gambar, GIF, audio MP4, dan teks Brat
              sebelum masuk ke WhatsApp.
            </p>
          </div>

          {/* 4-Segment Format Switcher */}
          <div
            role="tablist"
            aria-label="Pilih format stiker Sticko"
            className="grid grid-cols-2 gap-1.5 rounded-[7px] border border-[#E6E6E2] bg-[#FFFFFF] p-1.5 sm:inline-grid sm:grid-cols-4"
          >
            {FORMAT_SPECS.map((item) => {
              const selected = item.id === activeFormat;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setActiveFormat(item.id)}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[7px] px-4 text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-[#09090B] text-white"
                      : "text-[#52525B] hover:bg-[#F8F8F6] hover:text-[#09090B]"
                  }`}
                >
                  <span>{item.tabLabel}</span>
                  {item.isNew && (
                    <span
                      className={`rounded-[7px] px-1.5 py-0.5 text-[10px] font-bold ${
                        selected
                          ? "bg-[#C8F900] text-[#09090B]"
                          : "bg-[#09090B] text-[#C8F900]"
                      }`}
                    >
                      Baru
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious Unified 12-Col Studio Workbench (7px radius, 1px border) */}
        <div
          ref={workbenchRef}
          role="tabpanel"
          id={`panel-${activeFormat}`}
          aria-labelledby={`tab-${activeFormat}`}
          className="mt-8 grid grid-cols-1 overflow-hidden rounded-[7px] border border-[#E6E6E2] bg-[#FFFFFF] lg:grid-cols-12"
        >
          {/* Left 7 Cols: Interactive Live Canvas */}
          <div
            data-workbench-pane
            className="flex min-h-[420px] flex-col justify-between bg-[#F8F8F6]/70 p-6 sm:min-h-[452px] sm:p-8 lg:col-span-7 lg:border-r lg:border-[#E6E6E2]"
          >
            {activeFormat === "statis" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#09090B]">
                      Pratinjau Auto-Crop 1:1
                    </p>
                    <p className="text-xs text-[#52525B]">
                      {cropEnabled
                        ? "Rasio 512 × 512 px siap kirim"
                        : "Menampilkan proporsi asli gambar"}
                    </p>
                  </div>
                  <div className="inline-flex rounded-[7px] border border-[#E6E6E2] bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setCropEnabled(true)}
                      className={`min-h-[44px] rounded-[7px] px-3.5 text-xs font-semibold transition-colors ${
                        cropEnabled
                          ? "bg-[#09090B] text-white"
                          : "text-[#52525B] hover:text-[#09090B]"
                      }`}
                    >
                      Crop 1:1
                    </button>
                    <button
                      type="button"
                      onClick={() => setCropEnabled(false)}
                      className={`min-h-[44px] rounded-[7px] px-3.5 text-xs font-semibold transition-colors ${
                        !cropEnabled
                          ? "bg-[#09090B] text-white"
                          : "text-[#52525B] hover:text-[#09090B]"
                      }`}
                    >
                      Asli
                    </button>
                  </div>
                </div>

                <div className="my-6 flex flex-1 items-center justify-center">
                  <div className="relative aspect-square w-full max-w-[236px]">
                    {cropEnabled && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2.5 -left-2.5 z-20 h-5 w-5 border-t-[2px] border-l-[2px] border-[#09090B]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2.5 -right-2.5 z-20 h-5 w-5 border-t-[2px] border-r-[2px] border-[#09090B]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 h-5 w-5 border-b-[2px] border-l-[2px] border-[#09090B]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-2.5 -bottom-2.5 z-20 h-5 w-5 border-r-[2px] border-b-[2px] border-[#09090B]"
                        />
                      </>
                    )}

                    <div
                      ref={staticStickerRef}
                      className="relative h-full w-full overflow-hidden rounded-none border-0"
                    >
                      <Image
                        src={STATIC_SAMPLES[staticIdx].src}
                        alt={`Contoh stiker statis ${STATIC_SAMPLES[staticIdx].label}`}
                        fill
                        loading="eager"
                        sizes="236px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {STATIC_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setStaticIdx(idx)}
                        className={`min-h-[44px] rounded-[7px] border px-4 text-xs font-semibold transition-colors active:scale-[0.98] ${
                          staticIdx === idx
                            ? "border-[#09090B] bg-[#09090B] text-white"
                            : "border-[#E6E6E2] bg-white text-[#09090B] hover:border-[#09090B]"
                        }`}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#16A34A]">
                    PNG · JPG · WebP
                  </span>
                </div>
              </>
            )}

            {activeFormat === "animasi" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#09090B]">
                      Konversi GIF ke WebP Animasi
                    </p>
                    <p className="text-xs text-[#52525B]">
                      Optimasi otomatis mengikuti batas ukuran 500 KB
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={gifPaused}
                    onClick={() => setGifPaused((prev) => !prev)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[7px] border border-[#09090B] bg-white px-4 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white active:scale-[0.98]"
                  >
                    {gifPaused ? (
                      <>
                        <LuPlay className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Putar GIF</span>
                      </>
                    ) : (
                      <>
                        <LuPause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Jeda GIF</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="my-6 flex flex-1 items-center justify-center">
                  <div
                    ref={gifStickerRef}
                    className="relative aspect-square w-full max-w-[236px] overflow-hidden rounded-none border-0 bg-white"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      ref={gifImgRef}
                      src={ANIMATED_SAMPLES[gifIdx].src}
                      alt={`Contoh stiker animasi ${ANIMATED_SAMPLES[gifIdx].label}`}
                      className={`h-full w-full object-cover ${
                        gifPaused ? "invisible" : "visible"
                      }`}
                    />
                    <canvas
                      ref={gifCanvasRef}
                      aria-hidden={!gifPaused}
                      className={`absolute inset-0 h-full w-full object-cover ${
                        gifPaused ? "block" : "hidden"
                      }`}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {ANIMATED_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => {
                          setGifIdx(idx);
                          setGifPaused(false);
                        }}
                        className={`min-h-[44px] rounded-[7px] border px-4 text-xs font-semibold transition-colors active:scale-[0.98] ${
                          gifIdx === idx
                            ? "border-[#09090B] bg-[#09090B] text-white"
                            : "border-[#E6E6E2] bg-white text-[#09090B] hover:border-[#09090B]"
                        }`}
                      >
                        GIF 0{idx + 1} · {sample.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#52525B]">
                    {gifPaused ? "Frame dijeda" : "WebP Loop"} · ≤ 500 KB
                  </span>
                </div>
              </>
            )}

            {activeFormat === "audio" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#09090B]">
                      Durasi Stiker Audio MP4
                    </p>
                    <p className="text-xs text-[#52525B]">
                      Bandingkan pemrosesan lokal aplikasi dan Chatbot WhatsApp
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={!audioPlaying}
                    onClick={() => setAudioPlaying((prev) => !prev)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[7px] border border-[#09090B] bg-white px-4 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white active:scale-[0.98]"
                  >
                    {audioPlaying ? (
                      <>
                        <LuPause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Jeda Wave</span>
                      </>
                    ) : (
                      <>
                        <LuPlay className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Gerakkan</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="my-5 flex flex-1 flex-col justify-between rounded-[7px] border border-[#09090B] bg-[#09090B] p-6 text-white">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[#A1A1AA]">
                      {audioSource === "apk"
                        ? "Sticko Android · Pemrosesan Lokal"
                        : "Chatbot WhatsApp · Perintah !sa"}
                    </span>
                    <span className="font-display text-3xl font-bold tracking-tight text-white">
                      {audioSource === "apk" ? "10 detik" : "30 detik"}
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="my-6 flex h-28 items-end justify-between gap-1.5"
                  >
                    {EQ_BARS.map((bar, index) => (
                      <span
                        key={index}
                        className={`eq-bar w-full ${
                          index % 3 === 0
                            ? "bg-[#C8F900]"
                            : index % 2 === 0
                              ? "bg-[#16A34A]"
                              : "bg-white/75"
                        } ${audioPlaying ? "" : "is-paused"}`}
                        style={{
                          height: `${bar.height}%`,
                          ["--eq-dur" as string]: bar.dur,
                          ["--eq-delay" as string]: bar.delay,
                        }}
                      />
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
                        style={{ width: audioSource === "apk" ? "33.3%" : "100%" }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-[#A1A1AA]">
                      <span>0s</span>
                      <span className={audioSource === "apk" ? "font-semibold text-white" : ""}>
                        10s (Aplikasi)
                      </span>
                      <span
                        className={audioSource === "bot" ? "font-semibold text-[#C8F900]" : ""}
                      >
                        30s (Bot WA)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAudioSource("apk")}
                    className={`min-h-[44px] rounded-[7px] border px-4 text-xs font-semibold transition-colors active:scale-[0.98] ${
                      audioSource === "apk"
                        ? "border-[#09090B] bg-[#09090B] text-white"
                        : "border-[#E6E6E2] bg-white text-[#09090B] hover:border-[#09090B]"
                    }`}
                  >
                    Di Aplikasi · Maks 10s
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudioSource("bot")}
                    className={`min-h-[44px] rounded-[7px] border px-4 text-xs font-semibold transition-colors active:scale-[0.98] ${
                      audioSource === "bot"
                        ? "border-[#09090B] bg-[#09090B] text-white"
                        : "border-[#E6E6E2] bg-white text-[#09090B] hover:border-[#09090B]"
                    }`}
                  >
                    Via Bot WA · Maks 30s
                  </button>
                </div>
              </>
            )}

            {activeFormat === "brat" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#09090B]">
                      Pratinjau Langsung Stiker Brat 1:1
                    </p>
                    <p className="text-xs text-[#52525B]">
                      Ketik kata singkat dan ganti mode latar secara langsung
                    </p>
                  </div>
                  <div className="inline-flex rounded-[7px] border border-[#E6E6E2] bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setBratMode("light")}
                      className={`min-h-[44px] rounded-[7px] px-4 text-xs font-semibold transition-colors ${
                        bratMode === "light"
                          ? "bg-[#09090B] text-white"
                          : "text-[#52525B] hover:text-[#09090B]"
                      }`}
                    >
                      Putih
                    </button>
                    <button
                      type="button"
                      onClick={() => setBratMode("dark")}
                      className={`min-h-[44px] rounded-[7px] px-4 text-xs font-semibold transition-colors ${
                        bratMode === "dark"
                          ? "bg-[#09090B] text-[#C8F900]"
                          : "text-[#52525B] hover:text-[#09090B]"
                      }`}
                    >
                      Hitam
                    </button>
                  </div>
                </div>

                <div className="my-5 flex flex-1 items-center justify-center">
                  <div
                    ref={bratStickerRef}
                    className={`flex aspect-square w-full max-w-[208px] items-center justify-center rounded-none border-0 p-5 transition-colors duration-200 ${
                      bratMode === "light"
                        ? "bg-[#FFFFFF] text-[#09090B]"
                        : "bg-[#09090B] text-[#FFFFFF]"
                    }`}
                  >
                    <p
                      aria-live="polite"
                      className="w-full break-words text-center font-sans text-[28px] leading-[1.06] font-normal tracking-[-0.035em] lowercase blur-[0.35px] sm:text-[31px]"
                    >
                      {displayBrat}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="brat-live-input"
                      className="text-xs font-semibold text-[#09090B]"
                    >
                      Teks stiker
                    </label>
                    <span className="text-xs font-medium text-[#52525B] tabular-nums">
                      {bratText.length}/40
                    </span>
                  </div>
                  <input
                    id="brat-live-input"
                    type="text"
                    maxLength={40}
                    value={bratText}
                    onChange={(event) => setBratText(event.target.value)}
                    placeholder="Ketik kata singkat..."
                    className="min-h-[46px] w-full rounded-[7px] border border-[#09090B] bg-white px-4 text-sm font-medium text-[#09090B] placeholder:text-[#71717A]"
                  />
                  <div className="flex flex-wrap gap-2">
                    {BRAT_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setBratText(preset)}
                        className="min-h-[44px] rounded-[7px] border border-[#E6E6E2] bg-white px-3.5 text-xs font-medium text-[#52525B] transition-colors hover:border-[#09090B] hover:text-[#09090B]"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right 5 Cols: Calm Editorial Specification Breakdown */}
          <div
            data-workbench-pane
            className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#09090B]">
                  {currentSpec.title}
                </h3>
                {currentSpec.isNew && (
                  <span className="rounded-[7px] bg-[#09090B] px-2 py-0.5 text-[11px] font-bold text-[#C8F900]">
                    Baru
                  </span>
                )}
              </div>

              <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B]">
                {currentSpec.description}
              </p>

              <dl className="mt-7 divide-y divide-[#E6E6E2] border-y border-[#E6E6E2]">
                {currentSpec.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <dt className="text-xs font-medium text-[#71717A]">
                      {spec.label}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-[#09090B]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-8 border-t border-[#E6E6E2] pt-4 text-xs leading-[1.6] text-[#71717A]">
              {currentSpec.footnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
