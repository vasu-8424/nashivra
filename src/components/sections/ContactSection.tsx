"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { SVG_SHAPES, SvgGlassPanel } from "@/components/ClippedSvgAssets";
import { Float3D, ScrollReveal } from "@/components/MotionPrimitives";
import { NASHIVRA_BRAND } from "@/data/nashivra";
import { pctX, pctY, u } from "@/lib/stage";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-contact-gradient"
    >
      {/* Desktop 1366x768 proportional reference stage */}
      <div
        className="hidden lg:block relative mx-auto w-full max-w-[1366px]"
        style={{ aspectRatio: "1366 / 768", containerType: "inline-size" }}
      >
        {/* Oversized Translucent Glass Panel on Left */}
        <ScrollReveal
          delay={0.05}
          y={16}
          className="absolute z-10"
          style={{
            left: pctX(76.79),
            top: pctY(75.25),
            width: pctX(622.38),
            height: pctY(617.49),
          }}
        >
          <SvgGlassPanel
            shape={SVG_SHAPES.CONTACT_GLASS}
            gradFrom="rgba(250, 253, 255, 0.50)"
            gradMid="rgba(129, 183, 248, 0.24)"
            gradTo="rgba(0, 60, 160, 0.02)"
            gradDir="br-tl"
            strokeStart="rgba(255, 255, 255, 0.72)"
            strokeEnd="rgba(255, 255, 255, 0.16)"
            strokeWidth={1.15}
            className="absolute inset-0 w-full h-full"
          />
        </ScrollReveal>

        {/* 3D Mint-to-Cyan Geometric Lattice Symbol inside Glass Panel */}
        <Float3D
          amplitude={5}
          duration={9}
          delay={0.2}
          className="pointer-events-none absolute z-20"
          style={{
            left: pctX(162.14),
            top: pctY(146.6),
            width: pctX(451.74),
            height: pctY(474.88),
          }}
        >
          <img
            src="/assets/shape-contact-lattice.webp"
            alt="3D geometric mint-to-cyan lattice symbol"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-full object-contain"
          />
        </Float3D>

        {/* Right-side Contact Content */}
        <ScrollReveal
          delay={0.14}
          y={16}
          className="absolute z-20"
          style={{
            left: pctX(786.7),
            top: pctY(208),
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
            QUESTIONS?
          </Heading>
        </ScrollReveal>

        <ScrollReveal
          delay={0.24}
          y={12}
          className="absolute z-20 font-mono-tech text-[#feffff]"
          style={{
            left: pctX(786.7),
            top: pctY(350),
            fontSize: u(21.33),
            lineHeight: u(31),
          }}
        >
          <div className="space-y-1">
            <p className="m-0">
              <a
                href={NASHIVRA_BRAND.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#feffff] no-underline hover:underline"
              >
                WhatsApp: {NASHIVRA_BRAND.whatsapp.display}
              </a>
            </p>
            <p className="m-0">
              <a
                href={NASHIVRA_BRAND.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#feffff] no-underline hover:underline"
              >
                {NASHIVRA_BRAND.domain}
              </a>
            </p>
            {NASHIVRA_BRAND.social.map((item) => (
              <p key={item.platform} className="m-0">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#feffff] no-underline hover:underline"
                >
                  {item.platform}: {item.handle}
                </a>
              </p>
            ))}
          </div>

          <div style={{ marginTop: u(36), width: u(240), height: u(50.44) }}>
            <a
              href="#enquiry"
              className="flex h-full w-full items-center justify-center bg-[#006eef] hover:bg-[#147df7] active:bg-[#005ed1] transition-colors duration-200 font-mono-tech uppercase text-[#feffff] no-underline"
              style={{
                borderRadius: u(7.56),
                fontSize: u(20),
                lineHeight: 1,
              }}
            >
              SEND AN ENQUIRY
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Tablet & Mobile Responsive Layout */}
      <div className="lg:hidden relative px-5 sm:px-8 py-14 sm:py-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative mx-auto w-full max-w-sm aspect-square">
            <SvgGlassPanel
              shape={SVG_SHAPES.CONTACT_GLASS}
              gradFrom="rgba(250, 253, 255, 0.50)"
              gradMid="rgba(129, 183, 248, 0.24)"
              gradTo="rgba(0, 60, 160, 0.02)"
              gradDir="br-tl"
              strokeStart="rgba(255, 255, 255, 0.72)"
              strokeEnd="rgba(255, 255, 255, 0.16)"
              strokeWidth={1.15}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
            <div className="relative z-10 flex h-full w-full items-center justify-center p-12">
              <Float3D amplitude={4} duration={9}>
                <img
                  src="/assets/shape-contact-lattice.webp"
                  alt="3D geometric mint-to-cyan lattice symbol"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain"
                />
              </Float3D>
            </div>
          </div>

          <ScrollReveal className="text-[#feffff]">
            <Heading
              level={2}
              className="font-display font-normal text-[#feffff] text-4xl sm:text-6xl leading-tight tracking-[-0.025em] mb-6"
            >
              QUESTIONS?
            </Heading>
            <div className="font-mono-tech text-sm sm:text-base leading-relaxed space-y-2 mb-7">
              <p className="m-0">
                <a
                  href={NASHIVRA_BRAND.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#feffff] no-underline hover:underline"
                >
                  WhatsApp: {NASHIVRA_BRAND.whatsapp.display}
                </a>
              </p>
              <p className="m-0">
                <a
                  href={NASHIVRA_BRAND.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#feffff] no-underline hover:underline"
                >
                  {NASHIVRA_BRAND.domain}
                </a>
              </p>
              {NASHIVRA_BRAND.social.map((item) => (
                <p key={item.platform} className="m-0">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#feffff] no-underline hover:underline"
                  >
                    {item.platform}: {item.handle}
                  </a>
                </p>
              ))}
            </div>
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center bg-[#006eef] hover:bg-[#147df7] transition-colors text-[#feffff] font-mono-tech text-sm sm:text-base uppercase px-6 py-3 rounded-[7.5px] no-underline"
            >
              SEND AN ENQUIRY
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
