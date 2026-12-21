"use client";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Clock, LayoutGrid, LocateFixed, Scissors, Search, Sparkles, Star, X } from "lucide-react";
import { salons as allSalons, matchesQuery, typeLabels, type SalonType } from "@/lib/salons";
import { cn } from "@/lib/utils";

const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => (
    <div className="flex size-full items-center justify-center bg-surface-2">
      <div className="flex items-center gap-2 text-sm text-muted">
        <span className="size-2 animate-pulse rounded-full bg-brand-500" />
        Xəritə yüklənir…
      </div>
    </div>
  ),
});

const filters: { value: SalonType | "all"; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: "all", label: "Hamısı", icon: LayoutGrid },
  { value: "barber", label: "Bərbər", icon: Scissors },
  { value: "beauty", label: "Gözəllik", icon: Sparkles },
];

export function SalonExplorer({
  initialQuery = "",
  initialType = "all",
  fullHeight = false,
}: {
  initialQuery?: string;
  initialType?: SalonType | "all";
  fullHeight?: boolean;
}) {
  const [type, setType] = useState<SalonType | "all">(initialType);
  const [query, setQuery] = useState(initialQuery);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const filtered = useMemo(
    () => allSalons.filter((s) => (type === "all" || s.type === type) && matchesQuery(s, query)),
    [type, query],
  );

  function select(id: string) {
    setSelectedId(id);
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-id="${id}"]`);
    if (list && item) {
      list.scrollTo({ top: item.offsetTop - list.offsetTop - 8, behavior: "smooth" });
    }
  }

  function locate() {
    setGeoError(null);
    if (!("geolocation" in navigator)) {
      setGeoError("Brauzeriniz məkan xidmətini dəstəkləmir.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserPos([pos.coords.latitude, pos.coords.longitude]),
      () => setGeoError("Məkanınızı müəyyən etmək mümkün olmadı."),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }

  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[380px_1fr]",
        fullHeight ? "lg:h-[calc(100dvh-7rem)]" : "lg:h-[620px]",
      )}
    >
      <div className="order-2 flex min-h-0 flex-col border-line lg:order-1 lg:border-r">
        <div className="flex flex-col gap-3 border-b border-line p-4">
          <div className="flex items-center gap-2 rounded-2xl border border-line bg-bg px-3 focus-within:border-line-strong">
            <Search className="size-4 shrink-0 text-muted" />
            <label htmlFor="map-q" className="sr-only">
              Salon, xidmət və ya rayon axtar
            </label>
            <input
              id="map-q"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedId(null);
              }}
              placeholder="Salon, xidmət və ya rayon"
              className="h-11 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="rounded-full p-1 text-muted hover:bg-surface-2 hover:text-fg"
                aria-label="Axtarışı təmizlə"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1" role="radiogroup" aria-label="Məkan növü">
              {filters.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={type === value}
                  onClick={() => {
                    setType(value);
                    setSelectedId(null);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    type === value
                      ? "bg-ink-900 text-white dark:bg-brand-400 dark:text-ink-950"
                      : "bg-surface-2 text-muted hover:text-fg",
                  )}
                >
                  <Icon className="size-3.5" />
                  {label}
                </button>
              ))}
            </div>
            <span className="text-xs text-muted" aria-live="polite">
              {filtered.length} məkan
            </span>
          </div>
        </div>

        <ul
          ref={listRef}
          className={cn(
            "relative flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3",
            fullHeight ? "max-h-[60vh] lg:max-h-none" : "max-h-[420px] lg:max-h-none",
          )}
        >
          {filtered.length === 0 && (
            <li className="flex flex-col items-center gap-2 px-6 py-16 text-center">
              <Search className="size-6 text-muted" />
              <p className="text-sm font-medium text-fg">Heç nə tapılmadı</p>
              <p className="text-xs text-muted">Başqa açar söz yoxlayın və ya filtri dəyişin.</p>
            </li>
          )}
          {filtered.map((s) => {
            const active = s.id === selectedId;
            return (
              <li key={s.id} data-id={s.id}>
                <button
                  type="button"
                  onClick={() => select(s.id)}
                  aria-pressed={active}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition-colors",
                    active
                      ? "border-brand-300 bg-brand-50 dark:border-brand-700 dark:bg-brand-950/40"
                      : "border-transparent hover:border-line hover:bg-bg",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl",
                      s.type === "barber" ? "bg-ink-900 text-brand-300" : "bg-rose-500/12 text-rose-500",
                    )}
                  >
                    {s.type === "barber" ? <Scissors className="size-5" /> : <Sparkles className="size-5" />}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-fg">{s.name}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-fg">
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        {s.rating.toFixed(1)}
                      </span>
                    </span>
                    <span className="truncate text-xs text-muted">
                      {typeLabels[s.type]} · {s.district} · {s.priceFrom} ₼-dan
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <Clock className="size-3.5" />
                      {s.nextSlot}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative order-1 h-[380px] lg:order-2 lg:h-auto">
        <LeafletMap salons={filtered} selectedId={selectedId} onSelect={select} userPos={userPos} />
        <div className="pointer-events-none absolute top-4 right-4 z-[500] flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={locate}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-fg shadow-lg transition-colors hover:bg-surface-2"
          >
            <LocateFixed className="size-4 text-sky-500" />
            Yaxınlığımda
          </button>
          {geoError && (
            <p className="pointer-events-auto rounded-xl border border-line bg-surface px-3 py-2 text-xs text-muted shadow-lg">
              {geoError}
            </p>
          )}
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 z-[500] hidden items-center gap-3 rounded-full border border-line bg-surface/90 px-3.5 py-2 text-xs text-fg shadow-lg backdrop-blur sm:flex">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-ink-900 ring-2 ring-brand-300 dark:ring-brand-500" />
            Bərbərxana
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-rose-500" />
            Gözəllik salonu
          </span>
        </div>
      </div>
    </div>
  );
}
