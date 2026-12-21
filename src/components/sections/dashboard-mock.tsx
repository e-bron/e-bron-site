import { CalendarDays, ChartColumn, Settings, Users, Bell, LayoutDashboard, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const staff = [
  { name: "Elvin", role: "Usta" },
  { name: "Nigar", role: "Stilist" },
  { name: "Rəşad", role: "Usta" },
];

const hours = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];

type Appt = { col: number; start: number; span: number; title: string; client: string; tone: string };

const appts: Appt[] = [
  { col: 0, start: 0, span: 1, title: "Saç kəsimi", client: "Murad Ə.", tone: "brand" },
  { col: 0, start: 2, span: 2, title: "Kəsim + saqqal", client: "Tural H.", tone: "ink" },
  { col: 0, start: 4.5, span: 1, title: "Fade", client: "Orxan Q.", tone: "brand" },
  { col: 1, start: 0.5, span: 2, title: "Saç boyama", client: "Leyla M.", tone: "rose" },
  { col: 1, start: 3, span: 1.5, title: "Keratin", client: "Aynur S.", tone: "rose" },
  { col: 2, start: 1, span: 1, title: "Saqqal", client: "Kamran B.", tone: "ink" },
  { col: 2, start: 2.5, span: 1, title: "Uşaq kəsimi", client: "Əli R.", tone: "emerald" },
  { col: 2, start: 4, span: 1.5, title: "Saç kəsimi", client: "Ruslan İ.", tone: "brand" },
];

const tones: Record<string, string> = {
  brand: "border-brand-500 bg-brand-100 text-brand-900 dark:bg-brand-500/15 dark:text-brand-200",
  ink: "border-ink-500 bg-ink-100 text-ink-800 dark:bg-ink-400/15 dark:text-ink-100",
  rose: "border-rose-500 bg-rose-100 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200",
  emerald: "border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200",
};

const ROW = 52;

export function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(11_16_32/0.45)] dark:shadow-[0_40px_120px_-50px_rgb(157_139_245/0.25)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-rose-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 rounded-md bg-surface-2 px-3 py-1 text-[11px] text-muted">biznes.e-bron.az</span>
        <span className="ml-auto rounded-full bg-brand-500/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-brand-700 uppercase dark:text-brand-300">
          Veb panel · tezliklə
        </span>
      </div>
      <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[180px_1fr]">
        <aside className="flex flex-col gap-1 border-r border-line p-2 sm:p-3">
          {[
            { icon: LayoutDashboard, label: "Panel" },
            { icon: CalendarDays, label: "Təqvim", active: true },
            { icon: Users, label: "Müştərilər" },
            { icon: ChartColumn, label: "Analitika" },
            { icon: Bell, label: "Bildirişlər" },
            { icon: Settings, label: "Ayarlar" },
          ].map(({ icon: Icon, label, active }) => (
            <span
              key={label}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium",
                active ? "bg-surface-2 text-fg" : "text-muted",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="hidden sm:inline">{label}</span>
            </span>
          ))}
          <div className="mt-4 hidden rounded-xl border border-line p-3 sm:block">
            <p className="text-[10px] text-muted">Bu günkü gəlir</p>
            <p className="mt-1 font-display text-lg font-semibold text-fg">640 ₼</p>
            <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="size-3" /> +18% həftəlik
            </p>
          </div>
          <div className="hidden rounded-xl border border-line p-3 sm:block">
            <p className="text-[10px] text-muted">Doluluq</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full w-[86%] rounded-full bg-brand-500" />
            </div>
            <p className="mt-1.5 text-[10px] font-medium text-fg">86%</p>
          </div>
        </aside>

        <div className="min-w-0 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-sm font-semibold text-fg">Çərşənbə axşamı, 15 dekabr</p>
            <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              8 rezervasiya
            </span>
          </div>
          <div className="grid grid-cols-[38px_repeat(3,1fr)] gap-x-2">
            <span />
            {staff.map((s) => (
              <div key={s.name} className="flex items-center gap-2 pb-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-surface-2 text-[10px] font-semibold text-fg">
                  {s.name[0]}
                </span>
                <span className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-fg">{s.name}</p>
                  <p className="hidden truncate text-[9px] text-muted sm:block">{s.role}</p>
                </span>
              </div>
            ))}

            <div className="flex flex-col">
              {hours.map((h) => (
                <span key={h} className="text-[9.5px] text-muted" style={{ height: ROW }}>
                  {h}
                </span>
              ))}
            </div>
            {staff.map((s, col) => (
              <div
                key={s.name}
                className="relative rounded-lg border border-dashed border-line"
                style={{ height: ROW * hours.length }}
              >
                {hours.slice(1).map((h, i) => (
                  <span key={h} className="absolute inset-x-0 border-t border-line/70" style={{ top: ROW * (i + 1) }} />
                ))}
                {appts
                  .filter((a) => a.col === col)
                  .map((a) => (
                    <div
                      key={a.client}
                      className={cn("absolute inset-x-1 overflow-hidden rounded-md border-l-[3px] px-1.5 py-1", tones[a.tone])}
                      style={{ top: a.start * ROW + 2, height: a.span * ROW - 4 }}
                    >
                      <p className="truncate text-[10px] font-semibold">{a.title}</p>
                      <p className="truncate text-[9px] opacity-75">{a.client}</p>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
