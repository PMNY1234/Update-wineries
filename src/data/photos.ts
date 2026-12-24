// Photo slots. Put a photo in /public/images and set its path here; until then
// each slot shows an illustrated landscape in its palette. Record the
// photographer and license for every photo in /public/images/CREDITS.md.
import type { SceneName } from "@/components/Scene";

export type PhotoSlot = { src?: string; alt: string; palette: Palette; scene?: SceneName; position?: string; credit?: Credit }; // scene = illustration used until src is set; position = CSS object-position for cropping
// Attribution for openly licensed photos (e.g. Creative Commons). Shown next to the photo.
export type Credit = { author: string; source: string; sourceHref: string; license: string; licenseHref: string; changes?: string }; // changes = edits we made, which CC licenses ask us to state
export type Palette = "dusk" | "harvest" | "lake" | "frost" | "forest" | "ember";

export const PHOTOS: Record<string, PhotoSlot> = {
  hero: { src: "/images/hero-sunset.jpg", alt: "A glass of rose raised toward a sunset sky over rolling hills", palette: "dusk" },
  "hero-glasses": { src: "/images/hero-glasses.jpg", alt: "Two glasses of white wine on a post in front of vineyard rows and a winery", palette: "dusk" },
  "hero-lake": { src: "/images/hero-lake.jpg", alt: "Vineyard rows running down to a lake", palette: "dusk" },
  "finger-lakes": { src: "/images/finger-lakes-hero-golden.jpg", alt: "Boats docked at the Seneca Lake marina in Watkins Glen at sunset", palette: "lake", position: "center 45%" },
  "white-wine-sunset": { src: "/images/finger-lakes-hero.jpg", alt: "A glass of white wine glowing against a sunset", palette: "dusk", position: "center 22%" },
  "hudson-valley": {
    src: "/images/regions/hudson-river.jpg",
    alt: "The Hudson River and Storm King Mountain seen from Sugarloaf Mountain in Dutchess County",
    palette: "harvest",
    position: "center 35%",
    credit: {
      author: "Juliancolton",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain_Dutchess_County_in_summer_5.jpg",
      license: "CC BY-SA 4.0",
      licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  "lake-erie": {
    src: "/images/regions/lake-erie.jpg",
    alt: "Grapevines under a blue sky in Westfield, in Lake Erie grape country",
    palette: "lake",
    position: "center 90%",
    credit: {
      author: "Nyttend",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Westfield_vineyards_in_October.jpg",
      license: "Public domain",
      licenseHref: "https://creativecommons.org/publicdomain/mark/1.0/",
      changes: "cropped",
    },
  },
  niagara: {
    src: "/images/regions/niagara.jpg",
    alt: "The Niagara River running through the Niagara Gorge, seen from Whirlpool State Park",
    palette: "forest",
    position: "center 80%",
    credit: {
      author: "Andre Carrotflower",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Niagara_Gorge_as_seen_from_Whirlpool_State_Park,_Niagara_Falls,_New_York_-_20220409.jpg",
      license: "CC BY-SA 4.0",
      licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
      changes: "cropped",
    },
  },
  "thousand-islands": {
    src: "/images/regions/thousand-islands.jpg",
    alt: "Boldt Castle on Heart Island in the St. Lawrence River, seen from the air",
    palette: "lake",
    position: "center 85%",
    credit: {
      author: "Teresa Mitchell",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:BoldtCastle_aerial.jpg",
      license: "Public domain",
      licenseHref: "https://creativecommons.org/publicdomain/mark/1.0/",
      changes: "cropped",
    },
  },
  "champlain-valley": {
    src: "/images/regions/champlain-valley.jpg",
    alt: "The village of Essex on Lake Champlain, with the Adirondacks behind it",
    palette: "frost",
    position: "center 60%",
    credit: {
      author: "Robert Justin Close",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Essex_New_York.jpg",
      license: "CC BY-SA 4.0",
      licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  "mohawk-valley": {
    src: "/images/regions/mohawk-valley.jpg",
    alt: "Sunrise over Otsego Lake near Cooperstown",
    palette: "forest",
    position: "center 60%",
    credit: {
      author: "Bruce Tuten",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Sunrise_at_New_York.jpg",
      license: "CC BY 2.0",
      licenseHref: "https://creativecommons.org/licenses/by/2.0/",
    },
  },
  "upper-hudson": {
    src: "/images/regions/upper-hudson.jpg",
    alt: "Rolling farmland with a red barn in Greenwich, Washington County",
    palette: "harvest",
    position: "center 75%",
    credit: {
      author: "Matt H. Wade (UpstateNYer)",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Washington_County_Farm.jpg",
      license: "CC BY-SA 3.0",
      licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
  "ember-hills": { alt: "Hills at dusk", palette: "ember" },
  // Illustrated stand-ins for spot cards until each place has its own photo
  "spot-forest": { alt: "Illustrated wooded hills", palette: "forest" },
  "spot-lake": { alt: "Illustrated lake view", palette: "lake" },
  "spot-harvest": { alt: "Illustrated golden hills", palette: "harvest" },
  // "Explore by what you love" tiles still waiting for a photo. Set src and the photo replaces the illustration.
  "love-cider": { alt: "Illustrated apple orchard", palette: "harvest", scene: "orchard" },
  "love-beer": { alt: "Illustrated pub bar with three pints", palette: "ember", scene: "pub" },
  "love-downtowns": { alt: "Illustrated small-town main street at dusk", palette: "dusk", scene: "downtown" },
  "love-haunted": { alt: "Illustrated haunted mansion under a full moon", palette: "dusk", scene: "haunted" },
  // Lifestyle library (from Envato; see CREDITS.md for license status)
  "glass-on-post": { src: "/images/library/glass-on-post.jpg", alt: "A glass of white wine on a post beside the vines", palette: "forest" },
  "glass-sunset-hills": { src: "/images/library/glass-sunset-hills.jpg", alt: "A glass of rose raised against a sunset over the hills", palette: "dusk" },
  "glasses-nature": { src: "/images/library/glasses-nature.jpg", alt: "Glasses of red and white wine on an outdoor table", palette: "harvest" },
  "glasses-vineyard-view": { src: "/images/library/glasses-vineyard-view.jpg", alt: "Two glasses of white wine in front of a vineyard", palette: "forest" },
  "white-wine-table": { src: "/images/library/white-wine-table.jpg", alt: "A glass of white wine on a patio table", palette: "harvest" },
  "woman-vineyard": { src: "/images/library/woman-vineyard.jpg", alt: "A woman holding a glass of rose in a vineyard", palette: "harvest" },
  "white-wine-sunny": { src: "/images/library/white-wine-sunny.jpg", alt: "A glass of white wine raised outdoors on a sunny day", palette: "harvest" },
  "red-wine-firepit": { src: "/images/library/red-wine-firepit.jpg", alt: "A glass of red wine beside a glowing fire pit", palette: "ember" },
  // Wikimedia Commons, CC BY-SA 3.0: attribution required wherever it's shown
  "canadice-fall": {
    src: "/images/canadice-lake-fall.jpg",
    alt: "Canadice Lake in the Finger Lakes, surrounded by fall foliage",
    palette: "harvest",
    credit: {
      author: "VisitFingerLakes",
      source: "Wikimedia Commons",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Canadice_Lake_in_the_Finger_Lakes.jpg",
      license: "CC BY-SA 3.0",
      licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
  "vineyard-road-lake-sunset": { src: "/images/library/vineyard-road-lake-sunset.jpg", alt: "A winding road through vineyards above a lake at sunset", palette: "dusk" },
  "watkins-glen-marina-dusk": { src: "/images/library/watkins-glen-marina-dusk.jpg", alt: "Boats docked at the Seneca Lake marina in Watkins Glen at dusk", palette: "lake" },
};
