"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import type { VisualSlot } from "@/data/schemas";
import { EASE_TUPLE } from "@/lib/motion-presets";
import { cn } from "@/lib/cn";
import { useCaseStudyLightbox } from "@/features/project-detail/CaseStudyLightboxContext";

interface CaseStudyGalleryProps {
  slots: readonly [VisualSlot, VisualSlot, VisualSlot];
}

/**
 * Full-width dark Bento gallery displaying curated high-resolution renders
 * with staggered scroll reveals and accessible click/keyboard Lightbox triggers.
 */
export function CaseStudyGallery({ slots }: CaseStudyGalleryProps) {
  const lightbox = useCaseStudyLightbox();

  const orderedCards = [
    { slot: slots[2], originalIndex: 2, wide: true },
    { slot: slots[0], originalIndex: 0, wide: false },
    { slot: slots[1], originalIndex: 1, wide: false },
  ] as const;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="gallery"
        aria-labelledby="gallery-heading"
        className="sheet-dark relative z-20 -mt-8 pb-20 pt-16 md:-mt-12 md:pb-28 md:pt-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-glow">
                02 — VISUAL SHOWCASE
              </span>
              <h2
                id="gallery-heading"
                className="display-sheen mt-3 font-display text-3xl font-extrabold uppercase tracking-tight md:text-5xl"
              >
                Bento Render Study
              </h2>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              Click any frame to inspect fullscreen · Esc / Arrows enabled
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
            {orderedCards.map(({ slot, originalIndex, wide }, idx) => (
              <motion.article
                key={slot.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: EASE_TUPLE,
                }}
                className={cn(
                  "group relative overflow-hidden rounded-[1.5rem] border border-white/12 bg-surface-dark",
                  wide ? "md:col-span-2" : ""
                )}
              >
                <button
                  type="button"
                  onClick={(event) =>
                    lightbox?.openIndex(originalIndex, event.currentTarget)
                  }
                  aria-label={`Inspect ${slot.title} fullscreen`}
                  className="block w-full cursor-pointer text-left"
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden",
                      wide ? "aspect-[16/9]" : "aspect-[16/10]"
                    )}
                  >
                    <Image
                      src={slot.imageSrc}
                      alt={slot.alt}
                      fill
                      sizes={
                        wide
                          ? "(max-width: 768px) 100vw, 92vw"
                          : "(max-width: 768px) 100vw, 46vw"
                      }
                      quality={85}
                      className="object-cover object-center transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent"
                    />
                    <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-obsidian/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors group-hover:border-accent-glow group-hover:text-accent-glow">
                      <Expand size={12} aria-hidden="true" />
                      EXPAND
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4 md:px-6 md:py-5">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-glow">
                        {slot.shaderPreset}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white md:text-xl">
                        {slot.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted">
                        {slot.caption}
                      </p>
                    </div>

                    <div
                      aria-hidden="true"
                      className="flex shrink-0 items-center gap-1.5"
                    >
                      {slot.palette.map((hex) => (
                        <span
                          key={hex}
                          className="size-4 rounded-full border border-white/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
