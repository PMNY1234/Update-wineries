"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from "react-leaflet";
import { useEffect } from "react";
import { SPOT_COLORS, type Spot } from "@/data/senecaMap";

// Pans to the picked spot so the map follows the cards.
function Follow({ spot }: { spot?: Spot }) {
  const map = useMap();
  useEffect(() => {
    if (spot) map.panTo(spot.location, { animate: true });
  }, [spot, map]);
  return null;
}

type Props = { spots: Spot[]; picked?: number; onPick: (i: number) => void; ids: number[] };

export default function SpotsMap({ spots, picked, onPick, ids }: Props) {
  return (
    <MapContainer center={[42.62, -76.9]} zoom={10} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Follow spot={picked !== undefined ? spots[ids.indexOf(picked)] : undefined} />
      {spots.map((s, k) => {
        const i = ids[k];
        const on = picked === i;
        return (
          <CircleMarker
            key={`${i}-${on}`}
            center={s.location}
            radius={on ? 13 : s.featured ? 10 : 8}
            pathOptions={{ color: s.featured ? "#c4933a" : "#ffffff", weight: s.featured || on ? 3 : 2, fillColor: SPOT_COLORS[s.type], fillOpacity: 1 }}
            eventHandlers={{ click: () => onPick(i) }}
          >
            <Tooltip direction="top" offset={[0, -8]} permanent={on}>
              {s.name}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
