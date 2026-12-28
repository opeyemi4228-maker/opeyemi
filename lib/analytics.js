/**
 * Visitor counting. Server only.
 *
 * What is kept: the page, the time, where the visitor came from, the kind of
 * device, and the approximate place Vercel derives from the network. What is
 * not: the IP address, any cookie, anything that names a person. `visitor` is
 * an HMAC of address + browser + today's date, so it counts a person once a
 * day and cannot follow them into the next one.
 *
 * If what is stored here changes, app/(site)/privacy/page.jsx must change too.
 */

import "server-only";
import { createHmac } from "node:crypto";
import { db } from "@/lib/db";
import { insights } from "@/data/insights";
import { organisations } from "@/data/organisations";
import { wordsOnMarble } from "@/data/wordsOnMarble";

export const RETENTION_DAYS = 395; // 13 months, as the privacy policy says
const MAX_PER_MINUTE = 30;

const BOT_RE =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp\/|telegram|embedly|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|axios|node-fetch|go-http|java\//i;

// Only real pages are counted, so nobody can fill the list with invented ones.
const PATHS = new Set([
  "/", "/about", "/ventures", "/words-on-marble", "/insights", "/speaking", "/media",
  "/contact", "/now", "/privacy", "/legal", "/cookies",
  ...organisations.map((o) => `/ventures/${o.slug}`),
  ...insights.map((p) => `/insights/${p.slug}`),
  ...wordsOnMarble.editions.map((e) => `/words-on-marble/${e.slug}`),
]);

const SOURCES = [
  [/(^|\.)google\./, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\./, "Yahoo"],
  [/(^|\.)(facebook\.com|fb\.me)$/, "Facebook"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"],
  [/(^|\.)(t\.co|x\.com|twitter\.com)$/, "X"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"],
  [/(^|\.)tiktok\.com$/, "TikTok"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "WhatsApp"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "ChatGPT"],
];

function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

function describe(ua) {
  const tablet = /iPad|Tablet|PlayBook/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
  const device = tablet ? "Tablet" : /Mobi|iPhone|Android/i.test(ua) ? "Phone" : "Computer";
  const browser =
    /Instagram/.test(ua) ? "Instagram app"
    : /FBAN|FBAV/.test(ua) ? "Facebook app"
    : /Edg(e|A|iOS)?\//.test(ua) ? "Edge"
    : /OPR\/|Opera/.test(ua) ? "Opera"
    : /SamsungBrowser/.test(ua) ? "Samsung Internet"
    : /Firefox\/|FxiOS/.test(ua) ? "Firefox"
    : /Chrome\/|CriOS/.test(ua) ? "Chrome"
    : /Safari\//.test(ua) ? "Safari"
    : "Other";
  const os =
    /iPhone|iPad|iPod/.test(ua) ? "iOS"
    : /Android/.test(ua) ? "Android"
    : /Windows/.test(ua) ? "Windows"
    : /Mac OS X/.test(ua) ? "macOS"
    : /CrOS/.test(ua) ? "ChromeOS"
    : /Linux/.test(ua) ? "Linux"
    : "Other";
  return { device, browser, os };
}

function decode(value) {
  try {
    return decodeURIComponent(value ?? "").trim();
  } catch {
    return "";
  }
}

/** Turns a request into a row, or null when it should not be counted. */
export function readVisit(headers, body) {
  const ua = headers.get("user-agent") ?? "";
  if (!ua || BOT_RE.test(ua)) return null;
  if (headers.get("sec-gpc") === "1" || headers.get("dnt") === "1") return null;

  const host = (headers.get("host") ?? "").toLowerCase();
  const origin = headers.get("origin");
  if (!origin || new URL(origin).host.toLowerCase() !== host) return null;

  const path = typeof body?.path === "string" ? body.path.replace(/(.)\/+$/, "$1") : "";
  if (!PATHS.has(path)) return null;

  const from = hostOf(body.referrer);
  const bare = (h) => h.replace(/^www\./, "");
  const internal = from !== "" && bare(from) === bare(host.split(":")[0]);
  const tag = typeof body.utm === "string" ? body.utm.replace(/[^\w .-]/g, "").trim().slice(0, 60) : "";
  // "linkedin" in a link and a click from linkedin.com are the same source.
  const utm = SOURCES.find(([, name]) => name.toLowerCase() === tag.toLowerCase())?.[1] ?? tag;
  const entry = body.first === true && !internal;
  const source = !entry ? null : utm || SOURCES.find(([re]) => re.test(from))?.[1] || bare(from).slice(0, 80) || null;

  // Vercel sets these itself on every request; a visitor cannot forge them.
  const country = (headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
  const day = new Date(Date.now() + 3_600_000).toISOString().slice(0, 10); // Abuja's date
  const secret = process.env.IP_HASH_SECRET || process.env.DATABASE_URL;

  return {
    visitor: createHmac("sha256", secret).update(`visit|${day}|${ip}|${ua}`).digest("hex").slice(0, 32),
    path,
    entry,
    source,
    country: /^[A-Z]{2}$/.test(country) ? country : null,
    region: decode(headers.get("x-vercel-ip-country-region")).slice(0, 10) || null,
    city: decode(headers.get("x-vercel-ip-city")).slice(0, 100) || null,
    ...describe(ua),
  };
}

/** One statement: saves the view unless this visitor is sending them in bulk. */
export function saveVisit(v) {
  const since = new Date(Date.now() - 60_000);
  const now = new Date();
  return db().$executeRaw`
    INSERT INTO "PageView" ("createdAt", "visitor", "path", "entry", "source", "country", "region", "city", "device", "browser", "os")
    SELECT ${now}::timestamp, ${v.visitor}::text, ${v.path}::text, ${v.entry}::boolean, ${v.source}::text, ${v.country}::text,
      ${v.region}::text, ${v.city}::text, ${v.device}::text, ${v.browser}::text, ${v.os}::text
    WHERE (SELECT COUNT(*) FROM "PageView" WHERE "visitor" = ${v.visitor} AND "createdAt" > ${since}) < ${MAX_PER_MINUTE}
  `;
}

export function deleteOldVisits() {
  return db().pageView.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - RETENTION_DAYS * 86_400_000) } } });
}
