// Montserrat for the social cards (next/og cannot use next/font). Static
// weights as WOFF, which next/og reads; latin subset, OFL-licensed, from
// @fontsource/montserrat. The cards are built at deploy time.

import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function ogFonts() {
  const load = (w) => readFile(join(process.cwd(), `assets/fonts/montserrat-${w}.woff`));
  const [regular, heavy] = await Promise.all([load(500), load(800)]);
  return [
    { name: "Montserrat", data: regular, weight: 500, style: "normal" },
    { name: "Montserrat", data: heavy, weight: 800, style: "normal" },
  ];
}
