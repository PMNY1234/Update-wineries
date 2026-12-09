"use client";

import { useState } from "react";
import Link from "next/link";
import PlaceMap from "./PlaceMapLazy";
import { REGIONS } from "@/data/regions";
import { placesInRegion } from "@/data/places";

export default function RegionPicker() {
  const [view, setView] = useState<"list" | "map">("list");
  const [picked, setPicked] = useState("finger-lakes");
  const region = REGIONS.find((r) => r.slug === picked)!;
  const count = placesInRegion(picked).length;

  const tab = (v: "list" | "map", label: string) => (
    <button
      type="button"
      aria-pressed={view === v}
      onClick={() => setView(v)}
      className={`min-h-11 px-5 text-sm font-semibold ${view === v ? "bg-wine text-white" : "bg-white text-wine"}`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl font-bold">Pick a region</h2>
        <div role="group" aria-label="View regions as" className="flex overflow-hidden rounded-full border border-wine">
          {tab("list", "List")}
          {tab("map", "Map")}
        </div>
      </div>
      <div className="flex flex-wrap gap-6">
        <div className="min-w-0 flex-[999_1_560px]">
          {view === "list" ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {REGIONS.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => setPicked(r.slug)}
                  className={`min-h-22 rounded-xl border p-3 font-semibold ${
                    r.slug === picked ? "border-wine bg-wine text-white" : "border-stone-400 bg-white"
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>
          ) : (
            <PlaceMap places={[]} regions={REGIONS} focus={region} onPickRegion={setPicked} />
          )}
        </div>
        <aside className="flex-[1_1_280px] rounded-xl border border-stone-300 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">Selected region</p>
          <h3 className="mt-2 text-2xl font-bold">{region.name}</h3>
          <p className="mt-1 text-stone-600">{count} places so far (sample data)</p>
          <Link href={`/regions/${region.slug}`} className="mt-6 inline-block font-semibold text-wine underline">
            Explore {region.name}
          </Link>
        </aside>
      </div>
    </div>
  );
}
