import Photo from "./Photo";
import PhotoCredit from "./PhotoCredit";

// photo = slot in src/data/photos.ts; position = CSS object-position for the tall crop
export type Season = { season: string; blurb: string; photo: string; position?: string };

// Four tall photos side by side, one per season. Pointing at one widens it.
// On phones they stack as wide bands.
export default function SeasonStrip({ seasons }: { seasons: Season[] }) {
  return (
    <div>
      <ul className="flex flex-col overflow-hidden rounded-2xl md:h-[520px] md:flex-row">
        {seasons.map((s) => (
          <li key={s.season} className="group relative isolate h-60 min-w-0 overflow-hidden md:h-auto md:flex-1 md:transition-[flex-grow] md:duration-500 md:hover:grow-[1.6] motion-reduce:transition-none">
            <div className="absolute inset-0 -z-10">
              <Photo slot={s.photo} position={s.position} sizes="(min-width: 768px) 45vw, 100vw" />
            </div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="flex h-full flex-col justify-end p-6 text-white">
              <h3 className="font-display text-4xl leading-none font-semibold lg:text-5xl">{s.season}</h3>
              <p className="mt-3 max-w-72 text-[15px] leading-snug text-white/90 md:min-h-[5.5em]">{s.blurb}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 flex flex-wrap gap-x-4 text-xs text-muted">
        {seasons.map((s) => (
          <PhotoCredit key={s.season} slot={s.photo} prefix={`${s.season} photo`} />
        ))}
      </p>
    </div>
  );
}
