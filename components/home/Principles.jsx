// 02 · Principles worth living by. Who Opeyemi is, in his own words: the
// one quotable line from each of the latest Words on Marble editions, set
// large, each a door to the edition it comes from. Nothing here is written
// for him; every line is quoted from data/wordsOnMarble.js (`line`), so the
// section renews itself as he writes.

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PillLink from "@/components/ui/PillLink";
import { wordsOnMarble, editionDate } from "@/data/wordsOnMarble";

export default function Principles() {
  // The newest edition is featured in full further down the homepage (04),
  // so this section starts from the one before it.
  const [lead, ...rest] = wordsOnMarble.editions.slice(1).filter((e) => e.line).slice(0, 5);
  if (!lead) return null;

  return (
    <section className="border-y border-hairline bg-alabaster py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="What he lives by"
          title="Principles worth"
          accent="living by."
          intro="In his own words, from Words on Marble: the note he writes every day."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {/* The latest principle, given the room. */}
          <ScrollReveal className="h-full">
            <Link
              href={`/words-on-marble/${lead.slug}`}
              className="group relative isolate flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[28px] bg-ink p-8 text-porcelain sm:p-10 lg:p-12"
            >
              <span aria-hidden="true" className="absolute -right-24 -bottom-32 -z-10 size-[28rem] rounded-full bg-gold/20 blur-[110px]" />
              <span
                aria-hidden="true"
                className="absolute -top-10 right-6 -z-10 font-display text-[16rem] leading-none font-black text-porcelain/5 select-none"
              >
                &ldquo;
              </span>
              <span className="flex items-center justify-between gap-4 text-[10px] font-bold tracking-[0.22em] uppercase">
                <span className="text-gold">{lead.title}</span>
                <span className="text-fog">{editionDate(lead)}</span>
              </span>
              <span className="mt-12 block font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance">
                {lead.line}
              </span>
              <span className="mt-10 inline-flex items-center gap-3 text-sm font-bold">
                <span className="grid size-10 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
                Read the edition
              </span>
            </Link>
          </ScrollReveal>

          {/* The ones before it. */}
          <ul className="grid gap-5 sm:grid-cols-2">
            {rest.map((e, i) => (
              <li key={e.slug} className="h-full">
                <ScrollReveal delay={0.06 * (i + 1)} className="h-full">
                  <Link
                    href={`/words-on-marble/${e.slug}`}
                    className="group flex h-full flex-col justify-between rounded-3xl border border-hairline bg-paper p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-gold/60 sm:p-7"
                  >
                    <span className="block font-display text-[19px] leading-snug font-extrabold tracking-[-0.02em] text-ink">
                      &ldquo;{e.line}&rdquo;
                    </span>
                    <span className="mt-6 flex items-end justify-between gap-3">
                      <span className="block">
                        <span className="block text-[10px] font-bold tracking-[0.2em] text-gold-ink uppercase">{e.title}</span>
                        <span className="mt-1 block text-xs text-slate">{editionDate(e)}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-slate transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-gold-ink"
                      />
                    </span>
                  </Link>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <PillLink href="/words-on-marble">Read every edition</PillLink>
        </div>
      </div>
    </section>
  );
}
