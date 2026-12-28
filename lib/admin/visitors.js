// Read-side queries for the Visitors page. Server only; the caller has already
// passed requireAdmin(). Days run midnight to midnight in Abuja (UTC+1 all
// year), where the owner reads them.

import "server-only";
import { db } from "@/lib/db";

const DAY = 86_400_000;
const HOUR = 3_600_000;

export const RANGES = {
  today: { label: "Today", days: 1 },
  week: { label: "7 days", days: 7 },
  month: { label: "30 days", days: 30 },
  quarter: { label: "90 days", days: 90 },
};

const today = () => new Date(Math.floor((Date.now() + HOUR) / DAY) * DAY - HOUR);
const dayKey = (ms) => new Date(ms + HOUR).toISOString().slice(0, 10);

async function totals(from, to) {
  const [row] = await db().$queryRaw`
    SELECT COUNT(DISTINCT "visitor")::int AS visitors, COUNT(*)::int AS views
    FROM "PageView" WHERE "createdAt" >= ${from} AND "createdAt" < ${to}`;
  return row;
}

// Visitors per value of one column, most first. A column name cannot be a
// query parameter, so it is checked against this fixed list instead.
const COLUMNS = new Set(["country", "path", "source", "device", "browser"]);

function top(column, since, { take = 8, entriesOnly = false } = {}) {
  if (!COLUMNS.has(column)) throw new Error(`Unknown column: ${column}`);
  return db().$queryRawUnsafe(
    `SELECT "${column}" AS name, COUNT(DISTINCT "visitor")::int AS value
     FROM "PageView" WHERE "createdAt" >= $1::timestamp ${entriesOnly ? 'AND "entry"' : ""}
     GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT ${Number(take)}`,
    since.toISOString().replace("Z", "")
  );
}

export async function getVisitors(range) {
  const { days } = RANGES[range];
  const now = new Date();
  const since = new Date(today().getTime() - (days - 1) * DAY);
  // The same stretch of time just before, so a part-day is compared fairly.
  const back = days * DAY;
  const chartDays = Math.max(7, days);
  const chartSince = new Date(today().getTime() - (chartDays - 1) * DAY);

  const [current, previous, active, perDay, countries, cities, pages, sources, devices, browsers, latest] =
    await Promise.all([
      totals(since, new Date(now.getTime() + 1000)),
      totals(new Date(since.getTime() - back), new Date(now.getTime() - back)),
      totals(new Date(now.getTime() - 5 * 60_000), new Date(now.getTime() + 1000)),
      db().$queryRaw`
        SELECT to_char("createdAt" + interval '1 hour', 'YYYY-MM-DD') AS day, COUNT(DISTINCT "visitor")::int AS n
        FROM "PageView" WHERE "createdAt" >= ${chartSince} GROUP BY 1`,
      top("country", since, { take: 10 }),
      db().$queryRaw`
        SELECT "city" AS name, "country", COUNT(DISTINCT "visitor")::int AS value
        FROM "PageView" WHERE "createdAt" >= ${since} AND "city" IS NOT NULL
        GROUP BY 1, 2 ORDER BY 3 DESC, 1 LIMIT 10`,
      top("path", since, { take: 10 }),
      top("source", since, { entriesOnly: true }),
      top("device", since),
      top("browser", since, { take: 6 }),
      db().pageView.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
    ]);

  const byDay = new Map(perDay.map((r) => [r.day, r.n]));
  const series = Array.from({ length: chartDays }, (_, i) => {
    const day = dayKey(chartSince.getTime() + i * DAY);
    return { day, value: byDay.get(day) ?? 0 };
  });

  return { current, previous, active: active.visitors, series, countries, cities, pages, sources, devices, browsers, latest };
}
