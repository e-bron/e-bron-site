"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useRef } from "react";
import L from "leaflet";
import { Marker, Popup, useMap } from "react-leaflet";
import { MapContainer } from "./map-container";
import Link from "next/link";
import { BaseTiles } from "./base-tiles";
import { Clock, Star } from "lucide-react";
import { BAKU_CENTER, typeLabels, type Salon } from "@/lib/salons";

const SCISSORS =
  '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>';
const SPARKLES =
  '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>';

function pinIcon(salon: Salon, active: boolean) {
  const size = active ? 44 : 34;
  const color =
    salon.type === "barber"
      ? active
        ? "bg-brand-500 text-white"
        : "bg-ink-900 text-brand-300"
      : active
        ? "bg-rose-500 text-white"
        : "bg-rose-500/90 text-white";
  const html = `
    <div class="relative flex items-center justify-center rounded-full border-[3px] border-white shadow-[0_8px_20px_-6px_rgb(0_0_0/0.5)] transition-transform ${color}" style="width:${size}px;height:${size}px">
      <svg xmlns="http://www.w3.org/2000/svg" width="${active ? 20 : 15}" height="${active ? 20 : 15}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${salon.type === "barber" ? SCISSORS : SPARKLES}</svg>
      ${active ? '<span class="absolute -inset-2 -z-10 animate-ping rounded-full bg-brand-400/40"></span>' : ""}
    </div>`;
  return L.divIcon({
    html,
    className: "ebron-marker",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
  });
}

const userIcon = L.divIcon({
  html: '<div class="relative size-5 rounded-full border-[3px] border-white bg-sky-500 shadow-lg"><span class="absolute -inset-3 -z-10 animate-ping rounded-full bg-sky-400/40"></span></div>',
  className: "ebron-marker",
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

export type LeafletMapProps = {
  salons: Salon[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  userPos: [number, number] | null;
};

export default function LeafletMap({ salons, selectedId, onSelect, userPos }: LeafletMapProps) {
  const markerRefs = useRef(new Map<string, L.Marker>());

  return (
    <MapContainer
      center={BAKU_CENTER}
      zoom={12}
      scrollWheelZoom={false}
      className="size-full"
      attributionControl
    >
      <BaseTiles />
      <FitToSalons salons={salons} />
      <FlyToSelected salons={salons} selectedId={selectedId} markerRefs={markerRefs} />
      <FlyToUser userPos={userPos} />

      {salons.map((s) => (
        <Marker
          key={s.id}
          position={s.coords}
          icon={pinIcon(s, s.id === selectedId)}
          zIndexOffset={s.id === selectedId ? 1000 : 0}
          eventHandlers={{ click: () => onSelect(s.id) }}
          ref={(m) => {
            if (m) markerRefs.current.set(s.id, m);
            else markerRefs.current.delete(s.id);
          }}
        >
          <Popup closeButton={false} minWidth={230}>
            <SalonPopup salon={s} />
          </Popup>
        </Marker>
      ))}

      {userPos && <Marker position={userPos} icon={userIcon} />}
    </MapContainer>
  );
}

function SalonPopup({ salon }: { salon: Salon }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11px] font-medium tracking-wide text-muted uppercase">{typeLabels[salon.type]}</span>
      <p className="font-display text-[15px] leading-tight font-semibold text-fg">{salon.name}</p>
      <p className="text-xs text-muted">
        {salon.address}, {salon.district}
      </p>
      <div className="flex items-center gap-3 text-xs text-fg">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          {salon.rating.toFixed(1)}
          <span className="font-normal text-muted">({salon.reviews})</span>
        </span>
        <span className="text-muted">{salon.priceFrom} ₼-dan</span>
      </div>
      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <Clock className="size-3.5" />
        {salon.nextSlot}
      </p>
      <Link
        href="/#tetbiq"
        className="mt-1 rounded-full bg-ink-900 py-2 text-center text-xs font-semibold !text-white dark:bg-brand-400 dark:!text-ink-950"
      >
        Növbə götür
      </Link>
    </div>
  );
}

function FitToSalons({ salons }: { salons: Salon[] }) {
  const map = useMap();
  const key = salons.map((s) => s.id).join(",");
  const bounds = useMemo(
    () => (salons.length ? L.latLngBounds(salons.map((s) => s.coords)) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  useEffect(() => {
    if (bounds) map.flyToBounds(bounds, { padding: [48, 48], maxZoom: 15, duration: 0.8 });
  }, [bounds, map]);
  return null;
}

function FlyToSelected({
  salons,
  selectedId,
  markerRefs,
}: {
  salons: Salon[];
  selectedId: string | null;
  markerRefs: React.RefObject<Map<string, L.Marker>>;
}) {
  const map = useMap();
  useEffect(() => {
    if (!selectedId) return;
    const salon = salons.find((s) => s.id === selectedId);
    if (!salon) return;
    const zoom = Math.max(map.getZoom(), 15);
    // Popup üçün yer saxlamaq: markeri mərkəzdən aşağı yerləşdiririk.
    const target = map.unproject(map.project(salon.coords, zoom).subtract([0, 110]), zoom);
    map.flyTo(target, zoom, { duration: 0.8 });
    const open = () => markerRefs.current.get(selectedId)?.openPopup();
    map.once("moveend", open);
    return () => {
      map.off("moveend", open);
    };
  }, [selectedId, salons, map, markerRefs]);
  return null;
}

function FlyToUser({ userPos }: { userPos: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (userPos) map.flyTo(userPos, 14, { duration: 0.8 });
  }, [userPos, map]);
  return null;
}
