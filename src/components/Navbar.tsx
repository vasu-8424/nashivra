"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { NASHIVRA_BRAND } from "@/data/nashivra";

const NAV_LINKS = [
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "initiatives", label: "INITIATIVES", href: "#initiatives" },
  { id: "projects", label: "PROJECTS", href: "#projects" },
  { id: "offerings", label: "OFFERINGS", href: "#offerings" },
  { id: "founder", label: "FOUNDER", href: "#founder" },
  { id: "contact", label: "CONTACT", href: "#contact" },
] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_LINKS.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const topId = visible[0].target.id;
          setActiveId(topId === "hero" ? "" : topId);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 pt-3.5 pb-2 px-4 sm:px-8 pointer-events-none transition-colors duration-300"
      style={
        isScrolled
          ? {
              background:
                "linear-gradient(180deg, rgba(2, 10, 26, 0.90) 0%, rgba(2, 10, 26, 0.48) 68%, rgba(2, 10, 26, 0) 100%)",
            }
          : undefined
      }
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto mx-auto flex h-14 sm:h-16 max-w-[1250px] items-center justify-between rounded-full border border-white/25 px-3.5 sm:px-5 lg:px-7 backdrop-blur-xl transition-all duration-300"
        style={{
          background:
            "linear-gradient(135deg, rgba(4, 18, 44, 0.90) 0%, rgba(11, 41, 92, 0.80) 52%, rgba(3, 14, 34, 0.92) 100%)",
          boxShadow:
            "0 14px 38px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
        }}
      >
        {/* Original Nashivra Logo + Wordmark Brand Lockup */}
        <a
          href="#hero"
          onClick={() => setActiveId("")}
          className="flex items-center gap-2.5 sm:gap-3 lg:gap-4 text-[#feffff] no-underline group shrink-0"
        >
          <span
            className="flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full overflow-hidden bg-white p-[3px] ring-1 ring-white/70 shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover:scale-[1.03]"
            style={{
              width: "44px",
              height: "44px",
              minWidth: "44px",
              maxWidth: "44px",
              maxHeight: "44px",
              flexShrink: 0,
            }}
          >
            <img
              src={NASHIVRA_BRAND.logoPath}
              alt="Nashivra logo"
              width={44}
              height={44}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-contain"
              style={{
                width: "100%",
                height: "100%",
                maxWidth: "44px",
                maxHeight: "44px",
                objectFit: "contain",
                display: "block",
              }}
            />
          </span>
          <span className="font-display text-sm sm:text-base lg:text-[18px] font-bold tracking-[0.18em] lg:tracking-[0.22em] uppercase text-[#feffff] leading-none">
            {NASHIVRA_BRAND.name}
          </span>
        </a>

        {/* Desktop & Tablet Horizontal Navigation Links */}
        <div className="hidden md:flex items-center gap-3 lg:gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative py-2.5 font-mono-tech text-[11px] lg:text-[13.5px] font-medium uppercase tracking-[0.07em] lg:tracking-[0.14em] transition-colors duration-200 no-underline whitespace-nowrap ${
                  isActive
                    ? "text-[#b4e3ef]"
                    : "text-[#feffff]/85 hover:text-[#feffff]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#b4e3ef]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 p-2.5 text-[#feffff] hover:bg-white/15 hover:text-[#b4e3ef] transition-colors cursor-pointer"
        >
          {isOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {isOpen && (
        <div
          className="pointer-events-auto md:hidden mx-auto mt-2.5 max-w-[1250px] rounded-[26px] border border-white/25 p-5 backdrop-blur-xl"
          style={{
            background:
              "linear-gradient(180deg, rgba(6, 22, 52, 0.95) 0%, rgba(4, 14, 34, 0.97) 100%)",
            boxShadow:
              "0 20px 44px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
          }}
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 font-mono-tech text-sm font-medium uppercase tracking-[0.14em] transition-colors no-underline ${
                    isActive
                      ? "bg-white/12 text-[#b4e3ef]"
                      : "text-[#feffff]/90 hover:bg-white/5 hover:text-[#feffff]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#b4e3ef]" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
