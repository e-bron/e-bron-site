"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Marker, useMapEvents } from "react-leaflet";
import { MapContainer } from "./map-container";
import { BAKU_CENTER } from "@/lib/salons";
import { BaseTiles } from "./base-tiles";

const pin = L.divIcon({
  html: '<div class="flex size-9 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-brand-500 text-white shadow-lg dark:border-ink-900"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg></div>',
  className: "ebron-marker",
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

function ClickHandler({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({ click: (e) => onPick(e.latlng.lat, e.latlng.lng) });
  return null;
}

export default function LocationPicker({
  value,
  onChange,
}: {
  value: [number, number] | null;
  onChange: (lat: number, lng: number) => void;
}) {
  return (
    <MapContainer center={value ?? BAKU_CENTER} zoom={12} className="size-full" scrollWheelZoom>
      <BaseTiles />
      <ClickHandler onPick={onChange} />
      {value && (
        <Marker
          position={value}
          icon={pin}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const p = (e.target as L.Marker).getLatLng();
              onChange(p.lat, p.lng);
            },
          }}
        />
      )}
    </MapContainer>
  );
}
