"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { SVG_SHAPES, SvgGlassPanel } from "@/components/ClippedSvgAssets";
import { Float3D, ScrollReveal } from "@/components/MotionPrimitives";
import { NASHIVRA_BRAND } from "@/data/nashivra";

export function FounderSection() {
  const { founder, logoPath } = NASHIVRA_BRAND;

  return (
    <section
      id="founder"
      className="relative w-full overflow-hidden bg-testimonials-gradient py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1366px] px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Chamfered Glass Identity Panel */}
          <ScrollReveal className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[460px] aspect-[567/617] flex flex-col items-center justify-center p-6 sm:p-10 text-center">
              <SvgGlassPanel
                shape={SVG_SHAPES.CONTACT_GLASS}
                gradFrom="rgba(250, 253, 255, 0.42)"
                gradMid="rgba(24, 92, 194, 0.32)"
                gradTo="rgba(2, 16, 44, 0.56)"
                gradDir="br-tl"
                strokeStart="rgba(255, 255, 255, 0.72)"
                strokeEnd="rgba(255, 255, 255, 0.16)"
                strokeWidth={1.15}
                className="absolute inset-0 w-full h-full pointer-events-none"
              />

              <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6">
                <div
                  className="h-36 w-36 sm:h-48 sm:w-48 rounded-full overflow-hidden border border-white/65 bg-white p-1.5 shadow-[0_18px_46px_rgba(0,0,0,0.45)]"
                  style={{ maxWidth: "192px", maxHeight: "192px", flexShrink: 0 }}
                >
                  <img
                    src={logoPath}
                    alt="Nashivra brand emblem"
                    width={192}
                    height={192}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                    style={{
                      width: "100%",
                      height: "100%",
                      maxWidth: "192px",
                      maxHeight: "192px",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                </div>
                <div className="font-mono-tech text-[#feffff]">
                  <p className="m-0 text-lg sm:text-2xl font-bold uppercase tracking-wide">
                    {founder.name}
                  </p>
                  <p className="m-0 mt-1.5 text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef]">
                    {founder.designation}, Nashivra
                  </p>
                </div>
              </div>
            </div>

            <div className="pointer-events-none hidden sm:block absolute -top-8 -right-8 w-40 z-20">
              <Float3D amplitude={6} duration={9}>
                <img
                  src="/assets/shape-hero-top-right.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                  style={{ transform: "rotate(-9.58deg)" }}
                />
              </Float3D>
            </div>
          </ScrollReveal>

          {/* Right Founder Story & Quote */}
          <ScrollReveal delay={0.1} className="lg:col-span-7 space-y-7">
            <div>
              <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef] mb-3.5 m-0">
                {founder.label}
              </p>
              <Heading
                level={2}
                className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.025em] m-0"
              >
                {founder.heading}
              </Heading>
            </div>

            <div className="space-y-4 font-mono-tech text-base sm:text-[17px] text-[#feffff]/95 leading-[1.7] max-w-2xl">
              {founder.bio.map((paragraph) => (
                <p key={paragraph} className="m-0">
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="m-0 rounded-[30px] border border-white/60 bg-[#04163a]/75 backdrop-blur-md p-7 sm:p-8 font-mono-tech text-base sm:text-lg font-bold text-[#feffff] leading-[1.65] max-w-2xl shadow-[0_14px_36px_rgba(0,0,0,0.35)]">
              {founder.quote}
            </blockquote>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
