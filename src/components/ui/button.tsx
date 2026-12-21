import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-ink-900 text-white shadow-[0_1px_0_0_rgb(255_255_255/0.12)_inset,0_8px_20px_-8px_rgb(11_16_32/0.5)] hover:bg-ink-800 dark:bg-brand-400 dark:text-ink-950 dark:hover:bg-brand-300",
  accent:
    "bg-brand-600 text-white shadow-[0_8px_24px_-10px_rgb(108_79_232/0.7)] hover:bg-brand-700 dark:bg-brand-400 dark:text-ink-950 dark:hover:bg-brand-300",
  secondary:
    "border border-line-strong bg-surface text-fg hover:border-ink-300 hover:bg-surface-2 dark:hover:border-ink-500",
  ghost: "text-fg hover:bg-surface-2",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: React.ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
