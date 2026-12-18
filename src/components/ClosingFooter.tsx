import Image from "next/image";
import { LuArrowUpRight, LuBot } from "react-icons/lu";
import {
  FaAndroid,
  FaApple,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { STICKO_LINKS, STICKO_META } from "@/src/data/sticko";
import type { CreatorLinks } from "@/src/lib/creator-links";
import { FooterSupportCard } from "@/src/components/FooterSupportCard";
import { WebGLStudioShader } from "@/src/components/motion/WebGLStudioShader";

const CLOSING_SPECS = [
  { label: "Platform", value: "Android · iOS (Upcoming)" },
  { label: "Format paket", value: "Statis · Animasi · Audio · Brat" },
  { label: "Target WhatsApp", value: "Original · Business · Dual App" },
  { label: "Distribusi & data", value: "GitHub Releases · Backup ZIP lokal" },
] as const;

const FOOTER_NAV_LINKS = [
  { label: "Format Studio", href: "#format" },
  { label: "Koleksi Stiker", href: "#fitur" },
  { label: "Bot WA & Logo", href: "#bot-wa" },
  { label: "Panduan & FAQ", href: "#faq" },
] as const;

interface ClosingFooterProps {
  creatorLinks: CreatorLinks;
}

export function ClosingFooter({ creatorLinks }: ClosingFooterProps) {
  const socialAccounts = [
    {
      id: "instagram",
      label: "Instagram",
      href: creatorLinks.instagramUrl,
      Icon: FaInstagram,
    },
    {
      id: "tiktok",
      label: "TikTok",
      href: creatorLinks.tiktokUrl,
      Icon: FaTiktok,
    },
    {
      id: "x",
      label: "X (Twitter)",
      href: creatorLinks.twitterUrl,
      Icon: FaXTwitter,
    },
    {
      id: "facebook",
      label: "Facebook",
      href: creatorLinks.facebookUrl,
      Icon: FaFacebookF,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: creatorLinks.linkedinUrl,
      Icon: FaLinkedinIn,
    },
  ].filter((item): item is typeof item & { href: string } => Boolean(item.href));

  const hasSupportCard = Boolean(
    creatorLinks.supportMeUrl || creatorLinks.supportEmail
  );

  return (
    <footer
      data-header-theme="dark"
      aria-labelledby="closing-heading"
      className="relative overflow-hidden bg-[#09090B] text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between"
    >
      <WebGLStudioShader variant="obsidian-finale" />

      {/* Velvet Obsidian Closing CTA Band */}
      <div className="relative z-10 border-b border-white/10 pt-24 pb-16 md:pt-28 md:pb-20 lg:flex lg:flex-1 lg:items-center">
        <div className="mx-auto w-full max-w-[1220px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left (7 cols): Modern Sentence-Case Closing Statement + Action Pair */}
            <div className="lg:col-span-7">
              <h2
                id="closing-heading"
                className="font-display text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.05] font-bold tracking-[-0.036em] text-white"
              >
                Pasang Sticko di
                <br />
                Android sekarang.
              </h2>

              <p className="mt-4 max-w-[48ch] text-base leading-[1.6] text-[#A1A1AA] sm:text-[17px]">
                Gratis tanpa login. Kelola stiker statis, GIF animasi, audio MP4, dan teks
                Brat lalu sinkronkan paket stiker dalam satu ketuk ke WhatsApp.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={STICKO_LINKS.downloadAndroidApk}
                  download="sticko-app-2.0.2.apk"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[7px] border border-[#C8F900] bg-[#C8F900] px-6 text-sm font-bold text-[#09090B] transition-colors duration-200 hover:border-white hover:bg-white active:scale-[0.98] sm:w-auto"
                >
                  <FaAndroid className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span>Download for Android</span>
                </a>

                <span
                  aria-disabled="true"
                  className="inline-flex min-h-[50px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-[7px] border border-white/12 bg-[#121215]/90 px-6 text-sm font-semibold text-[#A1A1AA] sm:w-auto"
                >
                  <FaApple className="h-[17px] w-[17px]" aria-hidden="true" />
                  <span>Download for iOS (Upcoming)</span>
                </span>
              </div>
            </div>

            {/* Right (5 cols): Clean Hairline Quick-Spec Ledger */}
            <dl className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
              {CLOSING_SPECS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-3.5"
                >
                  <dt className="text-xs font-medium text-[#A1A1AA]">{item.label}</dt>
                  <dd className="text-sm font-semibold text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Editorial 4-Zone Obsidian Footer */}
      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-6 py-10 md:px-10 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6 xl:gap-10">
          {/* Column 1: Bare Transparent Brand Mark + Tactile Social Media Dock */}
          <div
            className={
              hasSupportCard
                ? "md:col-span-6 lg:col-span-4"
                : "md:col-span-4 lg:col-span-5"
            }
          >
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-none border-0 bg-transparent">
                <Image
                  src="/brand/sticko-v2-mark.png"
                  alt="Logo Sticko"
                  width={36}
                  height={36}
                  loading="eager"
                  className="h-full w-full rounded-none object-contain"
                />
              </span>
              <span className="font-display text-[19px] font-bold tracking-[-0.03em] text-white">
                Sticko
              </span>
            </div>

            <p className="mt-3.5 max-w-[36ch] text-sm leading-[1.6] text-[#A1A1AA]">
              Studio stiker WhatsApp gratis untuk menemukan, membuat, dan menyinkronkan
              paket stiker langsung dari perangkat Android.
            </p>

            {socialAccounts.length > 0 && (
              <div className="mt-5">
                <p className="text-[11px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
                  Sosial Media
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {socialAccounts.map(({ id, label, href, Icon }) => (
                    <a
                      key={id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-[7px] border border-white/12 bg-white/[0.03] text-[#D4D4D8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8F900]/70 hover:bg-[#C8F900]/10 hover:text-[#C8F900] active:scale-[0.96]"
                    >
                      <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Column 2: Official Product Releases & WhatsApp Community */}
          <div
            className={
              hasSupportCard
                ? "md:order-3 md:col-span-6 lg:order-2 lg:col-span-3"
                : "md:col-span-5 lg:col-span-4"
            }
          >
            <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
              Rilis &amp; Komunitas
            </p>
            <ul className="mt-2.5 space-y-0.5">
              <li>
                <a
                  href={STICKO_LINKS.githubReleases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#C8F900]"
                >
                  <FaGithub
                    className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#C8F900]"
                    aria-hidden="true"
                  />
                  <span>GitHub Releases</span>
                  <LuArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={STICKO_LINKS.whatsappChatbot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#C8F900]"
                >
                  <LuBot
                    className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#C8F900]"
                    aria-hidden="true"
                  />
                  <span>Chatbot WhatsApp</span>
                  <LuArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={STICKO_LINKS.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#C8F900]"
                >
                  <FaWhatsapp
                    className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#C8F900]"
                    aria-hidden="true"
                  />
                  <span>Channel WhatsApp</span>
                  <LuArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Page Sections */}
          <div
            className={
              hasSupportCard
                ? "md:order-4 md:col-span-6 lg:order-3 lg:col-span-2"
                : "md:col-span-3"
            }
          >
            <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
              Navigasi
            </p>
            <ul className="mt-2.5 space-y-0.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-white transition-colors hover:text-[#C8F900]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Creator Support & Direct Email Micro-Card */}
          {hasSupportCard && (
            <div className="md:order-2 md:col-span-6 lg:order-4 lg:col-span-3">
              <FooterSupportCard
                supportMeUrl={creatorLinks.supportMeUrl}
                supportEmail={creatorLinks.supportEmail}
              />
            </div>
          )}
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-xs font-medium text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>© 2026 Sticko · {STICKO_META.creator}</p>
          <p>Gratis untuk Android · iOS (Upcoming)</p>
        </div>
      </div>
    </footer>
  );
}
