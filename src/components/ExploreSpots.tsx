"use client";

// Photo cards beside a real map, with a filter. Wineries plus everything
// else worth the stop: towns, parks, breweries, distilleries, pubs, coffee.
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import Photo from "./Photo";
import { AMENITY_LABELS, SPOT_COLORS, SPOT_LABELS, type Amenity, type Spot } from "@/data/senecaMap";
import { PLACE_TYPES, type PlaceType } from "@/data/types";

const ONE: Partial<Record<PlaceType, string>> = { downtown: "Town", hike: "Park + hike", haunted: "Haunted stay", cidery: "Cidery", coffee: "Coffee" };

const SpotsMap = dynamic(() => import("./SpotsMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-line" />,
});

const ICONS: Record<Amenity, string> = {
  food: "M7 3v8a2 2 0 0 0 2 2v8M11 3v6M3 3v6a4 4 0 0 0 4 4M17 3c-2 2-2 6 0 9v9",
  stay: "M3 18V8M3 14h18v4M21 18v-5a3 3 0 0 0-3-3h-8v4M6.5 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  dogs: "M12 14c-3 0-5 3-5 5 0 1.5 1.5 2 3 1.5s2.5-.5 4 0 3 0 3-1.5c0-2-2-5-5-5ZM6 11a1.6 2 0 1 0 0-.1M18 11a1.6 2 0 1 0 0-.1M9.5 7a1.6 2 0 1 0 0-.1M14.5 7a1.6 2 0 1 0 0-.1",
  music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
};

function AmenityIcon({ a }: { a: Amenity }) {
  return (
    <span title={AMENITY_LABELS[a]} className="grid h-8 w-8 place-items-center rounded-full bg-paper text-ink/70">
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICONS[a]} />
      </svg>
      <span className="sr-only">{AMENITY_LABELS[a]}</span>
    </span>
  );
}

function Card({ s, active, onPick }: { s: Spot; active: boolean; onPick: () => void }) {
  const [open, setOpen] = useState(false);
  const color = SPOT_COLORS[s.type];
  return (
    <article
      className={`flex flex-row overflow-hidden rounded-2xl border sm:flex-col bg-white shadow-sm transition ${active ? "ring-2 ring-wine" : ""} ${s.featured ? "border-gold" : "border-line"}`}
    >
      <button type="button" onClick={onPick} className="relative block w-28 shrink-0 text-left sm:h-40 sm:w-auto" aria-label={`Show ${s.name} on the map`}>
        <Photo slot={s.photo} sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 100vw" />
        {s.featured && <span className="absolute top-2 left-2 rounded-full bg-gold px-2 py-0.5 text-[11px] sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-xs font-semibold text-white shadow">&#9733; Featured</span>}
        {s.sample && <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] sm:top-3 sm:right-3 sm:bottom-auto sm:left-auto sm:px-3 sm:py-1 sm:text-xs font-semibold text-muted">Sample</span>}
      </button>
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <p className="eyebrow" style={{ color }}>{ONE[s.type] ?? PLACE_TYPES[s.type]} · <span className="text-muted">{s.where}</span></p>
        <h3 className="mt-1 font-display text-lg leading-snug font-semibold">{s.name}</h3>
        <p className="mt-1 text-sm text-muted">{s.hook}</p>
        {open && <p className="mt-2 text-sm text-ink/85">{s.blurb}</p>}
        <div className="mt-auto flex items-center gap-1.5 pt-3 sm:pt-4">
          {s.amenities?.map((a) => <AmenityIcon key={a} a={a} />)}
          <button
            type="button"
            onClick={() => {
              setOpen(!open);
              onPick();
            }}
            aria-expanded={open}
            className="ml-auto min-h-9 rounded-full bg-wine px-4 text-xs font-semibold tracking-wide text-white uppercase hover:bg-wine-dark"
          >
            {open ? "Less" : "Details"}
          </button>
        </div>
        {open && s.website && (
          <a href={s.website} target="_blank" rel="noopener" className="mt-3 text-sm font-semibold text-wine hover:underline">
            Visit their website <span aria-hidden="true">&#8599;</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function ExploreSpots({ spots }: { spots: Spot[] }) {
  const types = useMemo(() => [...new Set(spots.map((s) => s.type))] as PlaceType[], [spots]);
  const [on, setOn] = useState<PlaceType | "all">("all");
  const [picked, setPicked] = useState<number | undefined>();
  // Featured first, then in list order.
  const ids = spots
    .map((_, i) => i)
    .filter((i) => on === "all" || spots[i].type === on)
    .sort((a, b) => Number(!!spots[b].featured) - Number(!!spots[a].featured) || a - b);

  const pickFromMap = (i: number) => {
    setPicked(i);
    document.getElementById(`spot-${i}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div>
      <div className="-mx-6 mb-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["all", ...types] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={on === t}
            onClick={() => setOn(t)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap ${on === t ? "border-wine bg-wine text-white" : "border-line bg-white hover:border-wine"}`}
          >
            {t !== "all" && <span className="h-2.5 w-2.5 rounded-full ring-1 ring-white" style={{ background: SPOT_COLORS[t] }} />}
            {t === "all" ? "Everything" : SPOT_LABELS[t]}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        {/* map: on top for phones, sticky beside the cards on desktop */}
        <div className="h-72 overflow-hidden rounded-2xl border border-line shadow-sm lg:sticky lg:top-24 lg:order-2 lg:h-[calc(100vh-8rem)] lg:max-h-[760px]">
          <SpotsMap spots={ids.map((i) => spots[i])} ids={ids} picked={picked} onPick={pickFromMap} />
        </div>
        <div className="grid content-start gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 lg:order-1">
          {ids.map((i) => (
            <div key={i} id={`spot-${i}`} className="scroll-mt-28">
              <Card s={spots[i]} active={picked === i} onPick={() => setPicked(i)} />
            </div>
          ))}
          <a href="mailto:[contact email]" className="flex flex-col justify-center rounded-2xl border border-dashed border-gold bg-gold/5 p-6 text-sm">
            <span className="font-display text-lg font-semibold text-ink">Own a business near the lake?</span>
            <span className="mt-1 text-muted">Get a featured card at the top of this list and a gold pin on the map.</span>
            <span className="mt-3 font-semibold text-wine">Get in touch &rarr;</span>
          </a>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">Towns and parks are real. Businesses marked Sample are placeholders for now.</p>
    </div>
  );
}
