import type { Region } from "./types";

// The official upstate wine regions (New York Wine & Grape Foundation AVAs),
// plus the Thousand Islands as an emerging region. Centers are approximate.
// Taglines are placeholders until the copy is written.
export const REGIONS: Region[] = [
  { slug: "finger-lakes", name: "Finger Lakes", tagline: "[Tagline]", center: [42.65, -76.9], zoom: 9 },
  { slug: "hudson-valley", name: "Hudson River Region", tagline: "[Tagline]", center: [41.75, -73.95], zoom: 9 },
  { slug: "lake-erie", name: "Lake Erie", tagline: "[Tagline]", center: [42.35, -79.45], zoom: 9 },
  { slug: "niagara", name: "Niagara Escarpment", tagline: "[Tagline]", center: [43.17, -78.75], zoom: 10 },
  { slug: "thousand-islands", name: "Thousand Islands", tagline: "[Tagline]", center: [44.25, -75.95], zoom: 10 },
  { slug: "champlain-valley", name: "Champlain Valley", tagline: "[Tagline]", center: [44.6, -73.5], zoom: 9 },
  { slug: "mohawk-valley", name: "Mohawk Valley", tagline: "[Tagline]", center: [42.95, -75.0], zoom: 9 },
  { slug: "upper-hudson", name: "Upper Hudson", tagline: "[Tagline]", center: [43.0, -73.7], zoom: 9 },
];

export const getRegion = (slug: string) => REGIONS.find((r) => r.slug === slug);
