"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { SVG_SHAPES, SvgGlassPanel } from "@/components/ClippedSvgAssets";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { INITIATIVES, YOUNG_INNOVATORS_ACTIVITIES } from "@/data/nashivra";

export function InitiativesSection() {
  return (
    <section
      id="initiatives"
      className="relative w-full overflow-hidden bg-packages-gradient py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1366px] px-6 sm:px-12 lg:px-20 relative z-10">
        <ScrollReveal className="mb-14">
          <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef] mb-3.5">
            ECOSYSTEM INITIATIVES
          </p>
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.025em] mb-5"
          >
            Five pillars driving <span className="font-bold">growth.</span>
          </Heading>
          <p className="font-mono-tech text-base sm:text-[17px] text-[#feffff]/95 max-w-2xl leading-[1.7] m-0">
            Each Nashivra initiative serves a specific role across software
            craft, emerging technology literacy, and campus innovation.
          </p>
        </ScrollReveal>

        {/* 5 Initiatives Cards with crisp dark-navy glass backing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
          {INITIATIVES.map((item, idx) => (
            <ScrollReveal key={item.id} delay={0.06 + idx * 0.06}>
              <div className="relative h-full rounded-[34px] border border-white/60 bg-package-card-glass backdrop-blur-md p-8 sm:p-9 font-mono-tech text-[#feffff] flex flex-col justify-between overflow-hidden shadow-[0_18px_40px_rgba(0,20,60,0.28)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(4, 22, 58, 0.58) 0%, rgba(8, 34, 84, 0.48) 55%, rgba(4, 18, 48, 0.65) 100%)",
                  }}
                />
                <div className="relative z-10">
                  <p className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-[#b4e3ef] mb-2.5">
                    {item.focus}
                  </p>
                  <h3 className="text-[21px] sm:text-[23px] font-bold uppercase leading-snug mb-4">
                    {item.name}
                  </h3>
                  <p className="text-base sm:text-[16.5px] leading-[1.68] mb-6 text-[#feffff]/95">
                    {item.description}
                  </p>
                </div>

                <p className="relative z-10 text-[13px] sm:text-sm font-medium tracking-wide text-[#b4e3ef] border-t border-white/25 pt-4 m-0">
                  {item.outcome}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Young Innovators Challenge Spotlight */}
        <ScrollReveal delay={0.12}>
          <div
            id="young-innovators"
            className="relative rounded-[34px] border border-white/60 bg-[#04142d]/82 backdrop-blur-xl p-8 sm:p-12 overflow-hidden shadow-[0_24px_54px_rgba(0,0,0,0.42)]"
          >
            <div className="pointer-events-none hidden lg:block absolute -right-8 -top-6 w-80 h-56 opacity-60">
              <SvgGlassPanel
                shape={SVG_SHAPES.GROW_GLASS_RIGHT}
                gradFrom="rgba(242, 249, 255, 0.38)"
                gradMid="rgba(126, 183, 244, 0.18)"
                gradTo="rgba(0, 109, 219, 0.02)"
                gradDir="t-b"
                strokeStart="rgba(255, 255, 255, 0.65)"
                strokeEnd="rgba(255, 255, 255, 0.12)"
                strokeWidth={1.1}
              />
            </div>

            <div className="relative z-10 space-y-8">
              <div className="max-w-3xl">
                <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef] mb-3">
                  STUDENT-FOCUSED INNOVATION PROGRAMME
                </p>
                <Heading
                  level={3}
                  className="font-display font-normal text-[#feffff] text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] tracking-[-0.02em] mb-4"
                >
                  Nashivra{" "}
                  <span className="font-bold">
                    Young Innovators Challenge.
                  </span>
                </Heading>
                <p className="font-mono-tech text-base sm:text-[17px] text-[#feffff]/95 leading-[1.7] m-0">
                  A structured student journey built around collaborative
                  experimentation, mentor guidance, and live project showcases.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {YOUNG_INNOVATORS_ACTIVITIES.map((activity) => (
                  <div
                    key={activity.title}
                    className="rounded-[24px] border border-white/40 bg-[#08224d]/75 p-5 font-mono-tech text-[#feffff]"
                  >
                    <h4 className="text-[15px] sm:text-base font-bold uppercase tracking-wide mb-2 text-[#b4e3ef]">
                      {activity.title}
                    </h4>
                    <p className="text-sm sm:text-[15px] leading-[1.6] m-0 text-[#feffff]/90">
                      {activity.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
