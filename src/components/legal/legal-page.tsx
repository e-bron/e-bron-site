import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

export function LegalPage({
  lang,
  eyebrow,
  title,
  updated,
  intro,
  sections,
  tocLabel,
  alternate,
}: {
  lang: "az" | "en";
  eyebrow: string;
  title: string;
  updated: string;
  intro: React.ReactNode;
  sections: LegalSection[];
  tocLabel: string;
  alternate: { href: string; label: string; hrefLang?: "az" | "en" };
}) {
  return (
    <article lang={lang} className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <header className="max-w-3xl border-b border-line pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm font-semibold text-brand-700 dark:text-brand-300">{eyebrow}</span>
          <Link
            href={alternate.href}
            hrefLang={alternate.hrefLang ?? (lang === "az" ? "en" : "az")}
            className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            {alternate.label}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">{updated}</p>
        <div className="mt-6 text-lg leading-relaxed text-muted">{intro}</div>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[240px_1fr]">
        <nav aria-label={tocLabel} className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">{tocLabel}</p>
          <ol className="mt-4 flex flex-col gap-2 border-l border-line text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="-ml-px block border-l border-transparent py-0.5 pl-4 text-muted transition-colors hover:border-brand-500 hover:text-fg"
                >
                  <span className="tabular-nums">{i + 1}.</span> {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex max-w-3xl flex-col gap-12">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">
                <span className="mr-2 text-brand-600 tabular-nums dark:text-brand-300">{i + 1}.</span>
                {s.title}
              </h2>
              <div className="text-[15px] leading-relaxed text-muted [&_a]:font-medium [&_a]:text-fg [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 hover:[&_a]:decoration-brand-500 [&_b]:font-semibold [&_b]:text-fg [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-fg [&_li]:mt-2 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-line-strong">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
