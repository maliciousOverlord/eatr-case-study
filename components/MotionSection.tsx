 "use client";

import type { PropsWithChildren } from "react";
import { motion, type MotionProps } from "framer-motion";

type MotionSectionProps = PropsWithChildren<
  {
    id?: string;
    className?: string;
  } & MotionProps
>;

export function MotionSection({
  id,
  className,
  children,
  ...motionProps
}: MotionSectionProps) {
  return (
    <section id={id} className={className}>
      <motion.div {...motionProps}>{children}</motion.div>
    </section>
  );
}


