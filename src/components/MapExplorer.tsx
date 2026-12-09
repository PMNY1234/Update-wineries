"use client";

import { useState } from "react";
import PlaceMap from "./PlaceMapLazy";
import { PLACES } from "@/data/places";
import { PLACE_TYPES, type PlaceType } from "@/data/types";

// Wineries are on by default; every other place type is a toggle.
export default function MapExplorer() {
  const [on, setOn] = useState<Set<PlaceType>>(new Set(["winery"]));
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
        {(Object.keys(PLACE_TYPES) as PlaceType[]).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={on.has(t)}
            onClick={() => toggle(t)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${on.has(t) ? "border-wine bg-wine text-white" : "border-line bg-paper hover:border-wine"}`}
          >
            {PLACE_TYPES[t]}
          </button>
        ))}
      </div>
      <PlaceMap places={PLACES.filter((p) => on.has(p.type))} height={560} />
    </div>
  );
}
