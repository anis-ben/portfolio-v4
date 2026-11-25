"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Pause, Play } from "lucide-react";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";
import { testimonialsData } from "@/data/testimonials.data";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

/**
 * Dual-row opposing horizontal testimonial marquee (What Clients Are Saying)
 * with glass-bordered dark cards, client portraits, and accessible pause controls.
 */
export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);
  const tweensRef = useRef<gsap.core.Tween[]>([]);
  const isPausedRef = useRef(false);
  const reduceMotion = useReducedMotionPreference();
  const [isPaused, setIsPaused] = useState(false);

  const rowOne = testimonialsData.filter((item) => item.row === 1);
  const rowTwo = testimonialsData.filter((item) => item.row === 2);

  useGSAP(
    () => {
      registerGsapPlugins();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trackOne = rowOneRef.current;
        const trackTwo = rowTwoRef.current;
        if (!trackOne || !trackTwo) {
          return;
        }

        const t1 = gsap.to(trackOne, {
          xPercent: -50,
          duration: 38,
          ease: "none",
          repeat: -1,
        });

        const t2 = gsap.fromTo(
          trackTwo,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 42,
            ease: "none",
            repeat: -1,
          }
        );

        tweensRef.current = [t1, t2];

        return () => {
          t1.kill();
          t2.kill();
          tweensRef.current = [];
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [] }
  );

  const setHoveredState = (paused: boolean) => {
    if (reduceMotion || isPausedRef.current) {
      return;
    }
    tweensRef.current.forEach((tween) => {
      gsap.to(tween, {
        timeScale: paused ? 0 : 1,
        duration: 0.35,
        ease: "power2.out",
      });
    });
  };

  const toggleManualPause = () => {
    const next = !isPausedRef.current;
    isPausedRef.current = next;
    setIsPaused(next);
    tweensRef.current.forEach((tween) => {
      gsap.to(tween, {
        timeScale: next ? 0 : 1,
        duration: 0.25,
      });
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-obsidian pb-28 pt-12 md:pb-36 md:pt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 text-center md:px-14">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          05 — CLIENT PERSPECTIVES
        </span>
        <h2
          id="testimonials-heading"
          className="display-sheen mt-4 font-display text-[clamp(2.25rem,5.8vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        >
          What Clients Are Saying
        </h2>
      </div>

      <div
        className="mt-14 space-y-4 md:mt-16 md:space-y-5"
        onMouseEnter={() => setHoveredState(true)}
        onMouseLeave={() => setHoveredState(false)}
      >
        <div className="overflow-hidden">
          <div
            ref={rowOneRef}
            className="flex w-max gap-4 will-change-transform md:gap-5"
          >
            {[...rowOne, ...rowOne].map((testimonial, idx) => (
              <TestimonialCard
                key={`${testimonial.id}-r1-${idx}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            ref={rowTwoRef}
            className="flex w-max gap-4 will-change-transform md:gap-5"
          >
            {[...rowTwo, ...rowTwo].map((testimonial, idx) => (
              <TestimonialCard
                key={`${testimonial.id}-r2-${idx}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </div>

      {!reduceMotion ? (
        <div className="mx-auto mt-6 flex max-w-[1440px] justify-end px-5 md:px-14">
          <button
            type="button"
            onClick={toggleManualPause}
            aria-pressed={isPaused}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-surface-dark/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-white/35 hover:text-white"
          >
            {isPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            {isPaused ? "Resume Quotes" : "Pause Quotes"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
