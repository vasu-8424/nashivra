"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import {
  SVG_SHAPES,
  SvgClippedPhoto,
  SvgGlassPanel,
} from "@/components/ClippedSvgAssets";
import {
  MaskReveal,
  ScrollParallax,
  ScrollReveal,
} from "@/components/MotionPrimitives";
import { pctX, pctY, u } from "@/lib/stage";

export function GrowSection() {
  return (
    <section
      id="presence"
      className="relative w-full overflow-hidden bg-grow-gradient"
    >
      {/* Desktop 1366x768 proportional reference stage */}
      <div
        className="hidden lg:block relative mx-auto w-full max-w-[1366px]"
        style={{ aspectRatio: "1366 / 768", containerType: "inline-size" }}
      >
        {/* Left Stepped Translucent Glass Structure */}
        <ScrollParallax
          offsetY={16}
          className="pointer-events-none absolute z-10"
          style={{
            left: pctX(-77.63),
            top: pctY(202.76),
            width: pctX(400.06),
            height: pctY(494.39),
          }}
        >
          <SvgGlassPanel
            shape={SVG_SHAPES.GROW_GLASS_LEFT}
            gradFrom="rgba(249, 253, 255, 0.54)"
            gradMid="rgba(126, 183, 244, 0.28)"
            gradTo="rgba(0, 85, 255, 0.02)"
            gradDir="b-t"
            strokeStart="rgba(255, 255, 255, 0.12)"
            strokeEnd="rgba(255, 255, 255, 0.65)"
            strokeWidth={1.15}
          />
        </ScrollParallax>

        {/* Left Clipped Photo: Team member carrying laptop */}
        <MaskReveal
          inView
          delay={0.12}
          className="absolute z-20"
          style={{
            left: pctX(91.86),
            top: pctY(112.39),
            width: pctX(287.21),
            height: pctY(287.22),
          }}
        >
          <SvgClippedPhoto
            shape={SVG_SHAPES.GROW_PHOTO_LEFT}
            src="/assets/photo-grow-laptop.webp"
            alt="Technology builder carrying a laptop"
            imgRect={{
              left: "0.014%",
              top: "-25.030%",
              width: "99.997%",
              height: "149.990%",
            }}
          />
        </MaskReveal>

        {/* Right Stepped Translucent Glass Structure */}
        <ScrollParallax
          offsetY={14}
          className="pointer-events-none absolute z-10"
          style={{
            left: pctX(959.69),
            top: pctY(218.38),
            width: pctX(383.82),
            height: pctY(214.03),
          }}
        >
          <SvgGlassPanel
            shape={SVG_SHAPES.GROW_GLASS_RIGHT}
            gradFrom="rgba(242, 249, 255, 0.52)"
            gradMid="rgba(126, 183, 244, 0.26)"
            gradTo="rgba(0, 109, 219, 0.03)"
            gradDir="t-b"
            strokeStart="rgba(255, 255, 255, 0.72)"
            strokeEnd="rgba(255, 255, 255, 0.14)"
            strokeWidth={1.15}
          />
        </ScrollParallax>

        {/* Right Clipped Photo: Speaker with microphone (two-lobe stepped mask) */}
        <MaskReveal
          inView
          delay={0.22}
          className="absolute z-20"
          style={{
            left: pctX(998.51),
            top: pctY(384.0),
            width: pctX(256.23),
            height: pctY(256.0),
          }}
        >
          <SvgClippedPhoto
            shape={SVG_SHAPES.GROW_PHOTO_RIGHT}
            src="/assets/photo-grow-speaker.webp"
            alt="Speaker leading an innovation session"
            imgRect={{
              left: "-22.523%",
              top: "-46.992%",
              width: "126.449%",
              height: "190.234%",
            }}
          />
        </MaskReveal>

        {/* Center Heading & Description */}
        <ScrollReveal
          delay={0.08}
          y={16}
          className="absolute z-20 text-center"
          style={{
            left: pctX(360),
            width: pctX(646),
            top: pctY(218),
          }}
        >
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] m-0 p-0"
            style={{
              fontSize: u(66),
              lineHeight: u(72),
              letterSpacing: "-0.025em",
              fontWeight: 400,
            }}
          >
            <span className="block">BUILD YOUR</span>
            <span className="block font-bold">DIGITAL PRESENCE.</span>
          </Heading>

          <p
            className="font-mono-tech text-[#feffff] m-0 mx-auto"
            style={{
              marginTop: u(28),
              maxWidth: u(560),
              fontSize: u(22),
              lineHeight: u(32),
            }}
          >
            We bring technology, software and innovation together to help
            businesses and institutions move forward.
          </p>
        </ScrollReveal>
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden relative px-5 sm:px-8 py-14 sm:py-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-2 gap-4 items-center mb-8 max-w-lg mx-auto">
          <div className="relative aspect-square w-full max-w-[210px] mx-auto">
            <SvgClippedPhoto
              shape={SVG_SHAPES.GROW_PHOTO_LEFT}
              src="/assets/photo-grow-laptop.webp"
              alt="Technology builder carrying a laptop"
              imgRect={{
                left: "0.014%",
                top: "-25.030%",
                width: "99.997%",
                height: "149.990%",
              }}
            />
          </div>
          <div className="relative aspect-square w-full max-w-[210px] mx-auto">
            <SvgClippedPhoto
              shape={SVG_SHAPES.GROW_PHOTO_RIGHT}
              src="/assets/photo-grow-speaker.webp"
              alt="Speaker leading an innovation session"
              imgRect={{
                left: "-22.523%",
                top: "-46.992%",
                width: "126.449%",
                height: "190.234%",
              }}
            />
          </div>
        </div>

        <ScrollReveal className="text-center">
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl leading-[1.06] tracking-[-0.025em] mb-5"
          >
            <span className="block">BUILD YOUR</span>
            <span className="block font-bold">DIGITAL PRESENCE.</span>
          </Heading>
          <p className="font-mono-tech text-sm sm:text-lg text-[#feffff] leading-relaxed max-w-md mx-auto">
            We bring technology, software and innovation together to help
            businesses and institutions move forward.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
