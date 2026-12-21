"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  BadgeCheck,
  Bell,
  Check,
  CreditCard,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Banknote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const DURATION = 7000;
const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    title: "Ağıllı xatırlatmalar",
    text: "Növbədən bir gün və təxminən bir saat əvvəl push bildiriş gəlir. SMS və WhatsApp xatırlatmaları tezliklə əlavə olunacaq.",
    Visual: RemindersVisual,
  },
  {
    title: "Real rəylər",
    text: "Rəyi yalnız həmin salonda xidmət almış müştəri yaza bilər. Reytinqə etibar edə bilərsən.",
    Visual: ReviewsVisual,
  },
  {
    title: "Şəffaf qiymətlər",
    text: "Hər xidmətin qiyməti və müddəti əvvəlcədən görünür. Ödəniş salonda aparılır; onlayn ödəniş tezliklə.",
    Visual: PricesVisual,
  },
  {
    title: "Asan dəyişiklik",
    text: "Planların dəyişdi? Növbəni bir toxunuşla başqa saata keçir — salon dərhal xəbər tutur.",
    Visual: RescheduleVisual,
  },
  {
    title: "Yoxlanılmış salonlar",
    text: "Platformaya qoşulan hər biznesin ünvanı, əlaqə məlumatları və xidmətləri yoxlanılır.",
    Visual: VerifiedVisual,
  },
];

export function Features() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const playing = auto && inView && desktop && !reduce;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % features.length), DURATION);
    return () => clearTimeout(t);
  }, [active, playing]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const { Visual } = features[active];

  return (
    <section className="relative border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          align="left"
          eyebrow="Niyə E-Bron"
          title="Növbədən əvvəl, növbə zamanı, növbədən sonra"
          description="Salon seçimindən ödənişə qədər hər addım şəffaf və sürətlidir. Necə işlədiyinə bax."
        />

        <div ref={ref} className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <ol className="flex flex-col border-t border-line">
            {features.map((f, i) => {
              const isActive = i === active;
              return (
                <li key={f.title} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-expanded={isActive}
                    className="group flex w-full items-baseline gap-5 py-5 text-left"
                  >
                    <span
                      className={cn(
                        "font-display text-sm tabular-nums transition-colors",
                        isActive ? "text-brand-600 dark:text-brand-300" : "text-muted",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-display text-xl font-semibold tracking-tight transition-colors sm:text-2xl",
                        isActive ? "text-fg" : "text-muted group-hover:text-fg",
                      )}
                    >
                      {f.title}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pl-11 leading-relaxed text-muted">{f.text}</p>
                        <div className="mb-6 lg:hidden">
                          <Stage>
                            <Visual />
                          </Stage>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative -mb-px h-px">
                    {isActive && (
                      <motion.span
                        key={`${active}-${playing}`}
                        initial={{ scaleX: playing ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: playing ? DURATION / 1000 : 0, ease: "linear" }}
                        className="absolute inset-0 origin-left bg-brand-500"
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="sticky top-24 hidden lg:block">
            <Stage tall>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease }}
                  className="w-full"
                >
                  <Visual />
                </motion.div>
              </AnimatePresence>
            </Stage>
          </div>
        </div>
      </div>
    </section>
  );
}

const DESKTOP_QUERY = "(min-width: 1024px)";

// Auto-advance only on desktop: on phones the accordion would change height
// under the reader's thumb.
function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(DESKTOP_QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}

function Stage({ children, tall }: { children: React.ReactNode; tall?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center overflow-hidden rounded-[28px] border border-line bg-bg p-5 sm:p-8 dark:bg-surface-2/40",
        tall ? "h-[480px]" : "min-h-[320px]",
      )}
    >
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}

/* ---------- visuals ---------- */

const item = (i: number, base = 0.15) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: base + i * 0.35, duration: 0.45, ease },
});

function RemindersVisual() {
  const notes = [
    { app: "WhatsApp", when: "24 saat əvvəl", msg: "Sabah 15:30-da Gentleman's Barber-də növbəniz var.", icon: MessageCircle, tone: "bg-emerald-500", soon: true },
    { app: "SMS", when: "1 saat əvvəl", msg: "Lumière Beauty: manikür növbənizə 1 saat qaldı.", icon: MessageSquareText, tone: "bg-sky-500", soon: true },
    { app: "E-Bron", when: "indi", msg: "Ustanız Nigar sizi gözləyir. Xoş gəlmisiniz!", icon: Bell, tone: "bg-brand-500", soon: false },
  ];
  return (
    <div>
      <div className="mb-6 text-center">
        <p className="font-display text-5xl font-semibold tracking-tight text-fg tabular-nums">14:30</p>
        <p className="mt-1 text-sm text-muted">Çərşənbə, 16 dekabr</p>
      </div>
      <div className="flex flex-col gap-2.5">
        {notes.map((n, i) => (
          <motion.div
            key={n.app}
            {...item(i, 0.25)}
            className="flex gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-[0_10px_30px_-20px_rgb(11_16_32/0.5)]"
          >
            <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl text-white", n.tone)}>
              <n.icon className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-fg">
                  {n.app}
                  {n.soon && (
                    <span className="ml-1.5 rounded-full bg-brand-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700 dark:text-brand-300">
                      tezliklə
                    </span>
                  )}
                </span>
                <span className="text-muted">{n.when}</span>
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-muted">{n.msg}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ReviewsVisual() {
  const bars = [82, 12, 4, 1, 1];
  return (
    <div className="flex flex-col gap-5">
      <motion.div {...item(0, 0.1)} className="flex items-center gap-6">
        <div>
          <p className="font-display text-6xl font-semibold tracking-tight text-fg">4.9</p>
          <div className="mt-1 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + i * 0.08, type: "spring", stiffness: 500, damping: 18 }}
              >
                <Star className="size-4 fill-amber-400 text-amber-400" />
              </motion.span>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-muted">128 rəy · nümunə</p>
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          {bars.map((w, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-muted">
              <span className="w-2 tabular-nums">{5 - i}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${w}%` }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.8, ease }}
                  className="block h-full rounded-full bg-brand-500"
                />
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div {...item(1, 0.4)} className="rounded-2xl border border-line bg-surface p-4">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-rose-500/12 text-xs font-semibold text-rose-500">
            LH
          </span>
          <span className="flex-1">
            <span className="block text-sm font-semibold text-fg">Leyla H.</span>
            <span className="text-xs text-muted">Lumière Beauty Studio · Manikür</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            <BadgeCheck className="size-3.5" />
            Təsdiqlənmiş ziyarət
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          “Vaxtında başladıq, Nigar xanım çox səliqəli işlədi. Qiymət də saytda yazıldığı kimi idi.”
        </p>
      </motion.div>
    </div>
  );
}

function PricesVisual() {
  const rows = [
    { name: "Manikür", dur: "45 dəq", price: 25, picked: true },
    { name: "Gel-lak", dur: "60 dəq", price: 35, picked: true },
    { name: "Pedikür", dur: "50 dəq", price: 30, picked: false },
    { name: "Qaş dizaynı", dur: "30 dəq", price: 15, picked: false },
  ];
  const [pay, setPay] = useState<"card" | "cash">("card");
  useEffect(() => {
    const t = setTimeout(() => setPay("cash"), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="text-sm font-semibold text-fg">Lumière Beauty Studio</span>
        <span className="inline-flex items-center gap-1 text-xs text-muted">
          <MapPin className="size-3.5" />
          Nəsimi
        </span>
      </div>
      <ul>
        {rows.map((r, i) => (
          <motion.li
            key={r.name}
            {...item(i, 0.1)}
            className="flex items-center gap-3 border-b border-line px-4 py-2.5 text-sm last:border-0"
          >
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded-md border",
                r.picked ? "border-brand-500 bg-brand-500 text-white" : "border-line-strong",
              )}
            >
              {r.picked && <Check className="size-3.5" />}
            </span>
            <span className="flex-1 text-fg">{r.name}</span>
            <span className="text-xs text-muted">{r.dur}</span>
            <span className="w-12 text-right font-semibold text-fg tabular-nums">{r.price} ₼</span>
          </motion.li>
        ))}
      </ul>
      <motion.div {...item(4, 0.1)} className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg/60 px-4 py-3 dark:bg-surface-2/40">
        <span className="text-sm text-muted">
          Cəmi <b className="text-fg">60 ₼</b> · 1 saat 45 dəq
        </span>
        <span className="relative flex rounded-full border border-line bg-surface p-0.5 text-xs font-medium">
          {(
            [
              { id: "card", label: "Kartla", icon: CreditCard },
              { id: "cash", label: "Nağd", icon: Banknote },
            ] as const
          ).map((o) => (
            <span
              key={o.id}
              className={cn(
                "relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors",
                pay === o.id ? "text-white dark:text-ink-950" : "text-muted",
              )}
            >
              {pay === o.id && (
                <motion.span
                  layoutId="pay-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-ink-900 dark:bg-brand-400"
                />
              )}
              <o.icon className="relative size-3.5" />
              <span className="relative">{o.label}</span>
            </span>
          ))}
        </span>
      </motion.div>
    </div>
  );
}

function RescheduleVisual() {
  const slots = ["10:00", "11:30", "13:00", "15:30", "17:00", "18:30"];
  const busy = ["11:30", "17:00"];
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMoved(true), 1400);
    return () => clearTimeout(t);
  }, []);
  const at = moved ? "18:30" : "15:30";

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-fg">Sabah · Gentleman&apos;s Barber</span>
          <span className="text-xs text-muted">Usta: Rəşad</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {slots.map((s) => {
            const isBusy = busy.includes(s);
            const mine = s === at;
            return (
              <div
                key={s}
                className={cn(
                  "relative flex h-11 items-center justify-center rounded-xl border text-sm tabular-nums",
                  isBusy ? "border-dashed border-line text-muted/50 line-through" : "border-line text-fg",
                )}
              >
                {mine && (
                  <motion.span
                    layoutId="my-slot"
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className="absolute inset-0 rounded-xl bg-brand-500"
                  />
                )}
                <span className={cn("relative", mine && "font-semibold text-white")}>{s}</span>
              </div>
            );
          })}
        </div>
      </div>
      <AnimatePresence>
        {moved && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4, ease }}
            className="flex items-center gap-3 rounded-2xl bg-ink-900 px-4 py-3 text-sm text-white dark:bg-surface dark:ring-1 dark:ring-line"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-emerald-500">
              <Check className="size-4" />
            </span>
            <span>
              Növbə <b>18:30</b>-a keçirildi. <span className="text-white/60 dark:text-muted">Salon xəbərdar edildi.</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VerifiedVisual() {
  const checks = ["Ünvan yerində yoxlanıldı", "Əlaqə nömrəsi təsdiqləndi", "Xidmət və qiymətlər yoxlanıldı", "Usta profilləri təsdiqləndi"];
  return (
    <div className="relative rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-ink-900 font-display text-sm font-semibold text-brand-300">
          GB
        </span>
        <span>
          <span className="block font-semibold text-fg">Gentleman&apos;s Barber</span>
          <span className="inline-flex items-center gap-1 text-xs text-muted">
            <MapPin className="size-3.5" />
            Səbail · Nizami küç. 64
          </span>
        </span>
      </div>
      <ul className="mt-5 flex flex-col gap-3">
        {checks.map((c, i) => (
          <li key={c} className="flex items-center gap-3 text-sm">
            <motion.span
              initial={{ scale: 0.4, backgroundColor: "rgba(0,0,0,0)" }}
              animate={{ scale: 1, backgroundColor: "rgb(16 185 129)" }}
              transition={{ delay: 0.3 + i * 0.4, type: "spring", stiffness: 500, damping: 20 }}
              className="flex size-5 items-center justify-center rounded-full border border-emerald-500 text-white"
            >
              <Check className="size-3" />
            </motion.span>
            <motion.span
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.4 }}
              className="text-fg"
            >
              {c}
            </motion.span>
          </li>
        ))}
      </ul>
      <motion.span
        initial={{ opacity: 0, scale: 1.6, rotate: -18 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 2.0, type: "spring", stiffness: 300, damping: 16 }}
        className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg border-2 border-emerald-600 px-2.5 py-1 text-xs font-bold tracking-wide text-emerald-700 uppercase dark:border-emerald-400 dark:text-emerald-400"
      >
        <ShieldCheck className="size-4" />
        Yoxlanılıb
      </motion.span>
    </div>
  );
}
