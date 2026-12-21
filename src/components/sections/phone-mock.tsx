"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, Check, ChevronDown, MapPin, Scissors, Search, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Salon seç", "Vaxt seç", "Təsdiq"] as const;

export function PhoneMock() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 3600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto w-[290px] sm:w-[310px]">
      <div className="relative rounded-[2.75rem] border border-ink-700 bg-ink-900 p-2.5 shadow-[0_40px_80px_-30px_rgb(11_16_32/0.55)] dark:border-ink-600 dark:shadow-[0_40px_120px_-40px_rgb(157_139_245/0.35)]">
        <div className="absolute top-4 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-ink-950" />
        <div className="relative h-[600px] overflow-hidden rounded-[2.2rem] bg-surface">
          <div className="flex items-center justify-between px-6 pt-4 pb-2 text-[11px] font-semibold text-fg">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-4 rounded-[3px] border border-fg/60" />
            </span>
          </div>

          <div className="px-4 pt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 0 && <StepDiscover />}
                {step === 1 && <StepTime />}
                {step === 2 && <StepDone />}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute inset-x-0 bottom-0 border-t border-line bg-surface/90 px-5 pt-3 pb-5 backdrop-blur">
            <div className="flex items-center justify-between gap-2">
              {STEPS.map((s, i) => (
                <div key={s} className="flex flex-1 flex-col gap-1.5">
                  <div className="h-1 overflow-hidden rounded-full bg-surface-2">
                    <motion.div
                      className="h-full rounded-full bg-brand-500"
                      initial={false}
                      animate={{ width: i <= step ? "100%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  <span className={cn("text-[10px] font-medium", i === step ? "text-fg" : "text-muted")}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepDiscover() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-[12px] text-muted">
        <Search className="size-3.5" />
        Saç kəsimi, manikür, rayon…
      </div>
      <div className="flex gap-1.5 text-[11px]">
        {["Hamısı", "Bərbər", "Gözəllik"].map((c, i) => (
          <span
            key={c}
            className={cn(
              "rounded-full px-2.5 py-1 font-medium",
              i === 1 ? "bg-ink-900 text-white dark:bg-brand-400 dark:text-ink-950" : "bg-surface-2 text-muted",
            )}
          >
            {c}
          </span>
        ))}
      </div>
      <MiniMap />
      {[
        { name: "Gentleman's Barber", area: "Səbail · 0.4 km", rating: "4.9", slot: "15:30" },
        { name: "Old School Barbershop", area: "İçərişəhər · 0.9 km", rating: "4.8", slot: "16:00" },
      ].map((s, i) => (
        <div
          key={s.name}
          className={cn(
            "flex items-center gap-3 rounded-xl border p-2.5",
            i === 0 ? "border-brand-300 bg-brand-50 dark:border-brand-700 dark:bg-brand-950/40" : "border-line",
          )}
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-brand-300">
            <Scissors className="size-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-fg">{s.name}</p>
            <p className="text-[10.5px] text-muted">{s.area}</p>
          </div>
          <div className="text-right">
            <p className="flex items-center justify-end gap-0.5 text-[11px] font-semibold text-fg">
              <Star className="size-3 fill-amber-400 text-amber-400" />
              {s.rating}
            </p>
            <p className="text-[10px] text-muted">{s.slot}-da boş</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function MiniMap() {
  return (
    <div className="relative h-36 overflow-hidden rounded-xl border border-line bg-surface-2">
      <svg viewBox="0 0 260 144" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <path d="M0 110 C60 96 120 124 260 100 L260 144 L0 144Z" className="fill-sky-200/70 dark:fill-sky-900/40" />
        <g className="stroke-line-strong" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M-10 40 L270 60" />
          <path d="M70 -10 L95 150" />
          <path d="M180 -10 L160 150" />
        </g>
        <g className="stroke-line" strokeWidth="2.5" fill="none">
          <path d="M-10 80 L270 88" />
          <path d="M30 -10 L40 150" />
          <path d="M230 -10 L220 150" />
          <path d="M120 -10 L128 150" />
        </g>
      </svg>
      {[
        { x: "38%", y: "38%", active: true, beauty: false },
        { x: "70%", y: "22%", active: false, beauty: true },
        { x: "18%", y: "55%", active: false, beauty: true },
        { x: "80%", y: "60%", active: false, beauty: false },
      ].map((p, i) => (
        <span
          key={i}
          className={cn(
            "absolute flex -translate-x-1/2 -translate-y-full items-center justify-center rounded-full border-2 border-white shadow-md dark:border-ink-900",
            p.active ? "size-8 bg-brand-500 text-white" : "size-6",
            !p.active && (p.beauty ? "bg-rose-500 text-white" : "bg-ink-800 text-brand-300"),
          )}
          style={{ left: p.x, top: p.y }}
        >
          {p.beauty ? <Sparkles className="size-3" /> : <Scissors className={p.active ? "size-3.5" : "size-3"} />}
          {p.active && <span className="absolute -inset-2 animate-ping rounded-full bg-brand-400/30" />}
        </span>
      ))}
      <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-surface px-2 py-1 text-[10px] font-medium text-fg shadow">
        <MapPin className="size-3 text-brand-500" /> Bakı
      </span>
    </div>
  );
}

const DAYS = [
  { d: "B.e", n: "14" },
  { d: "Ç.a", n: "15" },
  { d: "Ç", n: "16" },
  { d: "C.a", n: "17" },
  { d: "C", n: "18" },
];
const TIMES = ["11:00", "12:30", "13:00", "14:00", "15:30", "16:00", "17:30", "18:00", "19:00"];
const TAKEN = new Set(["12:30", "14:00", "18:00"]);

function StepTime() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-ink-900 text-brand-300">
          <Scissors className="size-5" />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-fg">Gentleman&apos;s Barber</p>
          <p className="flex items-center gap-1 text-[11px] text-muted">
            <Star className="size-3 fill-amber-400 text-amber-400" /> 4.9 · 312 rəy
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-line px-3 py-2.5">
        <div>
          <p className="text-[10px] text-muted">Xidmət</p>
          <p className="text-[12px] font-semibold text-fg">Saç kəsimi + saqqal</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-semibold text-fg">30 ₼</span>
          <ChevronDown className="size-3.5 text-muted" />
        </div>
      </div>
      <div>
        <p className="mb-2 text-[11px] font-semibold text-fg">Dekabr</p>
        <div className="grid grid-cols-5 gap-1.5">
          {DAYS.map((day, i) => (
            <div
              key={day.n}
              className={cn(
                "flex flex-col items-center rounded-xl py-2",
                i === 1 ? "bg-ink-900 text-white dark:bg-brand-400 dark:text-ink-950" : "bg-surface-2 text-fg",
              )}
            >
              <span className={cn("text-[9.5px]", i === 1 ? "opacity-70" : "text-muted")}>{day.d}</span>
              <span className="text-[13px] font-semibold">{day.n}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-[11px] font-semibold text-fg">Boş saatlar</p>
        <div className="grid grid-cols-3 gap-1.5">
          {TIMES.map((t) => {
            const taken = TAKEN.has(t);
            const selected = t === "15:30";
            return (
              <motion.span
                key={t}
                initial={selected ? { scale: 0.9 } : false}
                animate={selected ? { scale: [0.9, 1.06, 1] } : undefined}
                transition={{ delay: 0.9, duration: 0.4 }}
                className={cn(
                  "rounded-lg py-2 text-center text-[11.5px] font-medium",
                  taken && "bg-surface-2 text-muted/50 line-through",
                  !taken && !selected && "border border-line text-fg",
                  selected && "bg-brand-500 text-white shadow-[0_6px_16px_-6px_rgb(128_104_240/0.8)]",
                )}
              >
                {t}
              </motion.span>
            );
          })}
        </div>
      </div>
      <div className="rounded-xl bg-ink-900 py-3 text-center text-[12.5px] font-semibold text-white dark:bg-brand-400 dark:text-ink-950">
        Rezerv et · 30 ₼
      </div>
    </div>
  );
}

function StepDone() {
  return (
    <div className="flex flex-col items-center gap-4 pt-6 text-center">
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
        className="relative flex size-20 items-center justify-center rounded-full bg-emerald-500 text-white"
      >
        <Check className="size-9" strokeWidth={3} />
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />
      </motion.div>
      <div>
        <p className="font-display text-lg font-semibold text-fg">Rezervasiya təsdiqləndi</p>
        <p className="mt-1 text-[12px] text-muted">Xatırlatma 1 saat əvvəl göndəriləcək</p>
      </div>
      <div className="w-full rounded-2xl border border-line p-4 text-left">
        {[
          ["Salon", "Gentleman's Barber"],
          ["Usta", "Elvin M."],
          ["Tarix", "Ç.a, 15 dekabr"],
          ["Saat", "15:30 – 16:15"],
          ["Məbləğ", "30 ₼"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between border-b border-line py-2 text-[12px] last:border-0">
            <span className="text-muted">{k}</span>
            <span className="font-medium text-fg">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-line py-3 text-[12px] font-semibold text-fg">
        <CalendarCheck className="size-4" /> Təqvimə əlavə et
      </div>
    </div>
  );
}
