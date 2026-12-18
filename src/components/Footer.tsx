"use client";

import React from "react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { NASHIVRA_BRAND } from "@/data/nashivra";

const EXPLORE_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "INITIATIVES", href: "#initiatives" },
  { label: "PROJECTS", href: "#projects" },
  { label: "OFFERINGS", href: "#offerings" },
  { label: "FOUNDER", href: "#founder" },
  { label: "COLLABORATION", href: "#collaboration" },
] as const;

const ECOSYSTEM_LINKS = [
  { label: "Nashivra Software", href: "#offerings" },
  { label: "Nashivra Tech", href: "#initiatives" },
  { label: "Young Innovators Challenge", href: "#young-innovators" },
  { label: "Nashivra CampusOS", href: "#projects" },
  { label: "Nashivra Learn", href: "#projects" },
  { label: "Nashivra Innovate", href: "#projects" },
] as const;

/** Architectural footer over an unblurred city-crowd motion video stage + glass directory dock. */
export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-black text-[#feffff]">
      {/* Full-bleed background video: rushing commuters with one poised figure facing the viewer */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/assets/video/footer-crowd-poster.webp"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[66%_16%] sm:object-[66%_18%]"
      >
        <source src="/assets/video/footer-crowd.mp4" type="video/mp4" />
      </video>

      {/* Directional navy contrast gradient: darker on left for text, clear window over center-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(2, 10, 26, 0.84) 0%, rgba(4, 18, 44, 0.56) 44%, rgba(8, 31, 62, 0.14) 68%, rgba(2, 10, 26, 0.48) 100%)",
        }}
      />

      {/* Top & bottom black vignette blending smoothly from Enquiry section & into bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.08) 16%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.86) 100%)",
        }}
      />

      {/* Top luminous hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(180,227,239,0.55) 35%, rgba(27,104,207,0.85) 50%, rgba(180,227,239,0.55) 65%, rgba(255,255,255,0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1366px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-10 sm:pb-12">
        {/* Upper Clear Video Showcase Band (rushing crowd & sharp standing figure remain visible on right) */}
        <div className="min-h-[260px] sm:min-h-[300px] lg:min-h-[340px] flex flex-col justify-center pb-10 sm:pb-12">
          <div className="max-w-xl space-y-5">
            <p className="inline-flex items-center rounded-full border border-[#b4e3ef]/55 bg-[#04142d]/78 backdrop-blur-sm px-4 py-1.5 font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#b4e3ef] m-0">
              CONTACT US — BE THE ONE WHO STANDS APART.
            </p>
            <h2 className="font-display font-normal text-3xl sm:text-5xl lg:text-[52px] leading-[1.06] tracking-[-0.025em] text-[#feffff] m-0 drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              In a fast-moving world,{" "}
              <span className="font-bold text-[#b4e3ef]">
                build with clarity.
              </span>
            </h2>
            <p className="font-mono-tech text-sm sm:text-base text-[#feffff]/90 leading-[1.65] m-0 max-w-lg drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              {NASHIVRA_BRAND.name} · {NASHIVRA_BRAND.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 bg-[#006eef] hover:bg-[#147df7] active:bg-[#005ed1] transition-colors text-[#feffff] font-mono-tech text-xs sm:text-sm font-medium uppercase tracking-[0.12em] px-6 py-3.5 rounded-[7.56px] no-underline shadow-[0_8px_24px_rgba(0,110,239,0.35)]"
              >
                <span>CONTACT US</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={NASHIVRA_BRAND.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/50 bg-[#04142d]/78 hover:bg-[#081f3e] hover:border-[#b4e3ef] transition-colors text-[#feffff] font-mono-tech text-xs sm:text-sm uppercase tracking-[0.1em] px-5 py-3.5 rounded-[7.56px] no-underline backdrop-blur-sm"
              >
                <span>WHATSAPP {NASHIVRA_BRAND.whatsapp.display}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Lower Translucent Glass Architectural Directory */}
        <div
          className="relative overflow-hidden rounded-tl-[32px] rounded-tr-[14px] rounded-br-[32px] rounded-bl-[14px] sm:rounded-tl-[40px] sm:rounded-br-[40px] border border-white/30 p-6 sm:p-8 lg:p-11 backdrop-blur-md"
          style={{
            background:
              "linear-gradient(145deg, rgba(16, 62, 124, 0.38) 0%, rgba(4, 18, 44, 0.78) 54%, rgba(2, 10, 26, 0.88) 100%)",
            boxShadow:
              "0 24px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.24)",
          }}
        >
          {/* Directory Columns */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-white/15">
            {/* Brand Lockup Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-4">
                <a
                  href="#hero"
                  className="flex h-14 w-14 items-center justify-center rounded-full overflow-hidden border border-white/75 bg-white p-[3px] shrink-0 shadow-[0_8px_22px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-[1.03]"
                  style={{
                    width: "56px",
                    height: "56px",
                    minWidth: "56px",
                    maxWidth: "56px",
                    maxHeight: "56px",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={NASHIVRA_BRAND.logoPath}
                    alt="Official Nashivra logo"
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                    style={{
                      width: "100%",
                      height: "100%",
                      maxWidth: "56px",
                      maxHeight: "56px",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                </a>
                <div>
                  <span className="block font-display text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-[#feffff] leading-none mb-1">
                    {NASHIVRA_BRAND.name}
                  </span>
                  <span className="block font-mono-tech text-xs text-[#b4e3ef]">
                    {NASHIVRA_BRAND.founder.name} ·{" "}
                    {NASHIVRA_BRAND.founder.designation}
                  </span>
                </div>
              </div>
              <p className="font-mono-tech text-sm leading-[1.68] text-[#feffff]/85 m-0 max-w-sm">
                {NASHIVRA_BRAND.description}
              </p>
            </div>

            <div className="lg:col-span-2 space-y-3.5">
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#b4e3ef] m-0">
                EXPLORE
              </p>
              <ul className="list-none m-0 p-0 space-y-2.5 font-mono-tech text-xs sm:text-[13px] tracking-[0.12em]">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-[#feffff]/90 hover:text-[#b4e3ef] transition-colors no-underline"
                    >
                      <span
                        aria-hidden="true"
                        className="h-[1.5px] w-2 bg-white/45 group-hover:w-4 group-hover:bg-[#b4e3ef] transition-all duration-200"
                      />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3.5">
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#b4e3ef] m-0">
                PLATFORMS &amp; INITIATIVES
              </p>
              <ul className="list-none m-0 p-0 space-y-2.5 font-mono-tech text-xs sm:text-[13px]">
                {ECOSYSTEM_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[#feffff]/90 hover:text-[#b4e3ef] transition-colors no-underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3.5">
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#b4e3ef] m-0">
                DIRECT CHANNELS
              </p>
              <div className="space-y-3 font-mono-tech text-xs sm:text-[13px]">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#feffff]/65 mb-0.5">
                    WhatsApp &amp; Direct
                  </span>
                  <a
                    href={NASHIVRA_BRAND.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#b4e3ef] hover:text-white transition-colors no-underline"
                  >
                    <span>{NASHIVRA_BRAND.whatsapp.display}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#feffff]/65 mb-0.5">
                    Web Domain
                  </span>
                  <a
                    href={NASHIVRA_BRAND.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#feffff]/90 hover:text-[#b4e3ef] transition-colors no-underline"
                  >
                    {NASHIVRA_BRAND.domain}
                  </a>
                </div>

                <div className="pt-1">
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#feffff]/65 mb-2">
                    Social
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {NASHIVRA_BRAND.social.map((item) => (
                      <a
                        key={item.platform}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs text-[#feffff] hover:border-[#b4e3ef]/70 hover:text-[#b4e3ef] transition-colors no-underline"
                      >
                        <span>{item.platform}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Colophon */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 font-mono-tech text-xs text-[#feffff]/80">
            <p className="m-0">
              {NASHIVRA_BRAND.name} · {NASHIVRA_BRAND.domain} · Software,
              Technology, Education &amp; Innovation
            </p>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] text-[#b4e3ef] hover:text-white transition-colors no-underline self-start sm:self-auto"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
