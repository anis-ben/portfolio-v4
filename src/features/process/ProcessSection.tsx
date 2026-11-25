"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import { ProcessAccordionItem } from "@/components/molecules/ProcessAccordionItem";
import { processData } from "@/data/process.data";

/**
 * Interactive stacked MY PROCESS accordion pills with electric-violet active state
 * and smooth Motion layout transitions.
 */
export function ProcessSection() {
  const [activeSlug, setActiveSlug] = useState<string>(
    processData[0]?.slug ?? "discover"
  );

  const handleToggle = (slug: string) => {
    setActiveSlug((current) => (current === slug ? "" : slug));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="process"
        aria-labelledby="process-heading"
        className="container-guides relative bg-obsidian py-24 md:py-32"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-glow">
                MY PROCESS
              </span>
              <h2
                id="process-heading"
                className="display-sheen mt-3 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]"
              >
                DISCIPLINED CRAFT, FOUR PHASES
              </h2>
            </div>

            <p className="max-w-[38ch] text-sm leading-relaxed text-ink-muted md:text-base">
              Every engagement moves from crisp strategic clarity to 60fps
              production engineering without wasted sprints.
            </p>
          </div>

          <div className="mt-12 space-y-3.5 md:mt-16 md:space-y-4">
            {processData.map((step) => (
              <ProcessAccordionItem
                key={step.slug}
                step={step}
                isActive={activeSlug === step.slug}
                onToggle={handleToggle}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
