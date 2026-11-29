"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Small interaction boundary; the class content is rendered by the server. */
export function TutorHoverCard({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="tutor-hover-card"
      whileHover={reducedMotion === false ? { y: -4 } : undefined}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
