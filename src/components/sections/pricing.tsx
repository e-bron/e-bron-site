"use client";

import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Two versions, no prices on the site: what a salon pays is agreed after it
// applies and the team gets in touch. Usta = take bookings online;
// Usta Pro = tools that win back lost money (no-shows, empty slots, lapsed clients).
// `soon` marks what the app does not do yet; it is shown with a "Tezliklə" tag.
type Feature = { title: string; hint?: string; soon?: boolean };

const plans: {
  name: string;
  desc: string;
  cta: string;
  featured?: boolean;
  features: Feature[];
}[] = [
  {
    name: "Usta",
    desc: "Onlayn rezervasiya qəbul etməyə başlamaq üçün",
    cta: "Müraciət et",
    features: [
      { title: "Limitsiz onlayn rezervasiya", hint: "Müştərilər boş saatlarına özləri yazılır" },
      { title: "Şəxsi təqvim və iş saatları" },
      { title: "Xəritədə və salon səhifəsində profil", hint: "İş şəkillərin, xidmətlərin və qiymətlərinlə" },
      { title: "Push bildiriş ilə xatırlatma" },
      { title: "Müştəri siyahısı", soon: true },
    ],
  },
  {
    name: "Usta Pro",
    desc: "Boş qalan saatları və gəlməyən müştəriləri azaltmaq üçün",
    cta: "Müraciət et",
    featured: true,
    features: [
      { title: "Usta versiyasındakı hər şey" },
      { title: "Depozit ilə rezervasiya", hint: "Müştəri gəlməsə, depozit sənə qalır", soon: true },
      { title: "Gözləmə siyahısı", hint: "Dolu günə yazılan müştəriyə yer açılanda xəbər verilir" },
      { title: "Müştərini geri qaytarma", hint: "Vaxtı çatan müştəriyə “yenidən yazıl” xatırlatması gedir" },
      { title: "SMS və WhatsApp xatırlatma", hint: "Tətbiqi olmayan müştərilər də unutmur", soon: true },
      { title: "Axtarışda və xəritədə önə çıxma", soon: true },
    ],
  },
];

export function Pricing() {
  return (
    <section id="qiymetler" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Versiyalar"
          title="İşinə uyğun versiyanı seç"
          description="Müştərilər üçün E-Bron həmişə pulsuzdur. Salonlar üçün şərtləri müraciətdən sonra komandamız sizinlə birlikdə müəyyən edir."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {plans.map((p, i) => {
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

                  <ButtonLink
                    href="/qeydiyyat"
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
                          <span className={cn("block", p.featured ? "text-white/90 dark:text-fg" : "text-fg")}>
                            {f.title}
                            {f.soon && (
                              <span
                                className={cn(
                                  "ml-2 inline-block rounded-full px-2 py-0.5 align-middle text-[10px] font-semibold tracking-wide uppercase",
                                  p.featured
                                    ? "bg-white/10 text-brand-300 dark:bg-brand-500/15"
                                    : "bg-brand-500/10 text-brand-700 dark:text-brand-300",
                                )}
                              >
                                Tezliklə
                              </span>
                            )}
                          </span>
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
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted">
          Qiymət və şərtlər barədə müraciətinizdən sonra sizinlə əlaqə saxlayırıq. “Tezliklə” işarəli imkanlar
          üzərində iş gedir və növbəti versiyalarda əlavə olunacaq.
        </p>
      </div>
    </section>
  );
}
