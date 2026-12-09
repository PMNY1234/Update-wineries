"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import type { Place, Region } from "@/data/types";
import { PLACE_TYPES } from "@/data/types";

const UPSTATE_CENTER: [number, number] = [42.9, -75.8];

function FlyTo({ region }: { region?: Region }) {
  const map = useMap();
  useEffect(() => {
    if (region) map.flyTo(region.center, region.zoom, { duration: 0.8 });
    else map.flyTo(UPSTATE_CENTER, 7, { duration: 0.8 });
  }, [region, map]);
  return null;
}

type Props = {
  places: Place[];
  regions?: Region[];
  focus?: Region;
  onPickRegion?: (slug: string) => void;
  height?: number;
};

export default function PlaceMap({ places, regions = [], focus, onPickRegion, height = 420 }: Props) {
  return (
    <MapContainer
      center={focus?.center ?? UPSTATE_CENTER}
      zoom={focus?.zoom ?? 7}
      scrollWheelZoom={false}
      style={{ height, width: "100%", borderRadius: 12 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyTo region={focus} />
      {regions.map((r) => (
        <CircleMarker
          key={r.slug}
          center={r.center}
          radius={focus?.slug === r.slug ? 18 : 14}
          pathOptions={{ color: "#5c1f2b", fillColor: "#5c1f2b", fillOpacity: focus?.slug === r.slug ? 0.6 : 0.25 }}
          eventHandlers={{ click: () => onPickRegion?.(r.slug) }}
        >
          <Popup>{r.name}</Popup>
        </CircleMarker>
      ))}
      {places.map((p) => (
        <CircleMarker
          key={p.slug}
          center={p.location}
          radius={6}
          pathOptions={{ color: p.type === "winery" ? "#5c1f2b" : "#3b5b7a", fillOpacity: 0.9 }}
        >
          <Popup>
            <strong>{p.name}</strong>
            <br />
            {PLACE_TYPES[p.type]} · {p.town}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
