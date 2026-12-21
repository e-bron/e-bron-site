"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { ArrowRight, ArrowUpRight, Brush, Eye, Footprints, Hand, MapPin, Palette, Scissors, Sparkles } from "lucide-react";
import { matchesQuery, salons } from "@/lib/salons";

const services = [
  { name: "Saç kəsimi", q: "saç kəsimi", icon: Scissors },
  { name: "Manikür", q: "manikür", icon: Hand },
  { name: "Pedikür", q: "pedikür", icon: Footprints },
  { name: "Saç boyama", q: "boyama", icon: Palette },
  { name: "Makiyaj", q: "makiyaj", icon: Brush },
  { name: "Qaş və kirpik", q: "qaş", icon: Eye },
  { name: "Üz baxımı", q: "üz baxımı", icon: Sparkles },
].map((s) => ({ ...s, count: salons.filter((salon) => matchesQuery(salon, s.q)).length }));

const ease = [0.22, 1, 0.36, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const card: Variants = {
  rest: { y: 0 },
  hover: { y: -4, transition: { duration: 0.25, ease } },
};

const icon: Variants = {
  rest: { rotate: 0, scale: 1 },
  hover: { rotate: -12, scale: 1.1, transition: { type: "spring", stiffness: 400, damping: 12 } },
};

const arrow: Variants = {
  rest: { opacity: 0, x: -4, y: 4 },
  hover: { opacity: 1, x: 0, y: 0, transition: { duration: 0.2 } },
};

export function ServicesStrip() {
  return (
    <section aria-labelledby="populyar-xidmetler" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 id="populyar-xidmetler" className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
              Populyar xidmətlər
            </h2>
            <p className="mt-1 text-sm text-muted">Xidməti seç — onu göstərən salonlar xəritədə açılsın.</p>
          </div>
        </div>

        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
        >
          {services.map(({ name, q, icon: Icon, count }) => (
            <motion.li key={name} variants={item}>
              <Link href={`/xerite?q=${encodeURIComponent(q)}`} className="block h-full rounded-2xl">
                <motion.div
                  variants={card}
                  initial="rest"
                  whileHover="hover"
                  className="group relative flex h-full flex-col gap-4 rounded-2xl border border-line bg-bg p-4 transition-[border-color,box-shadow] duration-300 hover:border-brand-300 hover:shadow-[0_18px_40px_-24px_rgb(108_79_232/0.55)] dark:bg-surface-2/50 dark:hover:border-brand-700"
                >
                  <motion.span
                    variants={icon}
                    className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-300 dark:group-hover:bg-brand-400 dark:group-hover:text-ink-950"
                  >
                    <Icon className="size-5" />
                  </motion.span>
                  <span>
                    <span className="block text-sm font-semibold text-fg">{name}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      <MapPin className="size-3" />
                      {count} salon
                    </span>
                  </span>
                  <motion.span variants={arrow} className="absolute top-4 right-4 text-brand-600 dark:text-brand-300">
                    <ArrowUpRight className="size-4" />
                  </motion.span>
                </motion.div>
              </Link>
            </motion.li>
          ))}

          <motion.li variants={item}>
            <Link href="/xerite" className="block h-full rounded-2xl">
              <motion.div
                variants={card}
                initial="rest"
                whileHover="hover"
                className="flex h-full flex-col justify-between gap-4 rounded-2xl bg-ink-900 p-4 text-white dark:bg-brand-400 dark:text-ink-950"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 dark:bg-ink-950/10">
                  <MapPin className="size-5" />
                </span>
                <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                  Bütün xidmətlər
                  <motion.span variants={{ rest: { x: 0 }, hover: { x: 4 } }}>
                    <ArrowRight className="size-4" />
                  </motion.span>
                </span>
              </motion.div>
            </Link>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
