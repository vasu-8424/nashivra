"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { SVG_SHAPES, SvgGlassPanel } from "@/components/ClippedSvgAssets";
import { Float3D, ScrollReveal } from "@/components/MotionPrimitives";
import { ABOUT_CONTENT, NASHIVRA_BRAND } from "@/data/nashivra";

export function AboutVisionSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1366px] px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Chamfered Glass Panel with Original Unedited Nashivra Logo */}
          <ScrollReveal className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[460px] aspect-[567/617] flex items-center justify-center p-6 sm:p-10">
              <SvgGlassPanel
                shape={SVG_SHAPES.HERO_GLASS}
                gradFrom="rgba(253, 255, 255, 0.36)"
                gradMid="rgba(24, 92, 194, 0.28)"
                gradTo="rgba(2, 14, 40, 0.45)"
                gradDir="tl-br"
                strokeStart="rgba(255, 255, 255, 0.72)"
                strokeEnd="rgba(255, 255, 255, 0.16)"
                strokeWidth={1.15}
                className="absolute inset-0 w-full h-full pointer-events-none"
              />

              <div className="relative z-10 flex flex-col items-center text-center gap-4 sm:gap-6">
                <div
                  className="h-36 w-36 sm:h-48 sm:w-48 lg:h-52 lg:w-52 rounded-full overflow-hidden border border-white/60 shadow-[0_20px_54px_rgba(0,0,0,0.5)] bg-white p-1.5"
                  style={{ maxWidth: "208px", maxHeight: "208px", flexShrink: 0 }}
                >
                  <img
                    src={NASHIVRA_BRAND.logoPath}
                    alt="Official Nashivra logo"
                    width={208}
                    height={208}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                    style={{
                      width: "100%",
                      height: "100%",
                      maxWidth: "208px",
                      maxHeight: "208px",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                </div>
                <div className="font-mono-tech text-[#feffff]">
                  <p className="m-0 text-sm sm:text-base font-bold tracking-[0.2em] uppercase">
                    {NASHIVRA_BRAND.domain}
                  </p>
                </div>
              </div>
            </div>

            <div className="pointer-events-none hidden sm:block absolute -bottom-10 -left-10 w-36 z-20">
              <Float3D amplitude={6} duration={8}>
                <img
                  src="/assets/shape-hero-bottom-left.webp"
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

          {/* Right About + Vision & Mission */}
          <div className="lg:col-span-7 space-y-8">
            <ScrollReveal delay={0.08}>
              <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef] mb-3.5">
                {ABOUT_CONTENT.eyebrow}
              </p>
              <Heading
                level={2}
                className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] tracking-[-0.025em] mb-6"
              >
                {ABOUT_CONTENT.headingStart}{" "}
                <span className="font-bold">{ABOUT_CONTENT.headingBold}</span>
              </Heading>
              <div className="space-y-4 font-mono-tech text-base sm:text-[17px] text-[#feffff]/95 leading-[1.7] max-w-2xl">
                {ABOUT_CONTENT.body.map((paragraph) => (
                  <p key={paragraph} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <ScrollReveal delay={0.14}>
                <div className="h-full rounded-[30px] border border-white/55 bg-deep-card-gradient p-8 font-mono-tech text-[#feffff] shadow-[0_14px_36px_rgba(0,0,0,0.4)]">
                  <p className="m-0 mb-3 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#b4e3ef]">
                    OUR VISION
                  </p>
                  <p className="text-base sm:text-[17px] leading-[1.65] m-0">
                    {ABOUT_CONTENT.vision}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="h-full rounded-[30px] border border-white/55 bg-[#06183a]/75 backdrop-blur-md p-8 font-mono-tech text-[#feffff] shadow-[0_14px_36px_rgba(0,0,0,0.4)]">
                  <p className="m-0 mb-3 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#b4e3ef]">
                    OUR MISSION
                  </p>
                  <p className="text-base sm:text-[17px] leading-[1.65] m-0">
                    {ABOUT_CONTENT.mission}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
