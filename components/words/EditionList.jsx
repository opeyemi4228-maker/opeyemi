"use client";

// The archive: one row per edition, newest first (date and scripture,
// title, its most quotable line, a door to the edition's own page), with a search box over the
// full text of every edition: title, scripture references and body. Search
// a word ("rest"), a book ("Nehemiah") or a verse ("Luke 5:5").

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";

// A new edition arrives every weekday, so the list opens a page at a time.
const PAGE = 6;

// `skip` hides the first N editions from the list while nothing is typed
// (the latest is shown in full above it), but search always covers all.
export default function EditionList({ editions, skip = 0 }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const [limit, setLimit] = useState(PAGE);

  const shown = useMemo(() => {
    const words = deferred.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return editions.slice(skip);
    return editions.filter((e) => words.every((w) => e.text.includes(w)));
  }, [editions, deferred, skip]);

  // A search always shows everything it finds.
  const visible = deferred.trim() ? shown : shown.slice(0, limit);

  return (
    <div>
      <div className="relative mb-6 max-w-xl">
        <label htmlFor="edition-search" className="sr-only">
          Search editions
        </label>
        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-slate" />
        <input
          id="edition-search"
          type="search"
          value={query}
          onChange={(ev) => setQuery(ev.target.value)}
          placeholder="Search a word or a verse"
          autoComplete="off"
          className="h-13 w-full rounded-full border border-hairline bg-paper pr-12 pl-12 text-base text-ink placeholder:text-slate focus:border-ink focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-full text-slate hover:bg-alabaster hover:text-ink"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      <p role="status" aria-live="polite" className="mb-4 text-base text-graphite">
        {deferred
          ? `${shown.length} ${shown.length === 1 ? "edition" : "editions"} found`
          : `${editions.length - skip} earlier ${editions.length - skip === 1 ? "edition" : "editions"}`}
      </p>

      {shown.length ? (
        <ol className="border-t border-hairline">
          {visible.map((e) => (
            <li key={e.slug} className="border-b border-hairline">
              <Link
                href={`/words-on-marble/${e.slug}`}
                className="group grid gap-2 py-7 transition-colors sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8 md:py-8"
              >
                <span className="block">
                  <span className="block text-base font-bold text-ink">{e.date || "Earlier edition"}</span>
                  {e.refs && <span className="mt-0.5 block text-base leading-relaxed text-slate">{e.refs}</span>}
                </span>
                <span className="block">
                  <span className="block font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-extrabold tracking-[-0.035em] text-ink transition-colors group-hover:text-gold-ink">
                    {e.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-lg leading-relaxed text-ink">&ldquo;{e.line}&rdquo;</span>
                </span>
                <span className="mt-2 hidden size-11 place-items-center rounded-full border border-hairline text-ink transition-[background,border-color,transform] duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-porcelain sm:grid">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="rounded-3xl border border-dashed border-hairline px-6 py-12 text-center">
          <p className="font-display text-xl font-extrabold text-ink">No edition matches &ldquo;{deferred}&rdquo;.</p>
          <p className="mt-2 text-[15px] text-slate">Try one word, a book of the Bible, or a theme such as faith or work.</p>
        </div>
      )}

      {visible.length < shown.length && (
        <button
          type="button"
          onClick={() => setLimit((n) => n + PAGE)}
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-7 text-sm font-semibold text-paper transition-colors hover:bg-graphite"
        >
          Show {Math.min(PAGE, shown.length - visible.length)} more
        </button>
      )}
    </div>
  );
}
