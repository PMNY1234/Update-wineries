import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceMap from "@/components/PlaceMapLazy";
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
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold">{region.name}</h1>
      <p className="mt-2 text-lg text-stone-600">{region.tagline}</p>
      <div className="mt-8">
        <PlaceMap places={places} focus={region} />
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((p) => (
          <li key={p.slug} className="rounded-xl border border-stone-300 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-wine">{PLACE_TYPES[p.type]}</p>
            <p className="mt-1 font-semibold">{p.name}</p>
            <p className="text-sm text-stone-600">{p.town}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
