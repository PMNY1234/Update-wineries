import type { Metadata } from "next";
import MapExplorer from "@/components/MapExplorer";

export const metadata: Metadata = { title: "Map of upstate New York wineries and more" };

export default function MapPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">The map</h1>
      <MapExplorer />
    </div>
  );
}
