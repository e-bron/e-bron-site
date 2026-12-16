"use client";

import { TileLayer } from "react-leaflet";
import { useTheme } from "next-themes";

const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas";

// Production üçün ArcGIS hesabı/açarı ilə istifadə edin və ya öz tile provayderinizi qoşun.
export function BaseTiles() {
  const { resolvedTheme } = useTheme();
  const tone = resolvedTheme === "dark" ? "Dark" : "Light";
  return (
    <>
      <TileLayer
        key={`${tone}-base`}
        url={`${ESRI}/World_${tone}_Gray_Base/MapServer/tile/{z}/{y}/{x}`}
        attribution="Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap"
        maxNativeZoom={16}
        maxZoom={19}
      />
      <TileLayer
        key={`${tone}-ref`}
        url={`${ESRI}/World_${tone}_Gray_Reference/MapServer/tile/{z}/{y}/{x}`}
        maxNativeZoom={16}
        maxZoom={19}
      />
    </>
  );
}
