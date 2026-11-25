"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { Pause, Play } from "lucide-react";
import { portfolioProfile } from "@/data/portfolio.data";
import type { MarqueeShowcaseItem } from "@/data/schemas";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap-config";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

function BrandMarkSvg({ id }: { id: string }) {
  switch (id) {
    case "nextlevel":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 18V6l8 8 8-8v12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "aura-labs":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case "solaris":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" aria-hidden="true">
          <polygon points="12,3 21,19 3,19" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case "cyberpulse":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8 12h2.5l1.5-3 2 6 1.5-3H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "vortex":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 4a8 8 0 1 0 8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M12 8a4 4 0 1 0 4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" aria-hidden="true">
          <path d="M5 19L19 5M5 5l6 6m2 2l6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
}

function ShowcaseMarqueeCard({ item }: { item: MarqueeShowcaseItem }) {
  return (
    <article className="group relative w-[300px] shrink-0 overflow-hidden rounded-[1.25rem] border border-white/12 bg-surface-dark sm:w-[360px] md:w-[410px]">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={item.imageSrc}
          alt={`${item.title} — ${item.category}`}
          fill
          loading="eager"
          sizes="(max-width: 768px) 300px, 410px"
          className="object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent"
        />
        <div className="relative z-10 flex h-full flex-col justify-end p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-glow">
            {item.category}
          </span>
          <h3 className="mt-1 font-display text-base font-bold tracking-tight text-white md:text-lg">
            {item.title}
          </h3>
        </div>
      </div>
    </article>
  );
}

/**
 * Monochrome brand partner strip + opposing dual-row infinite showcase marquee
 * with GSAP scroll-velocity responsiveness, hover pause, and accessible Pause control.
 */
export function ShowcaseMarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneTrackRef = useRef<HTMLDivElement>(null);
  const rowTwoTrackRef = useRef<HTMLDivElement>(null);
  const tweensRef = useRef<gsap.core.Tween[]>([]);
  const isPausedRef = useRef(false);
  const reduceMotion = useReducedMotionPreference();
  const [isPaused, setIsPaused] = useState(false);

  const rowOneItems = portfolioProfile.marqueeShowcase.filter((item) => item.row === 1);
  const rowTwoItems = portfolioProfile.marqueeShowcase.filter((item) => item.row === 2);

  useGSAP(
    () => {
      registerGsapPlugins();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trackOne = rowOneTrackRef.current;
        const trackTwo = rowTwoTrackRef.current;
        if (!trackOne || !trackTwo) {
          return;
        }

        const tweenOne = gsap.to(trackOne, {
          xPercent: -50,
          duration: 34,
          ease: "none",
          repeat: -1,
        });

        const tweenTwo = gsap.fromTo(
          trackTwo,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 38,
            ease: "none",
            repeat: -1,
          }
        );

        tweensRef.current = [tweenOne, tweenTwo];

        let resetTimer: ReturnType<typeof setTimeout> | null = null;

        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (isPausedRef.current) {
              return;
            }
            const velocity = Math.min(2.4, 1 + Math.abs(self.getVelocity()) / 1400);
            gsap.to([tweenOne, tweenTwo], {
              timeScale: velocity,
              duration: 0.25,
              overwrite: "auto",
            });
            if (resetTimer) {
              clearTimeout(resetTimer);
            }
            resetTimer = setTimeout(() => {
              gsap.to([tweenOne, tweenTwo], {
                timeScale: isPausedRef.current ? 0 : 1,
                duration: 0.65,
                ease: "power2.out",
              });
            }, 140);
          },
        });

        return () => {
          if (resetTimer) {
            clearTimeout(resetTimer);
          }
          st.kill();
          tweenOne.kill();
          tweenTwo.kill();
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
      aria-label="Client partners and showcase reel"
      className="relative overflow-hidden bg-obsidian pb-20 pt-8 md:pb-28 md:pt-12"
    >
      {/* Partner Logo Strip */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-7">
          <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {portfolioProfile.clientLogos.map((partner) => (
              <div
                key={partner.id}
                className="flex items-center justify-center gap-2.5 text-white/65 transition-colors duration-300 hover:text-white"
              >
                <BrandMarkSvg id={partner.id} />
                <span className="font-display text-sm font-bold tracking-tight uppercase">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dual-Row Opposing Horizontal Marquee */}
      <div
        className="mt-12 space-y-4 md:space-y-5"
        onMouseEnter={() => setHoveredState(true)}
        onMouseLeave={() => setHoveredState(false)}
      >
        <div className="overflow-hidden">
          <div
            ref={rowOneTrackRef}
            className="flex w-max gap-4 will-change-transform md:gap-5"
          >
            {[...rowOneItems, ...rowOneItems].map((item, idx) => (
              <ShowcaseMarqueeCard key={`${item.id}-r1-${idx}`} item={item} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            ref={rowTwoTrackRef}
            className="flex w-max gap-4 will-change-transform md:gap-5"
          >
            {[...rowTwoItems, ...rowTwoItems].map((item, idx) => (
              <ShowcaseMarqueeCard key={`${item.id}-r2-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* WCAG 2.2.2 Accessible Motion Pause Control */}
      {!reduceMotion ? (
        <div className="mx-auto mt-6 flex max-w-[1440px] justify-end px-5 md:px-14">
          <button
            type="button"
            onClick={toggleManualPause}
            aria-pressed={isPaused}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-surface-dark/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-white/35 hover:text-white"
          >
            {isPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            {isPaused ? "Resume Reel" : "Pause Reel"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
