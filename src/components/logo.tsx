import Link from "next/link";
import { cn } from "@/lib/utils";

// The same mark as the mobile app's icon: white scissors on near-black.
const SCISSORS =
  "M24.63 8.44L24.38 8.29L22.14 8.29L21.86 8.42L18.00 12.22L16.67 13.47L16.56 13.62L16.56 13.76L16.67 13.93L17.81 15.06L18.13 15.17L18.41 15.14L18.53 15.06L24.62 9.03L24.75 8.80L24.74 8.62ZM7.96 8.42L7.62 8.85L7.34 9.34L7.16 9.83L7.05 10.37L7.05 11.18L7.16 11.71L7.44 12.41L7.80 13.00L8.20 13.42L8.78 13.87L9.35 14.16L9.82 14.31L10.23 14.39L11.02 14.39L11.59 14.26L12.09 14.07L14.10 16.04L12.19 17.92L12.06 17.92L11.57 17.75L10.95 17.63L10.41 17.63L9.53 17.80L8.67 18.21L8.21 18.58L7.68 19.19L7.33 19.81L7.11 20.46L7.04 20.94L7.05 21.57L7.10 21.92L7.28 22.50L7.57 23.04L7.79 23.36L8.37 23.94L8.97 24.34L9.52 24.57L10.26 24.74L10.85 24.75L11.53 24.63L11.85 24.51L12.42 24.23L12.88 23.89L13.24 23.55L13.70 22.92L13.97 22.38L14.10 21.93L14.16 21.59L14.16 20.63L14.04 20.14L13.84 19.60L15.70 17.80L20.72 22.74L21.65 23.60L22.12 23.78L24.55 23.78L24.81 23.64L24.91 23.52L24.96 23.25L24.91 23.13L24.66 22.81L18.00 16.42L13.87 12.58L13.82 12.46L13.98 12.05L14.15 11.29L14.16 10.46L14.10 10.01L13.92 9.45L13.70 9.02L13.35 8.52L12.96 8.13L12.32 7.67L11.97 7.51L11.43 7.32L11.08 7.26L10.16 7.26L9.56 7.38L9.01 7.61L8.31 8.09ZM10.22 19.34L10.96 19.34L11.56 19.56L11.76 19.69L12.14 20.09L12.34 20.42L12.46 20.76L12.49 21.15L12.46 21.53L12.22 22.12L11.85 22.52L11.55 22.74L11.32 22.85L10.89 22.97L10.52 22.98L10.11 22.91L9.59 22.69L9.29 22.43L8.99 22.05L8.87 21.81L8.76 21.41L8.76 20.88L8.87 20.52L9.10 20.11L9.41 19.77L9.69 19.56ZM15.63 15.58L15.77 15.58L15.95 15.66L16.10 15.84L16.15 16.03L16.12 16.20L16.01 16.36L15.87 16.43L15.50 16.42L15.32 16.25L15.26 16.08L15.36 15.73ZM10.22 9.04L10.96 9.04L11.56 9.26L11.90 9.54L12.22 9.91L12.45 10.49L12.46 11.07L12.34 11.50L12.22 11.74L11.74 12.26L11.45 12.44L10.98 12.61L10.29 12.61L9.91 12.50L9.52 12.27L9.05 11.80L8.88 11.46L8.76 11.06L8.74 10.66L8.82 10.29L8.94 10.01L9.10 9.78L9.40 9.44L9.65 9.26Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <rect width="32" height="32" rx="9" fill="#030910" />
      {/* A hairline edge so the dark tile does not melt into the dark theme. */}
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="none" stroke="#fff" strokeOpacity="0.14" />
      <path fill="#fff" fillRule="evenodd" d={SCISSORS} />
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
