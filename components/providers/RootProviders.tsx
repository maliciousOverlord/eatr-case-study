"use client";

import type { PropsWithChildren } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { LenisProvider } from "./LenisProvider";
import { MotionConfig } from "framer-motion";

export function RootProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider>
      <LenisProvider>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LenisProvider>
    </ThemeProvider>
  );
}

