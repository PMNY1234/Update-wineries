import type { MetadataRoute } from "next";
import { REGIONS } from "@/data/regions";

// Replace with the real domain once it is bought.
const BASE = process.env.SITE_URL ?? "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/` },
    { url: `${BASE}/map` },
    ...REGIONS.map((r) => ({ url: `${BASE}/regions/${r.slug}` })),
  ];
}
