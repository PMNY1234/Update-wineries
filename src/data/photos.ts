// Photo slots. Put a photo in /public/images and set its path here; until then
// each slot shows an illustrated landscape in its palette. Record the
// photographer and license for every photo in /public/images/CREDITS.md.
export type PhotoSlot = { src?: string; alt: string; palette: Palette };
export type Palette = "dusk" | "harvest" | "lake" | "frost" | "forest" | "ember";

export const PHOTOS: Record<string, PhotoSlot> = {
  hero: { src: "/images/hero.jpg", alt: "Vineyard rows running down to a lake", palette: "dusk" },
  "finger-lakes": { alt: "Finger Lakes vineyards", palette: "lake" },
  "hudson-valley": { alt: "Hudson Valley hills", palette: "harvest" },
  "lake-erie": { alt: "Lake Erie grape country", palette: "lake" },
  niagara: { alt: "Niagara escarpment vineyards", palette: "forest" },
  "thousand-islands": { alt: "Thousand Islands shoreline", palette: "lake" },
  "champlain-valley": { alt: "Champlain Valley at dawn", palette: "frost" },
  "central-ny": { alt: "Central New York farmland", palette: "harvest" },
  "southern-tier": { alt: "Southern Tier hills", palette: "ember" },
};
