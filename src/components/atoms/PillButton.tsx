import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type PillVariant = "primary-glow" | "outline-dark" | "outline-light";

const VARIANT_CLASSES: Record<PillVariant, string> = {
  "primary-glow": [
    "bg-gradient-to-b from-[#8B5CF6] via-[#7C3AED] to-[#4C1D95]",
    "text-white border border-accent-glow/75",
    "hover:brightness-110",
  ].join(" "),
  "outline-dark": [
    "bg-transparent text-ink-light border border-white/25",
    "hover:border-accent-glow/80 hover:bg-white/[0.06]",
  ].join(" "),
  "outline-light": [
    "bg-transparent text-ink-dark border border-ink-dark/25",
    "hover:bg-ink-dark hover:text-surface-light",
  ].join(" "),
};

const BASE_PILL_CLASSES = [
  "group inline-flex min-h-11 items-center justify-center gap-2.5",
  "rounded-full px-6 py-2.5",
  "font-mono text-xs font-medium uppercase tracking-[0.14em]",
  "cursor-pointer select-none",
  "transition-[transform,opacity,background-color,border-color,color,filter] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  "disabled:pointer-events-none disabled:opacity-50",
].join(" ");

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PillVariant;
  children: ReactNode;
}

export function PillButton({
  variant = "primary-glow",
  className,
  type = "button",
  children,
  ...props
}: PillButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE_PILL_CLASSES, VARIANT_CLASSES[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface PillLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: PillVariant;
  external?: boolean;
  transitionTypes?: string[];
  children: ReactNode;
}

export function PillLink({
  href,
  variant = "outline-dark",
  external = false,
  transitionTypes,
  className,
  children,
  ...props
}: PillLinkProps) {
  const classes = cn(BASE_PILL_CLASSES, VARIANT_CLASSES[variant], className);
  const pathWithoutQuery = href.split(/[?#]/)[0] ?? "";
  const isFileAsset =
    Boolean(props.download) || /\.[a-z0-9]{2,5}$/i.test(pathWithoutQuery);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  // File downloads must never use next/link so viewport prefetching cannot
  // trigger background file downloads (or download-manager intercepts) while browsing.
  if (isFileAsset) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} transitionTypes={transitionTypes} className={classes} {...props}>
      {children}
    </Link>
  );
}
