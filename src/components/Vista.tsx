import type { Palette } from "@/data/photos";

// An illustrated upstate landscape (sky, sun, rolling hills, vine rows, lake),
// used wherever a real photo has not been added yet.
const PALETTES: Record<Palette, string[]> = {
  // sky top, sky bottom, sun, far hill, mid hill, near hill, water
  dusk: ["#3b2440", "#e8a273", "#f6d6a0", "#7a4a5c", "#5a3346", "#3a2030", "#8a6a8a"],
  harvest: ["#e9b97a", "#f7e3c0", "#fff3d6", "#c98b4f", "#9c5f34", "#6b3d22", "#a8b8b0"],
  lake: ["#8fb3c9", "#e7efe9", "#fffbea", "#6d8f7d", "#4f7262", "#35523f", "#5f8aa6"],
  frost: ["#a9bfd6", "#eef2f6", "#ffffff", "#8a9db3", "#6a8099", "#4c5f76", "#90a9c2"],
  forest: ["#c7d6b8", "#f1efdd", "#fffbe8", "#7f9a6a", "#5c7a4c", "#3d5a35", "#7aa0a8"],
  ember: ["#5a2a2e", "#e0875a", "#ffd9a8", "#a24a3a", "#7a3229", "#4e1f1c", "#9a6a6a"],
};

export default function Vista({ palette, className = "" }: { palette: Palette; className?: string }) {
  const [skyA, skyB, sun, far, mid, near, water] = PALETTES[palette];
  const id = `v-${palette}`;
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyA} />
          <stop offset="1" stopColor={skyB} />
        </linearGradient>
        <pattern id={`${id}-rows`} width="18" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <rect width="18" height="10" fill={near} />
          <rect width="18" height="3" y="6" fill={mid} opacity="0.55" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-sky)`} />
      <circle cx="590" cy="190" r="58" fill={sun} opacity="0.9" />
      <path d="M0 260 C 140 200 260 230 380 215 S 640 180 800 225 L 800 500 L 0 500 Z" fill={far} />
      <path d="M0 300 C 180 260 300 300 430 285 S 680 250 800 290 L 800 500 L 0 500 Z" fill={mid} />
      <path d="M0 330 C 160 320 300 345 420 338 S 650 320 800 335 L 800 380 L 0 380 Z" fill={water} opacity="0.85" />
      <path d="M0 372 C 160 352 320 380 470 365 S 700 350 800 372 L 800 500 L 0 500 Z" fill={`url(#${id}-rows)`} />
    </svg>
  );
}
