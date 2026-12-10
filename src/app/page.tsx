import RegionPicker from "@/components/RegionPicker";
import Photo from "@/components/Photo";

const stories = [
  { slot: "glass-on-post", tag: "Hidden gems", title: "[Story headline two]" },
  { slot: "white-wine-table", tag: "Weekend", title: "[Story headline three]" },
  { slot: "glasses-nature", tag: "Winter", title: "[Story headline four]" },
];
const lists = [
  { slot: "glasses-vineyard-view", n: "12", title: "[Tasting rooms with a lake view]" },
  { slot: "glass-on-post", n: "9", title: "[Dog-friendly wineries]" },
  { slot: "central-ny", n: "8", title: "[Best coffee before a tasting]" },
  { slot: "champlain-valley", n: "10", title: "[Spots open all winter]" },
  { slot: "southern-tier", n: "7", title: "[Haunted upstate getaways]" },
];
const collections = [
  { title: "Lake views", note: "Wineries", color: "bg-lake" },
  { title: "Cider and mead", note: "Cideries", color: "bg-gold" },
  { title: "Breweries and pubs", note: "Beer", color: "bg-vine" },
  { title: "Downtowns worth a stroll", note: "Towns", color: "bg-wine" },
  { title: "Trails and waterfalls", note: "Hikes", color: "bg-vine" },
  { title: "Haunted getaways", note: "After dark", color: "bg-ink" },
];

const Eyebrow = ({ children, className = "text-gold" }: { children: React.ReactNode; className?: string }) => (
  <p className={`eyebrow ${className}`}>{children}</p>
);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section aria-label="Intro" className="relative isolate flex min-h-[600px] items-end overflow-hidden md:h-[88vh] md:max-h-[860px]">
        <div className="absolute inset-0 -z-10">
          <Photo slot="hero" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2a160c]/80 via-[#2a160c]/20 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2a160c]/45 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 pt-40 pb-20 md:pt-32">
          <Eyebrow className="text-white/90">Upstate New York wine country</Eyebrow>
          <h1 className="mt-4 max-w-5xl font-display text-6xl leading-[0.98] font-bold tracking-tight text-white drop-shadow-[0_2px_24px_rgba(42,22,12,0.45)] md:text-8xl">
            Home of <span className="text-[#f5c46b] italic">America&rsquo;s Best Wine Region</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl">Every winery in upstate New York, plus the breweries, pubs, downtowns and hidden gems that make the trip.</p>
          <form action="/map" className="mt-10 flex max-w-2xl flex-wrap gap-2 rounded-3xl sm:rounded-full bg-white/95 p-2 shadow-2xl">
            <label htmlFor="q" className="sr-only">Search</label>
            <input id="q" name="q" placeholder="Search wineries, towns, trails" className="min-h-12 flex-[1_1_220px] rounded-full bg-transparent px-5 outline-none placeholder:text-muted" />
            <button className="min-h-12 rounded-full bg-wine px-7 font-semibold text-white transition-colors hover:bg-wine-dark">Explore the map</button>
          </form>
          <p className="mt-6 text-sm text-white/70">The Finger Lakes: voted Best Wine Region in the USA Today 10Best Readers&rsquo; Choice Awards, 2018 and 2019.</p>
        </div>
      </section>

      {/* Regions */}
      <section id="regions" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
        <RegionPicker />
      </section>

      {/* Stories */}
      <section id="stories" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Eyebrow>Fresh every day</Eyebrow>
          <h2 className="mt-2 mb-10 font-display text-4xl font-semibold md:text-5xl">Featured stories</h2>
          <div className="grid gap-8 lg:grid-cols-5">
            <article className="group lg:col-span-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <Photo slot="woman-vineyard" sizes="(min-width: 1024px) 720px, 100vw" />
                </div>
                <span className="eyebrow absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-wine">The lead</span>
              </div>
              <h3 className="mt-5 font-display text-3xl leading-tight font-semibold group-hover:text-wine">[Lead story headline]</h3>
              <p className="mt-2 text-muted">[Author] · [Date]</p>
            </article>
            <div className="flex flex-col gap-6 lg:col-span-2">
              {stories.map((s) => (
                <article key={s.title} className="group flex gap-5">
                  <div className="relative h-28 w-36 flex-none overflow-hidden rounded-xl">
                    <Photo slot={s.slot} sizes="144px" />
                  </div>
                  <div>
                    <Eyebrow className="text-wine">{s.tag}</Eyebrow>
                    <h3 className="mt-1 font-display text-xl leading-snug font-semibold group-hover:text-wine">{s.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lists */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Built to share</Eyebrow>
          <h2 className="mt-2 mb-10 font-display text-4xl font-semibold md:text-5xl">Trending lists</h2>
        </div>
        <div className="mx-auto flex max-w-7xl snap-x gap-5 overflow-x-auto px-6 pb-4">
          {lists.map((l) => (
            <article key={l.title} className="group relative aspect-[3/4] w-64 flex-none snap-start overflow-hidden rounded-2xl">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                <Photo slot={l.slot} sizes="256px" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="font-display text-6xl leading-none font-semibold text-gold">{l.n}</p>
                <h3 className="mt-2 font-display text-xl leading-snug font-semibold">{l.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Eyebrow>More than wine</Eyebrow>
          <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Explore by what you love</h2>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-muted">The wineries come first, but the region is the whole story: breweries, distilleries, pubs, coffee, downtowns, hikes and a few ghosts.</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {collections.map((c) => (
              <a key={c.title} href="/map" className={`${c.color} group flex min-h-40 flex-col justify-between rounded-2xl p-6 text-white transition hover:-translate-y-1 hover:shadow-xl`}>
                <span className="eyebrow text-white/70">{c.note}</span>
                <span className="font-display text-2xl leading-tight font-semibold">{c.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
        <Eyebrow>Coming up</Eyebrow>
        <h2 className="mt-2 mb-6 font-display text-4xl font-semibold md:text-5xl">This weekend</h2>
        <p className="text-muted">[Events are filled in by the AI pipeline, and later by the businesses themselves.]</p>
      </section>

      {/* Newsletter */}
      <section aria-label="Newsletter" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Photo slot="hero-lake" sizes="100vw" />
        </div>
        <div className="absolute inset-0 -z-10 bg-wine-dark/85" />
        <div className="mx-auto max-w-2xl px-6 py-24 text-center text-white">
          <Eyebrow>Every Thursday</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">[Newsletter name]</h2>
          <p className="mt-4 text-white/80">[One line on what subscribers get each week.]</p>
          <form className="mx-auto mt-8 flex max-w-md flex-wrap gap-2 rounded-3xl sm:rounded-full bg-white p-2">
            <label htmlFor="em" className="sr-only">Email</label>
            <input id="em" type="email" placeholder="Your email" className="min-h-12 flex-[1_1_200px] rounded-full bg-transparent px-5 text-ink outline-none" />
            <button type="button" className="min-h-12 rounded-full bg-wine px-7 font-semibold text-white">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
