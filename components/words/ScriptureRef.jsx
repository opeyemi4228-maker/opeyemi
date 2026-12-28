// A scripture reference the reader can open: "John 1:14" goes to the whole
// passage in the King James Version, which the editions quote from. Set at
// reading size, because a reference nobody can read is no help.

import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const passage = (reference) =>
  `https://www.biblegateway.com/passage/?search=${encodeURIComponent(reference.replace(/[–—]/g, "-"))}&version=KJV`;

export default function ScriptureRef({ children, className }) {
  return (
    <a
      href={passage(children)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children}: read the passage on Bible Gateway (opens in a new tab)`}
      className={cn(
        "inline-flex items-center gap-1 py-1 text-base font-bold text-gold-ink underline decoration-gold/50 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink",
        className
      )}
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
    </a>
  );
}
