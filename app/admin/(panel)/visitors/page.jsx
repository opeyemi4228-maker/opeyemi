// Visitors: how many, from where, reading what, and how they arrived. Every
// figure is people rather than clicks unless it says otherwise.

import Link from "next/link";
import { Globe } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { getVisitors, RANGES } from "@/lib/admin/visitors";
import { change, timeAgo } from "@/lib/admin/format";
import BarChart from "@/components/admin/BarChart";
import { Card, EmptyState, PageTitle, StatTile, Tabs } from "@/components/admin/ui";
import { insights } from "@/data/insights";
import { organisations } from "@/data/organisations";
import { wordsOnMarble } from "@/data/wordsOnMarble";

export const metadata = { title: "Visitors" };

const regions = new Intl.DisplayNames(["en"], { type: "region" });

function countryName(code) {
  if (!code) return "Unknown";
  try {
    return regions.of(code) ?? code;
  } catch {
    return code;
  }
}

// "NG" → 🇳🇬
function flag(code) {
  if (!code) return "🌐";
  return String.fromCodePoint(...[...code].map((c) => 0x1f1a5 + c.charCodeAt(0)));
}

const TITLES = new Map([
  ["/", "Home"],
  ["/about", "About"],
  ["/ventures", "Ventures"],
  ["/words-on-marble", "Words on Marble"],
  ["/insights", "Insights"],
  ["/speaking", "Speaking"],
  ["/media", "Media"],
  ["/contact", "Contact"],
  ["/now", "Now"],
  ["/privacy", "Privacy"],
  ["/legal", "Legal"],
  ["/cookies", "Cookies"],
  ...organisations.map((o) => [`/ventures/${o.slug}`, o.name]),
  ...insights.map((p) => [`/insights/${p.slug}`, p.title]),
  ...wordsOnMarble.editions.map((e) => [`/words-on-marble/${e.slug}`, e.title]),
]);
const pageTitle = (path) => TITLES.get(path) ?? path;

export default async function VisitorsPage({ searchParams }) {
  await requireAdmin();
  const asked = (await searchParams).range;
  const range = typeof asked === "string" && Object.hasOwn(RANGES, asked) ? asked : "month";
  const v = await getVisitors(range);
  const { label, days } = RANGES[range];
  const versus = days === 1 ? "vs this time yesterday" : `vs previous ${days} days`;
  const perVisitor = v.current.visitors ? (v.current.views / v.current.visitors).toFixed(1) : "0";

  return (
    <div className="space-y-8">
      <PageTitle
        title="Visitors"
        description="Who is reading the website, and from where. Your own visits from this browser are not counted."
      />

      <Tabs tabs={RANGES} current={range} hrefFor={(key) => `/admin/visitors?range=${key}`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="On the site now" value={v.active} hint="in the last 5 minutes" accent={v.active > 0} />
        <StatTile
          label={`Visitors, ${label.toLowerCase()}`}
          value={v.current.visitors}
          delta={change(v.current.visitors, v.previous.visitors)}
          hint={versus}
        />
        <StatTile
          label={`Pages opened, ${label.toLowerCase()}`}
          value={v.current.views}
          delta={change(v.current.views, v.previous.views)}
          hint={versus}
        />
        <StatTile label="Pages per visitor" value={Number(perVisitor)} hint="how much each person reads" />
      </div>

      <Card title="Visitors per day" description={`Last ${v.series.length} days`}>
        <BarChart data={v.series} label="Visitors per day" unit="visitor" color="var(--color-gold-ink)" />
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Countries" description="Visitors by country">
          <Bars rows={v.countries.map((r) => ({ key: r.name ?? "none", icon: flag(r.name), name: countryName(r.name), value: r.value }))} />
        </Card>
        <Card title="Cities" description="Approximate, from the visitor's network">
          <Bars
            rows={v.cities.map((r) => ({
              key: `${r.name}-${r.country}`,
              icon: flag(r.country),
              name: r.name,
              detail: countryName(r.country),
              value: r.value,
            }))}
          />
        </Card>
        <Card title="Most read pages" description="Visitors who opened each page">
          <Bars rows={v.pages.map((r) => ({ key: r.name, name: pageTitle(r.name), value: r.value }))} />
        </Card>
        <Card title="How they found you" description="The site or link that led here">
          <Bars rows={v.sources.map((r) => ({ key: r.name ?? "direct", name: r.name ?? "Direct, or a private app", value: r.value }))} />
        </Card>
        <Card title="Devices">
          <Bars rows={v.devices.map((r) => ({ key: r.name, name: r.name, value: r.value }))} />
        </Card>
        <Card title="Browsers">
          <Bars rows={v.browsers.map((r) => ({ key: r.name, name: r.name, value: r.value }))} />
        </Card>
      </div>

      <Card title="Latest visits" description="The last 20 pages opened" padded={false}>
        {v.latest.length === 0 ? (
          <EmptyState icon={Globe} title="No visits yet">
            Each visit appears here as it happens. Open the website on a phone that is not signed in here to see one.
          </EmptyState>
        ) : (
          <ul className="divide-y divide-hairline">
            {v.latest.map((r) => (
              <li key={String(r.id)} className="flex items-start gap-4 px-5 py-3.5 sm:px-6">
                <span aria-hidden="true" className="text-xl leading-6">{flag(r.country)}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">
                    {[r.city, countryName(r.country)].filter(Boolean).join(", ")}
                  </p>
                  <p className="mt-0.5 truncate text-sm text-slate">
                    <Link href={r.path} prefetch={false} className="text-graphite hover:text-gold-ink hover:underline">
                      {pageTitle(r.path)}
                    </Link>
                    {r.source && <> · from {r.source}</>}
                  </p>
                </div>
                <div className="shrink-0 text-right text-xs leading-5 text-slate">
                  <time dateTime={r.createdAt.toISOString()} className="block">{timeAgo(r.createdAt)}</time>
                  <span className="block">{r.device} · {r.os}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <p className="max-w-3xl text-xs leading-relaxed text-slate">
        Each person is counted once a day, without cookies, and no IP address is saved. Locations come from the
        visitor&apos;s internet provider, so a phone on mobile data can show the provider&apos;s city rather than its own.
      </p>
    </div>
  );
}

// A ranked list with a bar behind each count, scaled to the largest.
function Bars({ rows }) {
  if (!rows.length) return <p className="text-sm text-slate">Nothing to show for this period yet.</p>;
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="space-y-4">
      {rows.map((r) => (
        <li key={r.key}>
          <div className="flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0 truncate text-graphite">
              {r.icon && <span aria-hidden="true" className="mr-2">{r.icon}</span>}
              {r.name}
              {r.detail && <span className="text-slate"> · {r.detail}</span>}
            </span>
            <span className="numeric font-medium text-ink">{r.value.toLocaleString("en-GB")}</span>
          </div>
          <div aria-hidden="true" className="mt-1.5 h-2 rounded-full bg-mist">
            <div className="h-2 rounded-full bg-ink" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
