"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { COLLABORATION_CATEGORIES } from "@/data/nashivra";

export function CollaborationSection({
  onSelectCategory,
}: {
  onSelectCategory?: (category: string) => void;
}) {
  const handleSelect = (category: string) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const target = document.getElementById("enquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="collaboration"
      className="relative w-full overflow-hidden bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1366px] px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-6">
            <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef] m-0">
              COLLABORATE WITH NASHIVRA
            </p>
            <Heading
              level={2}
              className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] tracking-[-0.025em] m-0"
            >
              <span className="block">LET&apos;S BUILD SOMETHING</span>
              <span className="block font-bold">MEANINGFUL TOGETHER.</span>
            </Heading>
            <p className="font-mono-tech text-base sm:text-[17px] text-[#feffff]/95 leading-[1.7] max-w-xl m-0">
              We partner with businesses, schools, colleges, educators, and
              innovators across six core collaboration tracks. Select an area to
              begin an enquiry.
            </p>

            <HStack gap={4} wrap="wrap" className="pt-2">
              <button
                type="button"
                onClick={() => handleSelect("Business Partnerships")}
                className="inline-flex items-center justify-center bg-[#006eef] hover:bg-[#147df7] active:bg-[#005ed1] transition-colors text-[#feffff] font-mono-tech text-sm sm:text-base font-medium uppercase tracking-wider px-7 py-3.5 rounded-[7.56px] cursor-pointer"
              >
                PARTNER WITH US
              </button>
              <button
                type="button"
                onClick={() => handleSelect("Software Development Projects")}
                className="inline-flex items-center justify-center border border-white/65 bg-[#06183a]/75 hover:bg-white/15 transition-colors text-[#feffff] font-mono-tech text-sm sm:text-base font-medium uppercase tracking-wider px-7 py-3.5 rounded-[7.56px] cursor-pointer"
              >
                START A PROJECT
              </button>
            </HStack>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {COLLABORATION_CATEGORIES.map((category, idx) => (
              <ScrollReveal key={category.title} delay={0.06 + idx * 0.05}>
                <button
                  type="button"
                  onClick={() => handleSelect(category.title)}
                  className="w-full h-full text-left rounded-[28px] border border-white/55 bg-deep-card-gradient p-7 font-mono-tech text-[#feffff] hover:border-white transition-colors cursor-pointer shadow-[0_14px_32px_rgba(0,0,0,0.4)]"
                >
                  <p className="m-0 text-xs sm:text-[13px] uppercase tracking-widest text-[#b4e3ef] mb-2">
                    0{idx + 1}
                  </p>
                  <p className="m-0 text-lg sm:text-[19px] font-bold uppercase leading-snug mb-2.5">
                    {category.title}
                  </p>
                  <p className="m-0 text-sm sm:text-[15px] leading-[1.6] text-[#feffff]/90">
                    {category.description}
                  </p>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
