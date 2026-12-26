// Words on Marble as an RSS feed, at /words-on-marble/rss.xml, so readers
// can follow it in any feed reader and services can pick up each new
// edition. Every item carries the full edition as text. Built at deploy
// time from data/wordsOnMarble.js, so it updates with each push.

import { wordsOnMarble, editionText } from "@/data/wordsOnMarble";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const esc = (s = "") =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const feedUrl = `${SITE_URL}/words-on-marble/rss.xml`;
  const items = wordsOnMarble.editions
    .map((e) => {
      const url = `${SITE_URL}/words-on-marble/${e.slug}`;
      const body = editionText(e)
        .split("\n")
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
      return `
    <item>
      <title>${esc(e.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      ${e.date ? `<pubDate>${new Date(`${e.date}T06:00:00Z`).toUTCString()}</pubDate>` : ""}
      <description>${esc(e.summary)}</description>
      <content:encoded><![CDATA[${body}]]></content:encoded>
      <dc:creator>${esc(wordsOnMarble.author)}</dc:creator>
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(wordsOnMarble.name)} by ${esc(wordsOnMarble.author)}</title>
    <link>${SITE_URL}/words-on-marble</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <description>${esc(wordsOnMarble.summary)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
