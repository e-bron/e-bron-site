import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <defs>
        <linearGradient id="ebron-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d48b4d" />
          <stop offset="1" stopColor="#8f4620" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#ebron-g)" />
      <path
        d="M10 16.5h12a6 6 0 1 0-1.76 4.24"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24.5" cy="8.5" r="1.9" fill="#f5e6d6" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="E-Bron ana səhifə">
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6" />
      <span className="font-display text-[1.2rem] font-semibold tracking-tight text-fg">
        E<span className="text-brand-600 dark:text-brand-400">-</span>Bron
      </span>
    </Link>
  );
}
