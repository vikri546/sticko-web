"use client";

import { useEffect, useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuCheck,
  LuCoffee,
  LuCopy,
  LuHeart,
  LuMail,
} from "react-icons/lu";

interface FooterSupportCardProps {
  supportMeUrl: string | null;
  supportEmail: string | null;
}

export function FooterSupportCard({
  supportMeUrl,
  supportEmail,
}: FooterSupportCardProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!supportMeUrl && !supportEmail) {
    return null;
  }

  const handleCopyEmail = async () => {
    if (!supportEmail) return;
    try {
      await navigator.clipboard.writeText(supportEmail);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("textarea");
      input.value = supportEmail;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="rounded-[7px] border border-white/12 bg-[#121215]/95 p-4 xl:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full bg-[#16A34A]"
            aria-hidden="true"
          />
          <p className="text-xs font-semibold tracking-wider text-white uppercase">
            Dukung Kreator
          </p>
        </div>
        <LuHeart className="h-3.5 w-3.5 text-[#C8F900]" aria-hidden="true" />
      </div>

      <p className="mt-2.5 text-xs leading-[1.6] text-[#A1A1AA]">
        Sticko dibangun mandiri dan gratis tanpa iklan. Bantu pengembangan rilis
        berikutnya atau hubungi langsung lewat email.
      </p>

      <div className="mt-4 space-y-2">
        {supportMeUrl && (
          <a
            href={supportMeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[7px] border border-white bg-white px-3.5 text-xs font-bold text-[#09090B] transition-colors duration-200 hover:border-[#C8F900] hover:bg-[#C8F900] active:scale-[0.98]"
          >
            <span className="inline-flex items-center gap-2">
              <LuCoffee className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Support Me</span>
            </span>
            <LuArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        )}

        {supportEmail && (
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${supportEmail}`}
              title={`Kirim email ke ${supportEmail}`}
              className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[7px] border border-white/12 bg-white/[0.03] px-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.07] active:scale-[0.98] xl:gap-2 xl:px-3"
            >
              <LuMail
                className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">
                {copied ? "Tersalin" : "Email Support"}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied ? "Alamat email berhasil disalin" : "Salin alamat email dukungan"
              }
              title={copied ? "Email tersalin" : "Salin alamat email"}
              className={`inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[7px] border transition-colors duration-200 active:scale-[0.96] ${
                copied
                  ? "border-[#C8F900] bg-[#C8F900]/15 text-[#C8F900]"
                  : "border-white/12 bg-white/[0.03] text-[#D4D4D8] hover:border-white/35 hover:text-white"
              }`}
            >
              {copied ? (
                <LuCheck className="h-4 w-4" aria-hidden="true" />
              ) : (
                <LuCopy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>

      <span className="sr-only" aria-live="polite">
        {copied ? "Alamat email dukungan berhasil disalin ke papan klip." : ""}
      </span>
    </div>
  );
}
