import type { Metadata } from "next";
import MapExplorer from "@/components/MapExplorer";

export const metadata: Metadata = { title: "Map of upstate New York wineries and more" };

export default function MapPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-16">
      <p className="eyebrow text-gold-dark">Every place, one map</p>
      <h1 className="mt-2 mb-8 font-display text-5xl font-semibold">The map</h1>
      <MapExplorer />
    </div>
  );
}
