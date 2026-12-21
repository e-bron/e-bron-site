"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "E-Bron müştərilər üçün pulludurmu?",
    a: "Xeyr. Salon axtarmaq, xəritədən istifadə etmək və rezervasiya etmək müştərilər üçün tamamilə pulsuzdur. Siz yalnız salonun xidmət haqqını ödəyirsiniz.",
  },
  {
    q: "Rezervasiyanı necə ləğv edə və ya dəyişə bilərəm?",
    a: "Profilinizdəki “Növbələrim” bölməsindən bir toxunuşla vaxtı dəyişə və ya ləğv edə bilərsiniz. Təsdiqlənmiş rezervasiyanı görüş vaxtına bir neçə saat qalana qədər ləğv etmək olar.",
  },
  {
    q: "Salonumu platformaya necə qoşa bilərəm?",
    a: "“Biznesini qoş” düyməsinə basın və qısa formanı doldurun. Komandamız məlumatları yoxladıqdan sonra salonunuz xəritədə görünəcək və rezervasiya qəbul etməyə başlayacaq.",
  },
  {
    q: "Salonumun xəritədə görünməsi üçün nə lazımdır?",
    a: "Dəqiq ünvan, əlaqə nömrəsi, xidmətlər siyahısı və iş saatları. Ünvanı qeydiyyat zamanı xəritədə özünüz işarələyirsiniz.",
  },
  {
    q: "Xatırlatmalar hansı kanallarla göndərilir?",
    a: "Hazırda mobil tətbiqdə push bildiriş vasitəsilə: görüşdən bir gün və təxminən bir saat əvvəl. SMS və WhatsApp xatırlatmaları üzərində iş gedir, növbəti versiyalarda əlavə olunacaq.",
  },
  {
    q: "Ödəniş necə aparılır?",
    a: "Hazırda ödəniş salonda aparılır: nağd və ya salonun qəbul etdiyi üsulla. Onlayn ödəniş və depozit üzərində iş gedir, növbəti versiyalarda əlavə olunacaq.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:py-32">
      <SectionHeading
        align="left"
        eyebrow="Suallar"
        title="Tez-tez verilən suallar"
        description={
          <>
            Cavabını tapmadınız? Bizə yazın:{" "}
            <a href="mailto:info@e-bron.az" className="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-brand-500">
              info@e-bron.az
            </a>
          </>
        }
        className="lg:sticky lg:top-28 lg:self-start"
      />
      <div className="flex flex-col divide-y divide-line border-y border-line">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg font-medium text-fg">{f.q}</span>
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300",
                      isOpen && "rotate-45 border-transparent bg-ink-900 text-white dark:bg-brand-400 dark:text-ink-950",
                    )}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
