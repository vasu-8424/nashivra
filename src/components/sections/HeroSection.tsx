"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { motion } from "framer-motion";
import { SVG_SHAPES, SvgGlassPanel } from "@/components/ClippedSvgAssets";
import { Float3D, HeroFadeUp, MaskReveal } from "@/components/MotionPrimitives";
import { NASHIVRA_BRAND } from "@/data/nashivra";
import { pctX, pctY, u } from "@/lib/stage";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-hero-gradient"
    >
      {/* Desktop 1366x768 proportional reference stage */}
      <div
        className="hidden lg:block relative mx-auto w-full max-w-[1366px]"
        style={{ aspectRatio: "1366 / 768", containerType: "inline-size" }}
      >
        {/* Right-side Tablet Photograph (aligned with glass panel at top: 114px) */}
        <MaskReveal
          delay={0.22}
          className="absolute overflow-hidden"
          style={{
            left: pctX(687.95),
            top: pctY(114),
            width: pctX(754.57),
            height: pctY(617.48),
            borderRadius: u(45),
          }}
        >
          <img
            src="/assets/photo-hero-tablet.webp"
            alt="Nashivra software, CampusOS, Learn, and Young Innovators dashboard displayed on a tablet"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            draggable={false}
            style={{
              position: "absolute",
              left: "-28.539%",
              top: "-16.277%",
              width: "143.525%",
              height: "116.765%",
              maxWidth: "none",
              objectFit: "cover",
            }}
          />
        </MaskReveal>

        {/* Upper-right 3D Blue Tubular Shape */}
        <Float3D
          amplitude={7}
          duration={9}
          delay={0.2}
          className="pointer-events-none absolute z-20"
          style={{
            left: pctX(1352 - 396.5 / 2),
            top: pctY(96 - 385.1 / 2),
            width: pctX(396.5),
            height: pctY(385.1),
          }}
        >
          <img
            src="/assets/shape-hero-top-right.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-contain"
            style={{ transform: "rotate(-9.58deg)" }}
          />
        </Float3D>

        {/* Left Translucent Glass Panel */}
        <HeroFadeUp
          delay={0.05}
          y={16}
          className="absolute z-10"
          style={{
            left: pctX(65.51),
            top: pctY(114),
            width: pctX(567.17),
            height: pctY(617.49),
          }}
        >
          <SvgGlassPanel
            shape={SVG_SHAPES.HERO_GLASS}
            gradFrom="rgba(253, 255, 255, 0.44)"
            gradMid="rgba(24, 92, 194, 0.34)"
            gradTo="rgba(2, 14, 40, 0.56)"
            gradDir="tl-br"
            strokeStart="rgba(255, 255, 255, 0.72)"
            strokeEnd="rgba(255, 255, 255, 0.16)"
            strokeWidth={1.15}
            className="absolute inset-0 w-full h-full"
          />

          {/* Glass Panel Content */}
          <div className="relative z-10 w-full h-full">
            <HeroFadeUp
              delay={0.12}
              y={10}
              className="absolute font-mono-tech uppercase text-[#feffff] font-medium"
              style={{
                left: "10.506%",
                top: "7.8%",
                fontSize: u(17),
                lineHeight: u(22),
                letterSpacing: "0.14em",
              }}
            >
              {NASHIVRA_BRAND.name}
            </HeroFadeUp>

            <div
              className="absolute text-[#feffff] font-display"
              style={{
                left: "10.506%",
                top: "17.2%",
                width: "84%",
              }}
            >
              <HeroFadeUp delay={0.22} y={16}>
                <Heading
                  level={1}
                  className="font-display font-normal text-[#feffff] m-0 p-0"
                  style={{
                    fontSize: u(64),
                    lineHeight: u(70),
                    letterSpacing: "-0.025em",
                    fontWeight: 400,
                  }}
                >
                  <span className="block">ONE VISION.</span>
                  <motion.span
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.34,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block font-bold"
                  >
                    MANY PATHS.
                  </motion.span>
                </Heading>
              </HeroFadeUp>
            </div>

            <HeroFadeUp
              delay={0.44}
              y={12}
              className="absolute font-mono-tech text-[#feffff]"
              style={{
                left: "10.506%",
                top: "44.5%",
                width: "81%",
                fontSize: u(19.5),
                lineHeight: u(27),
              }}
            >
              <p className="m-0 font-bold">
                {NASHIVRA_BRAND.supportingHeadline}
              </p>
            </HeroFadeUp>

            <HeroFadeUp
              delay={0.52}
              y={12}
              className="absolute font-mono-tech text-[#feffff]"
              style={{
                left: "10.506%",
                top: "56.2%",
                width: "83%",
                fontSize: u(17),
                lineHeight: u(26),
              }}
            >
              <p className="m-0">{NASHIVRA_BRAND.description}</p>
            </HeroFadeUp>

            <HeroFadeUp
              delay={0.62}
              y={10}
              className="absolute"
              style={{
                left: "10.436%",
                top: "82.6%",
                width: "44%",
                height: "8.2%",
              }}
            >
              <a
                href="#pillars"
                className="flex h-full w-full items-center justify-center bg-[#006eef] hover:bg-[#147df7] active:bg-[#005ed1] transition-colors duration-200 font-mono-tech font-medium uppercase text-[#feffff] no-underline tracking-[0.06em]"
                style={{
                  borderRadius: u(7.56),
                  fontSize: u(16.5),
                  lineHeight: 1,
                }}
              >
                EXPLORE NASHIVRA
              </a>
            </HeroFadeUp>
          </div>
        </HeroFadeUp>

        {/* Lower-left 3D Blue Tubular Shape */}
        <Float3D
          amplitude={6}
          duration={7.5}
          delay={0.5}
          className="pointer-events-none absolute z-20"
          style={{
            left: pctX(-8.04 - 238.2 / 2),
            top: pctY(656 - 236.5 / 2),
            width: pctX(238.2),
            height: pctY(236.5),
          }}
        >
          <img
            src="/assets/shape-hero-bottom-left.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-contain"
            style={{ transform: "rotate(-9.58deg)" }}
          />
        </Float3D>
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden relative px-5 sm:px-8 pt-28 sm:pt-32 pb-20 md:pb-24 max-w-5xl mx-auto">
        <div className="pointer-events-none absolute top-14 -right-10 w-40 sm:w-52 opacity-95 z-20">
          <Float3D amplitude={5} duration={8}>
            <img
              src="/assets/shape-hero-top-right.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="w-full h-auto"
              style={{ transform: "rotate(-9.58deg)" }}
            />
          </Float3D>
        </div>

        <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="relative md:col-span-6 w-full">
            <SvgGlassPanel
              shape={SVG_SHAPES.HERO_GLASS}
              gradFrom="rgba(253, 255, 255, 0.44)"
              gradMid="rgba(24, 92, 194, 0.34)"
              gradTo="rgba(2, 14, 40, 0.56)"
              gradDir="tl-br"
              strokeStart="rgba(255, 255, 255, 0.72)"
              strokeEnd="rgba(255, 255, 255, 0.16)"
              strokeWidth={1.15}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
            <div className="relative z-10 px-6 sm:px-9 py-9 sm:py-11">
              <p className="font-mono-tech text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#feffff] mb-3.5">
                {NASHIVRA_BRAND.name}
              </p>
              <Heading
                level={1}
                className="font-display font-normal text-[#feffff] text-[38px] sm:text-5xl leading-[1.06] tracking-[-0.025em] mb-4"
              >
                <span className="block">ONE VISION.</span>
                <span className="block font-bold">MANY PATHS.</span>
              </Heading>
              <p className="font-mono-tech text-base sm:text-lg font-bold text-[#feffff] leading-snug mb-3">
                {NASHIVRA_BRAND.supportingHeadline}
              </p>
              <p className="font-mono-tech text-sm sm:text-base text-[#feffff] leading-[1.65] mb-6 max-w-md">
                {NASHIVRA_BRAND.description}
              </p>
              <a
                href="#pillars"
                className="inline-flex items-center justify-center bg-[#006eef] hover:bg-[#147df7] transition-colors text-[#feffff] font-mono-tech text-sm sm:text-base font-medium uppercase tracking-wider px-7 py-3.5 rounded-[7.5px] no-underline"
              >
                EXPLORE NASHIVRA
              </a>
            </div>
          </div>

          <div className="md:col-span-6 relative w-full aspect-[16/11] md:aspect-[4/3] overflow-hidden rounded-[28px] sm:rounded-[36px]">
            <img
              src="/assets/photo-hero-tablet.webp"
              alt="Nashivra software, CampusOS, Learn, and Young Innovators dashboard displayed on a tablet"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-cover object-[70%_55%] scale-[1.28]"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-6 -left-10 md:-bottom-10 md:-left-14 w-32 sm:w-36 z-10">
          <Float3D amplitude={4} duration={7}>
            <img
              src="/assets/shape-hero-bottom-left.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="w-full h-auto"
              style={{ transform: "rotate(-9.58deg)" }}
            />
          </Float3D>
        </div>
      </div>
    </section>
  );
}
