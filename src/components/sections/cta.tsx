import { ArrowRight, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { LogoMark } from "@/components/logo";

export function Cta() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
      <Reveal>
        <div className="rounded-[2rem] bg-ink-950 px-8 py-16 text-center text-white sm:px-16 lg:py-24 dark:bg-surface-2 dark:ring-1 dark:ring-line">
          <LogoMark className="mx-auto size-14" />
          <h2 className="mx-auto mt-8 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl lg:leading-[1.08]">
            Növbəti görüşün bir toxunuş uzaqlığında
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/65 dark:text-muted">
            Müştərisənsə — yaxınlıqdakı salonu tap. Salon sahibisənsə — bu gün pulsuz qoşul və onlayn rezervasiya qəbul et.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/xerite" variant="accent" size="lg">
              <MapPin className="size-4" />
              Salon tap
            </ButtonLink>
            <ButtonLink
              href="/qeydiyyat"
              size="lg"
              className="border border-white/20 bg-white/5 text-white shadow-none hover:bg-white/10 dark:border-line-strong dark:bg-surface dark:text-fg dark:hover:bg-bg"
            >
              Biznesini qoş
              <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
