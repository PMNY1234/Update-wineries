import { MAP_SIZE, STATE_PATH, COUNTY_PATHS, REGION_SHAPES } from "@/data/regionMap";
import { REGIONS } from "@/data/regions";

export const REGION_COLORS: Record<string, string> = {
  "finger-lakes": "#7a2e3e",
  "hudson-valley": "#b8862f",
  "lake-erie": "#2e5d7a",
  niagara: "#55699e",
  "thousand-islands": "#3d7a80",
  "champlain-valley": "#4f7a4a",
  "central-ny": "#83557f",
  "southern-tier": "#b0603a",
};

// Small nudges so labels sit clear of neighbors.
const LABEL_NUDGE: Record<string, [number, number]> = {
  "lake-erie": [4, 4],
  "finger-lakes": [4, -6],
  "champlain-valley": [2, 40],
};
// Long names in narrow shapes break onto two lines.
const LABEL_LINES: Record<string, string[]> = {
  "champlain-valley": ["Champlain", "Valley"],
  "thousand-islands": ["Thousand", "Islands"],
  "southern-tier": ["Southern", "Tier"],
  "hudson-valley": ["Hudson", "Valley"],
};

type Props = { selected?: string; onHover?: (slug: string) => void };

// New York State with only our wine regions in color. Each region links to its page.
export default function RegionMap({ selected, onHover }: Props) {
  const name = (slug: string) => REGIONS.find((r) => r.slug === slug)?.name ?? slug;
  return (
    <svg viewBox={`0 0 ${MAP_SIZE.width} ${MAP_SIZE.height}`} role="img" aria-label="Map of New York's wine regions" className="h-auto w-full">
      <path d={STATE_PATH} fill="#ece4d8" />
      <path d={COUNTY_PATHS} fill="none" stroke="#fffdf9" strokeWidth="0.8" />
      {REGION_SHAPES.map((r) => {
        const on = r.slug === selected;
        return (
          <a key={r.slug} href={`/regions/${r.slug}`} aria-label={name(r.slug)} className="group outline-none" onMouseEnter={() => onHover?.(r.slug)} onFocus={() => onHover?.(r.slug)}>
            <path
              d={r.d}
              fill={REGION_COLORS[r.slug]}
              stroke="#fffdf9"
              strokeWidth={on ? 3 : 2}
              className={`cursor-pointer transition-[filter,opacity] duration-200 group-hover:brightness-115 group-focus-visible:brightness-115 ${on ? "" : "opacity-90"}`}
            />
          </a>
        );
      })}
      <path d={STATE_PATH} fill="none" stroke="#c9bba6" strokeWidth="1.2" pointerEvents="none" />
      {REGION_SHAPES.map((r) => {
        const [dx, dy] = LABEL_NUDGE[r.slug] ?? [0, 0];
        return (
          <text
            key={r.slug}
            x={r.label[0] + dx}
            y={r.label[1] + dy}
            textAnchor="middle"
            pointerEvents="none"
            className="font-display"
            fontSize="17"
            fontWeight="600"
            fill="#fff"
            stroke="rgba(0,0,0,0.35)"
            strokeWidth="3"
            paintOrder="stroke"
          >
            {(LABEL_LINES[r.slug] ?? [name(r.slug)]).map((line, i, all) => (
              <tspan key={line} x={r.label[0] + dx} dy={i === 0 ? `${-(all.length - 1) * 0.55}em` : "1.1em"}>
                {line}
              </tspan>
            ))}
          </text>
        );
      })}
    </svg>
  );
}
