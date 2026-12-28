// The brand mark and its lockup. What the mark means, and its exact
// geometry, live in lib/logo-geometry.js.
//
// Two colours, both inherited: the O takes currentColor; the full stop takes
// --logo-accent — gold-ink on paper, the brighter gold on ink.

import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import { RING, STOP } from "@/lib/logo-geometry";

export function LogoMark({ className, title, ...rest }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      <circle cx={RING.cx} cy={RING.cy} r={RING.r} stroke="currentColor" strokeWidth={RING.width} />
      <circle cx={STOP.cx} cy={STOP.cy} r={STOP.r} fill="var(--logo-accent, var(--color-gold-ink))" />
    </svg>
  );
}

/**
 * Mark + name. `subline` adds "CEO & Founder" beneath the name.
 * On a dark surface pass `inverse` so the full stop switches to the light gold.
 */
export default function Logo({ className, markClassName, nameClassName, subline = false, inverse = false }) {
  return (
    <span
      className={cn("inline-flex items-center gap-3", className)}
      style={inverse ? { "--logo-accent": "var(--color-gold)" } : undefined}
    >
      <LogoMark className={cn("h-9 w-9", markClassName)} />
      <span className="flex flex-col">
        <span className={cn("font-display font-semibold uppercase leading-none tracking-[0.2em]", nameClassName)}>
          {siteConfig.wordmark}
        </span>
        {subline && (
          <span
            className={cn(
              "mt-1.5 text-[9px] font-semibold uppercase leading-none tracking-[0.3em]",
              inverse ? "text-gold" : "text-gold-ink"
            )}
          >
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
