"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { CORE_PILLARS } from "@/data/nashivra";
import { pctX, pctY, u } from "@/lib/stage";

const CARD_LEFT_PX = [76.8, 492.25, 907.71];

export function ProblemSection() {
  return (
    <section id="pillars" className="relative w-full overflow-hidden bg-black">
      {/* Desktop 1366x768 proportional reference stage */}
      <div
        className="hidden lg:block relative mx-auto w-full max-w-[1366px]"
        style={{ aspectRatio: "1366 / 768", containerType: "inline-size" }}
      >
        <ScrollReveal
          delay={0.05}
          y={16}
          className="absolute w-full text-center"
          style={{
            left: 0,
            top: pctY(83),
          }}
        >
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] m-0 p-0"
            style={{
              fontSize: u(54),
              lineHeight: u(58),
              letterSpacing: "-0.02em",
              fontWeight: 400,
            }}
          >
            <span className="block">
              Turning ideas into dependable systems.
            </span>
            <span className="block font-bold">How Nashivra builds.</span>
          </Heading>
        </ScrollReveal>

        {CORE_PILLARS.map((card, idx) => (
          <ScrollReveal
            key={card.id}
            delay={0.12 + idx * 0.1}
            y={20}
            className="absolute"
            style={{
              left: pctX(CARD_LEFT_PX[idx]),
              top: pctY(282),
              width: pctX(381.08),
              height: pctY(372),
            }}
          >
            <div
              className="relative w-full h-full bg-problem-card-gradient text-[#feffff] font-mono-tech flex flex-col justify-start overflow-hidden"
              style={{
                borderRadius: u(34),
                border: "1px solid rgba(255, 255, 255, 0.58)",
                paddingLeft: u(34),
                paddingRight: u(28),
                paddingTop: u(42),
                paddingBottom: u(36),
                boxShadow: "0 18px 42px rgba(0, 0, 0, 0.45)",
              }}
            >
              {/* Subtle top-to-bottom readability scrim keeping PDF cyan lower glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(4,24,62,0.28) 65%, rgba(4,24,62,0.34) 100%)",
                }}
              />
              <h3
                className="relative z-10 font-bold uppercase text-[#feffff] m-0"
                style={{
                  fontSize: u(23),
                  lineHeight: u(30),
                  marginBottom: u(20),
                }}
              >
                {card.title}
              </h3>
              <p
                className="relative z-10 font-normal text-[#feffff] m-0"
                style={{
                  fontSize: u(18),
                  lineHeight: u(27),
                }}
              >
                {card.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden px-5 sm:px-8 py-16 sm:py-20 max-w-5xl mx-auto">
        <ScrollReveal delay={0.05}>
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] text-center text-3xl sm:text-5xl leading-tight tracking-[-0.02em] mb-12"
          >
            <span className="block">
              Turning ideas into dependable systems.
            </span>
            <span className="block font-bold">How Nashivra builds.</span>
          </Heading>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {CORE_PILLARS.map((card, idx) => (
            <ScrollReveal key={card.id} delay={0.1 + idx * 0.08}>
              <div className="relative h-full bg-problem-card-gradient rounded-[28px] sm:rounded-[30px] border border-white/55 px-6 sm:px-5 lg:px-7 py-8 sm:py-9 text-[#feffff] font-mono-tech overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#04183e]/30"
                />
                <h3 className="relative z-10 text-[20px] md:text-[18px] lg:text-[22px] font-bold uppercase leading-snug mb-3.5">
                  {card.title}
                </h3>
                <p className="relative z-10 text-base md:text-[15px] lg:text-[17px] leading-[1.65] m-0">
                  {card.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
