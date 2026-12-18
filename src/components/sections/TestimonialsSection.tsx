"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { SVG_SHAPES, SvgGlassPanel } from "@/components/ClippedSvgAssets";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { APPROVED_STATEMENTS } from "@/data/nashivra";
import { pctX, pctY, u } from "@/lib/stage";

const COL_LEFT_PX = [87.2, 511.2, 935.2];

export function TestimonialsSection() {
  return (
    <section
      id="statements"
      className="relative w-full overflow-hidden bg-testimonials-gradient"
    >
      {/* Desktop 1366x768 proportional reference stage */}
      <div
        className="hidden lg:block relative mx-auto w-full max-w-[1366px]"
        style={{ aspectRatio: "1366 / 768", containerType: "inline-size" }}
      >
        {/* Top-right Stepped Glass Continuation */}
        <div
          className="pointer-events-none absolute z-10"
          style={{
            left: pctX(1039.2),
            top: pctY(-69.92),
            width: pctX(377.03),
            height: pctY(293.45),
          }}
        >
          <SvgGlassPanel
            shape={SVG_SHAPES.PACKAGES_STEPPED}
            gradFrom="rgba(246, 249, 255, 0.54)"
            gradMid="rgba(129, 183, 248, 0.28)"
            gradTo="rgba(0, 102, 255, 0.02)"
            gradDir="t-b"
            strokeStart="rgba(255, 255, 255, 0.72)"
            strokeEnd="rgba(255, 255, 255, 0.14)"
            strokeWidth={1.15}
          />
        </div>

        {/* Heading (Approved Nashivra Principles) */}
        <ScrollReveal
          delay={0.05}
          y={14}
          className="absolute z-20"
          style={{
            left: pctX(87.2),
            top: pctY(119),
          }}
        >
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] m-0 p-0"
            style={{
              fontSize: u(88),
              lineHeight: u(92),
              letterSpacing: "-0.025em",
              fontWeight: 400,
            }}
          >
            Built on Purpose
          </Heading>
        </ScrollReveal>

        {/* Three Statement Columns */}
        {APPROVED_STATEMENTS.map((item, idx) => (
          <ScrollReveal
            key={item.id}
            delay={0.12 + idx * 0.1}
            y={16}
            className="contents"
          >
            <p
              className="absolute z-20 font-mono-tech font-normal text-[#feffff] m-0"
              style={{
                left: pctX(COL_LEFT_PX[idx]),
                top: pctY(306),
                width: pctX(380),
                fontSize: u(20),
                lineHeight: u(28),
              }}
            >
              {item.quote}
            </p>
            <div
              className="absolute z-20 font-mono-tech font-bold uppercase text-[#feffff]"
              style={{
                left: pctX(COL_LEFT_PX[idx]),
                top: pctY(512),
                width: pctX(380),
                fontSize: u(19),
                lineHeight: u(26),
              }}
            >
              <p className="m-0">{item.attribution}</p>
              <p className="m-0 text-[#b4e3ef]">{item.subAttribution}</p>
            </div>
          </ScrollReveal>
        ))}

        {/* Decorative Outlined Stepped Shape on Left Side of Black Lower Section */}
        <div
          className="pointer-events-none absolute z-10"
          style={{
            left: pctX(-43.28),
            top: pctY(579.58),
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
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden relative px-5 sm:px-8 py-16 sm:py-20 max-w-5xl mx-auto">
        <ScrollReveal className="mb-10">
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl leading-tight tracking-[-0.025em]"
          >
            Built on Purpose
          </Heading>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
          {APPROVED_STATEMENTS.map((item, idx) => (
            <ScrollReveal key={item.id} delay={0.08 + idx * 0.08}>
              <div className="flex flex-col justify-between h-full font-mono-tech text-[#feffff] gap-6">
                <p className="text-base sm:text-[17px] leading-[1.65] m-0">
                  {item.quote}
                </p>
                <div className="text-sm sm:text-base font-bold uppercase leading-snug">
                  <p className="m-0">{item.attribution}</p>
                  <p className="m-0 text-[#b4e3ef]">{item.subAttribution}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
