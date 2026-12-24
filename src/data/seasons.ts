import type { Season } from "@/components/SeasonStrip";

// Homepage seasons, for upstate as a whole. Each region page has its own set
// in regionContent.ts.
export const UPSTATE_SEASONS: Season[] = [
  { season: "Spring", blurb: "Buds on the vines, waterfalls at full roar, and a stool at the bar with your name on it.", photo: "white-wine-table", position: "82% center" },
  { season: "Summer", blurb: "Lake days that turn into patio nights. Nobody is checking the time.", photo: "vineyard-road-lake-sunset" },
  { season: "Fall", blurb: "Harvest, cider and hillsides on fire with color. This is our Super Bowl.", photo: "canadice-fall", position: "6% center" },
  { season: "Winter", blurb: "Snow on the vines, ice wine in the glass, and a good seat by the fire.", photo: "red-wine-firepit", position: "22% center" },
];
