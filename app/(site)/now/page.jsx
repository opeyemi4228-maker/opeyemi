// "Now" page. What is actually happening at the moment, updated monthly.
//
// It takes ten minutes a month and it is the page that makes a personal site
// feel alive rather than archived. It also gives returning visitors a reason
// to return.
//
// To update: change LAST_UPDATED and edit the entries below. Nothing else.

import PageHeader from "@/components/shared/PageHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/home/CTA";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Now",
  description:
    "Opeyemi T. Ojurongbe’s current projects, engineering practice and writing.",
  path: "/now",
});

const LAST_UPDATED = "December 2026";

const entries = [
  {
    heading: "Building",
    body: "As CEO and Founder of BitLayerX Technologies, Opeyemi leads a team focused on product strategy, design engineering and business process automation.",
  },
  {
    heading: "Practising",
    body: "Registered with the Nigerian Society of Engineers, having completed the National Youth Service Corps with distinction of service. The engineering practice continues alongside the product work; the two sharpen each other.",
  },
  {
    heading: "Writing",
    body: "Words on Marble, every day from Monday to Friday: one principle from scripture, made practical for life, leadership and work. Longer essays on system design and leadership sit on the Insights page.",
  },
  {
    heading: "Open to",
    body: "Digitalisation projects, product partnerships and speaking invitations.",
  },
];

export default function NowPage() {
  return (
    <>
      <PageHeader
        eyebrow="Now"
        title="Current work"
        description="An update from Abuja on BitLayerX, engineering and Words on Marble."
        facts={[
          { label: "Last updated", value: LAST_UPDATED },
          { label: "Based", value: siteConfig.location },
          { label: "Leading", value: "BitLayerX Technologies" },
          { label: "Open to", value: "Projects & partnerships" },
        ]}
      />

      <section className="bg-paper pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-hairline border-b border-hairline">
            {entries.map((entry, i) => (
              <ScrollReveal key={entry.heading}>
                <article className="grid gap-5 py-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:py-14">
                  <div className="flex items-baseline gap-5">
                    <span className="numeric text-sm font-bold text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="font-display text-3xl font-extrabold tracking-[-0.035em] text-ink lg:text-4xl">
                      {entry.heading}
                    </h2>
                  </div>
                  <p className="max-w-2xl text-lg leading-[1.75] text-graphite">{entry.body}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Working on"
        accent="something similar?"
        body="Write to Opeyemi about a project or a possible collaboration."
        primary={{ label: "Start a conversation", href: "/contact" }}
        secondary={null}
      />
    </>
  );
}
