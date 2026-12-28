import Image from "next/image";
import { SectionLabel } from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SplitReveal from "@/components/ui/SplitReveal";
import PillLink from "@/components/ui/PillLink";


const pillars = [
  {
    word: "CEO & Founder",
    body: "I founded BitLayerX Technologies in Abuja in 2025. I guide product strategy and design decisions for projects in Nigeria and abroad.",
  },
  {
    word: "Mining engineer",
    body: "I studied mining engineering at the Federal University of Technology, Akure. My fieldwork has included geological mapping, geotechnical investigations and support for quarry operations.",
  },
  {
    word: "Student leadership",
    body: "I began as a financial secretary in 2021. In 2023, I served as National Vice President of the Nigerian Universities Engineering Students Association.",
  },
];

export default function WhoIs() {
  return (
    <section className="bg-paper py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="01">My background</SectionLabel>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] md:gap-12 lg:gap-16">
          <div className="relative aspect-4/5 overflow-hidden rounded-[28px] bg-mist">
            <Image
              src="/images/insights/editorial.jpg"
              alt="Opeyemi T. Ojurongbe, CEO and Founder of BitLayerX Technologies"
              fill
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 34vw, 100vw"
              className="object-cover object-[50%_15%]"
            />
          </div>
          <div className="flex flex-col justify-between gap-8">
            <SplitReveal
              as="h2"
              stagger={0.025}
              className="font-display text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-ink"
            >
              My approach to design began in mining engineering.
              <span className="text-slate"> Today, I lead a team of </span>
              <span className="text-gold-ink">strategists, designers and engineers.</span>
            </SplitReveal>
            <div className="flex flex-col items-start gap-6 border-t border-hairline pt-6 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-md text-[17px] leading-relaxed text-graphite">A site plan only makes sense once you understand the ground. That’s why, before we sketch a product, we ask the people who will use it to walk us through a working day.</p>
              <PillLink href="/about" className="shrink-0">Full biography</PillLink>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:mt-16 lg:grid-cols-3 lg:gap-5">
          {pillars.map((p, i) => (
            <ScrollReveal className="h-full" key={p.word} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-hairline bg-alabaster p-6 lg:p-8">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[clamp(1.45rem,2.2vw,1.85rem)] leading-none font-black tracking-[-0.05em] text-ink">
                    {p.word}
                    <span className="text-gold">.</span>
                  </h3>
                  <span className="numeric text-xs font-bold text-slate">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-graphite">{p.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
