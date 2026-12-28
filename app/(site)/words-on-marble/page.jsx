// Words on Marble, read on the page itself: the name and the latest line on
// marble; the latest edition in full, ready to share; every earlier edition,
// searchable; what it is and why; and how to receive it.
// Content lives in data/wordsOnMarble.js; social links in data/site.js.

import { FaYoutube, FaInstagram, FaTiktok, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { ArrowDown } from "lucide-react";
import Marble from "@/components/shared/Marble";
import SectionHeading, { SectionLabel } from "@/components/shared/SectionHeading";
import Newsletter from "@/components/shared/Newsletter";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PillLink from "@/components/ui/PillLink";
import SplitReveal from "@/components/ui/SplitReveal";
import ScriptureRef from "@/components/words/ScriptureRef";
import ShareEdition from "@/components/words/ShareEdition";
import EditionBody from "@/components/words/EditionBody";
import EditionList from "@/components/words/EditionList";
import { wordsOnMarble, editionText, editionDate, editionReadTime, editionRefs, editionRefsShort } from "@/data/wordsOnMarble";
import { siteConfig } from "@/data/site";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Words on Marble",
  description:
    "Words on Marble is Opeyemi T. Ojurongbe's daily note, Monday to Friday: one principle from scripture for life, leadership and work, read in about a minute.",
  path: "/words-on-marble",
});

const platformMeta = {
  youtube: { label: "YouTube", Icon: FaYoutube, what: "Videos" },
  instagram: { label: "Instagram", Icon: FaInstagram, what: "Reels and posts" },
  tiktok: { label: "TikTok", Icon: FaTiktok, what: "Short videos" },
  linkedin: { label: "LinkedIn", Icon: FaLinkedinIn, what: "Posts and videos" },
};

export default function WordsOnMarblePage() {
  const [latest, ...earlier] = wordsOnMarble.editions;
  const platforms = wordsOnMarble.platforms
    .map((key) => ({ key, ...platformMeta[key], url: siteConfig.socials[key] || "" }))
    .filter((p) => p.url);

  return (
    <>
      {/* ---- The name, and the latest line, on marble ---- */}
      {/* The stone is a drawn background; every word on it is live text. */}
      <Marble className="relative isolate border-b border-hairline px-4 pt-28 pb-12 sm:px-6 md:pt-36 md:pb-16 lg:px-8 lg:pt-40 lg:pb-20">
        {/* A light wash where the type sits, so no vein runs through a word. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#f7f5f1]/72 lg:bg-transparent lg:bg-[linear-gradient(to_right,rgb(247_245_241/0.88)_30%,rgb(247_245_241/0.35)_52%,rgb(247_245_241/0.72)_70%)]"
        />
        <div className="mx-auto grid max-w-304 gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-graphite uppercase">
              <span aria-hidden="true" className="h-0.5 w-9 shrink-0 bg-gold" />
              {wordsOnMarble.cadence}
              <span className="hidden sm:inline">· by {wordsOnMarble.author}</span>
            </p>
            <SplitReveal
              as="h1"
              immediate
              delay={0.1}
              className="mt-6 font-display text-[clamp(3.1rem,8.4vw,7rem)] leading-[0.9] font-black tracking-[-0.045em] text-ink"
            >
              Words on
              <br />
              Marble
              <span className="text-gold">.</span>
            </SplitReveal>
            <p className="mt-6 max-w-lg text-lg leading-relaxed font-medium text-ink sm:text-xl sm:leading-relaxed">
              One principle from the Bible every day, Monday to Friday, for life, leadership and work. Each one takes about a minute to read.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PillLink href="#subscribe">Receive it by email</PillLink>
              {wordsOnMarble.whatsapp && (
                <a
                  href={wordsOnMarble.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2.5 rounded-full border border-ink/20 bg-paper/70 px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  <FaWhatsapp aria-hidden="true" className="size-4 text-[#128C4B]" />
                  Join on WhatsApp
                </a>
              )}
            </div>
          </div>

          <figure className="border-t-2 border-ink pt-6">
            <figcaption className="text-[11px] font-bold tracking-[0.2em] text-gold-ink uppercase">
              Latest · {editionDate(latest)}
            </figcaption>
            <blockquote className="mt-4 font-display text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-balance text-ink">
              &ldquo;{latest.line}&rdquo;
            </blockquote>
            <a
              href="#latest"
              className="group mt-5 inline-flex items-center gap-2 border-b-2 border-gold pb-1 text-sm font-bold text-ink transition-colors hover:text-gold-ink"
            >
              Read {latest.title}
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </figure>
        </div>
      </Marble>

      {/* ---- 01 The latest edition, in full ---- */}
      <section id="latest" className="scroll-mt-20 bg-paper py-14 sm:py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:px-8">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <SectionLabel index="01">Latest edition</SectionLabel>
            <dl className="mt-8 hidden space-y-5 lg:block">
              {editionDate(latest) && (
                <div>
                  <dt className="text-base text-slate">Published</dt>
                  <dd className="mt-1 text-base font-bold text-ink">{editionDate(latest)}</dd>
                </div>
              )}
              <div>
                <dt className="text-base text-slate">Time</dt>
                <dd className="mt-1 text-base font-bold text-ink">{editionReadTime(latest)}</dd>
              </div>
              <div>
                <dt className="text-base text-slate">Read it in the Bible</dt>
                <dd className="mt-1">
                  {editionRefs(latest).map((r) => (
                    <span key={r} className="block">
                      <ScriptureRef>{r}</ScriptureRef>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          <article className="max-w-2xl">
            <p className="text-base font-semibold text-slate lg:hidden">
              {[editionDate(latest), editionReadTime(latest)].filter(Boolean).join(" · ")}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.02] font-black tracking-[-0.035em] text-ink lg:mt-0">
              {latest.title}
            </h2>
            {latest.subtitle && (
              <p className="mt-4 text-xl leading-snug font-semibold text-graphite sm:text-2xl">{latest.subtitle}</p>
            )}
            <div className="mt-10">
              <EditionBody edition={latest} />
            </div>
            <ShareEdition
              url={`${SITE_URL}/words-on-marble/${latest.slug}`}
              title={latest.title}
              line={latest.line ?? latest.summary}
            />
          </article>
        </div>
      </section>

      {/* ---- 02 Every edition ---- */}
      {earlier.length > 0 && (
        <section className="border-y border-hairline bg-alabaster py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading index="02" eyebrow="Read more" title="Earlier" accent="editions." />
            <EditionList
              skip={1}
              editions={wordsOnMarble.editions.map((e) => ({
                slug: e.slug,
                title: e.title,
                line: e.line ?? e.summary,
                refs: editionRefsShort(e, 1).join(" · "),
                date: editionDate(e),
                text: `${editionDate(e)}\n${editionText(e)}`.toLowerCase(),
              }))}
            />
            <p className="mt-8 text-base text-graphite">
              Prefer a feed reader?{" "}
              <a
                href="/words-on-marble/rss.xml"
                className="font-semibold text-ink underline decoration-hairline underline-offset-4 hover:text-gold-ink hover:decoration-current"
              >
                Follow by RSS
              </a>
            </p>
          </div>
        </section>
      )}

      {/* ---- 03 What it is ---- */}
      <section className="bg-paper py-16 sm:py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:px-8">
          <div>
            <SectionLabel index="03">About Words on Marble</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[0.98] font-extrabold tracking-[-0.045em] text-ink">
              What it is, <span className="text-gold-ink">and why.</span>
            </h2>
            <p className="mt-6 max-w-xs text-lg leading-relaxed text-graphite">
              Have a question for a future edition, or a story worth telling?
            </p>
            <PillLink href="/contact" tone="outline" className="mt-5">
              Write to Opeyemi
            </PillLink>
          </div>
          <dl className="divide-y divide-hairline border-y border-hairline">
            {wordsOnMarble.faq.map((item, i) => (
              <ScrollReveal key={item.q} delay={i * 0.04}>
                <div className="grid gap-2 py-7 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-10">
                  <dt className="font-display text-xl leading-snug font-extrabold tracking-[-0.015em] text-ink">{item.q}</dt>
                  <dd className="text-lg leading-relaxed text-ink">{item.a}</dd>
                </div>
              </ScrollReveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- 04 Videos and posts: appears once a profile link is set in
           data/site.js, so no tile ever leads nowhere. ---- */}
      {platforms.length > 0 && (
      <section className="bg-paper pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            index="04"
            eyebrow="Videos and posts"
            title="The same ideas,"
            accent="spoken."
            intro="Each principle is also published as a short video and a post, so it reaches you wherever you are."
          />
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline grid-cols-2 lg:grid-cols-4">
            {platforms.map(({ key, label, Icon, what, url }) => {
              const body = (
                <>
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-porcelain transition-colors group-hover:bg-gold group-hover:text-ink">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="mt-6 block font-display text-lg font-extrabold text-ink">{label}</span>
                  <span className="mt-1 block text-sm text-slate">{what}</span>
                </>
              );
              return (
                <li key={key} className="bg-paper">
                  <a href={url} target="_blank" rel="noopener noreferrer" className="group block p-6 transition-colors hover:bg-alabaster sm:p-7">
                    {body}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      )}

      {/* ---- Subscribe ---- */}
      <section id="subscribe" className="scroll-mt-24 bg-paper px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-304">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
