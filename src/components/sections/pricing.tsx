"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Start",
    desc: "Fərdi işləyən ustalar üçün",
    monthly: 0,
    yearly: 0,
    cta: "Pulsuz başla",
    features: ["1 usta", "Xəritədə profil", "Onlayn rezervasiya 24/7", "Ayda 50 SMS xatırlatma", "Əsas statistika"],
  },
  {
    name: "Pro",
    desc: "Böyüyən salonlar üçün",
    monthly: 39,
    yearly: 31,
    cta: "Pro ilə başla",
    featured: true,
    features: [
      "5 ustaya qədər",
      "Limitsiz SMS və WhatsApp xatırlatma",
      "Müştəri bazası (CRM)",
      "Depozit və onlayn ödəniş",
      "Ətraflı analitika",
      "Prioritet dəstək",
    ],
  },
  {
    name: "Biznes",
    desc: "Şəbəkələr və çoxfilial mərkəzlər",
    monthly: 89,
    yearly: 71,
    cta: "Əlaqə saxla",
    features: [
      "Limitsiz usta və filial",
      "Mərkəzləşdirilmiş idarəetmə",
      "İşçi faizləri və maaş hesabatı",
      "API və inteqrasiyalar",
      "Şəxsi menecer",
    ],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="qiymetler" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Tariflər"
          title="Sadə və şəffaf qiymətlər"
          description="Müştərilər üçün E-Bron həmişə pulsuzdur. Bizneslər pulsuz başlayır, böyüdükcə tarifi seçir."
        />

        <Reveal className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-line bg-bg p-1" role="radiogroup" aria-label="Ödəniş dövrü">
            {[
              { v: false, label: "Aylıq" },
              { v: true, label: "İllik" },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={yearly === o.v}
                onClick={() => setYearly(o.v)}
                className={cn(
                  "relative rounded-full px-5 py-2 text-sm font-medium transition-colors",
                  yearly === o.v ? "text-white dark:text-ink-950" : "text-muted hover:text-fg",
                )}
              >
                {yearly === o.v && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-ink-900 dark:bg-brand-400"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {o.label}
                  {o.v && <span className="ml-1.5 text-xs opacity-80">−20%</span>}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <Reveal key={p.name} delay={i * 0.06} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl border p-8",
                    p.featured
                      ? "border-ink-900 bg-ink-950 text-white shadow-[0_30px_60px_-30px_rgb(11_16_32/0.6)] dark:border-brand-500/50 dark:bg-surface-2"
                      : "border-line bg-bg dark:bg-surface",
                  )}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white dark:bg-brand-400 dark:text-ink-950">
                      Ən populyar
                    </span>
                  )}
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  <p className={cn("mt-1 text-sm", p.featured ? "text-white/60 dark:text-muted" : "text-muted")}>{p.desc}</p>

                  <div className="mt-8 flex items-end gap-1.5">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={price}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="font-display text-5xl font-semibold tracking-tight"
                      >
                        {price}
                      </motion.span>
                    </AnimatePresence>
                    <span className={cn("pb-1.5 text-sm", p.featured ? "text-white/60 dark:text-muted" : "text-muted")}>
                      ₼ / ay
                    </span>
                  </div>
                  <p className={cn("mt-1 h-5 text-xs", p.featured ? "text-white/50 dark:text-muted" : "text-muted")}>
                    {price > 0 && yearly ? `İllik ödənişlə: ${price * 12} ₼` : price === 0 ? "Həmişəlik pulsuz" : "Aylıq ödəniş"}
                  </p>

                  <ButtonLink
                    href="/qeydiyyat"
                    variant={p.featured ? "accent" : "secondary"}
                    className="mt-8 w-full"
                  >
                    {p.cta}
                  </ButtonLink>

                  <ul className="mt-8 flex flex-col gap-3.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <Check
                          className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-brand-300" : "text-brand-600 dark:text-brand-400")}
                          strokeWidth={2.5}
                        />
                        <span className={p.featured ? "text-white/85 dark:text-fg" : "text-fg"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-muted">Bütün qiymətlərə ƏDV daxildir. İstənilən vaxt tarifi dəyişə və ya ləğv edə bilərsiniz.</p>
      </div>
    </section>
  );
}
