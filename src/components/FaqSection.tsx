"use client";

import { useState } from "react";
import { LuArrowUpRight, LuPlus } from "react-icons/lu";
import { FAQ_ITEMS, STICKO_LINKS } from "@/src/data/sticko";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E6E6E2] bg-[#FFFFFF] pt-24 pb-20 lg:flex lg:min-h-[100svh] lg:items-center lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1220px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Clean Sentence-Case Heading + Channel Reference */}
          <div className="lg:col-span-5">
            <h2
              id="faq-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-bold tracking-[-0.032em] text-[#09090B]"
            >
              Panduan instalasi
              <br />
              dan tanya jawab.
            </h2>
            <p className="mt-4 max-w-[40ch] text-base leading-[1.6] text-[#52525B]">
              Hal praktis seputar instalasi Android, batas durasi stiker audio, target
              WhatsApp, paket kurasi developer, hingga backup ZIP lokal.
            </p>

            <div className="mt-8 border-t border-[#E6E6E2] pt-5">
              <p className="text-sm font-bold text-[#09090B]">
                Butuh info rilis terbaru?
              </p>
              <p className="mt-1 max-w-[38ch] text-sm leading-[1.6] text-[#52525B]">
                Catatan pembaruan dan kiriman stiker audio harian dibagikan langsung di
                Channel WhatsApp resmi Sticko.
              </p>
              <a
                href={STICKO_LINKS.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#09090B] underline decoration-[#09090B]/25 underline-offset-4 transition-colors hover:text-[#16A34A] hover:decoration-[#16A34A]"
              >
                <span>Buka Channel WhatsApp Sticko</span>
                <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column (7 cols): Crisp Monochrome Hairline Accordion */}
          <div className="divide-y divide-[#E6E6E2] border-y border-[#E6E6E2] lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-btn-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`relative transition-colors duration-200 ${
                    isOpen ? "bg-[#F8F8F6]" : "bg-transparent"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-[2px] transition-colors duration-200 ${
                      isOpen ? "bg-[#09090B]" : "bg-transparent"
                    }`}
                  />

                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[68px] w-full items-center justify-between gap-5 px-4 py-4 text-left transition-colors hover:bg-[#F8F8F6]/70 sm:px-5"
                    >
                      <span
                        className={`text-[15.5px] leading-[1.4] tracking-[-0.01em] text-[#09090B] sm:text-base ${
                          isOpen ? "font-bold" : "font-semibold"
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] border transition-colors duration-200 ${
                          isOpen
                            ? "border-[#09090B] bg-[#09090B] text-white"
                            : "border-[#E6E6E2] bg-white text-[#09090B]"
                        }`}
                      >
                        <LuPlus
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-5 text-[14.5px] leading-[1.68] text-[#52525B] sm:px-5 sm:pr-14 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
