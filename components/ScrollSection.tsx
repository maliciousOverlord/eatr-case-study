"use client";

import type { PropsWithChildren } from "react";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type ScrollSectionProps = PropsWithChildren<{
  id?: string;
  className?: string;
  /**
   * When true, the section is pinned (sticky) for the duration of its scroll range.
   */
  pin?: boolean;
}>;

export function ScrollSection({
  id,
  className,
  pin = false,
  children,
}: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1.05, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);

  const inner = (
    <motion.div
      ref={ref}
      style={{ opacity, scale, y }}
      className="w-full"
    >
      {children}
    </motion.div>
  );

  if (pin) {
    return (
      <section id={id} className={className}>
        <div className="sticky top-0 h-screen flex items-center">
          {inner}
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={className}>
      <div className="min-h-screen flex items-center">{inner}</div>
    </section>
  );
}

