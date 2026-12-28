"use client";

// A photograph that wipes open once as it enters the viewport, then stays
// still: it never drifts as the page scrolls.
//
// Wrap the frame's contents (usually a next/image with `fill`). The frame
// keeps its own size and rounding. Reduced motion gets the photograph in
// place, with no wipe.

import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

export default function ImageReveal({ children, className, delay = 0 }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={cn("reveal-wipe relative overflow-hidden", className)}
      style={{ "--reveal-delay": `${delay}s` }}
    >
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}
