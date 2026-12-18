"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Float3D({
  children,
  className,
  style,
  amplitude = 8,
  duration = 8,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  amplitude?: number;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      animate={{
        y: [0, -amplitude, 0, amplitude * 0.6, 0],
        x: [0, amplitude * 0.35, 0, -amplitude * 0.35, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

/** Hero text/container entrance: renders visible on SSR first paint (no LCP opacity block). */
export function HeroFadeUp({
  children,
  className,
  style,
  delay = 0,
  y = 8,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 1, y: Math.min(y, 10) }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.32,
        delay: Math.min(delay * 0.35, 0.18),
        ease: EASE_PREMIUM,
      }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollReveal({
  children,
  className,
  style,
  delay = 0,
  y = 12,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04, margin: "80px 0px" }}
      transition={{
        duration: 0.36,
        delay: Math.min(delay * 0.5, 0.18),
        ease: EASE_PREMIUM,
      }}
    >
      {children}
    </motion.div>
  );
}

export function MaskReveal({
  children,
  className,
  style,
  delay = 0.08,
  inView = false,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  inView?: boolean;
}) {
  if (!inView) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 1, scale: 1.01 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.38,
          delay: Math.min(delay * 0.35, 0.12),
          ease: EASE_PREMIUM,
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{
        clipPath: "inset(0% 0% 6% 0%)",
        opacity: 0,
        scale: 1.01,
      }}
      whileInView={{
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.04, margin: "80px 0px" }}
      transition={{
        duration: 0.42,
        delay: Math.min(delay * 0.45, 0.16),
        ease: EASE_PREMIUM,
      }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollParallax({
  children,
  className,
  style,
  offsetY = 18,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  offsetY?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -offsetY * 0.5 },
        {
          y: offsetY * 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [offsetY]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
