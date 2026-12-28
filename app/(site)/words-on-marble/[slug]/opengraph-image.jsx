// The card WhatsApp, LinkedIn and X show when an edition's link is shared:
// the edition itself (its title, its one quotable line in his words, and
// the date), not the generic site card, so the preview already says
// something worth opening. Built at 1200×630, the size they all expect.

import { ImageResponse } from "next/og";
import { wordsOnMarble, editionBySlug, editionDate } from "@/data/wordsOnMarble";
import { logoDataUrl } from "@/lib/logo-svg";
import { ogFonts } from "@/lib/og-fonts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Words on Marble by Opeyemi T. Ojurongbe";

export function generateStaticParams() {
  return wordsOnMarble.editions.map((e) => ({ slug: e.slug }));
}

export default async function EditionImage({ params }) {
  const { slug } = await params;
  const edition = editionBySlug(slug);
  const title = edition?.title ?? wordsOnMarble.name;
  const line = edition?.line ?? edition?.summary ?? wordsOnMarble.tagline;
  const date = edition ? editionDate(edition) : "";
  // Long titles step down a size so they never run past two lines.
  const titleSize = title.length > 30 ? 62 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "60px 72px",
          background: "radial-gradient(circle at 92% 108%, #3a2c10 0%, #000 55%)",
          color: "#f7f7f5",
          fontFamily: "Montserrat",
          fontWeight: 500,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={logoDataUrl()} width={52} height={52} alt="" />
            <div style={{ fontSize: 20, letterSpacing: 5, color: "#c9a24b", textTransform: "uppercase" }}>
              Words on Marble
            </div>
          </div>
          {date && (
            <div style={{ fontSize: 20, letterSpacing: 3, color: "#a1a1aa", textTransform: "uppercase" }}>{date}</div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: titleSize, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.5 }}>{title}</div>
          <div
            style={{
              display: "flex",
              marginTop: 34,
              paddingLeft: 26,
              borderLeft: "4px solid #c9a24b",
              fontSize: 34,
              lineHeight: 1.3,
              color: "#e4e4e7",
            }}
          >
            {`“${line}”`}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 20, letterSpacing: 2, color: "#a1a1aa" }}>
          By Opeyemi T. Ojurongbe · Monday to Friday
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
