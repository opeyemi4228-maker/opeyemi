"use client";

// Fades and lifts its children into place the first time they enter the
// viewport. Short travel, long ease: content arrives with weight rather
// than bouncing in. `delay` staggers siblings (pass i * 0.08).
//
// Anything on screen at first paint is simply there: see hooks/useReveal.js.

import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

export default function ScrollReveal({ children, delay = 0, y = 28, className, as: Tag = "div" }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={cn("reveal-lift", className)} style={{ "--reveal-y": `${y}px`, "--reveal-delay": `${delay}s` }}>
      {children}
    </Tag>
  );
}
