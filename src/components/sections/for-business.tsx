import { ArrowRight, CalendarDays, ChartColumn, Globe, MessageSquareText, UserCog, Users } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { DashboardMock } from "./dashboard-mock";

const features = [
  { icon: CalendarDays, title: "Onlayn təqvim", text: "Bütün ustaların cədvəli bir ekranda. Sürüklə-burax ilə idarə et." },
  { icon: Globe, title: "Xəritədə görünmə", text: "Salonun minlərlə müştərinin xəritəsində görünür və 24/7 rezervasiya qəbul edir." },
  { icon: MessageSquareText, title: "Avtomatik xatırlatma", text: "SMS və WhatsApp xatırlatmaları gəlməyən müştəri sayını azaldır." },
  { icon: Users, title: "Müştəri bazası (CRM)", text: "Hər müştərinin tarixçəsi, seçimləri və qeydləri bir yerdə." },
  { icon: UserCog, title: "İşçi idarəetməsi", text: "Ustaların iş saatları, xidmətləri, faizləri və performansı." },
  { icon: ChartColumn, title: "Analitika", text: "Gəlir, doluluq və ən populyar xidmətlər üzrə aydın hesabatlar." },
];

export function ForBusiness() {
  return (
    <section id="biznes" className="bg-ink-950 text-white dark:bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Reveal className="flex flex-col items-start gap-5">
            <Eyebrow className="text-brand-300">Bizneslər üçün</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              Salonunu idarə et. <span className="text-white/55 dark:text-muted">Qalanını E-Bron etsin.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
            <p className="max-w-lg text-lg leading-relaxed text-white/65">
              Dəftər, zəng və mesajlarla növbə yazmaq keçmişdə qaldı. E-Bron bərbərxana və gözəllik salonları üçün
              rezervasiya, təqvim, müştəri bazası və analitikanı bir paneldə birləşdirir.
            </p>
            <ButtonLink href="/qeydiyyat" variant="accent" size="lg">
              Pulsuz qeydiyyat
              <ArrowRight className="size-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={32} className="mt-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-2 sm:p-3 dark:border-line dark:bg-bg">
            <DashboardMock />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3 dark:border-line dark:bg-line">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.04} className="h-full">
              <div className="flex h-full flex-col gap-3 bg-ink-950 p-7 transition-colors hover:bg-ink-900 dark:bg-surface dark:hover:bg-surface-2">
                <f.icon className="size-6 text-brand-300" />
                <h3 className="mt-2 font-display text-lg font-semibold">{f.title}</h3>
                <p className="leading-relaxed text-white/60 dark:text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
