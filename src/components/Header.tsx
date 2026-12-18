"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { LuMenu, LuX } from "react-icons/lu";
import { FaAndroid, FaApple } from "react-icons/fa6";
import { STICKO_LINKS } from "@/src/data/sticko";

const NAV_ITEMS = [
  { label: "Format", href: "#format" },
  { label: "Koleksi", href: "#fitur" },
  { label: "Bot WA", href: "#bot-wa" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkHeaderTheme = () => {
      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-header-theme="dark"]'
      );
      const probeY = 34;
      let isDark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isDark = true;
        }
      });
      setOverDark(isDark);
    };

    checkHeaderTheme();
    window.addEventListener("scroll", checkHeaderTheme, { passive: true });
    window.addEventListener("resize", checkHeaderTheme);

    return () => {
      window.removeEventListener("scroll", checkHeaderTheme);
      window.removeEventListener("resize", checkHeaderTheme);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const drawerEl = drawerRef.current;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let ctx: gsap.Context | undefined;
    if (drawerEl && !prefersReduced) {
      ctx = gsap.context(() => {
        gsap.from("[data-drawer-item]", {
          y: 16,
          opacity: 0,
          duration: 0.3,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }, drawerEl);
    }

    return () => {
      ctx?.revert();
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isDarkMode = overDark && !menuOpen;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-[7px] focus:bg-[#09090B] focus:px-5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Transparent frosted-blur header extended flush to top-0 behind the scroll progress bar */}
      <header
        className={`fixed top-0 right-0 left-0 z-50 border-b bg-transparent backdrop-blur-xl transition-colors duration-200 ${
          isDarkMode
            ? "border-white/12 text-white"
            : "border-[#09090B]/[0.08] text-[#09090B]"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1220px] items-center justify-between px-6 md:px-10">
          {/* Left: Pure transparent sticko-app-v2.png logo (no bg, no radius, no shadow, no glow) */}
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2.5 focus-visible:rounded-[7px]"
            aria-label="Sticko Beranda"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-none border-0 bg-transparent">
              <Image
                src="/brand/sticko-v2-mark.png"
                alt="Logo Sticko"
                width={36}
                height={36}
                priority
                className="h-full w-full rounded-none object-contain"
              />
            </span>
            <span
              className={`font-display text-[19px] font-bold tracking-[-0.03em] transition-colors duration-200 ${
                isDarkMode ? "text-white" : "text-[#09090B]"
              }`}
            >
              Sticko
            </span>
          </a>

          {/* Center: 4 Clean Nav Links — bold-only hover without background fill or width shift */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group inline-grid min-h-[44px] place-items-center bg-transparent text-[14.5px] transition-colors duration-150 ${
                  isDarkMode
                    ? "text-white/75 hover:text-white"
                    : "text-[#52525B] hover:text-[#09090B]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1 font-bold select-none"
                >
                  {item.label}
                </span>
                <span className="col-start-1 row-start-1 font-medium transition-all duration-150 group-hover:font-bold group-focus-visible:font-bold">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          {/* Right: Direct Android APK Download + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={STICKO_LINKS.downloadAndroidApk}
              download="sticko-app-2.0.2.apk"
              className={`hidden min-h-[44px] items-center gap-2 rounded-[7px] border px-4 text-sm font-semibold transition-colors duration-200 active:scale-[0.98] md:inline-flex ${
                isDarkMode
                  ? "border-[#C8F900] bg-[#C8F900] text-[#09090B] hover:border-white hover:bg-white"
                  : "border-[#09090B] bg-[#09090B] text-white hover:border-[#16A34A] hover:bg-[#16A34A]"
              }`}
            >
              <FaAndroid className="h-4 w-4" aria-hidden="true" />
              <span>Download for Android</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[7px] border transition-colors active:scale-[0.96] md:hidden ${
                isDarkMode
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  : "border-[#E6E6E2] bg-white/70 text-[#09090B] hover:bg-white"
              }`}
            >
              {menuOpen ? (
                <LuX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <LuMenu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Mobile Drawer */}
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#FFFFFF] px-6 pt-24 pb-8 transition-opacity duration-200 md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-[#E6E6E2]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              data-drawer-item
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[64px] items-center justify-between py-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#09090B] transition-colors hover:text-[#16A34A]"
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div data-drawer-item className="space-y-3 border-t border-[#E6E6E2] pt-6">
          <a
            href={STICKO_LINKS.downloadAndroidApk}
            download="sticko-app-2.0.2.apk"
            tabIndex={menuOpen ? 0 : -1}
            className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[7px] border border-[#09090B] bg-[#09090B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#16A34A] active:scale-[0.98]"
          >
            <FaAndroid className="h-4 w-4" aria-hidden="true" />
            <span>Download for Android</span>
          </a>
          <span
            aria-disabled="true"
            className="flex min-h-[50px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-[7px] border border-[#E6E6E2] bg-[#F8F8F6] px-6 text-sm font-semibold text-[#52525B]"
          >
            <FaApple className="h-4 w-4" aria-hidden="true" />
            <span>Download for iOS (Upcoming)</span>
          </span>
        </div>
      </div>
    </>
  );
}
