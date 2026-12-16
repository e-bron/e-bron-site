import type { Metadata } from "next";
import { CalendarCheck, MapPinned, ShieldCheck, Sparkles } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { RegistrationForm } from "./registration-form";

export const metadata: Metadata = {
  title: "Biznesini qoş",
  description: "Bərbərxana və ya gözəllik salonunuzu E-Bron-a pulsuz qoşun və onlayn rezervasiya qəbul etməyə başlayın.",
};

const benefits = [
  { icon: MapPinned, title: "Xəritədə görün", text: "Salonunuz yaxınlıqda axtarış edən müştərilərə göstərilir." },
  { icon: CalendarCheck, title: "24/7 rezervasiya", text: "Müştərilər gecə-gündüz boş vaxtlarınıza yazıla bilir." },
  { icon: Sparkles, title: "Ustalarınız üçün tətbiq", text: "Hər usta öz təqvimini və müştərilərini E-Bron tətbiqindən idarə edir." },
  { icon: ShieldCheck, title: "Yoxlanılmış profil", text: "Təsdiqlənmiş nişan müştərilərin etibarını artırır." },
];

export default function RegisterPage() {
  return (
    <div>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:py-20">
        <div className="flex flex-col gap-6">
          <Eyebrow className="self-start">Bizneslər üçün</Eyebrow>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance text-fg sm:text-5xl">
            Salonunu E-Bron-a qoş
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Qısa formanı doldurun — komandamız məlumatları yoxlayıb profilinizi aktivləşdirəcək. Bütün proses 3 dəqiqədən az
            çəkir.
          </p>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {benefits.map((b) => (
              <li key={b.title} className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-brand-600 dark:text-brand-300">
                  <b.icon className="size-5" />
                </span>
                <div>
                  <p className="font-display font-semibold text-fg">{b.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <RegistrationForm />
      </div>
    </div>
  );
}
