"use client";

import React from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { PROJECTS } from "@/data/nashivra";

export function ProjectsServicesSection() {
  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1366px] px-6 sm:px-12 lg:px-20">
        <ScrollReveal className="mb-14">
          <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[#b4e3ef] mb-3.5">
            PLATFORMS &amp; BUILDS
          </p>
          <Heading
            level={2}
            className="font-display font-normal text-[#feffff] text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.025em] mb-5"
          >
            Nashivra <span className="font-bold">Projects.</span>
          </Heading>
          <p className="font-mono-tech text-base sm:text-[17px] text-[#feffff]/95 max-w-2xl leading-[1.7] m-0">
            Active client offerings and platforms currently in architecture and
            development across the Nashivra ecosystem.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS.map((project, idx) => (
            <ScrollReveal key={project.id} delay={0.08 + idx * 0.08}>
              <div className="h-full rounded-[34px] border border-white/55 bg-deep-card-gradient p-8 sm:p-10 font-mono-tech text-[#feffff] flex flex-col justify-between shadow-[0_18px_42px_rgba(0,0,0,0.45)]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <h3 className="text-[22px] sm:text-2xl font-bold uppercase m-0 leading-snug">
                      {project.name}
                    </h3>
                    <span className="inline-flex items-center rounded-full border border-white/60 bg-[#04142d]/85 px-4 py-1.5 text-xs sm:text-[13px] font-medium uppercase tracking-wider text-[#b4e3ef]">
                      {project.status}
                    </span>
                  </div>

                  <p className="text-base sm:text-[17px] leading-[1.68] mb-6 text-[#feffff]/95">
                    {project.objective}
                  </p>

                  <ul className="list-none m-0 p-0 space-y-2.5 mb-7">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start text-[15px] sm:text-base leading-relaxed text-[#feffff]/95"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 mr-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b4e3ef]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs sm:text-[13px] uppercase tracking-wider text-[#b4e3ef] border-t border-white/25 pt-4 m-0">
                  {project.stageNote}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
