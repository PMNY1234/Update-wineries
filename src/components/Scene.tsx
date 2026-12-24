export type SceneName = "orchard" | "pub" | "downtown" | "haunted";

// Illustrated scenes for "Explore by what you love" tiles that don't have a
// photo yet. Same flat style as Vista. Subjects sit in the upper middle so
// tile text can run along the bottom.
const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-7 0 -4 -60 4 -60 7 0Z" fill="#5b3a25" />
    <path d="M-62 -78c-6-34 22-58 44-56 10-22 50-20 58 4 26 2 36 36 18 56-14 22-104 22-120-4Z" fill="#4f7244" />
    <path d="M-40 -108c10-18 40-26 56-12 14-6 30 4 32 18-28-10-60-12-88-6Z" fill="#6a8f55" />
    {[[-42, -82], [-18, -104], [8, -84], [30, -108], [42, -80], [-14, -68]].map(([a, b]) => (
      <circle key={`${a}${b}`} cx={a} cy={b} r="7" fill="#c23b2e" />
    ))}
  </g>
);

const Shop = ({ x, w, h, wall, trim, awning }: { x: number; w: number; h: number; wall: string; trim: string; awning: string }) => {
  const cols = Math.floor(w / 42);
  const gap = w / cols;
  return (
    <g transform={`translate(${x} ${360 - h})`}>
      <rect width={w} height={h} fill={wall} />
      <path d={`M-6 0h${w + 12}v-14h-${w + 12}Z`} fill={trim} />
      {Array.from({ length: Math.floor((h - 90) / 58) }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <path key={`${r}-${c}`} d={`M${gap * c + gap / 2 - 11} ${22 + r * 58 + 34}v-24a11 11 0 0 1 22 0v24Z`} fill={(r + c) % 3 === 1 ? "#33303f" : "#ffd98a"} />
        )),
      )}
      <rect x="10" y={h - 58} width={w - 20} height="58" fill="#ffe2a0" />
      <path d={`M${w / 2} ${h - 58}v58`} stroke={trim} strokeWidth="5" />
      <path d={`M2 ${h - 72}h${w - 4}l8 26H-6Z`} fill={awning} />
    </g>
  );
};

const SCENES: Record<SceneName, React.ReactNode> = {
  orchard: (
    <>
      <rect width="800" height="500" fill="#f4d9a4" />
      <circle cx="560" cy="120" r="54" fill="#fff1cf" />
      <path d="M0 230c150-60 280-30 420-50s260-10 380 20v300H0Z" fill="#c98f4c" />
      <path d="M0 290c180-50 330-10 480-30s230-10 320 10v230H0Z" fill="#8f9a55" />
      <Tree x={170} y={300} s={0.8} />
      <Tree x={640} y={296} s={0.8} />
      <path d="M0 340c200-40 560-40 800 0v160H0Z" fill="#647a43" />
      <Tree x={300} y={370} s={1.25} />
      <Tree x={520} y={372} s={1.25} />
      <g transform="translate(410 352)">
        <path d="M-46 -40h92l-10 46h-72Z" fill="#a46a35" />
        <path d="M-43 -26h86M-40 -10h80" stroke="#7c4b22" strokeWidth="4" />
        {[-30, -10, 10, 30].map((x) => <circle key={x} cx={x} cy="-44" r="13" fill="#c23b2e" />)}
        {[-20, 0, 20].map((x) => <circle key={x} cx={x} cy="-58" r="12" fill="#d9543c" />)}
      </g>
    </>
  ),
  pub: (
    <>
      <rect width="800" height="500" fill="#3c2418" />
      <path d="M0 0h800v300H0Z" fill="#59351f" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 80} 0v300`} stroke="#4a2b19" strokeWidth="5" />)}
      {[210, 400, 590].map((x) => (
        <g key={x}>
          <circle cx={x} cy="72" r="86" fill="#ffc764" opacity=".16" />
          <path d={`M${x} 0v44`} stroke="#1d120c" strokeWidth="4" />
          <path d={`M${x - 34} 66c4-30 64-30 68 0Z`} fill="#c4933a" />
          <path d={`M${x - 13} 66a13 13 0 0 0 26 0Z`} fill="#fff0c0" />
        </g>
      ))}
      <path d="M90 168h140M570 168h140" stroke="#2c1a10" strokeWidth="10" />
      {[108, 136, 166, 196, 590, 620, 652, 684].map((x, i) => (
        <path key={x} d={`M${x - 9} 163v-32l6-8v-16h6v16l6 8v32Z`} fill={["#47684f", "#8a3a2a", "#b98a3b", "#2e5d7a"][i % 4]} />
      ))}
      <path d="M0 306h800v194H0Z" fill="#8d5a2f" />
      <path d="M0 306h800v16H0Z" fill="#b5793f" />
      {[[310, "#e9a62c"], [400, "#c4701f"], [490, "#f2c14b"]].map(([x, c]) => (
        <g key={x} transform={`translate(${x} 306)`}>
          <path d="M30 -86h18c14 0 14 52 0 52H28" fill="none" stroke="#f3e3c4" strokeWidth="8" />
          <path d="M-34 -108h68l-5 108h-58Z" fill={c as string} />
          <path d="M-20 -80v60M0 -80v60M20 -80v60" stroke="#fff" strokeOpacity=".25" strokeWidth="5" />
          <path d="M-40 -100c-6-18 12-28 22-20 6-14 30-14 36 0 14-6 28 6 22 20-8 10-20 2-26 10-8 8-14-4-24 2-12 6-24-2-30-12Z" fill="#fff6e2" />
        </g>
      ))}
    </>
  ),
  downtown: (
    <>
      <rect width="800" height="500" fill="#e9a77c" />
      <path d="M0 0h800v140H0Z" fill="#c9808a" opacity=".55" />
      <path d="M0 220c200-70 380-30 520-50s200 0 280 20v180H0Z" fill="#8a5a68" />
      <Shop x={92} w={132} h={196} wall="#8c3b32" trim="#5e241f" awning="#2f4a3a" />
      <Shop x={224} w={118} h={244} wall="#d9b98a" trim="#8d6a3e" awning="#6b1f2e" />
      <g>
        <path d="M356 360V150h76v210Z" fill="#7b5562" />
        <path d="M348 150h92l-46-74Z" fill="#4c3340" />
        <circle cx="394" cy="184" r="23" fill="#fff3d2" />
        <path d="M394 184v-15M394 184l10 7" stroke="#4c3340" strokeWidth="4" strokeLinecap="round" />
        <path d="M374 360v-62a20 20 0 0 1 40 0v62Z" fill="#ffe2a0" />
      </g>
      <Shop x={446} w={130} h={210} wall="#4d7074" trim="#2c484c" awning="#c4933a" />
      <Shop x={576} w={130} h={184} wall="#a8593a" trim="#6f3520" awning="#2e5d7a" />
      <path d="M0 360h800v140H0Z" fill="#5a4552" />
      <path d="M0 360h800v18H0Z" fill="#c7a98f" />
      {[70, 344, 440, 730].map((x) => (
        <g key={x}>
          <circle cx={x} cy="268" r="26" fill="#ffe7a8" opacity=".35" />
          <path d={`M${x} 366v-90`} stroke="#2b2028" strokeWidth="5" />
          <circle cx={x} cy="268" r="10" fill="#fff0bd" />
        </g>
      ))}
    </>
  ),
  haunted: (
    <>
      <rect width="800" height="500" fill="#26233f" />
      <path d="M0 200h800v200H0Z" fill="#453a63" opacity=".6" />
      <circle cx="500" cy="118" r="84" fill="#f6e3ab" opacity=".16" />
      <circle cx="500" cy="118" r="60" fill="#f6e3ab" />
      {[[120, 60], [210, 120], [300, 50], [640, 70], [700, 160], [70, 170]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="#fff" />)}
      <path d="M452 96q12-14 22 0 10-14 22 0-12-3-22 9-10-12-22-9ZM536 60q9-10 16 0 7-10 16 0-9-2-16 7-7-9-16-7Z" fill="#1a1729" />
      <path d="M0 350c170-70 300-60 420-60s240 0 380 70v140H0Z" fill="#1c1930" />
      <g fill="#14111f">
        <path d="M300 320V196h200v124Z" />
        <path d="M288 200l112-66 112 66Z" />
        <path d="M262 326V150h58v176Z" />
        <path d="M252 154l39-84 39 84Z" />
        <path d="M480 326V176h52v150Z" />
        <path d="M472 180l34-64 34 64Z" />
        <path d="M430 160v-48h20v58Z" />
        <path d="M130 366c4-60-4-90-34-124 24 14 34 26 38 44 0-30 6-48 30-70-14 34-16 60-14 86 8-14 16-20 32-26-22 24-30 44-28 90Z" />
        <path d="M640 370c-2-50 6-80 30-110-20 14-28 24-32 40-4-22-12-36-28-48 12 30 14 60 10 118Z" />
      </g>
      <g fill="#f3b84a">
        <path d="M281 206v-22a10 10 0 0 1 20 0v22ZM496 226v-18a10 10 0 0 1 20 0v18ZM336 246v-22a10 10 0 0 1 20 0v22ZM444 246v-22a10 10 0 0 1 20 0v22Z" />
        <path d="M384 322v-40a16 16 0 0 1 32 0v40Z" />
      </g>
      <path d="M560 316c-2-34 6-52 24-52s28 18 26 54c-6-7-10-7-14 0-4-7-9-7-13 0-5-8-14-8-23-2Z" fill="#f4f1ff" opacity=".85" />
      <circle cx="577" cy="286" r="3" fill="#26233f" />
      <circle cx="592" cy="286" r="3" fill="#26233f" />
      <path d="M0 366c160-24 300-20 420-26s260 6 380 30v130H0Z" fill="#12101d" />
    </>
  ),
};

export default function Scene({ name, className = "" }: { name: SceneName; className?: string }) {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {SCENES[name]}
    </svg>
  );
}
