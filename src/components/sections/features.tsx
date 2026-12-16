import { BadgeCheck, BellRing, Heart, RefreshCcw, ShieldCheck, Star, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Features() {
  return (
    <section className="relative border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Niyə E-Bron"
          title="Gözəllik və baxım üçün hər şey — bir yerdə"
          description="Salon seçimindən ödənişə qədər bütün proses şəffaf, sürətli və etibarlıdır."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-6">
          <Card className="md:col-span-4" delay={0}>
            <CardText
              icon={BellRing}
              title="Ağıllı xatırlatmalar"
              text="Növbədən 24 saat və 1 saat əvvəl SMS, WhatsApp və push bildiriş. Unudulmuş növbələrə son."
            />
            <div className="mt-8 flex flex-col gap-2.5">
              {[
                { ch: "WhatsApp", msg: "Sabah 15:30-da Gentleman's Barber-də növbəniz var.", tone: "bg-emerald-500" },
                { ch: "SMS", msg: "Lumière Beauty: manikür növbənizə 1 saat qaldı.", tone: "bg-sky-500" },
                { ch: "Push", msg: "Ustanız Nigar sizi gözləyir. Xoş gəlmisiniz!", tone: "bg-brand-500" },
              ].map((n, i) => (
                <div
                  key={n.ch}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-4 py-3"
                  style={{ marginLeft: `${i * 6}%` }}
                >
                  <span className={cn("size-2 shrink-0 rounded-full", n.tone)} />
                  <span className="text-xs font-semibold text-fg">{n.ch}</span>
                  <span className="truncate text-sm text-muted">{n.msg}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="md:col-span-2" delay={0.05}>
            <CardText
              icon={Star}
              title="Real rəylər"
              text="Rəy yalnız xidmət almış müştəri tərəfindən yazıla bilər."
            />
            <div className="mt-8 flex items-end gap-3">
              <span className="font-display text-6xl font-semibold tracking-tight text-fg">4.9</span>
              <div className="pb-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-brand-400 text-brand-400" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-muted">nümunə reytinq</p>
              </div>
            </div>
          </Card>

          <Card className="md:col-span-2" delay={0.1}>
            <CardText
              icon={Wallet}
              title="Şəffaf qiymətlər"
              text="Bütün xidmətlərin qiyməti və müddəti əvvəlcədən görünür. Gizli ödəniş yoxdur."
            />
          </Card>

          <Card className="md:col-span-2" delay={0.15}>
            <CardText
              icon={RefreshCcw}
              title="Asan dəyişiklik"
              text="Planların dəyişdi? Növbəni bir toxunuşla başqa vaxta keçir və ya ləğv et."
            />
          </Card>

          <Card className="md:col-span-2" delay={0.2}>
            <CardText
              icon={Heart}
              title="Sevimli ustalar"
              text="Bəyəndiyin ustaları yadda saxla, onların boş vaxtı açılanda xəbər al."
            />
          </Card>

          <Card className="md:col-span-3" delay={0.05}>
            <CardText
              icon={ShieldCheck}
              title="Yoxlanılmış salonlar"
              text="Platformaya qoşulan hər biznes yoxlanılır: ünvan, əlaqə və xidmət məlumatları təsdiqlənir."
            />
          </Card>

          <Card className="md:col-span-3" delay={0.1}>
            <CardText
              icon={BadgeCheck}
              title="Onlayn və nağd ödəniş"
              text="Kartla onlayn ödə və ya salonda nağd hesablaş. Seçim sənindir."
            />
          </Card>
        </div>
      </div>
    </section>
  );
}

function Card({ children, className, delay }: { children: React.ReactNode; className?: string; delay: number }) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="h-full overflow-hidden rounded-3xl border border-line bg-bg/60 p-7 transition-colors hover:border-line-strong dark:bg-surface-2/40">
        {children}
      </div>
    </Reveal>
  );
}

function CardText({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <span className="flex size-11 items-center justify-center rounded-xl bg-ink-900 text-brand-300 dark:bg-surface-2 dark:ring-1 dark:ring-line-strong">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-2 font-display text-lg font-semibold text-fg">{title}</h3>
      <p className="leading-relaxed text-muted">{text}</p>
    </div>
  );
}
