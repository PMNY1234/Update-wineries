// Editorial content for region pages. Each region page renders only the
// sections that have content here, so new regions can be filled in over time.
// Keep facts general and verifiable. Named winery picks stay placeholders
// until the AI data pipeline (and later, the wineries themselves) fill them.
import type { FaqItem } from "@/components/Faq";
import type { Season } from "@/components/SeasonStrip";

// A lake trail, in our voice. We link out to the official trail site for details
// (hours, maps, member wineries) so there is nothing here to keep up to date.
export type Trail = { name: string; lake: string; vibe: string; blurb: string; photo?: string; website?: string };
export type Feature = { title: string; kind: string; blurb: string };
// A curated pick: light by design. We link out to the winery's own site
// rather than rebuilding its profile. Photos come from the winery (with
// permission) or a tourism library, so each can carry a credit line.
export type Pick = {
  name: string;
  where: string; // town or lake
  why: string; // one line, in our voice
  photo?: string; // photo slot in src/data/photos.ts
  photoCredit?: string; // e.g. "Photo: Example Winery"
  website?: string;
  sample?: boolean;
};
export type GuideSection = { heading: string; paragraphs: string[] };

export type RegionContent = {
  whyLove: string;
  metaDescription: string;
  intro?: string[]; // short 2-3 paragraph intro under the facts; full guide sits lower
  facts: { label: string; value: string }[];
  trails?: Trail[];
  picks?: Pick[]; // 4 to 6 per region
  beyond?: Feature[];
  seasons?: Season[];
  guideTitle?: string;
  guide?: GuideSection[];
  faq?: FaqItem[];
  download?: { title: string; body: string };
};

const fingerLakes: RegionContent = {
  whyLove: "Eleven glacial lakes, world-class Riesling, and waterfalls between tastings.",
  metaDescription:
    "Your guide to Finger Lakes wine country: the Seneca, Cayuga and Keuka wine trails, signature Riesling, breweries, waterfalls, small towns and the best times to visit.",
  intro: [
    "Steep vineyard slopes, deep blue water and some of the best Riesling in the world. The Finger Lakes are New York's biggest wine region, and readers of USA Today's 10Best voted it the best wine region in the country in 2018 and 2019.",
    "Pick a lake and wander. Seneca has the most wineries, Cayuga had America's first organized wine trail, and Keuka is where the region's Riesling story began. In between are gorges with waterfalls, craft breweries and small towns made for a long lunch.",
  ],
  facts: [
    { label: "Glacial lakes", value: "11" },
    { label: "Signature grape", value: "Riesling" },
    { label: "Best time to go", value: "Harvest season" },
  ],
  trails: [
    {
      name: "Seneca Lake Wine Trail",
      lake: "Seneca",
      vibe: "Big, bold and busy.",
      blurb: "The deepest lake and the most wineries. Come for a lively summer Saturday and stay for the sunset.",
      photo: "hero-glasses",
      website: "https://senecalakewine.com/",
    },
    {
      name: "Cayuga Lake Wine Trail",
      lake: "Cayuga",
      vibe: "The original.",
      blurb: "America's first organized wine trail, with gorges and college-town Ithaca at the south end.",
      photo: "glass-sunset-hills",
      website: "https://www.cayugawinetrail.com/",
    },
    {
      name: "Keuka Lake Wine Trail",
      lake: "Keuka",
      vibe: "Small, sweet and storied.",
      blurb: "The Y-shaped lake where Finger Lakes Riesling got its start. Slow down, you're on Keuka time.",
      photo: "white-wine-sunset",
      website: "https://www.keukawinetrail.com/",
    },
    {
      name: "Canandaigua Lake Wine Trail",
      lake: "Canandaigua",
      vibe: "Easygoing and close to home.",
      blurb: "The nearest lake to Rochester and an easy day trip when you can't get away for the weekend.",
      photo: "woman-vineyard",
      website: "http://canandaiguawinetrail.com/",
    },
  ],
  picks: [
    { name: "[Winery name]", where: "Seneca Lake", why: "[One line on why it's worth the stop.]", photo: "white-wine-sunny", photoCredit: "[Photo credit]", sample: true },
    { name: "[Winery name]", where: "Cayuga Lake", why: "[One line on why it's worth the stop.]", photo: "glass-on-post", photoCredit: "[Photo credit]", sample: true },
    { name: "[Winery name]", where: "Keuka Lake", why: "[One line on why it's worth the stop.]", photo: "glasses-vineyard-view", photoCredit: "[Photo credit]", sample: true },
    { name: "[Brewery name]", where: "Ithaca", why: "[One line on why it's worth the stop.]", photo: "glasses-nature", photoCredit: "[Photo credit]", sample: true },
  ],
  beyond: [
    { title: "Watkins Glen State Park", kind: "Waterfalls", blurb: "A stone gorge trail past 19 waterfalls, a short drive from the Seneca wineries." },
    { title: "Taughannock Falls", kind: "Waterfalls", blurb: "A 215-foot plunge just north of Ithaca, one of the tallest in the Northeast." },
    { title: "Small-town downtowns", kind: "Towns", blurb: "Geneva, Hammondsport, Skaneateles, Penn Yan and Ithaca all make a great home base." },
    { title: "Farm-to-table eats", kind: "Eats", blurb: "Lakeside restaurants, farm stands and cheese makers that pair with the local wine." },
    { title: "Belhurst Castle", kind: "Haunted", blurb: "A stone castle on Seneca Lake that's long been said to be haunted." },
    { title: "Craft beer and spirits", kind: "Breweries + distilleries", blurb: "Breweries, cideries and craft distilleries are mixed in among the vineyards." },
  ],
  seasons: [
    { season: "Spring", blurb: "Quiet tasting rooms, bud break in the vines, waterfalls at full roar.", photo: "white-wine-table", position: "82% center" },
    { season: "Summer", blurb: "Lake days, patio tastings, outdoor concerts and long evenings.", photo: "vineyard-road-lake-sunset" },
    { season: "Fall", blurb: "Harvest, foliage and the busiest, happiest time on the trails.", photo: "canadice-fall", position: "6% center" },
    { season: "Winter", blurb: "Cozy tasting rooms, ice wine and trail events like holiday passports.", photo: "red-wine-firepit", position: "22% center" },
  ],
  guideTitle: "A first-timer's guide to Finger Lakes wine country",
  guide: [
    {
      heading: "Why the Finger Lakes",
      paragraphs: [
        "Upstate New York's Finger Lakes are eleven long, narrow lakes carved by glaciers, stretched side by side across the middle of the state like fingers on a hand. Those lakes are the secret to the wine. Deep water holds heat into the fall and keeps spring frosts at bay, and the steep slopes along the shores drain cold air away from the vines. The result is a cool-climate region that grows bright, crisp, food-friendly wines.",
        "It is also simply a beautiful place to spend time. Vineyards roll down to the water, small towns sit at the ends of the lakes, and state parks with gorges and waterfalls are never far away. In USA Today's 10Best Readers' Choice Awards, readers voted the Finger Lakes the best wine region in the country in both 2018 and 2019.",
      ],
    },
    {
      heading: "The wines to know",
      paragraphs: [
        "Riesling is the region's signature. You will find it in every style, from bone-dry to lusciously sweet, and tasting a dry and a semi-dry side by side is one of the best ways to understand the lakes. Gewürztraminer and Grüner Veltliner show up on plenty of lists too.",
        "For reds, look for Cabernet Franc and Pinot Noir, which suit the cooler climate and tend toward lighter, peppery, fresh styles. Sparkling wine is a growing specialty, and many wineries also pour wines from hybrid grapes, fruit wines and ice wine. Don't be surprised to see cider and mead on the same tasting sheet.",
      ],
    },
    {
      heading: "Picking a trail",
      paragraphs: [
        "Most visitors plan around one lake at a time. Seneca Lake has the largest collection of wineries and works well for a full weekend, with Geneva at the north end and Watkins Glen at the south. Cayuga Lake's trail, started in 1983, was the first organized wine trail in the country, and it pairs nicely with a stay in Ithaca.",
        "Keuka Lake is smaller and more relaxed, with the village of Hammondsport at its southern tip. This is where the modern Finger Lakes wine story took off, when growers in the 1950s and 1960s proved that European grapes like Riesling could thrive here. Canandaigua Lake, the closest to Rochester, has a shorter trail that's easy to fit into a day.",
        "A good rule of thumb is three or four wineries a day. That leaves time for lunch, a walk, and a stop you didn't plan.",
      ],
    },
    {
      heading: "Beyond the tasting room",
      paragraphs: [
        "Some of the best memories here have nothing to do with wine. Watkins Glen State Park's gorge trail climbs past 19 waterfalls, and Taughannock Falls near Ithaca drops 215 feet. Hikers can explore Robert H. Treman and Buttermilk Falls state parks, and paddlers can get out on almost any lake.",
        "Breweries, cideries and craft distilleries are scattered among the vineyards, and the small downtowns are worth an afternoon on their own. Skaneateles is all lakefront charm, Geneva has a lively restaurant scene, Hammondsport's village square feels like a postcard, and Ithaca brings college-town energy with gorges in the middle of town. If you like a good ghost story, Belhurst Castle on Seneca Lake has long been said to be haunted.",
      ],
    },
    {
      heading: "When to go",
      paragraphs: [
        "Summer and early fall are peak season. Harvest runs from roughly September into October, and fall foliage turns the hillsides gold and red, so weekends book up and tasting rooms get busy. If you prefer a quieter visit, try a weekday, late spring, or the stretch between foliage and the holidays.",
        "Winter is underrated. Many tasting rooms stay open, the crowds disappear, and you can often chat with the people who made the wine. Check hours before you go, since some smaller wineries keep shorter schedules in the off season.",
      ],
    },
    {
      heading: "Tips for a great visit",
      paragraphs: [
        "Plan a designated driver, or book a local tour or shuttle so everyone can relax. Many wineries now take reservations, especially for groups and on weekends, so check ahead. Bring a cooler for bottles you buy, and eat a real lunch somewhere along the way.",
        "Most of all, take it slowly. The Finger Lakes reward wandering: an unplanned farm stand, a roadside overlook, a winery with a dog asleep on the porch. That's the part people fall in love with.",
      ],
    },
  ],
  faq: [
    {
      q: "When is the best time to visit Finger Lakes wineries?",
      a: "Summer and early fall are the most popular, with harvest from about September into October and fall foliage in October. For fewer crowds, visit on weekdays, in late spring, or in winter, when many tasting rooms stay open.",
    },
    {
      q: "What wine are the Finger Lakes known for?",
      a: "Riesling is the signature grape, made in styles from dry to sweet. The region is also known for Cabernet Franc, Pinot Noir, Gewürztraminer and sparkling wine.",
    },
    {
      q: "Which lake should I visit first?",
      a: "For a lively first trip with lots of choice, start with Seneca. For something slower and more scenic, try Keuka. Cayuga pairs beautifully with a stay in Ithaca, and Canandaigua is an easy day trip from Rochester.",
    },
    {
      q: "Do I need reservations for wine tastings?",
      a: "It depends on the winery. Many accept walk-ins, but reservations are increasingly common, especially for groups and on weekends in summer and fall. Check each winery's website before you go.",
    },
    {
      q: "How far are the Finger Lakes from New York City?",
      a: "Most of the wine region is roughly a four to five hour drive from New York City. Rochester, Syracuse and Ithaca have the closest airports.",
    },
    {
      q: "Is there anything to do if I don't drink wine?",
      a: "Plenty. Hike the gorges at Watkins Glen and Taughannock Falls, paddle the lakes, explore small-town downtowns, or visit breweries, cideries, distilleries and farm stands.",
    },
  ],
  download: {
    title: "Finger Lakes Wine Trail Checklist",
    body: "A free printable checklist of the Seneca, Cayuga, Keuka and Canandaigua trails, with space for your tasting notes.",
  },
};

export const REGION_CONTENT: Record<string, RegionContent> = {
  "finger-lakes": fingerLakes,
};

export function getRegionContent(slug: string): RegionContent | undefined {
  return REGION_CONTENT[slug];
}
