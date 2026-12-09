// Every kind of place the site can spotlight. Wineries are the main layer;
// the rest share the same shape so the map, lists and AI pipeline treat them alike.
export const PLACE_TYPES = {
  winery: "Winery",
  cidery: "Cidery & meadery",
  brewery: "Brewery",
  distillery: "Distillery",
  pub: "Pub",
  coffee: "Coffee shop",
  downtown: "Downtown",
  hike: "Hike",
  haunted: "Haunted getaway",
} as const;

export type PlaceType = keyof typeof PLACE_TYPES;

export type Region = {
  slug: string;
  name: string;
  tagline: string;
  center: [number, number]; // [lat, lng], approximate
  zoom: number;
};

export type Place = {
  slug: string;
  name: string;
  type: PlaceType;
  region: string; // Region slug
  town: string;
  location: [number, number]; // [lat, lng]
  tags: string[]; // drives "Explore by what you love" collections
  // Where the data came from: "ai" until a business claims its listing.
  source: "ai" | "owner" | "sample";
  website?: string;
};
