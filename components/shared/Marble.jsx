// Marble, drawn rather than photographed: a few broad, soft-edged veins with
// a finer thread inside each, bent by fractal noise, over a faint cloud of
// grey. Generated in the browser from a few hundred bytes of SVG: no image
// download, sharp at any size. Used only by Words on Marble, where the name
// earns it.

// One vein: a soft grey body, and a thin darker thread near its middle.
const vein = (y, body, tone, thread) =>
  `<rect y='${y}' width='2400' height='${body}' fill='url(%23${tone})'/>` +
  `<rect y='${y + body * 0.45}' width='2400' height='${thread}' fill='%23827c72' fill-opacity='0.55'/>`;

const fade = (id, opacity) =>
  `<linearGradient id='${id}' x1='0' x2='0' y1='0' y2='1'>` +
  `<stop offset='0' stop-color='%23958f85' stop-opacity='0'/>` +
  `<stop offset='0.45' stop-color='%23958f85' stop-opacity='${opacity}'/>` +
  `<stop offset='1' stop-color='%23958f85' stop-opacity='0'/>` +
  `</linearGradient>`;

const svg = (seed) =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900' viewBox='0 0 1600 900' preserveAspectRatio='xMidYMid slice'>` +
  `<defs>${fade("a", 0.42)}${fade("b", 0.24)}` +
  `<filter id='bend' x='-10%' y='-10%' width='120%' height='120%'>` +
  `<feTurbulence type='fractalNoise' baseFrequency='0.0028 0.0045' numOctaves='4' seed='${seed}' result='n'/>` +
  `<feDisplacementMap in='SourceGraphic' in2='n' scale='300' xChannelSelector='R' yChannelSelector='G'/>` +
  `<feGaussianBlur stdDeviation='1.1'/>` +
  `</filter>` +
  `<filter id='cloud' x='0' y='0' width='100%' height='100%'>` +
  `<feTurbulence type='fractalNoise' baseFrequency='0.0022 0.004' numOctaves='3' seed='${seed + 4}'/>` +
  `<feColorMatrix values='0 0 0 0 0.56  0 0 0 0 0.54  0 0 0 0 0.5  0.9 0 0 0 -0.36'/>` +
  `</filter></defs>` +
  `<rect width='1600' height='900' fill='%23f7f5f1'/>` +
  `<rect width='1600' height='900' filter='url(%23cloud)'/>` +
  `<g filter='url(%23bend)'><g transform='rotate(-27 800 450) translate(-400 0)'>` +
  `${vein(-140, 90, "a", 1.6)}${vein(130, 50, "b", 0.9)}${vein(400, 120, "a", 2)}${vein(640, 44, "b", 0.8)}${vein(860, 100, "a", 1.6)}${vein(1080, 60, "b", 1)}` +
  `</g></g></svg>`;

export const marbleStyle = (seed = 11) => ({
  backgroundColor: "#f7f5f1",
  backgroundImage: `url("data:image/svg+xml;utf8,${svg(seed)}")`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
});

export default function Marble({ seed = 11, className = "", children, style, ...rest }) {
  return (
    <div className={className} style={{ ...marbleStyle(seed), ...style }} {...rest}>
      {children}
    </div>
  );
}
