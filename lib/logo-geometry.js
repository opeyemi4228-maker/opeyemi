// The brand mark's geometry, on a 64×64 grid. Read by the React component
// (components/shared/Logo.jsx) and the SVG-string builder (lib/logo-svg.js),
// so the two can never drift apart. app/icon.svg is static and redraws it
// by hand: change it too.
//
// The mark is "O." — the initial, and the gold full stop that closes the
// name wherever it is set large. The stop sits on the O's baseline.

export const RING = { cx: 27, cy: 32, r: 19.5, width: 11 };
export const STOP = { cx: 57.5, cy: 51.5, r: 5.5 };
