"use client";

import { useState } from "react";
import Link from "next/link";
import RegionMap from "./RegionMap";
import Photo from "./Photo";
import PhotoCredit from "./PhotoCredit";
import { REGIONS } from "@/data/regions";
import { placesInRegion } from "@/data/places";

export default function RegionPicker() {
  const [view, setView] = useState<"list" | "map">("map");
  const [picked, setPicked] = useState("finger-lakes");
  const region = REGIONS.find((r) => r.slug === picked)!;
  const count = placesInRegion(picked).length;

  const tab = (v: "list" | "map", label: string) => (
    <button
      type="button"
      aria-pressed={view === v}
      onClick={() => setView(v)}
      className={`min-h-11 rounded-full px-6 text-sm font-semibold transition-colors ${view === v ? "bg-lake text-white" : "text-lake hover:bg-lake/10"}`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-gold-dark">Eight regions, one love</p>
          <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Pick a region</h2>
        </div>
        <div role="group" aria-label="View regions as" className="flex rounded-full border border-lake/30 bg-straw p-1">
          {tab("list", "List")}
          {tab("map", "Map")}
        </div>
      </div>
      <div className="flex flex-wrap gap-8">
        <div className="min-w-0 flex-[999_1_600px]">
          {view === "list" ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {REGIONS.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => setPicked(r.slug)}
                  aria-pressed={r.slug === picked}
                  className={`group relative aspect-[4/5] overflow-hidden rounded-2xl text-left shadow-sm ring-offset-4 ring-offset-cream transition ${
                    r.slug === picked ? "ring-2 ring-lake" : "hover:-translate-y-1 hover:shadow-lg"
                  }`}
                >
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                    <Photo slot={r.slug} sizes="(min-width: 1024px) 220px, 50vw" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 font-display text-xl leading-tight font-semibold text-white">{r.name}</span>
                </button>
              ))}
              <p className="col-span-full flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted empty:hidden">
                {REGIONS.map((r) => (
                  <PhotoCredit key={r.slug} slot={r.slug} prefix={`${r.name} photo`} />
                ))}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_8px_30px_rgba(31,26,23,0.08)] md:p-8">
              <RegionMap selected={picked} onHover={setPicked} />
              <p className="mt-2 text-center text-sm text-muted">Tap a region to explore it.</p>
            </div>
          )}
        </div>
        <aside className="flex flex-[1_1_280px] flex-col self-start overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_30px_rgba(31,26,23,0.08)]">
          <div className="relative h-56 overflow-hidden">
            {/* Every region's photo stays mounted, so hovering the map fades straight to it instead of waiting on a download. */}
            {REGIONS.map((r) => (
              <div key={r.slug} aria-hidden={r.slug !== picked} className={`absolute inset-0 transition-opacity duration-300 ${r.slug === picked ? "opacity-100" : "opacity-0"}`}>
                <Photo slot={r.slug} sizes="(min-width: 1024px) 400px, 100vw" />
              </div>
            ))}
          </div>
          <PhotoCredit slot={region.slug} className="px-7 pt-3 text-xs text-muted" />
          <div className="flex flex-1 flex-col p-7">
            <p className="eyebrow text-muted">Selected region</p>
            <h3 className="mt-2 font-display text-3xl font-semibold">{region.name}</h3>
            <p className="mt-2 text-muted">{region.tagline}</p>
            <p className="mt-4 text-sm text-muted">{count} places so far (sample data)</p>
            <Link href={`/regions/${region.slug}`} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-lake px-6 py-2 text-center font-semibold text-white transition-colors hover:bg-lake-dark">
              Explore {region.name}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
