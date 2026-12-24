import FactArt from "./FactArt";
import { UPSTATE_FACTS } from "@/data/upstateFacts";

// Several facts can share one source, so list each link once.
const sources = [...new Map(UPSTATE_FACTS.map((f) => [f.source.label, f.source])).values()];

export default function UpstateIs() {
  return (
    <section id="upstate-is" aria-labelledby="upstate-is-title" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
      <h2 id="upstate-is-title" className="text-center font-script text-7xl leading-none text-wine md:text-9xl">
        Upstate is&hellip;
      </h2>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {UPSTATE_FACTS.map((f) => (
          <li key={f.art} className={`group relative flex min-h-60 flex-col justify-end overflow-hidden rounded-2xl p-4 sm:min-h-72 sm:p-6 ${f.tone} ${f.wide ? "col-span-2" : ""}`}>
            <FactArt
              art={f.art}
              className={`transition-transform duration-500 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 ${f.wide ? "absolute top-4 right-4 w-20 sm:top-5 sm:right-5 sm:w-36 lg:w-28 xl:w-32" : "-ml-2 mb-auto w-20 sm:w-24"}`}
            />
            <p className={`mt-4 font-display leading-none font-semibold tracking-tight ${f.wide ? "text-6xl sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl" : "text-4xl sm:text-5xl"}`}>{f.big}</p>
            <p className={`mt-2 font-script leading-none ${f.wide ? "text-4xl md:text-5xl lg:text-4xl xl:text-[2.6rem]" : "text-2xl sm:text-3xl"}`}>{f.script}</p>
            <p className="mt-3 max-w-sm text-sm leading-snug sm:text-[15px]">{f.note}</p>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-12 max-w-4xl text-center font-display text-2xl leading-snug font-semibold text-balance md:text-4xl">
        And home to Wine Enthusiast&rsquo;s{" "}
        <a
          href="https://www.governor.ny.gov/news/cheers-new-york-state-governor-hochul-congratulates-finger-lakes-wine-region-named-2025"
          target="_blank"
          rel="noopener"
          className="text-wine underline decoration-gold decoration-2 underline-offset-4"
        >
          2025 American Wine Region of the Year
        </a>
        , the Finger Lakes.
      </p>
      <details className="mt-8 text-center text-sm text-muted">
        <summary className="cursor-pointer font-medium hover:text-wine">Where these facts come from</summary>
        <ul className="mt-3 space-y-1">
          {sources.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener" className="underline hover:text-wine">{s.label}</a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
