"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronDown, MapPin, Scissors, Sparkles, Star } from "lucide-react";
import { matchesQuery, salons } from "@/lib/salons";
import { cn } from "@/lib/utils";

type Option = { value: string; name: string };

const areas: Option[] = [
  { value: "", name: "Bütün Bakı" },
  { value: "Səbail", name: "Səbail" },
  { value: "Nəsimi", name: "Nəsimi" },
  { value: "Yasamal", name: "Yasamal" },
  { value: "Nərimanov", name: "Nərimanov" },
  { value: "Xətai", name: "Xətai" },
  { value: "Binəqədi", name: "Binəqədi" },
  { value: "İçərişəhər", name: "İçərişəhər" },
];

const services: Option[] = [
  { value: "saç kəsimi", name: "Saç kəsimi" },
  { value: "saqqal", name: "Saqqal" },
  { value: "manikür", name: "Manikür" },
  { value: "pedikür", name: "Pedikür" },
  { value: "boyama", name: "Saç boyama" },
  { value: "makiyaj", name: "Makiyaj" },
  { value: "qaş", name: "Qaş və kirpik" },
  { value: "üz baxımı", name: "Üz baxımı" },
  { value: "", name: "İstənilən xidmət" },
];

export function useHeroSearch() {
  const [area, setArea] = useState("Səbail");
  const [service, setService] = useState("saç kəsimi");
  const results = useMemo(
    () =>
      salons
        .filter((s) => (!area || s.district === area) && matchesQuery(s, service))
        .sort((a, b) => {
          const today = Number(b.nextSlot.startsWith("Bu gün")) - Number(a.nextSlot.startsWith("Bu gün"));
          return today || b.rating - a.rating;
        }),
    [area, service],
  );
  return { area, setArea, service, setService, results };
}

export function HeroFinder({
  area,
  setArea,
  service,
  setService,
  results,
}: ReturnType<typeof useHeroSearch>) {
  const listRef = useRef<HTMLUListElement>(null);
  const [listHeight, setListHeight] = useState<number | null>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setListHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cityWide = useMemo(() => salons.filter((s) => matchesQuery(s, service)).length, [service]);
  const q = [area, service].filter(Boolean).join(" ");
  const mapHref = q ? `/xerite?q=${encodeURIComponent(q)}` : "/xerite";

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 divide-x divide-line rounded-2xl border border-line bg-bg dark:bg-surface-2/50">
        <Field icon={MapPin} label="Harada" options={areas} value={area} onChange={setArea} className="rounded-l-2xl" />
        <Field
          icon={Scissors}
          label="Xidmət"
          options={services}
          value={service}
          onChange={setService}
          className="rounded-r-2xl"
        />
      </div>

      <div className="-mx-6 mt-6 border-t border-line sm:-mx-8">
        <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3 text-sm sm:px-8">
          <span className="text-muted" aria-live="polite">
            <span className="font-semibold text-fg">{results.length}</span> salon uyğun gəlir
          </span>
          <Link
            href={mapHref}
            className="inline-flex items-center gap-1.5 font-medium text-fg transition-colors hover:text-brand-600 dark:hover:text-brand-300"
          >
            Xəritədə gör
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <motion.div
          animate={{ height: listHeight ?? "auto" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <ul ref={listRef}>
            <AnimatePresence initial={false}>
              {results.slice(0, 3).map((s) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="border-b border-line last:border-0"
                >
                  <Link
                    href={`/xerite?q=${encodeURIComponent(s.name)}`}
                    className="group flex items-center gap-3 px-6 py-3 transition-colors hover:bg-surface-2 sm:px-8"
                  >
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl",
                        s.type === "barber" ? "bg-ink-900 text-brand-300" : "bg-rose-500/12 text-rose-500",
                      )}
                    >
                      {s.type === "barber" ? <Scissors className="size-4" /> : <Sparkles className="size-4" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-fg">{s.name}</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted">
                        {s.district}
                        <span aria-hidden="true">·</span>
                        <Star className="size-3 fill-brand-400 text-brand-400" />
                        {s.rating.toFixed(1)}
                        <span aria-hidden="true" className="hidden sm:inline">
                          ·
                        </span>
                        <span className="hidden sm:inline">{s.priceFrom} ₼-dan</span>
                      </span>
                    </span>
                    <span className="shrink-0 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {s.nextSlot}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
            {results.length === 0 && (
              <li className="flex flex-col items-center justify-center gap-3 px-6 py-8 text-center">
                <p className="text-sm text-muted">Bu ərazidə bu xidmət üçün salon hələ yoxdur.</p>
                {area && cityWide > 0 && (
                  <button
                    type="button"
                    onClick={() => setArea("")}
                    className="rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
                  >
                    Bütün Bakıda bax · {cityWide} salon
                  </button>
                )}
              </li>
            )}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  options,
  value,
  onChange,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${label}: ${current.name}`}
        className={cn(
          "flex w-full items-center gap-2 px-3.5 py-3 text-left transition-colors sm:gap-3 sm:px-4",
          open ? "bg-surface" : "hover:bg-surface",
          className,
        )}
      >
        <Icon className="hidden size-4 shrink-0 text-brand-600 sm:block dark:text-brand-300" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-muted">{label}</span>
          <span className="block truncate text-[15px] font-semibold text-fg">{current.name}</span>
        </span>
        <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 z-30 mt-2 max-h-80 w-full min-w-52 overflow-auto rounded-2xl border border-line bg-surface p-1.5 shadow-[0_20px_50px_-20px_rgb(11_16_32/0.45)]"
          >
            {options.map((o) => (
              <li key={o.name}>
                <button
                  type="button"
                  aria-pressed={o.value === value}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-fg hover:bg-surface-2"
                >
                  {o.name}
                  {o.value === value && <Check className="size-4 text-brand-600 dark:text-brand-300" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
