"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { MapContainer as LeafletMapContainer } from "react-leaflet";

/**
 * react-leaflet's MapContainer removes the Leaflet map when its effects are
 * cleaned up, but keeps the removed instance. Next.js hides pages in a React
 * <Activity> on navigation, so on Back the children re-attach to a removed map
 * and crash ("reading 'appendChild'"). A fresh key after every cleanup makes
 * React build a new map instead.
 */
export function MapContainer(props: ComponentProps<typeof LeafletMapContainer>) {
  const [generation, setGeneration] = useState(0);

  useEffect(() => () => setGeneration((g) => g + 1), []);

  return <LeafletMapContainer key={generation} {...props} />;
}
