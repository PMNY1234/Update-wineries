# Upstate NY wineries site

A "love of" site for upstate New York wineries and the region around them:
breweries, distilleries, pubs, coffee shops, downtowns, hikes, haunted getaways and more.

## What's here (starter)

- **Homepage** (`src/app/page.tsx`): hero with search, Pick a region (List / Map toggle), "Upstate is..." facts, "Bragging rights" awards, featured stories, trending lists, Explore by what you love, seasons, events, newsletter.
- **Region pages** (`/regions/<slug>`): a map and place cards, one static page per region for SEO.
- **Full map** (`/map`): toggles for every place type; wineries on by default.
- **Data model** (`src/data/`): `Region`, `Place` and place types. Each place records its `source` (`ai`, `owner` or `sample`) so AI-filled listings can later be claimed by businesses.
- **Sitemap** at `/sitemap.xml`.

All places are SAMPLE data until the AI data pipeline is built. Copy in [BRACKETS] is a placeholder.

## Run it

```bash
npm install
npm run dev   # http://localhost:3000
```

Built with Next.js, Tailwind CSS, and Leaflet with OpenStreetMap tiles.

## Photos

Every image spot is a named slot in `src/data/photos.ts` (hero, plus one per region).
Until a photo is added, each slot shows an illustrated landscape. To add one:
put the file in `public/images/`, set its `src` in `photos.ts` (for example `"/images/finger-lakes.jpg"`),
and record the credit in `public/images/CREDITS.md`.
