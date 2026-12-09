import type { Region } from "./types";

// Region centers are approximate and only position the map.
// Taglines are placeholders until the copy is written.
export const REGIONS: Region[] = [
  { slug: "finger-lakes", name: "Finger Lakes", tagline: "[Tagline]", center: [42.65, -76.9], zoom: 9 },
  { slug: "hudson-valley", name: "Hudson Valley", tagline: "[Tagline]", center: [41.75, -73.95], zoom: 9 },
  { slug: "lake-erie", name: "Lake Erie", tagline: "[Tagline]", center: [42.35, -79.45], zoom: 9 },
  { slug: "niagara", name: "Niagara", tagline: "[Tagline]", center: [43.17, -78.75], zoom: 10 },
  { slug: "thousand-islands", name: "Thousand Islands", tagline: "[Tagline]", center: [44.25, -75.95], zoom: 10 },
  { slug: "champlain-valley", name: "Champlain Valley", tagline: "[Tagline]", center: [44.6, -73.5], zoom: 9 },
  { slug: "central-ny", name: "Central NY", tagline: "[Tagline]", center: [43.05, -75.6], zoom: 9 },
  { slug: "southern-tier", name: "Southern Tier", tagline: "[Tagline]", center: [42.1, -76.6], zoom: 9 },
];

export const getRegion = (slug: string) => REGIONS.find((r) => r.slug === slug);
