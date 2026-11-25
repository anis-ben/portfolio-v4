import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "dark" | "light" | "accent";

const TONE_CLASSES: Record<BadgeTone, string> = {
  dark: "border-white/15 bg-surface-dark/80 text-ink-light",
  light: "border-ink-dark/15 bg-surface-light text-ink-dark",
  accent: "border-accent-glow/40 bg-accent-primary/15 text-accent-glow",
};

interface SectionBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function SectionBadge({
  children,
  tone = "dark",
  className,
}: SectionBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5",
        "font-mono text-[11px] font-medium uppercase tracking-[0.14em]",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
