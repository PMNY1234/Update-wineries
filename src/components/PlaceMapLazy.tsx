"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when imported, so the map renders only in the browser.
const PlaceMapLazy = dynamic(() => import("./PlaceMap"), {
  ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-xl bg-stone-200" />,
});

export default PlaceMapLazy;
