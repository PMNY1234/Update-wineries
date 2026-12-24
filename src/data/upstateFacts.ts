// The "Upstate is..." facts on the homepage. Every fact needs a source we
// checked; the sources are listed under the block on the page. Prefer numbers
// that won't go stale, and re-check the "+" counts once a year.
export type FactArt = "grapes" | "lakes" | "falls" | "ghost" | "peaks" | "bottle" | "islands" | "apple";
export type UpstateFact = {
  art: FactArt;
  big: string; // the number, set large
  script: string; // the hand-lettered line under it
  note: string; // one plain line that makes the fact stand on its own when shared
  tone: string; // Tailwind background + text colors
  wide?: boolean;
  source: { label: string; href: string };
};

// Facts last checked 2026-12-24.
export const UPSTATE_FACTS: UpstateFact[] = [
  {
    art: "grapes",
    big: "140+",
    script: "wineries on the Finger Lakes",
    note: "And that's just one of our eight regions.",
    tone: "bg-lake text-white",
    wide: true,
    source: {
      label: "Finger Lakes wineries: New York State Governor's Office, 2025",
      href: "https://www.governor.ny.gov/news/cheers-new-york-state-governor-hochul-congratulates-finger-lakes-wine-region-named-2025",
    },
  },
  {
    art: "falls",
    big: "215 ft",
    script: "of waterfall",
    note: "Taughannock Falls drops farther than Niagara.",
    tone: "bg-[#35707f] text-white",
    source: { label: "Taughannock Falls: America's State Parks", href: "https://www.americasstateparks.org/state-park/taughannock-falls/" },
  },
  {
    art: "ghost",
    big: "90+",
    script: "haunted places",
    note: "All on New York's Haunted History Trail. Sleep well.",
    tone: "bg-ink text-white",
    source: { label: "Haunted places: Haunted History Trail of New York State", href: "https://hauntedhistorytrail.com/about" },
  },
  {
    art: "bottle",
    big: "1839",
    script: "a very good year",
    note: "First vintage at Brotherhood, America's oldest winery, in Washingtonville.",
    tone: "bg-[#ecd9b0] text-lake-dark",
    source: {
      label: "Brotherhood Winery: News 12 Hudson Valley",
      href: "https://hudsonvalley.news12.com/brotherhood-winery-values-memories-made-as-the-countrys-oldest-continually-operating-winery",
    },
  },
  {
    art: "islands",
    big: "1,864",
    script: "Thousand Islands",
    note: "Somebody rounded down. We share them with Canada.",
    tone: "bg-[#cfe0e6] text-[#1d4058]",
    source: { label: "Thousand Islands count: Wikipedia, citing 1000 Islands tourism", href: "https://en.wikipedia.org/wiki/Thousand_Islands" },
  },
  {
    art: "peaks",
    big: "3,000+",
    script: "Adirondack lakes",
    note: "In a park bigger than Yellowstone, Everglades, Glacier and Grand Canyon combined.",
    tone: "bg-vine text-white",
    wide: true,
    source: { label: "Adirondack Park: Adirondack Park Agency", href: "https://apa.ny.gov/about/park.html" },
  },
  {
    art: "lakes",
    big: "11",
    script: "fingers",
    note: "Every one of them a lake, and every one carved by glaciers.",
    tone: "bg-[#dbe3d3] text-vine",
    source: {
      label: "Eleven glacial lakes: New York State Governor's Office, 2025",
      href: "https://www.governor.ny.gov/news/cheers-new-york-state-governor-hochul-congratulates-finger-lakes-wine-region-named-2025",
    },
  },
  {
    art: "apple",
    big: "No. 1",
    script: "in cideries",
    note: "New York has more of them than any other state.",
    tone: "bg-gold text-ink",
    source: {
      label: "Cideries: New York State Governor's Office, 2026",
      href: "https://www.governor.ny.gov/news/fall-starts-new-yorks-cider-country-governor-hochul-and-new-york-cider-association-launch-ny",
    },
  },
];
