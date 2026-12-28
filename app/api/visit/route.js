// Receives one anonymous page view from components/analytics/VisitCounter.jsx.
// Always answers 204 at once; the saving happens afterwards, and a failure
// here can never affect the page the visitor is reading.

import { after } from "next/server";
import { deleteOldVisits, readVisit, saveVisit } from "@/lib/analytics";
import { isDatabaseConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";

// Only the live site counts. Previews and a developer's own machine share the
// database, and would otherwise fill it with test visits.
const counting = () => process.env.VERCEL_ENV === "production" || process.env.COUNT_VISITS === "1";

const done = () => new Response(null, { status: 204 });

export async function POST(request) {
  if (!counting() || !isDatabaseConfigured()) return done();

  let visit = null;
  try {
    const raw = await request.text();
    if (raw.length <= 4000) visit = readVisit(request.headers, JSON.parse(raw));
  } catch {
    /* malformed: not a visit */
  }
  if (!visit) return done();

  after(async () => {
    try {
      await saveVisit(visit);
      if (Math.random() < 0.005) await deleteOldVisits();
    } catch (error) {
      console.error("[visit] could not save", error);
    }
  });
  return done();
}
