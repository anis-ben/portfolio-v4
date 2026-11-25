"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { ProcessStep } from "@/data/schemas";
import { cn } from "@/lib/cn";
import { EASE_TUPLE } from "@/lib/motion-presets";

interface ProcessAccordionItemProps {
  step: ProcessStep;
  isActive: boolean;
  onToggle: (slug: string) => void;
}

/**
 * Accessible stacked pill accordion row modeled after the MY PROCESS reference sequence,
 * using Motion layout + AnimatePresence transitions and electric violet active highlighting.
 */
export function ProcessAccordionItem({
  step,
  isActive,
  onToggle,
}: ProcessAccordionItemProps) {
  const panelId = useId();
  const triggerId = useId();

  return (
    <motion.div
      layout="position"
      transition={{ duration: 0.35, ease: EASE_TUPLE }}
      className={cn(
        "rounded-[1.75rem] border transition-[background-color,border-color,color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isActive
          ? "border-accent-glow/75 bg-accent-primary text-white shadow-[0_12px_36px_-12px_rgba(124,58,237,0.55)]"
          : "border-white/14 bg-surface-dark text-ink-light hover:border-white/30"
      )}
    >
      <button
        id={triggerId}
        type="button"
        aria-expanded={isActive}
        aria-controls={panelId}
        onClick={() => onToggle(step.slug)}
        className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left md:px-8 md:py-6"
      >
        <div className="flex items-baseline gap-5 md:gap-8">
          <span
            className={cn(
              "font-mono text-sm font-medium tabular-nums md:text-base",
              isActive ? "text-white/90" : "text-ink-muted"
            )}
          >
            {step.index}
          </span>
          <span className="font-display text-xl font-bold tracking-tight md:text-3xl">
            {step.title}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span
            className={cn(
              "hidden font-mono text-[11px] uppercase tracking-[0.14em] sm:inline",
              isActive ? "text-white/90" : "text-ink-muted"
            )}
          >
            {step.duration}
          </span>
          <ChevronDown
            aria-hidden="true"
            size={20}
            className={cn(
              "transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isActive ? "rotate-180 text-white" : "text-ink-muted"
            )}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isActive ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE_TUPLE }}
            className="border-t border-white/20 px-6 pb-6 pt-4 md:px-8 md:pb-7"
          >
            <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-start">
              <p className="text-sm leading-relaxed text-white/95 md:text-base">
                {step.summary}
              </p>
              <ul className="space-y-1.5 font-mono text-xs uppercase tracking-[0.08em] text-white/90">
                {step.deliverables.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
