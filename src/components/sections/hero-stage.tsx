"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import mapLight from "@/assets/hero-map-light.webp";
import mapDark from "@/assets/hero-map-dark.webp";
import { HeroFinder, useHeroSearch } from "./hero-finder";

export function HeroStage({ phone }: { phone: React.ReactNode }) {
  const search = useHeroSearch();

  return (
    <section className="relative isolate overflow-hidden border-b border-line lg:h-[clamp(720px,calc(100svh-4rem),860px)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src={mapLight} alt="" fill priority sizes="100vw" className="object-cover object-[50%_62%] dark:hidden" />
        <Image src={mapDark} alt="" fill priority sizes="100vw" className="hidden object-cover object-[50%_62%] dark:block" />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-10 px-4 py-10 sm:px-8 sm:py-16 lg:h-full lg:py-0">
        <Reveal className="w-full lg:w-[560px] lg:shrink-0">
          <div className="rounded-[28px] border border-line bg-surface px-6 pt-7 pb-2 shadow-[0_30px_80px_-32px_rgb(11_16_32/0.45)] sm:px-8 sm:pt-9 dark:shadow-[0_30px_80px_-32px_rgb(0_0_0/0.8)]">
            <h1 className="font-display text-[2.3rem] leading-[1.04] font-semibold tracking-tight text-balance text-fg sm:text-[2.85rem]">
              Sevdiyin ustaya növbə, bir toxunuşla.
            </h1>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-pretty text-muted">
              Bakının bərbər və gözəllik salonları boş vaxtları ilə birlikdə xəritədə. Zəng etmədən yer tut.
            </p>
            <div className="mt-6">
              <HeroFinder {...search} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={30} className="relative hidden xl:block">
          {phone}
        </Reveal>
      </div>

      <p className="absolute right-3 bottom-2 text-[10px] text-muted/80">Xəritə: © Esri, HERE, Garmin, © OpenStreetMap</p>
    </section>
  );
}
