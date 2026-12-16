import { CalendarClock, MapPinned, ThumbsUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    icon: MapPinned,
    title: "Xəritədə tap",
    text: "Yerləşdiyin əraziyə ən yaxın bərbərxana və gözəllik salonlarını xəritədə gör. Reytinq, qiymət və xidmətlərə görə filtrlə.",
  },
  {
    icon: CalendarClock,
    title: "Ustanı və vaxtı seç",
    text: "Salonun real təqvimini gör, istədiyin ustanı və sənə uyğun boş saatı seç. Bütün qiymətlər əvvəlcədən görünür.",
  },
  {
    icon: ThumbsUp,
    title: "Gəl və rahatla",
    text: "Rezervasiya dərhal təsdiqlənir. Xatırlatma alırsan, plan dəyişsə bir toxunuşla vaxtı dəyişir və ya ləğv edirsən.",
  },
];

export function HowItWorks() {
  return (
    <section id="nece-isleyir" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        eyebrow="Müştərilər üçün"
        title="Üç addımda növbə. Telefon zəngi olmadan."
        description="Saatlarla zəng etməyə, növbədə gözləməyə ehtiyac yoxdur. E-Bron hər şeyi bir tətbiqdə toplayır."
      />

      <div className="relative mt-16 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div className="group relative flex h-full flex-col gap-5 rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-line-strong">
              <div className="flex items-center justify-between">
                <span className="relative flex size-14 items-center justify-center rounded-2xl border border-line bg-surface-2 text-fg transition-colors group-hover:border-brand-300 group-hover:text-brand-600 dark:group-hover:border-brand-700 dark:group-hover:text-brand-300">
                  <s.icon className="size-6" />
                </span>
                <span className="font-display text-5xl font-semibold text-line-strong">0{i + 1}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-fg">{s.title}</h3>
              <p className="leading-relaxed text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
