"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { AboutVisionSection } from "@/components/sections/AboutVisionSection";
import { GrowSection } from "@/components/sections/GrowSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { InitiativesSection } from "@/components/sections/InitiativesSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ProjectsServicesSection } from "@/components/sections/ProjectsServicesSection";
import { CollaborationSection } from "@/components/sections/CollaborationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { Footer } from "@/components/Footer";

/** Interactive client shell coordinating enquiry preselection across sections. */
export function NashivraPlatform() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    undefined
  );

  return (
    <>
      <Navbar />
      <main className="w-full min-h-screen bg-black text-[#feffff] overflow-x-hidden">
        {/* PDF Page 1 */}
        <HeroSection />
        <ProblemSection />

        {/* Nashivra About & Vision */}
        <AboutVisionSection />

        {/* PDF Page 2 & Page 3 (seamless stepped glass continuity) */}
        <GrowSection />
        <OfferSection />
        <div className="bg-[#b5e3ef]">
          <PackagesSection />
          <TestimonialsSection />
        </div>
        <CtaSection />

        {/* Nashivra Initiatives, Founder, Projects, Services & Collaboration */}
        <div className="bg-[#b5e3ef]">
          <InitiativesSection />
          <FounderSection />
        </div>
        <ProjectsServicesSection />
        <CollaborationSection onSelectCategory={setSelectedCategory} />

        {/* PDF Page 4 Contact & Supplementary Enquiry */}
        <div className="bg-[#b5e3ef]">
          <ContactSection />
          <EnquirySection selectedCategory={selectedCategory} />
        </div>
      </main>
      <Footer />
    </>
  );
}
