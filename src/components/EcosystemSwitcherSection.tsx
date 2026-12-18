"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  LuArrowLeftRight,
  LuBellRing,
  LuBot,
  LuHardDriveDownload,
  LuPause,
  LuPlay,
  LuSmartphone,
  LuVolume2,
  LuVolumeX,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import {
  BOT_COMMANDS,
  SHOWREEL_CAPABILITIES,
  STICKO_LINKS,
} from "@/src/data/sticko";

type IconVariant = "classic" | "v2";

interface EcosystemSwitcherSectionProps {
  hasShowreelVideo: boolean;
}

const CAPABILITY_ICONS = {
  sync: LuSmartphone,
  backup: LuHardDriveDownload,
  update: LuBellRing,
} as const;

// Four distinct Sticko app screens (none repeating ui-beranda.jpg from Hero)
const STUDIO_SCREENS = [
  {
    id: "koleksi",
    label: "Koleksi",
    title: "Sinkronisasi paket ke WhatsApp",
    src: "/media/ui-koleksi.jpg",
  },
  {
    id: "integrasi",
    label: "Integrasi",
    title: "Pengaturan target WhatsApp dan profil",
    src: "/media/ui-profil.jpg",
  },
  {
    id: "buat",
    label: "4 Format",
    title: "Menu pembuatan paket stiker baru",
    src: "/media/ui-create-formats.jpg",
  },
  {
    id: "kategori",
    label: "Kategori",
    title: "Daftar 16 kategori bawaan dan tagar custom",
    src: "/media/ui-kategori.jpg",
  },
] as const;

export function EcosystemSwitcherSection({
  hasShowreelVideo,
}: EcosystemSwitcherSectionProps) {
  const [selectedCmd, setSelectedCmd] = useState(BOT_COMMANDS[0].cmd);
  const [activeIcon, setActiveIcon] = useState<IconVariant>("v2");
  const [focusPercent, setFocusPercent] = useState(100);

  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const focusTlRef = useRef<gsap.core.Timeline | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const swapBtnRef = useRef<HTMLButtonElement | null>(null);
  const cmdDetailRef = useRef<HTMLDivElement | null>(null);
  const screenFrameRef = useRef<HTMLDivElement | null>(null);
  const firstCmdRender = useRef(true);
  const firstScreenRender = useRef(true);

  const currentCommand =
    BOT_COMMANDS.find((item) => item.cmd === selectedCmd) ?? BOT_COMMANDS[0];
  const currentScreen = STUDIO_SCREENS[activeScreenIdx];

  useEffect(() => {
    return () => {
      focusTlRef.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (firstCmdRender.current) {
      firstCmdRender.current = false;
      return;
    }
    const el = cmdDetailRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      el,
      { y: 6, opacity: 0.6 },
      {
        y: 0,
        opacity: 1,
        duration: 0.24,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
  }, [selectedCmd]);

  useEffect(() => {
    if (firstScreenRender.current) {
      firstScreenRender.current = false;
      return;
    }
    const el = screenFrameRef.current;
    if (!el || hasShowreelVideo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      el,
      { y: 8, opacity: 0.65 },
      {
        y: 0,
        opacity: 1,
        duration: 0.28,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeScreenIdx, hasShowreelVideo]);

  const triggerIconSwitch = (target: IconVariant) => {
    if (target === activeIcon && focusPercent === 100) return;

    setActiveIcon(target);
    focusTlRef.current?.kill();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setFocusPercent(100);
      return;
    }

    if (swapBtnRef.current) {
      gsap.fromTo(
        swapBtnRef.current,
        { rotate: 0 },
        { rotate: 180, duration: 0.4, ease: "back.out(1.6)", clearProps: "rotate" }
      );
    }

    const progress = { value: 0 };
    setFocusPercent(0);

    const tl = gsap.timeline();
    if (reticleRef.current) {
      tl.fromTo(
        reticleRef.current,
        { scale: 1.12 },
        { scale: 1, duration: 0.52, ease: "back.out(1.7)" },
        0
      );
    }

    tl.to(
      progress,
      {
        value: 100,
        duration: 0.52,
        ease: "power3.out",
        onUpdate: () => {
          setFocusPercent(Math.round(progress.value));
        },
      },
      0
    );

    focusTlRef.current = tl;
  };

  const toggleVideoPlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      await video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const blurPx = ((100 - focusPercent) / 100) * 6;
  const iconScale = 0.92 + (focusPercent / 100) * 0.08;
  const isLocked = focusPercent === 100;

  return (
    <section
      id="bot-wa"
      aria-labelledby="ecosystem-heading"
      className="border-t border-[#E6E6E2] bg-[#F8F8F6] pt-24 pb-20 md:pt-28 md:pb-28"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Top-Aligned Clean Editorial Header */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="ecosystem-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-bold tracking-[-0.032em] text-[#09090B]"
            >
              Chatbot WhatsApp 30 detik,
              <br />
              ikon live, dan backup lokal.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-1">
            <p className="max-w-[46ch] text-base leading-[1.6] text-[#52525B]">
              Perluas durasi stiker audio lewat Chatbot WA resmi, ubah ikon aplikasi
              langsung tanpa instal ulang, dan simpan arsip koleksimu secara lokal.
            </p>
          </div>
        </div>

        {/* Row 1: Asymmetric 7/5 Bento (WhatsApp Bot + Live App Icon Switcher) */}
        <div className="mt-9 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Bento Card 1 (7 cols): Chatbot WhatsApp & Channel Resmi */}
          <div className="flex flex-col justify-between rounded-[7px] border border-[#E6E6E2] bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex items-start gap-4 border-b border-[#E6E6E2] pb-5 sm:items-end sm:gap-5">
                <span className="font-display text-[3rem] leading-[0.88] font-extrabold tracking-[-0.04em] text-[#16A34A] sm:text-[3.5rem]">
                  30s
                </span>
                <div className="min-w-0 flex-1 sm:pb-0.5">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#09090B]">
                    Chatbot WhatsApp Sticko
                  </h3>
                  <p className="mt-0.5 text-sm text-[#52525B]">
                    Audio MP4 hingga 30 detik · Aktif 19:00–21:00 WIB (kirim !menu)
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Pilih perintah Chatbot WhatsApp Sticko"
                >
                  {BOT_COMMANDS.map((item) => {
                    const active = item.cmd === selectedCmd;
                    return (
                      <button
                        key={item.cmd}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedCmd(item.cmd)}
                        className={`min-h-[44px] rounded-[7px] border px-4 text-sm font-semibold transition-colors active:scale-[0.98] ${
                          active
                            ? "border-[#09090B] bg-[#09090B] text-white"
                            : "border-[#E6E6E2] bg-[#F8F8F6] text-[#09090B] hover:border-[#09090B]"
                        }`}
                      >
                        {item.cmd}
                      </button>
                    );
                  })}
                </div>

                <div
                  ref={cmdDetailRef}
                  className="mt-4 rounded-[7px] bg-[#F8F8F6] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-[#09090B]">
                      {currentCommand.label}
                    </span>
                    <span className="text-xs font-semibold text-[#16A34A]">
                      {currentCommand.example}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-[1.6] text-[#52525B]">
                    {currentCommand.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E6E6E2] pt-5">
              <p className="text-xs leading-[1.6] text-[#52525B]">
                Ikuti Channel WhatsApp resmi untuk stiker audio harian dan info pembaruan
                Sticko terbaru.
              </p>
              <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={STICKO_LINKS.whatsappChatbot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[7px] border border-[#09090B] bg-[#09090B] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#16A34A] hover:bg-[#16A34A] active:scale-[0.98] sm:w-auto"
                >
                  <LuBot className="h-4 w-4" aria-hidden="true" />
                  <span>Chatbot WhatsApp Sticko</span>
                </a>
                <a
                  href={STICKO_LINKS.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[7px] border border-[#09090B] bg-white px-5 text-sm font-semibold text-[#09090B] transition-colors duration-200 hover:bg-[#F8F8F6] active:scale-[0.98] sm:w-auto"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  <span>Join WhatsApp Channel</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bento Card 2 (5 cols): Interactive Live App Icon Switcher */}
          <div className="flex flex-col justify-between rounded-[7px] border border-[#E6E6E2] bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[#E6E6E2] pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#09090B]">
                    Ikon Aplikasi Live
                  </h3>
                  <p className="mt-0.5 text-sm text-[#52525B]">
                    Tukar Logo Lama dan Logo Baru langsung di aplikasi.
                  </p>
                </div>
                <span
                  aria-live="polite"
                  className="shrink-0 text-xs font-bold text-[#09090B] tabular-nums"
                >
                  {focusPercent}%
                </span>
              </div>

              <div className="mt-5 rounded-[7px] border border-[#09090B] bg-[#09090B] px-5 py-5 text-white">
                <div className="flex items-center justify-between text-xs font-medium text-[#A1A1AA]">
                  <span>Launcher Android</span>
                  <span>
                    {activeIcon === "v2"
                      ? "Logo Baru · Monokrom"
                      : "Logo Lama · Hijau Klasik"}
                  </span>
                </div>

                <div className="my-5 flex flex-col items-center justify-center">
                  <div
                    ref={reticleRef}
                    className="relative flex h-28 w-28 items-center justify-center will-change-transform"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 transition-colors duration-200 ${
                        isLocked ? "border-[#C8F900]" : "border-white/70"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 transition-colors duration-200 ${
                        isLocked ? "border-[#C8F900]" : "border-white/70"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 transition-colors duration-200 ${
                        isLocked ? "border-[#C8F900]" : "border-white/70"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 transition-colors duration-200 ${
                        isLocked ? "border-[#C8F900]" : "border-white/70"
                      }`}
                    />

                    <div
                      className="relative h-[84px] w-[84px] overflow-hidden rounded-[20px] border border-white/15 bg-[#18181B]"
                      style={{
                        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "none",
                        transform: `scale(${iconScale.toFixed(3)})`,
                      }}
                    >
                      <Image
                        src={
                          activeIcon === "v2"
                            ? "/brand/sticko-v2.png"
                            : "/brand/sticko-classic.png"
                        }
                        alt={
                          activeIcon === "v2"
                            ? "Ikon Sticko Logo Baru Monokrom"
                            : "Ikon Sticko Logo Lama Hijau Klasik"
                        }
                        fill
                        loading="eager"
                        sizes="84px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <span className="mt-2.5 text-xs font-semibold text-white">Sticko</span>
                </div>

                <div className="space-y-1.5">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-[#C8F900]"
                      style={{ width: `${focusPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-medium text-[#A1A1AA] tabular-nums">
                    <span>Autofocus 0%</span>
                    <span>
                      {isLocked ? "Terkunci 100%" : `Memfokuskan ${focusPercent}%`}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                aria-pressed={activeIcon === "classic"}
                onClick={() => triggerIconSwitch("classic")}
                className={`flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-[7px] border px-2.5 py-2 whitespace-nowrap transition-colors active:scale-[0.98] ${
                  activeIcon === "classic"
                    ? "border-[#09090B] bg-[#09090B] text-white"
                    : "border-[#E6E6E2] bg-white text-[#09090B] hover:border-[#09090B]"
                }`}
              >
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-[7px] xl:h-8 xl:w-8">
                  <Image
                    src="/brand/sticko-classic.png"
                    alt="Logo Lama Sticko"
                    width={32}
                    height={32}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="text-xs font-semibold">Logo Lama</span>
              </button>

              <button
                ref={swapBtnRef}
                type="button"
                aria-label="Tukar antara Logo Lama dan Logo Baru"
                onClick={() =>
                  triggerIconSwitch(activeIcon === "v2" ? "classic" : "v2")
                }
                className="flex h-[54px] w-11 shrink-0 items-center justify-center rounded-[7px] border border-[#E6E6E2] bg-[#F8F8F6] text-[#09090B] transition-colors hover:border-[#09090B] hover:bg-[#09090B] hover:text-white active:scale-[0.96]"
              >
                <LuArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-pressed={activeIcon === "v2"}
                onClick={() => triggerIconSwitch("v2")}
                className={`flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-[7px] border px-2.5 py-2 whitespace-nowrap transition-colors active:scale-[0.98] ${
                  activeIcon === "v2"
                    ? "border-[#09090B] bg-[#09090B] text-white"
                    : "border-[#E6E6E2] bg-white text-[#09090B] hover:border-[#09090B]"
                }`}
              >
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-[7px] xl:h-8 xl:w-8">
                  <Image
                    src="/brand/sticko-v2.png"
                    alt="Logo Baru Sticko"
                    width={32}
                    height={32}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="text-xs font-semibold">Logo Baru</span>
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Unified 12-Col Architectural Sync & Local Backup Showcase Card */}
        <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-[7px] border border-[#E6E6E2] bg-[#FFFFFF] lg:grid-cols-12">
          {/* Left 6 Cols: Real Sticko App UI Viewer (or 1:1 Showreel Video Slot) */}
          <div className="order-2 flex flex-col justify-between bg-[#F8F8F6]/70 p-6 sm:p-8 lg:order-1 lg:col-span-6 lg:border-r lg:border-[#E6E6E2]">
            {/* Client video slot: drop public/media/sticko-showreel-1x1.mp4 to activate 1:1 player */}
            {hasShowreelVideo ? (
              <div className="relative aspect-square w-full overflow-hidden rounded-[7px] border border-[#E6E6E2] bg-[#09090B]">
                <video
                  ref={videoRef}
                  src="/media/sticko-showreel-1x1.mp4"
                  poster="/media/ui-koleksi.jpg"
                  playsInline
                  loop
                  muted={isMuted}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="h-full w-full object-cover"
                />
                <div className="absolute right-4 bottom-4 left-4 z-20 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={toggleVideoPlay}
                    aria-label={isPlaying ? "Jeda video showreel" : "Putar video showreel"}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[7px] border border-white bg-[#FFFFFF] px-4 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#C8F900] active:scale-[0.98]"
                  >
                    {isPlaying ? (
                      <>
                        <LuPause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Jeda</span>
                      </>
                    ) : (
                      <>
                        <LuPlay className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Putar Video</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Aktifkan suara video" : "Bisukan video"}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[7px] border border-white/25 bg-[#09090B]/85 text-white transition-colors hover:border-[#C8F900] hover:text-[#C8F900]"
                  >
                    {isMuted ? (
                      <LuVolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <LuVolume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-1 items-center justify-center py-2">
                  <div
                    ref={screenFrameRef}
                    className="relative aspect-[9/16] w-[212px] overflow-hidden rounded-[24px] border-[6px] border-[#09090B] bg-white shadow-[0_18px_40px_rgba(9,9,11,0.1)] sm:w-[228px]"
                  >
                    <Image
                      key={currentScreen.id}
                      src={currentScreen.src}
                      alt={`Tampilan ${currentScreen.title} di aplikasi Sticko`}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 212px, 228px"
                      className="object-contain object-top"
                    />
                  </div>
                </div>

                <div
                  className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  role="tablist"
                  aria-label="Pilih tampilan layar aplikasi Sticko"
                >
                  {STUDIO_SCREENS.map((screen, idx) => {
                    const active = idx === activeScreenIdx;
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveScreenIdx(idx)}
                        className={`min-h-[44px] rounded-[7px] border px-3 text-xs font-semibold transition-colors active:scale-[0.98] ${
                          active
                            ? "border-[#09090B] bg-[#09090B] text-white"
                            : "border-[#E6E6E2] bg-white text-[#52525B] hover:border-[#09090B] hover:text-[#09090B]"
                        }`}
                      >
                        {screen.label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Right 6 Cols: 3 Core Reliability & Sync Capabilities */}
          <div className="order-1 flex flex-col justify-center p-6 sm:p-8 lg:order-2 lg:col-span-6 lg:p-10">
            <h3 className="font-display text-2xl leading-[1.15] font-bold tracking-[-0.028em] text-[#09090B] sm:text-[28px]">
              Sinkronisasi WhatsApp dan ketahanan data lokal.
            </h3>
            <p className="mt-2.5 max-w-[48ch] text-sm leading-[1.6] text-[#52525B] sm:text-[15px]">
              Dirancang agar koleksi stiker selalu aman di perangkatmu dan langsung siap
              dipakai di aplikasi WhatsApp pilihanmu.
            </p>

            <div className="mt-6 divide-y divide-[#E6E6E2] border-y border-[#E6E6E2]">
              {SHOWREEL_CAPABILITIES.map((cap) => {
                const CapIcon = CAPABILITY_ICONS[cap.id];
                return (
                  <div key={cap.id} className="flex items-start gap-4 py-4.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] border border-[#E6E6E2] bg-[#F8F8F6] text-[#09090B]">
                      <CapIcon className="h-[17px] w-[17px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[15px] font-bold tracking-[-0.01em] text-[#09090B]">
                        {cap.title}
                      </h4>
                      <p className="mt-1 text-sm leading-[1.6] text-[#52525B]">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
