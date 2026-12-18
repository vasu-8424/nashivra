"use client";

import React from "react";
import { Theme } from "@astryxdesign/core/theme";
import { MotionConfig } from "framer-motion";
import { themes, defaultThemeSlug } from "../astryx-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Theme>
  );
}
