// Stops on the illustrated Seneca Lake map (Finger Lakes page).
// Coordinates are in the drawing's own space (viewBox 600 x 900), not lat/lng,
// because the map is an illustration, not to scale.
// Towns and parks are real. Businesses are samples until the data pipeline
// (and later, the businesses themselves) fill them in.
// `featured` is the paid spotlight style: bigger pin, gold ring, top of the list.
import type { PlaceType } from "./types";

export type MapStop = {
  type: PlaceType;
  name: string;
  where: string;
  blurb: string;
  x: number;
  y: number;
  sample?: boolean;
  featured?: boolean;
  website?: string;
};

export const SENECA_STOPS: MapStop[] = [
  { type: "downtown", name: "Downtown Geneva", where: "North tip", x: 250, y: 100, blurb: "A lakefront downtown with restaurants, shops and the historic Smith Opera House." },
  { type: "hike", name: "Seneca Lake State Park", where: "Geneva", x: 352, y: 112, blurb: "A lakeside park at the north tip with a marina, picnic lawns and a summer sprayground." },
  { type: "haunted", name: "[Haunted inn]", where: "Geneva", x: 232, y: 160, sample: true, blurb: "[A stone inn with a ghost story or two. Book the turret room if you dare.]" },
  { type: "winery", name: "[Featured winery]", where: "West shore", x: 205, y: 228, sample: true, featured: true, blurb: "[One line on why it's worth the stop: the view, the Riesling, the people.]" },
  { type: "cidery", name: "[Cidery name]", where: "West shore", x: 200, y: 305, sample: true, blurb: "[Hard cider from local orchards, poured in an old barn.]" },
  { type: "hike", name: "Sampson State Park", where: "East shore", x: 382, y: 322, blurb: "A big lakeside park with a beach, campsites and a marina, on the grounds of a former WWII naval station." },
  { type: "winery", name: "[Winery name]", where: "East shore", x: 395, y: 405, sample: true, blurb: "[Sunset deck, dry Riesling and a cheese plate.]" },
  { type: "brewery", name: "[Brewery name]", where: "Dresden", x: 196, y: 420, sample: true, blurb: "[Farm brewery with a beer garden and food trucks on weekends.]" },
  { type: "winery", name: "[Winery name]", where: "West shore", x: 206, y: 505, sample: true, blurb: "[Family-run, old vines, the kind of tasting where you meet the winemaker.]" },
  { type: "brewery", name: "[Featured brewery]", where: "East shore", x: 404, y: 502, sample: true, featured: true, blurb: "[Lake-view taproom with live music on Fridays.]" },
  { type: "hike", name: "Lodi Point State Marine Park", where: "Lodi", x: 362, y: 552, blurb: "A tiny, quiet park on the east shore with a boat launch and a picnic spot by the water." },
  { type: "distillery", name: "[Distillery name]", where: "West shore", x: 212, y: 585, sample: true, blurb: "[Small-batch gin and brandy made from local grapes and grain.]" },
  { type: "winery", name: "[Winery name]", where: "East shore", x: 386, y: 640, sample: true, blurb: "[Sparkling wine on the porch, vineyard rows down to the lake.]" },
  { type: "hike", name: "Finger Lakes National Forest", where: "Hector", x: 478, y: 640, blurb: "New York's only national forest: 30-plus miles of trails through pastures and woods, with blueberry picking in summer." },
  { type: "winery", name: "[Winery name]", where: "West shore", x: 226, y: 690, sample: true, blurb: "[Bold reds from the warm slopes at the south end of the lake.]" },
  { type: "pub", name: "[Pub name]", where: "Hector", x: 378, y: 742, sample: true, blurb: "[A friendly local with wings, wood paneling and local beer on tap.]" },
  { type: "hike", name: "Hector Falls", where: "Route 414", x: 336, y: 800, blurb: "A roadside waterfall that tumbles down toward the lake just north of Watkins Glen." },
  { type: "hike", name: "Watkins Glen State Park", where: "Watkins Glen", x: 222, y: 838, blurb: "A stone gorge trail past 19 waterfalls. Go early on summer weekends." },
  { type: "downtown", name: "Watkins Glen", where: "South tip", x: 296, y: 862, blurb: "A harbor town at the south tip, with a marina, lakeside dining and the famous racetrack nearby." },
  { type: "coffee", name: "[Coffee shop]", where: "Watkins Glen", x: 254, y: 886, sample: true, blurb: "[Lattes, pastries and a window seat before the gorge hike.]" },
];

// One color per kind of place, tuned to the site palette.
export const STOP_COLORS: Record<PlaceType, string> = {
  winery: "#6b1f2e",
  cidery: "#b4493a",
  brewery: "#c4933a",
  distillery: "#6a4a86",
  pub: "#1f6f6b",
  coffee: "#7a5230",
  downtown: "#1f1a17",
  hike: "#2f4a3a",
  haunted: "#4b4453",
};

// Friendlier legend names than the data model's.
export const STOP_LABELS: Partial<Record<PlaceType, string>> = {
  downtown: "Towns",
  hike: "Parks + hikes",
  haunted: "Haunted",
  winery: "Wineries",
  brewery: "Breweries",
  distillery: "Distilleries",
  cidery: "Cideries",
  pub: "Pubs",
  coffee: "Coffee",
};
