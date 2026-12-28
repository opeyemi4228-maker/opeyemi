// Hero: "About Opeyemi", answered in the first screen.
//
// Cinematic and full-bleed: a black-and-white portrait runs edge to edge
// and floor to ceiling (on desktop it holds the right of the frame so the
// type sits on solid black), the header lies transparent over it, and the
// answer is set large on the left. Along the base, a rail names the four
// things he leads, each one a door to its own page, so a visitor knows who
// this is and what he does before scrolling at all.
//
// The entrance is CSS, timed off --intro: on a full page load the welcome
// screen sets it so the name rises just as the curtain lifts; on a move
// between pages it is zero and the hero plays at once.

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PillLink from "@/components/ui/PillLink";
import SplitReveal from "@/components/ui/SplitReveal";
import { organisations } from "@/data/organisations";
import { wordsOnMarble } from "@/data/wordsOnMarble";
import { siteConfig } from "@/data/site";
import OrgMark from "@/components/shared/OrgMark";

const after = (s) => ({ animationDelay: `calc(var(--intro, 0s) + ${s}s)` });

const rail = [
  ...organisations.map((o) => ({
    org: o,
    href: `/ventures/${o.slug}`,
    role: o.role,
    name: o.short,
    line: o.oneLiner,
    color: o.brand.color,
  })),
  {
    href: "/about",
    role: "Registered",
    name: "Mining Engineer",
    color: "var(--color-porcelain)",
  },
  {
    href: "/words-on-marble",
    role: "Author",
    name: wordsOnMarble.name,
    line: "A short note, Monday to Friday.",
    color: "var(--color-gold)",
  },
];

export default function Hero() {
  return (
    <section
      data-nav-theme="dark"
      // Phones: at least a screen, growing to fit. Desktop and laptop: exactly
      // one screen, so the name, the answer and the rail are all in view.
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-porcelain lg:min-h-[max(100svh,680px)]"
    >
      {/* ---- The photograph ---- */}
      {/* Phones and tablets: the photograph starts just under the header (so
          the face is never behind it), fills the upper part of the screen and
          fades into black; the type sits on the black below the face. The
          whole hero, rail included, fits one screen.
          Desktop: it holds the right 60% of the frame beside the type. */}
      <div className="absolute inset-x-0 top-16 -z-10 h-[min(56%,55svh)] sm:h-[60%] md:top-20 lg:inset-y-0 lg:top-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[60%]">
        <Image
          src="/images/portraits/hero-thinking.jpg"
          alt={`${siteConfig.name}, CEO and Founder of BitLayerX Technologies`}
          fill
          priority
          quality={90}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="animate-[hero-photo_1.8s_cubic-bezier(0.22,1,0.36,1)_both] object-cover object-[62%_8%] grayscale contrast-[1.05] sm:object-[60%_10%] lg:object-[50%_12%]"
          style={after(0)}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-ink)_0%,transparent_14%,transparent_40%,rgba(0,0,0,0.82)_78%,var(--color-ink)_100%)] lg:bg-gradient-to-r lg:from-ink lg:via-ink/25 lg:to-ink/0"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-ink to-transparent lg:block" />
      </div>
      {/* Gold light, low on the left, behind the type. */}
      <div aria-hidden="true" className="absolute -bottom-48 -left-40 -z-10 size-160 rounded-full bg-gold/15 blur-[140px]" />

      {/* ---- The answer ---- */}
      {/* Phones: the type is held to the bottom of the screen, never higher
          than 40% down, so it cannot climb over the face on a short phone. */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end px-4 pt-[max(38svh,16rem)] pb-6 sm:px-6 sm:pb-9 lg:items-center lg:px-8 lg:pt-24 lg:pb-8">
        <div className="w-full">
          <div className="flex animate-fade-up items-center gap-3" style={after(0.05)}>
            <span aria-hidden="true" className="h-px w-4 bg-gold sm:w-10" />
            <p className="text-[11px] font-bold tracking-[0.22em] text-gold-soft uppercase sm:text-xs sm:text-gold sm:tracking-[0.3em]">
              {siteConfig.tagline}
            </p>
          </div>

          <SplitReveal
            as="h1"
            immediate
            delay={0.12}
            stagger={0.1}
            // Width and height both set the size, so on a short laptop screen
            // the name gives way before the rail is pushed off the bottom.
            // Phones: sized so "OJURONGBE." (with its stop) spans the measure
            // with room to spare: ~6.6em wide at this tracking.
            className="mt-3 font-display text-[clamp(2.1rem,min(13.4vw,6.6svh),4.5rem)] sm:text-[clamp(2.2rem,min(11vw,7.5svh),5.5rem)] leading-[0.95] font-black tracking-[-0.05em] uppercase sm:mt-5 lg:text-[clamp(3rem,min(8.2vw,12svh),7rem)]"
          >
            Opeyemi T.
            <br />
            Ojurongbe
            <span className="text-gold">.</span>
          </SplitReveal>

          <p
            className="mt-4 max-w-[34rem] animate-fade-up text-[15px] leading-relaxed text-porcelain/85 sm:mt-6 sm:text-lg lg:text-xl"
            style={after(0.45)}
          >
            {siteConfig.intro}
          </p>

          <div
            className="mt-6 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-4 sm:mt-8"
            style={after(0.6)}
          >
            <PillLink href="/about" tone="gold" className="lg:h-14 lg:pr-2 lg:pl-7 lg:text-[15px]">
              My story
            </PillLink>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 border-b border-porcelain/30 pb-1 text-sm font-semibold text-porcelain transition-colors hover:border-gold hover:text-gold lg:text-[15px]"
            >
              Read my essays
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </div>
        </div>
      </div>

      {/* ---- CEO & Founder, each a door ---- */}
      <nav
        aria-label="Explore Opeyemi’s work"
        className="relative animate-fade-up border-t border-porcelain/10 bg-ink/50 backdrop-blur-md"
        style={after(0.75)}
      >
        <ul className="mx-auto grid max-w-7xl grid-cols-3">
          {rail.map((item, i) => (
            <li
              key={item.href}
              className={i > 0 ? "border-l border-porcelain/10" : undefined}
            >
              <Link href={item.href} className="group relative block h-full px-2.5 py-3.5 min-[400px]:px-3 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: item.color }}
                />
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[9px] leading-snug font-semibold tracking-[0.14em] text-fog uppercase sm:text-[10px] sm:tracking-[0.2em]">
                    {item.role}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden size-4 shrink-0 text-porcelain/40 sm:block transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-gold"
                  />
                </span>
                <span className="mt-1.5 flex items-start gap-1.5 sm:mt-2 sm:items-center sm:gap-2.5">
                  {item.org?.logo ? (
                    <OrgMark org={item.org} className="hidden size-5 shrink-0 sm:block sm:size-6" />
                  ) : (
                    <span aria-hidden="true" className="mt-1.5 hidden size-2 shrink-0 rounded-full sm:block sm:mt-0" style={{ background: item.color }} />
                  )}
                  <span className="font-display min-w-0 text-[clamp(0.71rem,3.4vw,0.875rem)] leading-tight font-extrabold tracking-[-0.02em] min-[400px]:text-[15px] sm:text-xl">
                    {item.name}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
