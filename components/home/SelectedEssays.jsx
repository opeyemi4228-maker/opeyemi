import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import PillLink from "@/components/ui/PillLink";
import { insights } from "@/data/insights";

const selections = [
  ["every-founder-is-a-design-engineer", "How do you design a company that can make good decisions when the founder is away?"],
  ["engineer-the-ground-first", "What a site investigation can teach a product team about testing its assumptions."],
  ["leadership-is-stewardship", "My first national leadership role came with a ledger. It changed how I think about trust."],
];

export default function SelectedEssays() {
  return (
    <section className="border-t border-hairline bg-alabaster py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading index="03" eyebrow="Insights" title="Selected" accent="essays."
          action={<PillLink href="/insights">All essays</PillLink>} />
        <ul className="divide-y divide-hairline border-y border-hairline">
          {selections.map(([slug, description]) => {
            const essay = insights.find((entry) => entry.slug === slug);
            if (!essay) return null;
            return (
              <li key={slug}>
                <Link href={`/insights/${slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 py-7 lg:grid-cols-[10rem_1fr_0.85fr_auto] lg:gap-10 lg:py-10">
                  <span className="text-xs font-bold tracking-[0.14em] text-gold-ink uppercase">{essay.category}</span>
                  <h3 className="col-start-1 text-2xl leading-tight font-extrabold tracking-tight text-ink transition-colors group-hover:text-gold-ink lg:col-auto lg:text-3xl">{essay.title}</h3>
                  <p className="col-start-1 text-[15px] leading-relaxed text-graphite lg:col-auto">{description}</p>
                  <ArrowUpRight aria-hidden="true" className="col-start-2 row-start-1 size-6 text-gold-ink transition-transform group-hover:rotate-45 lg:col-start-4" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
