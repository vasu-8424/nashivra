"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { SVG_SHAPES, SvgClippedPhoto } from "@/components/ClippedSvgAssets";
import {
  Float3D,
  MaskReveal,
  ScrollReveal,
} from "@/components/MotionPrimitives";
import { OFFER_PILLS } from "@/data/nashivra";
import { pctX, pctY, u } from "@/lib/stage";

const PILL_TOP_PX = [307.97, 433.3, 558.63];

export function OfferSection() {
  return (
    <section id="offer" className="relative w-full overflow-hidden bg-black">
      {/* Desktop 1366x768 proportional reference stage */}
      <div
        className="hidden lg:block relative mx-auto w-full max-w-[1366px]"
        style={{ aspectRatio: "1366 / 768", containerType: "inline-size" }}
      >
        <ScrollReveal
          delay={0.05}
          y={14}
          className="absolute"
          style={{
            left: pctX(105.7),
            top: pctY(92),
          }}
        >
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] m-0 p-0"
            style={{
              fontSize: u(82),
              lineHeight: u(88),
              letterSpacing: "-0.025em",
              fontWeight: 400,
            }}
          >
            WHAT WE OFFER
          </Heading>
        </ScrollReveal>

        {/* Left Column: Three Horizontal Pill Elements */}
        {OFFER_PILLS.map((label, idx) => (
          <ScrollReveal
            key={label}
            delay={0.12 + idx * 0.1}
            y={14}
            className="absolute"
            style={{
              left: pctX(105.66),
              top: pctY(PILL_TOP_PX[idx]),
              width: pctX(476),
              height: pctY(81.25),
            }}
          >
            <div
              className="flex h-full w-full items-center justify-center rounded-full bg-offer-pill-gradient font-mono-tech uppercase text-[#feffff] px-6 text-center"
              style={{
                border: "1px solid rgba(255, 255, 255, 0.55)",
                fontSize: u(21.5),
                lineHeight: 1.1,
              }}
            >
              {label}
            </div>
          </ScrollReveal>
        ))}

        {/* Right Column: Clipped Tablet Photograph */}
        <MaskReveal
          inView
          delay={0.18}
          className="absolute z-10"
          style={{
            left: pctX(750.64),
            top: pctY(239.77),
            width: pctX(538.56),
            height: pctY(456.45),
          }}
        >
          <SvgClippedPhoto
            shape={SVG_SHAPES.OFFER_PHOTO_TABLET}
            src="/assets/photo-offer-tablet.webp"
            alt="Nashivra digital solutions, software, Tech & AI, and education interface on a tablet"
            imgRect={{
              left: "-13.562%",
              top: "0.007%",
              width: "127.135%",
              height: "100.011%",
            }}
          />
        </MaskReveal>

        {/* Overlapping 3D Blue Tubular Ring */}
        <Float3D
          amplitude={8}
          duration={9.5}
          delay={0.3}
          className="pointer-events-none absolute z-20"
          style={{
            left: pctX(1275.7 - 470.1 / 2),
            top: pctY(639.8 - 380.4 / 2),
            width: pctX(470.1),
            height: pctY(380.4),
          }}
        >
          <img
            src="/assets/shape-offer-ring.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-full object-contain"
            style={{ transform: "rotate(-48.2deg)" }}
          />
        </Float3D>
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden relative px-5 sm:px-8 py-14 sm:py-16 max-w-4xl mx-auto">
        <ScrollReveal>
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl leading-tight tracking-[-0.025em] mb-8"
          >
            WHAT WE OFFER
          </Heading>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-5">
            {OFFER_PILLS.map((label, idx) => (
              <ScrollReveal key={label} delay={0.08 + idx * 0.08}>
                <div className="flex items-center justify-center rounded-full bg-offer-pill-gradient border border-white/55 py-4 px-6 font-mono-tech text-sm sm:text-base uppercase text-[#feffff] text-center">
                  {label}
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="relative mx-auto w-full max-w-md aspect-[538/456]">
            <SvgClippedPhoto
              shape={SVG_SHAPES.OFFER_PHOTO_TABLET}
              src="/assets/photo-offer-tablet.webp"
              alt="Nashivra digital solutions, software, Tech & AI, and education interface on a tablet"
              imgRect={{
                left: "-13.562%",
                top: "0.007%",
                width: "127.135%",
                height: "100.011%",
              }}
            />
            <div className="pointer-events-none absolute -bottom-10 -right-8 w-44 sm:w-56 z-20">
              <Float3D amplitude={5} duration={9}>
                <img
                  src="/assets/shape-offer-ring.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                  style={{ transform: "rotate(-48.2deg)" }}
                />
              </Float3D>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
