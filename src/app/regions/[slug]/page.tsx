import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceMap from "@/components/PlaceMapLazy";
import Photo from "@/components/Photo";
import { REGIONS, getRegion } from "@/data/regions";
import { placesInRegion } from "@/data/places";
import { PLACE_TYPES } from "@/data/types";

export function generateStaticParams() {
  return REGIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(props: PageProps<"/regions/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const region = getRegion(slug);
  return region ? { title: `${region.name} wineries, breweries and things to love` } : {};
}

export default async function RegionPage(props: PageProps<"/regions/[slug]">) {
  const { slug } = await props.params;
  const region = getRegion(slug);
  if (!region) notFound();
  const places = placesInRegion(slug);

  return (
    <>
      <section className="relative isolate flex h-[60vh] min-h-[420px] max-h-[620px] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Photo slot={region.slug} priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 pt-40 pb-14 text-white md:pt-28">
          <p className="eyebrow text-gold">Upstate New York</p>
          <h1 className="mt-3 font-display text-5xl font-semibold md:text-7xl">{region.name}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{region.tagline}</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="overflow-hidden rounded-2xl shadow-sm">
          <PlaceMap places={places} focus={region} height={460} />
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => (
            <li key={p.slug} className="overflow-hidden rounded-2xl bg-paper shadow-sm">
              <div className="relative h-40">
                <Photo slot={region.slug} sizes="400px" />
              </div>
              <div className="p-5">
                <p className="eyebrow text-wine">{PLACE_TYPES[p.type]}</p>
                <p className="mt-1 font-display text-xl font-semibold">{p.name}</p>
                <p className="text-sm text-muted">{p.town}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
