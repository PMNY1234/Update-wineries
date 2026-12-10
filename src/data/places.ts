import type { Place } from "./types";
import { REGIONS } from "./regions";

// SAMPLE DATA ONLY. These entries are placeholders placed near each region's
// center so the map and pages have something to show. The AI data pipeline
// replaces them with real, sourced listings.
const offsets: [number, number][] = [
  [0.05, 0.05],
  [-0.06, 0.08],
  [0.08, -0.07],
  [-0.09, -0.06],
  [0.02, -0.12],
];
const sampleTypes = ["winery", "brewery", "distillery", "coffee", "hike"] as const;

export const PLACES: Place[] = REGIONS.flatMap((r) =>
  sampleTypes.map((type, i) => ({
    slug: `${r.slug}-sample-${type}`,
    name: `Sample ${type} (${r.name})`,
    type,
    region: r.slug,
    town: "[Town]",
    location: [r.center[0] + offsets[i][0], r.center[1] + offsets[i][1]] as [number, number],
    tags: [],
    source: "sample" as const,
  })),
);

export const placesInRegion = (slug: string) => PLACES.filter((p) => p.region === slug);
