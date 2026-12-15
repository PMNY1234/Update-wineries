import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MapExplorer from "@/components/MapExplorer";
import ExploreSpots from "@/components/ExploreSpots";
import { SENECA_SPOTS } from "@/data/senecaMap";
import Photo from "@/components/Photo";
import AdSpot from "@/components/AdSpot";
import Faq from "@/components/Faq";
import { REGIONS, getRegion } from "@/data/regions";
import { placesInRegion } from "@/data/places";
import { getRegionContent } from "@/data/regionContent";
import { PHOTOS } from "@/data/photos";

export function generateStaticParams() {
  return REGIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(props: PageProps<"/regions/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const region = getRegion(slug);
  if (!region) return {};
  const c = getRegionContent(slug);
  return {
    title: `${region.name} wineries, wine trails and things to love`,
    description: c?.metaDescription,
  };
}

// Photo slots used for cards until each place has its own photo.
const CARD_SLOTS = ["white-wine-sunny", "glass-on-post", "white-wine-table", "glasses-vineyard-view", "glasses-nature", "glass-sunset-hills", "woman-vineyard"];

function Heading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-wine">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  );
}

export default async function RegionPage(props: PageProps<"/regions/[slug]">) {
  const { slug } = await props.params;
  const region = getRegion(slug);
  if (!region) notFound();
  const places = placesInRegion(slug);
  const c = getRegionContent(slug);
  const download = c?.download ?? { title: `${region.name} Wine Trail Checklist`, body: "A free printable checklist for your next trip." };

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate flex h-[70vh] min-h-[480px] max-h-[680px] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Photo slot={region.slug} priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 pt-40 pb-14 text-white md:pt-28">
          <p className="eyebrow text-[#f5c46b] [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">Upstate New York wine region</p>
          <h1 className="mt-3 font-display text-5xl font-semibold md:text-7xl">{region.name}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/90 md:text-xl">{c?.whyLove ?? region.tagline}</p>
        </div>
      </section>

      {/* 2. Quick facts */}
      {c && (
        <section aria-label="Quick facts" className="border-b border-line">
          <dl className="mx-auto grid max-w-7xl gap-x-8 gap-y-6 px-6 py-10 sm:grid-cols-3">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow text-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Short intro; the full SEO guide is further down */}
      {c?.intro && (
        <section aria-label="Introduction" className="mx-auto max-w-3xl px-6 pt-16">
          {c.intro.map((p, i) => (
            <p key={i} className={i === 0 ? "font-display text-2xl leading-snug text-ink md:text-3xl" : "mt-5 text-lg leading-relaxed text-ink/85"}>{p}</p>
          ))}
          {c.guide && (
            <a href="#guide" className="mt-6 inline-flex items-center gap-2 font-semibold text-wine hover:underline">
              Read the full guide <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </section>
      )}

      <div className="mx-auto max-w-7xl space-y-24 px-6 py-20">
        {/* 3. Map */}
        {slug === "finger-lakes" ? (
          <section>
            <Heading eyebrow="Explore Seneca Lake" title="Wineries and everything around them" intro="The towns, breweries, distilleries, pubs, coffee, gorges and a ghost story or two. Tap a card to find it on the map." />
            <div className="mt-8">
              <ExploreSpots spots={SENECA_SPOTS} />
            </div>
          </section>
        ) : (
          <section>
            <Heading eyebrow="Explore the map" title={`Wineries and more in the ${region.name}`} intro="Tap the chips to show or hide wineries, breweries, distilleries, coffee and hikes. Pins are sample data for now." />
            <div className="mt-8">
              <MapExplorer places={places} focus={region} height={500} allOn />
            </div>
          </section>
        )}

        {/* 4. Wine trails */}
        {c?.trails && (
          <section>
            <Heading eyebrow="Wine trails" title="Every lake has a personality" intro="Pick the one that fits your mood. The trail sites have the maps and details." />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.trails.map((t, i) => (
                <article key={t.name} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                  <div className="relative h-52">
                    <Photo slot={t.photo ?? CARD_SLOTS[i % CARD_SLOTS.length]} sizes="(min-width:1024px) 25vw, 100vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <p className="absolute bottom-4 left-5 font-display text-3xl font-semibold text-white">{t.lake}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-display text-lg font-semibold text-wine italic">{t.vibe}</p>
                    <p className="mt-2 text-sm text-muted">{t.blurb}</p>
                    {t.website && (
                      <a href={t.website} target="_blank" rel="noopener" className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-wine hover:underline">
                        {t.name} <span aria-hidden="true">&#8599;</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 5. Ad spot 1 */}
        <AdSpot
          slot={`${slug}-banner`}
          variant="banner"
          promo={{ eyebrow: "Free download", title: download.title, body: download.body, cta: "Get the free checklist", href: "#newsletter" }}
        />

        {/* 6. Must-visit picks */}
        {c?.picks && (
          <section>
            <Heading eyebrow="Must-visit picks" title="Our picks" intro="A few favorites and why we love them. Sample cards for now." />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.picks.map((p, i) => (
                <article key={i} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                  <div className="relative h-48">
                    <Photo slot={p.photo ?? CARD_SLOTS[i % CARD_SLOTS.length]} sizes="(min-width:1024px) 25vw, 100vw" />
                    {p.sample && <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-muted">Sample</span>}
                    {p.photoCredit && <span className="absolute right-2 bottom-2 rounded bg-black/45 px-2 py-0.5 text-[11px] text-white/90">{p.photoCredit}</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="eyebrow text-wine">{p.where}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold">{p.name}</h3>
                    <p className="mt-2 text-sm text-muted">{p.why}</p>
                    <a
                      href={p.website ?? "#"}
                      target={p.website ? "_blank" : undefined}
                      rel={p.website ? "noopener" : undefined}
                      className="mt-4 inline-flex items-center gap-1 pt-1 text-sm font-semibold text-wine hover:underline"
                    >
                      Visit their website <span aria-hidden="true">&#8599;</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 7. Beyond the wine */}
        {c?.beyond && (
          <section>
            <Heading eyebrow="Beyond the wine" title="Towns, waterfalls, eats and a ghost or two" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.beyond.map((b) => (
                <article key={b.title} className="rounded-2xl bg-paper p-6">
                  <p className="eyebrow text-vine">{b.kind}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm text-muted">{b.blurb}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 8 + 9. Events/seasons with sponsor box */}
        <section className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <Heading eyebrow="Seasons" title="When to go" />
            {c?.seasonsPhoto && (
              <figure className="mt-8">
                <div className="relative h-64 overflow-hidden rounded-2xl md:h-80">
                  <Photo slot={c.seasonsPhoto} sizes="(min-width:1024px) 66vw, 100vw" />
                </div>
                {PHOTOS[c.seasonsPhoto]?.credit && (() => {
                  const cr = PHOTOS[c.seasonsPhoto!].credit!;
                  return (
                    <figcaption className="mt-2 text-xs text-muted">
                      Photo: {cr.author},{" "}
                      <a href={cr.licenseHref} className="underline" target="_blank" rel="noopener license">{cr.license}</a>, via{" "}
                      <a href={cr.sourceHref} className="underline" target="_blank" rel="noopener">{cr.source}</a>
                    </figcaption>
                  );
                })()}
              </figure>
            )}
            {c?.seasons && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {c.seasons.map((s) => (
                  <div key={s.season} className="rounded-2xl border border-line bg-white p-5">
                    <p className="font-display text-lg font-semibold text-wine">{s.season}</p>
                    <p className="mt-1 text-sm text-muted">{s.blurb}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <AdSpot
            slot={`${slug}-box`}
            variant="box"
            promo={{
              eyebrow: "For wineries",
              title: "Feature your winery here",
              body: `Reach people who love ${region.name} wine. Sponsor this spot or claim your free listing.`,
              cta: "Get in touch",
              href: "mailto:[contact email]",
            }}
          />
        </section>

        {/* 10. Related stories */}
        <section>
          <Heading eyebrow="Stories" title={`More from the ${region.name}`} />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["red-wine-firepit", "woman-vineyard", "white-wine-table"].map((slot) => (
              <article key={slot} className="group">
                <div className="relative h-56 overflow-hidden rounded-2xl">
                  <Photo slot={slot} sizes="(min-width:768px) 33vw, 100vw" />
                </div>
                <p className="mt-4 eyebrow text-wine">[Category]</p>
                <h3 className="mt-1 font-display text-xl font-semibold">[Story headline]</h3>
              </article>
            ))}
          </div>
        </section>

        {/* SEO: long-form guide + FAQ */}
        {c?.guide && (
          <section id="guide" className="mx-auto max-w-3xl scroll-mt-28">
            <p className="eyebrow text-wine">The guide</p>
            <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{c.guideTitle}</h2>
            <div className="mt-8 space-y-10">
              {c.guide.map((g) => (
                <div key={g.heading}>
                  <h3 className="font-display text-2xl font-semibold">{g.heading}</h3>
                  {g.paragraphs.map((p, i) => (
                    <p key={i} className="mt-4 text-lg leading-relaxed text-ink/85">{p}</p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}

        {c?.faq && (
          <section className="mx-auto max-w-3xl">
            <p className="eyebrow text-wine">Good questions</p>
            <h2 className="mt-2 mb-8 font-display text-3xl font-semibold md:text-4xl">{region.name} FAQ</h2>
            <Faq items={c.faq} />
          </section>
        )}
      </div>

      {/* 11. Newsletter + free download */}
      <section id="newsletter" aria-label="Newsletter" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Photo slot="hero-lake" sizes="100vw" />
        </div>
        <div className="absolute inset-0 -z-10 bg-wine-dark/85" />
        <div className="mx-auto max-w-2xl px-6 py-24 text-center text-white">
          <p className="eyebrow text-gold">Free download</p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Get the {download.title}</h2>
          <p className="mt-4 text-white/80">Join the newsletter and we&apos;ll send it straight to your inbox, plus the best of upstate wine country each week.</p>
          <form className="mx-auto mt-8 flex max-w-md flex-wrap gap-2 rounded-3xl bg-white p-2 sm:rounded-full">
            <label htmlFor="nl-email" className="sr-only">Email</label>
            <input id="nl-email" type="email" placeholder="Your email" className="min-h-12 flex-[1_1_200px] rounded-full bg-transparent px-5 text-ink outline-none" />
            <button type="button" className="min-h-12 rounded-full bg-wine px-7 font-semibold text-white">Send it to me</button>
          </form>
        </div>
      </section>
    </>
  );
}
