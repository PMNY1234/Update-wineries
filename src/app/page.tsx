import RegionPicker from "@/components/RegionPicker";
import { PLACE_TYPES } from "@/data/types";

const collections = ["Lake views", "Dog-friendly", "Cider and mead", "Hidden gems", "Open all winter", "Haunted getaways"];
const lists = ["[12 tasting rooms with a lake view]", "[9 dog-friendly wineries]", "[Best coffee before a tasting]", "[10 spots open all winter]", "[7 haunted upstate getaways]"];

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">{children}</p>
);

export default function Home() {
  return (
    <>
      <section aria-label="Intro" className="relative flex min-h-[520px] items-center bg-stone-300">
        {/* Hero photo or short video loop goes here */}
        <div className="mx-auto w-full max-w-6xl px-6 py-12">
          <div className="max-w-2xl rounded-xl bg-white/95 p-10">
            <Label>Upstate New York wine country</Label>
            <h1 className="mt-3 text-5xl leading-tight font-bold">[POWER HEADLINE]</h1>
            <p className="mt-3 text-lg text-stone-700">[One-line subhead]</p>
            <form action="/map" className="mt-6 flex flex-wrap gap-2">
              <label htmlFor="q" className="sr-only">Search</label>
              <input id="q" name="q" placeholder="Search wineries, towns, trails" className="min-h-12 flex-[1_1_260px] rounded-lg border border-stone-400 px-4" />
              <button className="min-h-12 rounded-lg bg-wine px-6 font-semibold text-white hover:bg-wine-dark">Explore the map</button>
            </form>
          </div>
        </div>
      </section>

      <section id="regions" className="mx-auto max-w-6xl px-6 py-16">
        <RegionPicker />
      </section>

      <section id="stories" className="border-y border-stone-300 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Label>Fresh daily</Label>
          <h2 className="mt-2 mb-6 text-3xl font-bold">Featured stories</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="md:col-span-2">
              <div className="aspect-video rounded-xl bg-stone-300" />
              <h3 className="mt-4 text-2xl font-bold">[Lead story headline]</h3>
            </article>
            <div className="flex flex-col gap-4">
              {[2, 3, 4].map((n) => (
                <article key={n} className="flex gap-3">
                  <div className="h-20 w-28 flex-none rounded-lg bg-stone-200" />
                  <h3 className="font-semibold">[Story headline {n}]</h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Label>Built to share</Label>
        <h2 className="mt-2 mb-6 text-3xl font-bold">Trending lists</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {lists.map((l) => (
            <div key={l} className="w-60 flex-none overflow-hidden rounded-xl border border-stone-300 bg-white">
              <div className="h-36 bg-stone-300" />
              <p className="p-4 font-semibold">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="collections" className="border-y border-stone-300 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold">Explore by what you love</h2>
          <p className="mt-2 mb-6 text-stone-600">Wineries plus {Object.values(PLACE_TYPES).slice(1).join(", ").toLowerCase()}.</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {collections.map((c) => (
              <div key={c} className="flex min-h-28 items-end rounded-xl bg-stone-200 p-4 font-semibold">{c}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="events" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-6 text-3xl font-bold">This weekend</h2>
        <p className="text-stone-600">[Events filled by the AI pipeline, later submitted by businesses.]</p>
      </section>

      <section aria-label="Newsletter" className="bg-wine text-white">
        <div className="mx-auto max-w-2xl px-6 py-14 text-center">
          <h2 className="text-3xl font-bold">[Newsletter name]</h2>
          <form className="mt-5 flex flex-wrap justify-center gap-2">
            <label htmlFor="em" className="sr-only">Email</label>
            <input id="em" type="email" placeholder="Your email" className="min-h-12 max-w-sm flex-[1_1_260px] rounded-lg bg-white px-4 text-stone-900" />
            <button type="button" className="min-h-12 rounded-lg bg-white px-6 font-bold text-wine">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
