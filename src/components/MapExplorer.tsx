"use client";

import { useMemo, useState } from "react";
import PlaceMap from "./PlaceMapLazy";
import { PLACES } from "@/data/places";
import { PLACE_TYPES, type Place, type PlaceType, type Region } from "@/data/types";

type Props = { places?: Place[]; focus?: Region; height?: number; allOn?: boolean };

// Filter chips over a map. Wineries are on by default; with `allOn`, every type starts on.
export default function MapExplorer({ places = PLACES, focus, height = 560, allOn = false }: Props) {
  const types = useMemo(() => (Object.keys(PLACE_TYPES) as PlaceType[]).filter((t) => places.some((p) => p.type === t)), [places]);
  const [on, setOn] = useState<Set<PlaceType>>(new Set(allOn ? types : ["winery"]));
  const toggle = (t: PlaceType) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={on.has(t)}
            onClick={() => toggle(t)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${on.has(t) ? "border-wine bg-wine text-white" : "border-line bg-white hover:border-wine"}`}
          >
            {PLACE_TYPES[t]}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-2xl border border-line shadow-sm">
        <PlaceMap places={places.filter((p) => on.has(p.type))} focus={focus} height={height} />
      </div>
    </div>
  );
}
