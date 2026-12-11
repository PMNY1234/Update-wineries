"use client";

// Hand-drawn style illustrated map of Seneca Lake. Original artwork in the
// site's own palette: wobbly SVG shapes, little icons and clickable,
// category-colored stops. Not to scale. A commissioned illustration can
// replace the drawing later; the stops and card logic stay the same.
import { useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import { SENECA_STOPS, STOP_COLORS, STOP_LABELS, type MapStop } from "@/data/senecaMap";
import { PLACE_TYPES, type PlaceType } from "@/data/types";

type Pt = [number, number];

// Smooth curve through points (Catmull-Rom to cubic Bezier).
function smooth(pts: Pt[], closed = false): string {
  const p = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${p[1][0]},${p[1][1]}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const [x3, y3] = p[i + 2];
    d += ` C${(x1 + (x2 - x0) / 6).toFixed(1)},${(y1 + (y2 - y0) / 6).toFixed(1)} ${(x2 - (x3 - x1) / 6).toFixed(1)},${(y2 - (y3 - y1) / 6).toFixed(1)} ${x2},${y2}`;
  }
  return closed ? d + "Z" : d;
}

const LAKE = smooth(
  [
    [290, 114], [316, 116], [336, 146], [350, 222], [352, 300], [360, 380], [356, 452], [348, 520], [352, 590],
    [340, 680], [330, 750], [316, 806], [302, 840], [293, 847], [284, 832], [274, 784], [266, 712], [254, 640],
    [250, 560], [240, 488], [246, 448], [238, 380], [246, 300], [256, 214], [268, 146],
  ],
  true,
);

const ROADS: { d: string; major?: boolean }[] = [
  { d: smooth([[-10, 34], [150, 27], [300, 36], [450, 28], [610, 34]]), major: true }, // I-90
  { d: smooth([[-10, 82], [150, 88], [262, 98], [330, 94], [450, 84], [610, 78]]) }, // US 20
  { d: smooth([[262, 98], [232, 170], [220, 260], [214, 360], [216, 460], [222, 560], [232, 660], [246, 760], [268, 832], [296, 868], [300, 910]]) }, // NY 14
  { d: smooth([[214, 380], [140, 386], [60, 398], [-10, 404]]) }, // NY 54
  { d: smooth([[222, 610], [180, 616], [140, 612], [100, 620]]) }, // to Dundee
  { d: smooth([[330, 94], [366, 150], [380, 230], [388, 310], [394, 380], [402, 442]]) }, // NY 96A
  { d: smooth([[296, 868], [334, 826], [358, 760], [374, 680], [386, 600], [394, 520], [402, 442], [424, 360], [446, 280], [478, 190], [530, 110], [560, 82]]) }, // NY 414
  { d: smooth([[394, 545], [372, 548], [358, 552]]) }, // Lodi Point
  { d: smooth([[296, 868], [380, 880], [480, 872], [610, 878]]) }, // NY 79
];

const SHIELDS: { x: number; y: number; label: string; interstate?: boolean }[] = [
  { x: 92, y: 30, label: "90", interstate: true },
  { x: 150, y: 88, label: "20" },
  { x: 224, y: 262, label: "14" },
  { x: 100, y: 393, label: "54" },
  { x: 382, y: 232, label: "96A" },
  { x: 446, y: 282, label: "414" },
  { x: 470, y: 874, label: "79" },
];

const TOWNS: { x: number; y: number; name: string; anchor?: "start" | "middle" | "end" }[] = [
  { x: 210, y: 128, name: "Geneva", anchor: "end" },
  { x: 186, y: 372, name: "Dresden", anchor: "end" },
  { x: 96, y: 640, name: "Dundee", anchor: "middle" },
  { x: 418, y: 452, name: "Ovid", anchor: "start" },
  { x: 404, y: 572, name: "Lodi", anchor: "start" },
  { x: 404, y: 718, name: "Hector", anchor: "start" },
  { x: 380, y: 902, name: "Watkins Glen", anchor: "start" },
];

function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-1.5} y={0} width={3} height={6} fill="#5b3b25" />
      <path d="M0,-22 L-9,-4 L-4,-5 L-11,4 L11,4 L4,-5 L9,-4 Z" fill="#3e6b4f" />
      <path d="M0,-22 L-4,-12 L0,-13 Z" fill="#5f8f6c" />
    </g>
  );
}

function Pines({ pts }: { pts: [number, number, number?][] }) {
  return <>{pts.map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s ?? 1} />)}</>;
}

// A hillside of vine rows.
function Vineyard({ x, y, r = 0, w = 54 }: { x: number; y: number; r?: number; w?: number }) {
  const rows = [0, 7, 14, 21];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx={0} cy={10} rx={w / 2 + 6} ry={18} fill="#cfdcae" />
      {rows.map((dy) => (
        <g key={dy}>
          <line x1={-w / 2 + 4} y1={dy} x2={w / 2 - 4} y2={dy} stroke="#56794f" strokeWidth={2.2} strokeLinecap="round" />
          {[-18, -9, 0, 9, 18].map((dx) => (
            <circle key={dx} cx={dx} cy={dy - 1} r={1.8} fill="#6b1f2e" opacity={0.75} />
          ))}
        </g>
      ))}
    </g>
  );
}

function Grapes({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const g: Pt[] = [[-8, 0], [0, 0], [8, 0], [-4, 7], [4, 7], [-8, -0], [0, 14], [-12, -7], [-4, -7], [4, -7], [12, -7]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M2,-14 C6,-22 14,-24 20,-22" stroke="#5b3b25" strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M4,-14 C12,-30 30,-26 26,-14 C22,-8 10,-10 4,-14 Z" fill="#6c9a5b" />
      {g.map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r={5.2} fill="#5a2a4d" stroke="#3f1c36" strokeWidth={0.8} />
      ))}
      <circle cx={-2} cy={-2} r={1.6} fill="#fff" opacity={0.5} />
    </g>
  );
}

function Glass({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-11,-26 L11,-26 C12,-10 6,-2 0,-1 C-6,-2 -12,-10 -11,-26 Z" fill="#fff" stroke="#1f1a17" strokeWidth={1.4} opacity={0.95} />
      <path d="M-10.5,-16 L10.5,-16 C9.5,-6 5,-2 0,-1 C-5,-2 -9.5,-6 -10.5,-16 Z" fill="#e9c46a" />
      <line x1={0} y1={-1} x2={0} y2={14} stroke="#1f1a17" strokeWidth={1.4} />
      <ellipse cx={0} cy={15} rx={8} ry={2.5} fill="#fff" stroke="#1f1a17" strokeWidth={1.4} />
    </g>
  );
}

function Bottle({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-12)`}>
      <path d="M-3,-34 L3,-34 L3,-20 C10,-16 10,-10 10,-4 L10,22 C10,25 -10,25 -10,22 L-10,-4 C-10,-10 -10,-16 -3,-20 Z" fill="#2f4a3a" stroke="#1f2f25" strokeWidth={1.2} />
      <rect x={-3.5} y={-38} width={7} height={6} rx={1} fill="#6b1f2e" />
      <rect x={-8} y={2} width={16} height={12} rx={1.5} fill="#faf6ef" />
      <path d="M-5,8 L5,8" stroke="#6b1f2e" strokeWidth={1.5} />
    </g>
  );
}

function Sailboat({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-14,0 L14,0 L9,7 L-9,7 Z" fill="#6b1f2e" />
      <line x1={0} y1={0} x2={0} y2={-30} stroke="#1f1a17" strokeWidth={1.3} />
      <path d="M1,-29 L14,-3 L1,-3 Z" fill="#faf6ef" />
      <path d="M-1,-24 L-11,-3 L-1,-3 Z" fill="#f2d48a" />
      <path d="M-18,11 q4,-3 8,0 t8,0 M4,11 q4,-3 8,0 t8,0" stroke="#bcd6e3" strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Kayak({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-18)`}>
      <path d="M-18,0 C-8,-5 8,-5 18,0 C8,5 -8,5 -18,0 Z" fill="#c4933a" stroke="#8a6524" strokeWidth={1} />
      <circle cx={0} cy={-6} r={3.2} fill="#7a5230" />
      <rect x={-3} y={-4} width={6} height={5} rx={1.5} fill="#b4493a" />
      <line x1={-12} y1={6} x2={12} y2={-14} stroke="#1f1a17" strokeWidth={1.3} />
    </g>
  );
}

function Barn({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-14,0 L-14,-14 L0,-24 L14,-14 L14,0 Z" fill="#a8392f" stroke="#6d2019" strokeWidth={1} />
      <path d="M-16,-13 L0,-25 L16,-13" stroke="#faf6ef" strokeWidth={2} fill="none" strokeLinecap="round" />
      <rect x={-5} y={-10} width={10} height={10} fill="#faf6ef" />
      <path d="M-5,-10 L5,0 M5,-10 L-5,0" stroke="#a8392f" strokeWidth={1.2} />
    </g>
  );
}

function Waterfall({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-14,-18 C-10,-26 10,-26 14,-18 L10,6 L-10,6 Z" fill="#8c8a7e" />
      <path d="M-5,-20 L-6,6 M0,-21 L0,6 M5,-20 L6,6" stroke="#dcecf3" strokeWidth={2.4} strokeLinecap="round" />
      <ellipse cx={0} cy={8} rx={13} ry={3.5} fill="#bcd6e3" />
    </g>
  );
}

function Compass({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={22} fill="#faf6ef" stroke="#c4933a" strokeWidth={1.5} />
      <circle r={17} fill="none" stroke="#c4933a" strokeWidth={0.8} strokeDasharray="2 3" />
      <path d="M0,-19 L5,0 L0,19 L-5,0 Z" fill="#6b1f2e" />
      <path d="M0,-19 L5,0 L0,0 Z" fill="#4a1420" />
      <path d="M-19,0 L0,4 L19,0 L0,-4 Z" fill="#c4933a" opacity={0.8} />
      <text y={-26} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6b1f2e" className="font-display">N</text>
    </g>
  );
}

// A small italic note with an arrow, pointing off the map.
function Note({ x, y, lines, arrow }: { x: number; y: number; lines: string[]; arrow: "left" | "right" | "up" | "down" }) {
  const arrows = { left: "M14,0 L-14,0 M-8,-5 L-14,0 L-8,5", right: "M-14,0 L14,0 M8,-5 L14,0 L8,5", up: "M0,12 L0,-12 M-5,-6 L0,-12 L5,-6", down: "M0,-12 L0,12 M-5,6 L0,12 L5,6" };
  return (
    <g transform={`translate(${x} ${y})`}>
      {lines.map((l, i) => (
        <text key={i} y={i * 13} textAnchor="middle" fontSize={11} fontStyle="italic" fill="#5b4a3f" className="font-display">{l}</text>
      ))}
      <path d={arrows[arrow]} transform={`translate(0 ${lines.length * 13 + 6})`} stroke="#c4933a" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Marker({ stop, n, active, dim, onPick }: { stop: MapStop; n: number; active: boolean; dim: boolean; onPick: () => void }) {
  const color = STOP_COLORS[stop.type];
  const r = stop.featured ? 14 : 11;
  const key = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPick();
    }
  };
  return (
    <g
      role="button"
      tabIndex={dim ? -1 : 0}
      aria-label={`${n}. ${stop.name}, ${STOP_LABELS[stop.type] ?? PLACE_TYPES[stop.type]}${stop.featured ? ", featured" : ""}`}
      aria-pressed={active}
      onClick={onPick}
      onKeyDown={key}
      transform={`translate(${stop.x} ${stop.y})`}
      className="cursor-pointer outline-none [&:focus-visible_.ring]:stroke-[#2e5d7a]"
      style={{ opacity: dim ? 0.15 : 1, transition: "opacity .2s", pointerEvents: dim ? "none" : undefined }}
    >
      <g className="max-sm:scale-[1.6]" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      {/* bigger invisible tap target for phones */}
      <circle r={20} fill="transparent" />
      {active && <circle r={r + 8} fill={color} opacity={0.22} />}
      <circle r={r + 1} cy={2} fill="#000" opacity={0.18} />
      {stop.featured && <circle className="ring" r={r + 3.5} fill="#faf6ef" stroke="#c4933a" strokeWidth={2.5} />}
      <circle className={stop.featured ? undefined : "ring"} r={r} fill={color} stroke="#faf6ef" strokeWidth={2} />
      <text y={4} textAnchor="middle" fontSize={stop.featured ? 13 : 11} fontWeight={700} fill="#fff" style={{ fontFamily: "var(--font-inter)" }}>{n}</text>
      {stop.featured && <path d="M0,-28 l2.6,5.3 5.8,.8 -4.2,4.1 1,5.8 -5.2,-2.7 -5.2,2.7 1,-5.8 -4.2,-4.1 5.8,-.8z" fill="#c4933a" stroke="#faf6ef" strokeWidth={1} />}
      </g>
    </g>
  );
}

function StopCard({ stop, n, onClose, compact }: { stop: MapStop; n: number; onClose?: () => void; compact?: boolean }) {
  const color = STOP_COLORS[stop.type];
  return (
    <div className={`relative rounded-2xl border bg-white shadow-lg ${compact ? "p-4" : "p-5"} ${stop.featured ? "border-gold" : "border-line"}`}>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-2 right-2 grid h-10 w-10 place-items-center rounded-full text-xl text-muted hover:bg-paper">
          &times;
        </button>
      )}
      <div className="flex items-center gap-2 pr-8">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold text-white" style={{ background: color }}>{n}</span>
        <span className="eyebrow" style={{ color }}>{STOP_LABELS[stop.type] ?? PLACE_TYPES[stop.type]}</span>
        {stop.featured && <span className="whitespace-nowrap rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-semibold text-[#8a6524]">&#9733; Featured</span>}
        {stop.sample && <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-semibold text-muted">Sample</span>}
      </div>
      <h3 className={`mt-2 font-display font-semibold ${compact ? "text-lg" : "text-xl"}`}>{stop.name}</h3>
      <p className="text-sm text-muted">{stop.where}</p>
      <p className={`mt-2 text-sm text-ink/85 ${compact ? "line-clamp-3" : ""}`}>{stop.blurb}</p>
      {stop.website && (
        <a href={stop.website} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-wine hover:underline">
          Visit their website <span aria-hidden="true">&#8599;</span>
        </a>
      )}
    </div>
  );
}

function Drawing({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 600 920" className="block h-auto w-full" role="group" aria-label="Illustrated map of Seneca Lake with numbered stops">
      <defs>
        <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale={4} />
        </filter>
        <filter id="paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0.07 0" />
        </filter>
        <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f7899" />
          <stop offset="1" stopColor="#2e5d7a" />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

export default function IllustratedMap() {
  const stops = SENECA_STOPS;
  const types = useMemo(() => [...new Set(stops.map((s) => s.type))] as PlaceType[], [stops]);
  const [on, setOn] = useState<Set<PlaceType>>(new Set(types));
  const [picked, setPicked] = useState<number | null>(null);
  const toggle = (t: PlaceType) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });

  const sel = picked !== null && on.has(stops[picked].type) ? picked : null;
  // Featured stops first in the list, then north to south.
  const listOrder = stops.map((s, i) => i).filter((i) => on.has(stops[i].type)).sort((a, b) => Number(!!stops[b].featured) - Number(!!stops[a].featured) || a - b);

  return (
    <div>
      <div className="-mx-6 mb-4 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={on.has(t)}
            onClick={() => toggle(t)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition ${on.has(t) ? "border-ink/15 bg-white text-ink" : "border-line bg-paper text-muted line-through"}`}
          >
            <span className="h-3 w-3 rounded-full" style={{ background: STOP_COLORS[t], opacity: on.has(t) ? 1 : 0.35 }} />
            {STOP_LABELS[t] ?? PLACE_TYPES[t]}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,640px)_1fr]">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-[#f6efe0] shadow-sm">
          <Drawing>
            {/* paper */}
            <rect width={600} height={920} fill="#f6efe0" />
            <rect width={600} height={920} filter="url(#paper)" />

            {/* soft land patches */}
            <g filter="url(#wobble)" opacity={0.9}>
              <ellipse cx={120} cy={250} rx={110} ry={80} fill="#e3e6c4" />
              <ellipse cx={110} cy={520} rx={100} ry={120} fill="#e6e3bf" />
              <ellipse cx={490} cy={420} rx={110} ry={130} fill="#e3e6c4" />
              <ellipse cx={150} cy={780} rx={120} ry={70} fill="#e6e3bf" />
              {/* parks */}
              <path d={smooth([[338, 104], [370, 100], [380, 118], [352, 130]], true)} fill="#a9c49a" />
              <path d={smooth([[366, 290], [402, 282], [420, 318], [404, 352], [372, 350]], true)} fill="#a9c49a" />
              <path d={smooth([[420, 570], [500, 548], [556, 600], [560, 690], [500, 740], [430, 720], [410, 640]], true)} fill="#93b486" />
              <path d={smooth([[190, 820], [228, 806], [256, 830], [236, 858], [196, 852]], true)} fill="#a9c49a" />
            </g>

            {/* roads */}
            <g filter="url(#wobble)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {ROADS.map((r, i) => <path key={`o${i}`} d={r.d} stroke="#9b6b45" strokeWidth={r.major ? 13 : 10} />)}
              {ROADS.map((r, i) => <path key={`i${i}`} d={r.d} stroke="#e8c9a3" strokeWidth={r.major ? 8 : 5.5} />)}
              {ROADS.filter((r) => r.major).map((r, i) => <path key={`c${i}`} d={r.d} stroke="#faf6ef" strokeWidth={1.2} strokeDasharray="6 7" />)}
            </g>

            {/* lake */}
            <g filter="url(#wobble)">
              <path d={LAKE} fill="#bcd6e3" transform="translate(0 0) scale(1)" stroke="#bcd6e3" strokeWidth={10} />
              <path d={LAKE} fill="url(#water)" />
              {[[278, 190], [336, 340], [272, 610], [334, 480], [278, 760]].map(([x, y], i) => (
                <path key={i} d={`M${x - 10},${y} q5,-4 10,0 t10,0`} stroke="#7fb0c9" strokeWidth={1.6} fill="none" strokeLinecap="round" />
              ))}
            </g>
            {"SENECA".split("").map((ch, i) => (
              <text key={`s${i}`} x={i % 2 ? 304 : 298} y={300 + i * 34} textAnchor="middle" fontSize={28} fontWeight={600} fill="#faf6ef" opacity={0.9} className="font-display">{ch}</text>
            ))}
            {"LAKE".split("").map((ch, i) => (
              <text key={`l${i}`} x={i % 2 ? 292 : 298} y={530 + i * 34} textAnchor="middle" fontSize={28} fontWeight={600} fill="#faf6ef" opacity={0.9} className="font-display">{ch}</text>
            ))}

            {/* little drawings */}
            <Pines pts={[[332, 128, 0.7], [372, 128, 0.8], [382, 300, 0.8], [412, 336, 0.7], [440, 596], [466, 590, 1.2], [520, 600], [540, 630, 1.1], [438, 700, 0.9], [540, 700, 1.1], [500, 722, 0.9], [204, 848, 0.8], [246, 852, 0.7], [90, 200, 1.1], [110, 214], [520, 380, 1.1], [540, 396]]} />
            <Vineyard x={140} y={300} r={-8} />
            <Vineyard x={130} y={470} r={6} w={60} />
            <Vineyard x={160} y={700} r={-4} />
            <Vineyard x={470} y={470} r={8} />
            <Vineyard x={450} y={790} r={-6} w={46} />
            <Grapes x={70} y={560} s={1.1} />
            <Bottle x={520} y={240} />
            <Glass x={120} y={150} />
            <Barn x={480} y={540} />
            <Barn x={60} y={720} />
            <Sailboat x={316} y={226} />
            <Kayak x={318} y={694} />
            <Waterfall x={240} y={826} />
            <Compass x={540} y={790} />

            {/* route shields */}
            {SHIELDS.map((s) =>
              s.interstate ? (
                <g key={s.label} transform={`translate(${s.x} ${s.y})`}>
                  <path d="M-14,-12 L14,-12 L14,2 C14,10 6,14 0,16 C-6,14 -14,10 -14,2 Z" fill="#2e5d7a" stroke="#faf6ef" strokeWidth={2} />
                  <path d="M-14,-12 L14,-12 L14,-6 L-14,-6 Z" fill="#b4493a" />
                  <text y={8} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff" style={{ fontFamily: "var(--font-inter)" }}>{s.label}</text>
                </g>
              ) : (
                <g key={s.label} transform={`translate(${s.x} ${s.y})`}>
                  <rect x={s.label.length > 2 ? -15 : -12} y={-10} width={s.label.length > 2 ? 30 : 24} height={20} rx={6} fill="#faf6ef" stroke="#1f1a17" strokeWidth={1.6} />
                  <text y={4} textAnchor="middle" fontSize={s.label.length > 2 ? 9.5 : 11} fontWeight={700} fill="#1f1a17" style={{ fontFamily: "var(--font-inter)" }}>{s.label}</text>
                </g>
              ),
            )}

            {/* notes pointing off the map */}
            <Note x={190} y={56} lines={["to Rochester", "& Buffalo"]} arrow="left" />
            <Note x={470} y={56} lines={["to Syracuse", "& Albany"]} arrow="right" />
            <Note x={56} y={420} lines={["to Penn Yan", "& Keuka Lake"]} arrow="left" />
            <Note x={556} y={150} lines={["to Seneca", "Falls"]} arrow="up" />
            <Note x={540} y={884} lines={["to Ithaca"]} arrow="right" />

            {/* town labels */}
            {TOWNS.map((t) => (
              <text key={t.name} x={t.x} y={t.y} textAnchor={t.anchor ?? "middle"} fontSize={15} fontWeight={700} letterSpacing={1.5} fill="#4a1420" stroke="#f6efe0" strokeWidth={4} paintOrder="stroke" className="font-display uppercase">
                {t.name}
              </text>
            ))}

            {/* park labels */}
            <text x={492} y={668} textAnchor="middle" fontSize={13} fontStyle="italic" fontWeight={600} fill="#1f3326" className="font-display">
              <tspan x={492}>Finger Lakes</tspan>
              <tspan x={492} dy={15}>National Forest</tspan>
            </text>

            {/* cartouche */}
            <g transform="translate(96 860)">
              <path d="M-86,-28 L86,-28 L78,0 L86,28 L-86,28 L-78,0 Z" fill="#6b1f2e" />
              <text y={-3} textAnchor="middle" fontSize={22} fontWeight={600} fill="#faf6ef" className="font-display">Seneca Lake</text>
              <text y={16} textAnchor="middle" fontSize={9} letterSpacing={2} fill="#f2d48a" style={{ fontFamily: "var(--font-inter)" }}>SIP · WANDER · STAY</text>
            </g>

            {/* stops */}
            {stops.map((s, i) => (
              <Marker key={i} stop={s} n={i + 1} active={sel === i} dim={!on.has(s.type)} onPick={() => setPicked(sel === i ? null : i)} />
            ))}
          </Drawing>

          {/* phone: card over the bottom of the map */}
          {sel !== null && (
            <div className="absolute inset-x-3 bottom-3 lg:hidden">
              <StopCard stop={stops[sel]} n={sel + 1} onClose={() => setPicked(null)} compact />
            </div>
          )}
        </div>

        {/* desktop: card + list beside the map; phone: list below */}
        <div className="flex flex-col gap-4">
          <div className="hidden lg:block">
            {sel !== null ? (
              <StopCard stop={stops[sel]} n={sel + 1} onClose={() => setPicked(null)} />
            ) : (
              <div className="rounded-2xl bg-paper p-5 text-sm text-muted">Tap a number on the map to see what makes it worth the stop.</div>
            )}
          </div>
          <ol className="max-h-[560px] divide-y divide-line overflow-auto rounded-2xl border border-line bg-white">
            {listOrder.map((i) => {
              const s = stops[i];
              return (
                <li key={i}>
                  <button type="button" onClick={() => setPicked(i)} className={`flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left hover:bg-paper ${sel === i ? "bg-paper" : ""}`}>
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${s.featured ? "ring-2 ring-gold ring-offset-2" : ""}`} style={{ background: STOP_COLORS[s.type] }}>{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{s.name}</span>
                      <span className="block text-xs text-muted">{STOP_LABELS[s.type] ?? PLACE_TYPES[s.type]} · {s.where}</span>
                    </span>
                    {s.featured && <span className="text-xs font-semibold text-[#8a6524]">&#9733; Featured</span>}
                  </button>
                </li>
              );
            })}
          </ol>
          <a href="mailto:[contact email]" className="rounded-2xl border border-dashed border-gold bg-gold/5 p-4 text-sm">
            <span className="font-semibold text-ink">Own a business near the lake?</span>{" "}
            <span className="text-muted">Get a featured spot on this map.</span> <span className="font-semibold text-wine">Get in touch &rarr;</span>
          </a>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted">Illustrated map, not to scale. Towns and parks are real; businesses marked Sample are placeholders for now.</p>
    </div>
  );
}
