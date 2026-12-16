import { Brush, Droplets, Eye, Flower2, Hand, Scissors } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const items = [
  { icon: Scissors, title: "Bərbərxanalar", text: "Kişi saç kəsimi, saqqal dizaynı, üz qırxımı." },
  { icon: Brush, title: "Gözəllik salonları", text: "Saç düzümü, boyama, keratin və makiyaj." },
  { icon: Hand, title: "Dırnaq studiyaları", text: "Manikür, pedikür, gel-lak və dizayn." },
  { icon: Eye, title: "Qaş və kirpik", text: "Qaş dizaynı, laminasiya, kirpik artırma." },
  { icon: Droplets, title: "Kosmetologiya", text: "Üz baxımı, təmizləmə və estetik prosedurlar." },
  { icon: Flower2, title: "Spa və masaj", text: "Relaks, müalicəvi masaj və spa paketləri." },
];

export function Audience() {
  return (
    <section id="kimler-ucun" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        eyebrow="Kimlər üçündür"
        title="Fərdi ustadan çoxfilial şəbəkəyə qədər"
        description="Tək işləyən bərbər də, bir neçə filialı olan gözəllik mərkəzi də E-Bron ilə eyni rahatlıqla işləyir."
      />
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.05}>
            <div className="group flex h-full items-start gap-5 rounded-3xl border border-line bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_20px_40px_-24px_rgb(11_16_32/0.3)]">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-300 dark:group-hover:bg-brand-400 dark:group-hover:text-ink-950">
                <it.icon className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-fg">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{it.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
