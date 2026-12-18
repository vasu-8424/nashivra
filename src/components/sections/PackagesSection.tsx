"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { SVG_SHAPES, SvgGlassPanel } from "@/components/ClippedSvgAssets";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { OFFERING_CARDS } from "@/data/nashivra";
import { pctX, pctY, u } from "@/lib/stage";

const CARD_LEFT_PX = [100.23, 496.51, 892.79];

export function PackagesSection() {
  return (
    <section
      id="offerings"
      className="relative w-full overflow-hidden bg-packages-gradient"
    >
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
            left: pctX(100.2),
            top: pctY(96),
          }}
        >
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] m-0 p-0"
            style={{
              fontSize: u(52),
              lineHeight: u(56),
              letterSpacing: "-0.02em",
              fontWeight: 400,
            }}
          >
            OUR OFFERINGS
          </Heading>
          <p
            className="font-mono-tech text-[#feffff] m-0"
            style={{
              marginTop: u(14),
              fontSize: u(19),
              lineHeight: u(27),
            }}
          >
            Core services and programmes available to businesses, schools, and
            organisations.
          </p>
        </ScrollReveal>

        {OFFERING_CARDS.map((card, idx) => (
          <ScrollReveal
            key={card.id}
            delay={0.12 + idx * 0.1}
            y={18}
            className="absolute z-10"
            style={{
              left: pctX(CARD_LEFT_PX[idx]),
              top: pctY(262),
              width: pctX(372.64),
              height: pctY(408),
            }}
          >
            <div
              className="relative w-full h-full bg-package-card-glass text-[#feffff] font-mono-tech flex flex-col justify-between overflow-hidden"
              style={{
                borderRadius: u(34),
                border: "1px solid rgba(255, 255, 255, 0.65)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                padding: `${u(36)} ${u(30)}`,
                boxShadow: "0 18px 40px rgba(0, 20, 60, 0.25)",
              }}
            >
              {/* Restrained dark-blue contrast wash for crisp readability over cyan */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(4, 22, 58, 0.56) 0%, rgba(8, 36, 86, 0.44) 55%, rgba(4, 20, 52, 0.58) 100%)",
                }}
              />

              <div className="relative z-10">
                <h3
                  className="font-bold uppercase text-[#feffff] m-0"
                  style={{
                    fontSize: u(22),
                    lineHeight: u(28),
                    marginBottom: u(14),
                  }}
                >
                  {card.name}
                </h3>

                <p
                  className="text-[#feffff]/95 m-0"
                  style={{
                    fontSize: u(16.5),
                    lineHeight: u(24.5),
                  }}
                >
                  {card.summary}
                </p>
              </div>

              <ul
                className="relative z-10 list-none m-0 p-0 border-t border-white/25"
                style={{ paddingTop: u(16) }}
              >
                {card.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start text-[#feffff]"
                    style={{
                      fontSize: u(16),
                      lineHeight: u(23),
                      marginBottom: u(8),
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 rounded-full bg-[#b4e3ef]"
                      style={{
                        width: u(6.5),
                        height: u(6.5),
                        marginTop: u(8),
                        marginRight: u(11),
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}

        {/* Decorative Stepped Glass Object at Bottom-Right Edge */}
        <div
          className="pointer-events-none absolute z-10"
          style={{
            left: pctX(1039.2),
            top: pctY(692.1),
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
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden relative px-5 sm:px-8 py-16 sm:py-20 max-w-5xl mx-auto">
        <ScrollReveal className="mb-10">
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] text-3xl sm:text-5xl leading-tight tracking-[-0.02em] mb-3"
          >
            OUR OFFERINGS
          </Heading>
          <p className="font-mono-tech text-base sm:text-[17px] text-[#feffff] max-w-xl leading-relaxed">
            Core services and programmes available to businesses, schools, and
            organisations.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 relative z-10">
          {OFFERING_CARDS.map((card, idx) => (
            <ScrollReveal key={card.id} delay={0.08 + idx * 0.08}>
              <div className="relative h-full rounded-[28px] sm:rounded-[30px] border border-white/60 bg-package-card-glass backdrop-blur-md px-6 sm:px-5 lg:px-7 py-8 text-[#feffff] font-mono-tech flex flex-col justify-between overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#04163a]/55"
                />
                <div className="relative z-10 mb-6">
                  <h3 className="text-[20px] md:text-[18px] lg:text-[22px] font-bold uppercase mb-3 leading-snug">
                    {card.name}
                  </h3>
                  <p className="text-base leading-[1.6] m-0 text-[#feffff]/95">
                    {card.summary}
                  </p>
                </div>
                <ul className="relative z-10 list-none m-0 p-0 space-y-2 border-t border-white/25 pt-4">
                  {card.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start text-[15px] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 mr-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b4e3ef]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
