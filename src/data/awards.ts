// "Bragging rights" strip on the homepage. Keep it to about five of the best;
// a long list reads like a trophy case. Check every award against its source.
export type Award = { year: string; winner: string; award: string; by: string; href: string };

// Awards last checked 2026-12-24.
export const AWARDS: Award[] = [
  {
    year: "2025",
    winner: "The Finger Lakes",
    award: "American Wine Region of the Year",
    by: "Wine Enthusiast",
    href: "https://www.governor.ny.gov/news/cheers-new-york-state-governor-hochul-congratulates-finger-lakes-wine-region-named-2025",
  },
  {
    year: "2025",
    winner: "Ravines Wine Cellars",
    award: "2022 Dry Riesling, Top 100 Wines of the year",
    by: "Wine Spectator",
    href: "https://www.fingerlakes1.com/2025/11/19/finger-lakes-wine-lands-spot-on-wine-spectators-top-100/",
  },
  {
    year: "2026",
    winner: "Weis Vineyards",
    award: "Winery of the Year, three years running",
    by: "New York Wine Classic",
    href: "https://governor.ny.gov/news/governor-hochul-announces-winners-2026-new-york-wine-classic",
  },
  {
    year: "2026",
    winner: "Milea Family Wines",
    award: "Best Sparkling, from the Hudson Valley",
    by: "New York Wine Classic",
    href: "https://governor.ny.gov/news/governor-hochul-announces-winners-2026-new-york-wine-classic",
  },
  {
    year: "2023",
    winner: "Dr. Konstantin Frank",
    award: "Top 100 Winery, after 2016 and 2019",
    by: "Wine & Spirits",
    href: "https://newyorkwines.org/?p=14937",
  },
];
