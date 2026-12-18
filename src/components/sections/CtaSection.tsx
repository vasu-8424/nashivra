"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import {
  SVG_SHAPES,
  SvgClippedPhoto,
  SvgGlassPanel,
} from "@/components/ClippedSvgAssets";
import {
  Float3D,
  MaskReveal,
  ScrollReveal,
} from "@/components/MotionPrimitives";
import { pctX, pctY, u } from "@/lib/stage";

export function CtaSection() {
  return (
    <section id="cta" className="relative w-full overflow-hidden bg-black">
      {/* Desktop 1366x768 proportional reference stage */}
      <div
        className="hidden lg:block relative mx-auto w-full max-w-[1366px]"
        style={{ aspectRatio: "1366 / 768", containerType: "inline-size" }}
      >
        {/* Seamless Lower Continuation of Testimonials Left Stepped Shape */}
        <div
          className="pointer-events-none absolute z-10"
          style={{
            left: pctX(-43.28),
            top: pctY(-188.42),
            width: pctX(339.13),
            height: pctY(223.24),
          }}
        >
          <SvgGlassPanel
            shape={SVG_SHAPES.TESTIMONIALS_LEFT_STEPPED}
            gradFrom="rgba(244, 249, 255, 0.50)"
            gradMid="rgba(126, 183, 244, 0.25)"
            gradTo="rgba(0, 109, 219, 0.02)"
            gradDir="b-t"
            strokeStart="rgba(255, 255, 255, 0.14)"
            strokeEnd="rgba(255, 255, 255, 0.72)"
            strokeWidth={1.15}
          />
        </div>

        {/* Left Oversized White Headline */}
        <ScrollReveal
          delay={0.05}
          y={16}
          className="absolute z-20"
          style={{
            left: pctX(87.2),
            top: pctY(120),
            width: pctX(560),
          }}
        >
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] m-0 p-0"
            style={{
              fontSize: u(72),
              lineHeight: u(78),
              letterSpacing: "-0.025em",
              fontWeight: 400,
            }}
          >
            <span className="block">ONE VISION.</span>
            <span className="block font-bold">MANY</span>
            <span className="block font-bold">POSSIBILITIES.</span>
          </Heading>

          <p
            className="font-mono-tech uppercase text-[#feffff] m-0"
            style={{
              marginTop: u(22),
              fontSize: u(20),
              lineHeight: u(28),
            }}
          >
            READY TO TURN AN IDEA INTO ACTION?
          </p>
        </ScrollReveal>

        {/* WORK WITH NASHIVRA Button */}
        <ScrollReveal
          delay={0.22}
          y={10}
          className="absolute z-20"
          style={{
            left: pctX(86.65),
            top: pctY(468),
            width: pctX(274),
            height: pctY(50.44),
          }}
        >
          <a
            href="#contact"
            className="flex h-full w-full items-center justify-center bg-[#006eef] hover:bg-[#147df7] active:bg-[#005ed1] transition-colors duration-200 font-mono-tech uppercase text-[#feffff] no-underline"
            style={{
              borderRadius: u(7.56),
              fontSize: u(21),
              lineHeight: 1,
            }}
          >
            WORK WITH NASHIVRA
          </a>
        </ScrollReveal>

        {/* Right Tablet + Stylus Photograph */}
        <MaskReveal
          inView
          delay={0.18}
          className="absolute z-10"
          style={{
            left: pctX(680.44),
            top: pctY(117.45),
            width: pctX(608.76),
            height: pctY(391.68),
          }}
        >
          <SvgClippedPhoto
            shape={SVG_SHAPES.CTA_PHOTO_TABLET}
            src="/assets/photo-cta-tablet.webp"
            alt="Nashivra ecosystem architecture linking CampusOS, Learn, Innovate, and Business Solutions on a tablet"
            imgRect={{
              left: "-25.304%",
              top: "-14.897%",
              width: "125.419%",
              height: "129.698%",
            }}
          />
        </MaskReveal>

        {/* Bottom-left 3D Blue Tubular Loop */}
        <Float3D
          amplitude={6}
          duration={8}
          delay={0.2}
          className="pointer-events-none absolute z-20"
          style={{
            left: pctX(31.26 - 238.9 / 2),
            top: pctY(617.6 - 235.5 / 2),
            width: pctX(238.9),
            height: pctY(235.5),
          }}
        >
          <img
            src="/assets/shape-cta-bottom-left.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-full object-contain"
            style={{ transform: "rotate(-58.48deg)" }}
          />
        </Float3D>

        {/* Bottom-right Large Glossy 3D Blue Tubular Loop */}
        <Float3D
          amplitude={9}
          duration={10}
          delay={0.4}
          className="pointer-events-none absolute z-20"
          style={{
            left: pctX(1209.86 - 634.8 / 2),
            top: pctY(617.67 - 642.1 / 2),
            width: pctX(634.8),
            height: pctY(642.1),
          }}
        >
          <img
            src="/assets/shape-cta-bottom-right.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-full object-contain"
            style={{ transform: "rotate(-58.48deg)" }}
          />
        </Float3D>
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden relative px-5 sm:px-8 py-14 sm:py-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <ScrollReveal>
            <Heading
              level={2}
              className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl leading-[1.06] tracking-[-0.025em] mb-4"
            >
              <span className="block">ONE VISION.</span>
              <span className="block font-bold">MANY POSSIBILITIES.</span>
            </Heading>
            <p className="font-mono-tech text-base uppercase text-[#feffff] leading-relaxed mb-7">
              READY TO TURN AN IDEA INTO ACTION?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[#006eef] hover:bg-[#147df7] transition-colors text-[#feffff] font-mono-tech text-sm sm:text-base uppercase px-6 py-3 rounded-[7.5px] no-underline"
            >
              WORK WITH NASHIVRA
            </a>
          </ScrollReveal>

          <div className="relative mx-auto w-full max-w-md aspect-[608/392]">
            <SvgClippedPhoto
              shape={SVG_SHAPES.CTA_PHOTO_TABLET}
              src="/assets/photo-cta-tablet.webp"
              alt="Nashivra ecosystem architecture linking CampusOS, Learn, Innovate, and Business Solutions on a tablet"
              imgRect={{
                left: "-25.304%",
                top: "-14.897%",
                width: "125.419%",
                height: "129.698%",
              }}
            />
            <div className="pointer-events-none absolute -bottom-16 -right-12 w-52 sm:w-64 z-20">
              <Float3D amplitude={5} duration={9}>
                <img
                  src="/assets/shape-cta-bottom-right.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                  style={{ transform: "rotate(-58.48deg)" }}
                />
              </Float3D>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
