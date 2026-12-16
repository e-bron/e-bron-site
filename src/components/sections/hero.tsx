import { BellRing, CalendarCheck } from "lucide-react";
import { HeroStage } from "./hero-stage";
import { PhoneMock } from "./phone-mock";

export function Hero() {
  return (
    <HeroStage
      phone={
        <>
          <PhoneMock />
          <FloatingCard className="top-20 -left-16">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CalendarCheck className="size-4.5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-fg">Yeni rezervasiya</p>
              <p className="text-[11px] text-muted">Bu gün · 15:30</p>
            </div>
          </FloatingCard>
          <FloatingCard className="bottom-28 -left-20">
            <span className="flex size-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <BellRing className="size-4.5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-fg">Xatırlatma</p>
              <p className="text-[11px] text-muted">Növbənizə 1 saat qaldı</p>
            </div>
          </FloatingCard>
        </>
      }
    />
  );
}

function FloatingCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`absolute z-10 flex items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-[0_12px_32px_-16px_rgb(11_16_32/0.3)] ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
