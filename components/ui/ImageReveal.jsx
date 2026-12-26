"use client";

// A photograph that wipes open once as it enters the viewport, then stays
// still: it never drifts as the page scrolls.
//
// Wrap the frame's contents (usually a next/image with `fill`). The frame
// keeps its own size and rounding. Reduced motion gets the photograph in
// place, with no wipe.

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ImageReveal({ children, className, delay = 0 }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={reduce ? false : { clipPath: "inset(14% 6% 14% 6% round 28px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0">{children}</div>
    </motion.div>
  );
}
