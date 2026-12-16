"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Prices are per specialist (usta) per month. Usta = take bookings online;
// Usta Pro = tools that win back lost money (no-shows, empty slots, lapsed clients).
type Feature = { title: string; hint?: string };

const plans: {
  name: string;
  desc: string;
  monthly: number;
  yearly: number;
  cta: string;
  featured?: boolean;
  features: Feature[];
}[] = [
  {
    name: "Usta",
    desc: "Onlayn rezervasiya qəbul etməyə başlamaq üçün",
    monthly: 19,
    yearly: 15,
    cta: "Tətbiqi yüklə",
    features: [
      { title: "Limitsiz onlayn rezervasiya", hint: "Müştərilər boş saatlarına özləri yazılır" },
      { title: "Şəxsi təqvim və iş saatları" },
      { title: "Xəritədə və salon səhifəsində profil", hint: "İş şəkillərin, xidmətlərin və qiymətlərinlə" },
      { title: "Push bildiriş ilə xatırlatma" },
      { title: "Müştəri siyahısı" },
    ],
  },
  {
    name: "Usta Pro",
    desc: "Boş qalan saatları və gəlməyən müştəriləri azaltmaq üçün",
    monthly: 29,
    yearly: 23,
    cta: "Tətbiqi yüklə",
    featured: true,
    features: [
      { title: "Usta tarifindəki hər şey" },
      { title: "Depozit ilə rezervasiya", hint: "Müştəri gəlməsə, depozit sənə qalır" },
      { title: "Gözləmə siyahısı", hint: "Ləğv olunan saat avtomatik növbəti müştəriyə təklif olunur" },
      { title: "Müştərini geri qaytarma", hint: "Vaxtı çatan müştəriyə “yenidən yazıl” xatırlatması gedir" },
      { title: "SMS və WhatsApp xatırlatma", hint: "Tətbiqi olmayan müştərilər də unutmur" },
      { title: "Axtarışda və xəritədə önə çıxma" },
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
          description="Ustalar üçün sadə aylıq abunə. Müştərilər üçün E-Bron həmişə pulsuzdur."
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

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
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
                      ₼ / ay · 1 usta
                    </span>
                  </div>
                  <p className={cn("mt-1 h-5 text-xs", p.featured ? "text-white/50 dark:text-muted" : "text-muted")}>
                    {yearly ? `İllik ödənişlə: ${price * 12} ₼` : "Aylıq ödəniş"}
                  </p>

                  <ButtonLink
                    href="/#tetbiq"
                    variant={p.featured ? "accent" : "secondary"}
                    className="mt-8 w-full"
                  >
                    {p.cta}
                  </ButtonLink>

                  <ul className="mt-8 flex flex-col gap-3.5">
                    {p.features.map((f) => (
                      <li key={f.title} className="flex items-start gap-3 text-sm">
                        <Check
                          className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-brand-300" : "text-brand-600 dark:text-brand-400")}
                          strokeWidth={2.5}
                        />
                        <span>
                          <span className={cn("block", p.featured ? "text-white/90 dark:text-fg" : "text-fg")}>{f.title}</span>
                          {f.hint && (
                            <span className={cn("mt-0.5 block text-xs leading-snug", p.featured ? "text-white/55 dark:text-muted" : "text-muted")}>
                              {f.hint}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-muted">Qiymətlər bir usta üçündür, ƏDV daxildir. Abunəni istənilən vaxt dəyişə və ya ləğv edə bilərsən.</p>
      </div>
    </section>
  );
}
