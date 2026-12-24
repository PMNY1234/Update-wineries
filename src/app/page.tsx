import RegionPicker from "@/components/RegionPicker";
import BraggingRights from "@/components/BraggingRights";
import Photo from "@/components/Photo";
import PhotoCredit from "@/components/PhotoCredit";
import SeasonStrip from "@/components/SeasonStrip";
import UpstateIs from "@/components/UpstateIs";
import { UPSTATE_SEASONS } from "@/data/seasons";

const stories = [
  { slot: "glass-on-post", tag: "Hidden gems", title: "[Story headline two]" },
  { slot: "white-wine-sunny", tag: "Weekend", title: "[Story headline three]" },
  { slot: "glasses-nature", tag: "Winter", title: "[Story headline four]" },
];
const lists = [
  { slot: "glasses-vineyard-view", n: "12", title: "[Tasting rooms with a lake view]" },
  { slot: "glass-on-post", n: "9", title: "[Dog-friendly wineries]" },
  { slot: "upper-hudson", n: "8", title: "[Best coffee before a tasting]" },
  { slot: "champlain-valley", n: "10", title: "[Spots open all winter]" },
  { slot: "ember-hills", n: "7", title: "[Haunted upstate getaways]" },
];
const collections = [
  { title: "Lake views", note: "Wineries", slot: "watkins-glen-marina-dusk" },
  { title: "Cider and mead", note: "Cideries", slot: "love-cider" },
  { title: "Breweries and pubs", note: "Beer", slot: "love-beer" },
  { title: "Downtowns worth a stroll", note: "Towns", slot: "love-downtowns" },
  { title: "Trails and waterfalls", note: "Hikes", slot: "canadice-fall" },
  { title: "Haunted getaways", note: "After dark", slot: "love-haunted" },
];

const Eyebrow = ({ children, className = "text-gold-dark" }: { children: React.ReactNode; className?: string }) => (
  <p className={`eyebrow ${className}`}>{children}</p>
);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section aria-label="Intro" className="relative isolate flex min-h-[600px] items-center overflow-hidden md:h-[88vh] md:max-h-[860px]">
        <div className="absolute inset-0 -z-10">
          <Photo slot="hero" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/40 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-24 md:pt-20 md:pb-40">
          <Eyebrow className="text-white/90">Upstate New York wine country</Eyebrow>
          <h1 className="mt-4 max-w-5xl font-display text-6xl leading-[0.98] font-bold tracking-tight text-white drop-shadow-[0_2px_24px_rgba(42,22,12,0.45)] md:text-8xl">
            Home of <span className="text-riesling italic">America&rsquo;s Best Wine Region</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl">For the love of wine, discovery, and Upstate NY, one glass at a time.</p>
          <p className="mt-6 text-sm text-white/70">The Finger Lakes: Wine Enthusiast&rsquo;s 2025 American Wine Region of the Year.</p>
        </div>
      </section>

      {/* Regions */}
      <section id="regions" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
        <RegionPicker />
      </section>

      <UpstateIs />

      <BraggingRights />

      {/* Stories */}
      <section id="stories" className="scroll-mt-20 bg-straw">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Eyebrow>Fresh every day</Eyebrow>
          <h2 className="mt-2 mb-10 font-display text-4xl font-semibold md:text-5xl">Featured stories</h2>
          <div className="grid gap-8 lg:grid-cols-5">
            <article className="group lg:col-span-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <Photo slot="woman-vineyard" sizes="(min-width: 1024px) 720px, 100vw" />
                </div>
                <span className="eyebrow absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-lake">The lead</span>
              </div>
              <h3 className="mt-5 font-display text-3xl leading-tight font-semibold group-hover:text-lake">[Lead story headline]</h3>
              <p className="mt-2 text-muted">[Author] · [Date]</p>
            </article>
            <div className="flex flex-col gap-6 lg:col-span-2">
              {stories.map((s) => (
                <article key={s.title} className="group flex gap-5">
                  <div className="relative h-28 w-36 flex-none overflow-hidden rounded-xl">
                    <Photo slot={s.slot} sizes="144px" />
                  </div>
                  <div>
                    <Eyebrow className="text-lake">{s.tag}</Eyebrow>
                    <h3 className="mt-1 font-display text-xl leading-snug font-semibold group-hover:text-lake">{s.title}</h3>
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
                <p className="font-display text-6xl leading-none font-semibold text-riesling">{l.n}</p>
                <h3 className="mt-2 font-display text-xl leading-snug font-semibold">{l.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto flex max-w-7xl flex-wrap gap-x-4 px-6 text-xs text-muted">
          {lists.map((l) => (
            <PhotoCredit key={l.slot} slot={l.slot} prefix={`List ${l.n} photo`} />
          ))}
        </p>
      </section>

      {/* Collections */}
      <section id="collections" className="scroll-mt-20 bg-straw">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Eyebrow>More than wine</Eyebrow>
          <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Explore by what you love</h2>
          <p className="mt-4 mb-10 max-w-2xl text-lg text-muted">The wineries come first, but the region is the whole story: breweries, distilleries, pubs, coffee, downtowns, hikes and a few ghosts.</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {collections.map((c) => (
              <a key={c.title} href="/map" className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl p-4 text-white transition hover:-translate-y-1 hover:shadow-xl sm:aspect-[4/3] sm:p-6">
                <div className="absolute inset-0 -z-10 transition-transform duration-700 group-hover:scale-105">
                  <Photo slot={c.slot} sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 50vw" />
                </div>
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <span className="eyebrow text-white/85">{c.note}</span>
                <span className="mt-1 font-display text-xl leading-tight font-semibold sm:text-2xl">{c.title}</span>
              </a>
            ))}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-4 text-xs text-muted">
            {collections.map((c) => (
              <PhotoCredit key={c.slot} slot={c.slot} prefix={`${c.title} photo`} />
            ))}
          </p>
        </div>
      </section>

      {/* Seasons */}
      <section id="seasons" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
        <Eyebrow>All year long</Eyebrow>
        <h2 className="mt-2 mb-10 font-display text-4xl font-semibold md:text-5xl">There&rsquo;s no off season up here</h2>
        <SeasonStrip seasons={UPSTATE_SEASONS} />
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
        <div className="absolute inset-0 -z-10 bg-lake-dark/85" />
        <div className="mx-auto max-w-2xl px-6 py-24 text-center text-white">
          <Eyebrow className="text-riesling">Every Thursday</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">[Newsletter name]</h2>
          <p className="mt-4 text-white/80">[One line on what subscribers get each week.]</p>
          <form className="mx-auto mt-8 flex max-w-md flex-wrap gap-2 rounded-3xl sm:rounded-full bg-white p-2">
            <label htmlFor="em" className="sr-only">Email</label>
            <input id="em" type="email" placeholder="Your email" className="min-h-12 flex-[1_1_200px] rounded-full bg-transparent px-5 text-ink outline-none" />
            <button type="button" className="min-h-12 rounded-full bg-lake px-7 font-semibold text-white">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
