// Spots around Seneca Lake for the "Explore Seneca Lake" cards + map on the
// Finger Lakes page. Towns and parks are real. Businesses are samples until the
// data pipeline (and later, the businesses themselves) fill them in.
// `featured` is the paid spotlight style: sorted first, gold ring, bigger pin.
import type { PlaceType } from "./types";

export type Amenity = "food" | "stay" | "dogs" | "music";

export type Spot = {
  type: PlaceType;
  name: string;
  where: string;
  hook: string; // one line on the card
  blurb: string; // shown under "Details"
  location: [number, number]; // [lat, lng]
  photo: string; // photo slot in src/data/photos.ts
  amenities?: Amenity[];
  sample?: boolean;
  featured?: boolean;
  website?: string;
};

export const SENECA_SPOTS: Spot[] = [
  { type: "winery", name: "[Featured winery]", where: "West shore", featured: true, sample: true, location: [42.8, -76.955], photo: "glasses-vineyard-view", amenities: ["food", "dogs", "music"], hook: "[Sunset views and dry Riesling.]", blurb: "[A few lines on why it's worth the stop: the view, the wine, the people.]" },
  { type: "brewery", name: "[Featured brewery]", where: "East shore", featured: true, sample: true, location: [42.6, -76.87], photo: "spot-harvest", amenities: ["food", "dogs", "music"], hook: "[Lake-view taproom, live music Fridays.]", blurb: "[Farmhouse ales, food trucks and a big lawn that runs toward the water.]" },
  { type: "downtown", name: "Downtown Geneva", where: "North end", location: [42.8687, -76.9777], photo: "vineyard-road-lake-sunset", amenities: ["food", "stay"], hook: "A lakefront downtown made for a long lunch.", blurb: "Restaurants, shops, a lakefront park and the historic Smith Opera House, right at the north tip of the lake." },
  { type: "hike", name: "Seneca Lake State Park", where: "Geneva", location: [42.8735, -76.95], photo: "spot-lake", amenities: ["dogs"], hook: "Picnics and a marina at the north tip.", blurb: "A lakeside park with a marina, big picnic lawns and a summer sprayground for the kids." },
  { type: "haunted", name: "[Haunted inn]", where: "Geneva", sample: true, location: [42.855, -76.985], photo: "red-wine-firepit", amenities: ["food", "stay"], hook: "[A stone inn with a ghost story or two.]", blurb: "[Book the turret room if you dare.]" },
  { type: "cidery", name: "[Cidery name]", where: "West shore", sample: true, location: [42.75, -76.955], photo: "spot-harvest", amenities: ["dogs"], hook: "[Hard cider poured in an old barn.]", blurb: "[Cider from local orchards and a porch with a lake view.]" },
  { type: "hike", name: "Sampson State Park", where: "East shore", location: [42.7253, -76.9064], photo: "spot-forest", amenities: ["stay", "dogs"], hook: "Beach, campsites and a marina.", blurb: "A big lakeside park with a beach, campsites and a marina, on the grounds of a former WWII naval training station." },
  { type: "winery", name: "[Winery name]", where: "East shore", sample: true, location: [42.66, -76.885], photo: "white-wine-table", amenities: ["food"], hook: "[Sunset deck and a cheese plate.]", blurb: "[One line on why it's worth the stop.]" },
  { type: "brewery", name: "[Brewery name]", where: "Dresden", sample: true, location: [42.683, -76.957], photo: "glasses-nature", amenities: ["food", "dogs"], hook: "[Farm brewery with a beer garden.]", blurb: "[Food trucks on weekends.]" },
  { type: "winery", name: "[Winery name]", where: "West shore", sample: true, location: [42.6, -76.94], photo: "glass-on-post", hook: "[Family-run, old vines.]", blurb: "[The kind of tasting where you meet the winemaker.]" },
  { type: "hike", name: "Lodi Point State Marine Park", where: "Lodi", location: [42.613, -76.875], photo: "spot-lake", hook: "A quiet spot by the water.", blurb: "A tiny park on the east shore with a boat launch and a picnic spot right on the lake." },
  { type: "distillery", name: "[Distillery name]", where: "West shore", sample: true, location: [42.53, -76.93], photo: "spot-harvest", hook: "[Small-batch gin and grape brandy.]", blurb: "[Spirits made from local grapes and grain.]" },
  { type: "winery", name: "[Winery name]", where: "East shore", sample: true, location: [42.52, -76.862], photo: "white-wine-sunny", amenities: ["music"], hook: "[Sparkling wine on the porch.]", blurb: "[Vineyard rows run right down to the lake.]" },
  { type: "hike", name: "Finger Lakes National Forest", where: "Hector", location: [42.5, -76.79], photo: "spot-forest", amenities: ["dogs", "stay"], hook: "New York's only national forest.", blurb: "More than 30 miles of trails through pastures and woods, with blueberry picking in summer." },
  { type: "pub", name: "[Pub name]", where: "Hector", sample: true, location: [42.5, -76.87], photo: "spot-harvest", amenities: ["food"], hook: "[A friendly local with wings and local taps.]", blurb: "[Wood paneling, a jukebox and the best burger on the east shore.]" },
  { type: "winery", name: "[Winery name]", where: "West shore", sample: true, location: [42.46, -76.92], photo: "woman-vineyard", amenities: ["food", "stay"], hook: "[Bold reds from the warm south end.]", blurb: "[One line on why it's worth the stop.]" },
  { type: "hike", name: "Hector Falls", where: "Route 414", location: [42.4086, -76.8656], photo: "spot-forest", hook: "A roadside waterfall on the way to Watkins.", blurb: "A waterfall that tumbles down toward the lake just north of Watkins Glen. Easy to see from the road." },
  { type: "hike", name: "Watkins Glen State Park", where: "Watkins Glen", location: [42.3755, -76.8907], photo: "spot-forest", amenities: ["stay"], hook: "A stone gorge with 19 waterfalls.", blurb: "The Gorge Trail winds past 19 waterfalls. Go early on summer weekends." },
  { type: "downtown", name: "Watkins Glen", where: "South end", location: [42.3806, -76.8733], photo: "watkins-glen-marina-dusk", amenities: ["food", "stay"], hook: "Harbor town at the south tip.", blurb: "A marina, lakeside dining and the famous racetrack nearby. A great home base for the south end of the lake." },
  { type: "coffee", name: "[Coffee shop]", where: "Watkins Glen", sample: true, location: [42.377, -76.869], photo: "spot-harvest", hook: "[Lattes before the gorge hike.]", blurb: "[Pastries and a window seat.]" },
];

// One color per kind of place, tuned to the site palette.
export const SPOT_COLORS: Record<PlaceType, string> = {
  winery: "#1b4b6b",
  cidery: "#b4493a",
  brewery: "#9a6b12",
  distillery: "#6a4a86",
  pub: "#1f7f78",
  coffee: "#7a5230",
  downtown: "#1f1a17",
  hike: "#3f6b45",
  haunted: "#4b4453",
};

export const SPOT_LABELS: Record<PlaceType, string> = {
  winery: "Wineries",
  downtown: "Towns",
  hike: "Parks + hikes",
  brewery: "Breweries",
  distillery: "Distilleries",
  cidery: "Cideries",
  pub: "Pubs",
  coffee: "Coffee",
  haunted: "Haunted",
};

export const AMENITY_LABELS: Record<Amenity, string> = {
  food: "Food",
  stay: "Places to stay",
  dogs: "Dog friendly",
  music: "Live music",
};
