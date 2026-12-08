"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before animating, for gentle staggering. */
  delay?: number;
  /** Vertical travel in px. */
  distance?: number;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Quiet entrance: a short rise and fade the first time content enters view.
 * Reduced-motion users get the content immediately via <MotionConfig>.
 */
export function Reveal({ children, className, delay = 0, distance = 24, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
