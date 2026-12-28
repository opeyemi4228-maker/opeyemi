// The brand mark as an SVG string, for places that cannot render the React
// component: the social card and the iOS home-screen icon (ImageResponse).
// Geometry comes from lib/logo-geometry.js, shared with components/shared/Logo.jsx.

import { RING, STOP } from "@/lib/logo-geometry";

export function logoSvg({ ink = "#f7f7f5", accent = "#c9a24b" } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><circle cx="${RING.cx}" cy="${RING.cy}" r="${RING.r}" stroke="${ink}" stroke-width="${RING.width}"/><circle cx="${STOP.cx}" cy="${STOP.cy}" r="${STOP.r}" fill="${accent}"/></svg>`;
}

export function logoDataUrl(options) {
  return `data:image/svg+xml;base64,${Buffer.from(logoSvg(options)).toString("base64")}`;
}
