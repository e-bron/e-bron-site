import { BellRing, Heart, MapPin, Smartphone } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

function StoreBadge({ store }: { store: "apple" | "google" }) {
  return (
    <div
      aria-disabled="true"
      className="inline-flex h-14 items-center gap-3 rounded-2xl border border-line-strong bg-ink-900 px-5 text-white dark:bg-surface-2"
    >
      {store === "apple" ? (
        <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
          <path d="M16.37 12.56c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.05 1.6 2.24 2.74 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.87.69 1.18-.02 1.93-1.07 2.66-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.33-3.53ZM14.2 6.1c.6-.73 1.01-1.75.9-2.76-.87.03-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1Z" fill="#34d399" />
          <path d="m16.8 8.6-3.4 3.4-9.8-9.7c.3-.17.7-.2 1.05 0l12.15 6.3Z" fill="#60a5fa" />
          <path d="m16.8 15.4-12.15 6.3c-.35.2-.75.17-1.05 0l9.8-9.7 3.4 3.4Z" fill="#f87171" />
          <path d="M20.4 10.5c.8.42.8 1.58 0 2l-3.6 1.9L13.4 12l3.4-3.4 3.6 1.9Z" fill="#fbbf24" />
        </svg>
      )}
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] text-white/60 dark:text-muted">Tezliklə</span>
        <span className="text-[15px] font-semibold">{store === "apple" ? "App Store" : "Google Play"}</span>
      </span>
    </div>
  );
}

export function AppDownload() {
  return (
    <section id="tetbiq" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal>
        <div className="grid items-center gap-12 rounded-[2rem] border border-line bg-surface p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Mobil tətbiq</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              E-Bron həmişə cibində
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              iOS və Android tətbiqi ilə növbələrini idarə et, sevimli ustalarını izlə və yeni salonları kəşf et.
            </p>
            <div className="flex flex-wrap gap-3">
              <StoreBadge store="apple" />
              <StoreBadge store="google" />
            </div>
            <p className="text-sm text-muted">
              Hələlik bütün imkanlar <span className="font-medium text-fg">e-bron.az</span> saytında əlçatandır.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: MapPin, title: "Xəritə", text: "Yaxınlıqdakı salonlar" },
              { icon: BellRing, title: "Bildirişlər", text: "Heç bir növbəni unutma" },
              { icon: Heart, title: "Sevimlilər", text: "Ustalarını yadda saxla" },
              { icon: Smartphone, title: "1 toxunuş", text: "Təkrar rezervasiya" },
            ].map((c, i) => (
              <div
                key={c.title}
                className="flex flex-col gap-3 rounded-2xl border border-line bg-bg p-5"
                style={{ transform: `translateY(${i % 2 ? 24 : 0}px)` }}
              >
                <c.icon className="size-5 text-brand-600 dark:text-brand-300" />
                <div>
                  <p className="font-display font-semibold text-fg">{c.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
