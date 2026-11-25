"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import { ArrowIndicator } from "@/components/atoms/ArrowIndicator";
import { PillButton } from "@/components/atoms/PillButton";
import { portfolioProfile } from "@/data/portfolio.data";
import { HeroCanvasFallback } from "@/features/hero/HeroCanvasFallback";
import { cn } from "@/lib/cn";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import { MOTION_DURATION } from "@/lib/motion-presets";
import { useAnchorScroll } from "@/lib/use-anchor-scroll";

const HeroCanvas = dynamic(() => import("@/features/hero/HeroCanvas"), {
  ssr: false,
  loading: () => <HeroCanvasFallback />,
});

const TAG_TONE_CLASSES: Record<string, string> = {
  indigo: "border-accent-glow/40 bg-accent-primary/20 text-white",
  cyan: "border-accent-rim/40 bg-accent-rim/15 text-[#BAE6FD]",
  emerald: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  coral: "border-rose-400/40 bg-rose-500/15 text-rose-200",
};

/**
 * Full-viewport Obsidian Hero section inspired by all 3 reference videos:
 * split architectural display headline flanking the lazy-loaded interactive 3D core,
 * floating discipline pills, bottom descriptor, and glowing gradient-border CTA.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollToAnchor = useAnchorScroll();

  useGSAP(
    () => {
      registerGsapPlugins();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-stagger]", {
          y: 22,
          autoAlpha: 0,
          duration: MOTION_DURATION.reveal,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from("[data-hero-orb]", {
          scale: 0.92,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          clearProps: "transform",
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  const scrollToContact = () => {
    scrollToAnchor("#contact", -24);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Hero showcase"
      className="container-guides relative flex min-h-dvh flex-col justify-between overflow-hidden bg-obsidian pb-10 pt-24 md:pb-14 md:pt-28"
    >
      {/* Subtle atmospheric spotlight halo behind the 3D centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[min(78vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.24) 0%, rgba(56,189,248,0.09) 42%, rgba(7,7,9,0) 72%)",
        }}
      />

      {/* Top availability micro-metadata */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 md:px-14">
        <span
          data-hero-stagger
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
        >
          {portfolioProfile.location}
        </span>
        <span
          data-hero-stagger
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-light/85"
        >
          <span
            aria-hidden="true"
            className="inline-block size-1.5 rounded-full bg-emerald-400"
          />
          {portfolioProfile.availability}
        </span>
      </div>

      {/* Central Split Headline + Interactive 3D Orb */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-5 py-10 md:px-14">
        <div className="relative flex w-full flex-col items-center justify-center gap-6 lg:flex-row lg:justify-between lg:gap-4">
          <h1 className="sr-only">
            {portfolioProfile.heroSplit.left} {portfolioProfile.heroSplit.right}{" "}
            — {portfolioProfile.roleHeadline}
          </h1>

          <div
            data-hero-stagger
            aria-hidden="true"
            translate="no"
            className="display-sheen whitespace-nowrap font-display text-[clamp(1.85rem,4.1vw,4.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] lg:text-left"
          >
            {portfolioProfile.heroSplit.left}
          </div>

          {/* Interactive 3D Centerpiece */}
          <div className="relative flex shrink-0 items-center justify-center">
            <div
              data-hero-orb
              className="gradient-border-mask relative size-[220px] rounded-full bg-[#09090D] p-1.5 shadow-[0_0_80px_-20px_rgba(124,58,237,0.45)] sm:size-[260px] lg:size-[270px] xl:size-[330px]"
            >
              <HeroCanvas />
            </div>

            {/* Editorial Floating Discipline Pills (Video 3 signature) */}
            {portfolioProfile.floatingTags[0] ? (
              <span
                data-hero-stagger
                className={cn(
                  "pointer-events-none absolute -left-3 -top-2 z-20 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md sm:-left-10 sm:top-4 md:text-[11px]",
                  TAG_TONE_CLASSES[portfolioProfile.floatingTags[0].tone]
                )}
              >
                {portfolioProfile.floatingTags[0].label}
              </span>
            ) : null}

            {portfolioProfile.floatingTags[1] ? (
              <span
                data-hero-stagger
                className={cn(
                  "pointer-events-none absolute -bottom-2 -right-3 z-20 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md sm:-right-10 sm:bottom-6 md:text-[11px]",
                  TAG_TONE_CLASSES[portfolioProfile.floatingTags[1].tone]
                )}
              >
                {portfolioProfile.floatingTags[1].label}
              </span>
            ) : null}
          </div>

          <div
            data-hero-stagger
            aria-hidden="true"
            translate="no"
            className="display-sheen whitespace-nowrap font-display text-[clamp(1.85rem,4.1vw,4.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] lg:text-right"
          >
            {portfolioProfile.heroSplit.right}
          </div>
        </div>
      </div>

      {/* Bottom Descriptor & Primary Glowing CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-end md:px-14">
        <p
          data-hero-stagger
          className="max-w-[36ch] font-mono text-xs leading-relaxed uppercase tracking-[0.12em] text-ink-light/85 md:text-[13px]"
        >
          {portfolioProfile.tagline}
        </p>

        <div data-hero-stagger className="shrink-0">
          <PillButton
            variant="primary-glow"
            onClick={scrollToContact}
            className="shadow-[0_0_32px_-6px_rgba(124,58,237,0.75)]"
          >
            CONTACT ME
            <ArrowIndicator />
          </PillButton>
        </div>
      </div>
    </section>
  );
}
