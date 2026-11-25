"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import { ArrowDownToLine } from "lucide-react";
import { ArrowIndicator } from "@/components/atoms/ArrowIndicator";
import { PillButton, PillLink } from "@/components/atoms/PillButton";
import { portfolioProfile } from "@/data/portfolio.data";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import { useAnchorScroll } from "@/lib/use-anchor-scroll";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

const AboutFloatingShapes = dynamic(
  () => import("@/features/about/AboutFloatingShapes"),
  { ssr: false }
);

interface BioToken {
  text: string;
  accent?: boolean;
}

const ABOUT_TOKENS: readonly BioToken[] = [
  { text: "Over" },
  { text: "the" },
  { text: "past" },
  { text: "six" },
  { text: "years" },
  { text: "I" },
  { text: "have" },
  { text: "partnered" },
  { text: "with" },
  { text: "product-led" },
  { text: "startups," },
  { text: "luxury" },
  { text: "houses," },
  { text: "and" },
  { text: "creative" },
  { text: "studios" },
  { text: "to" },
  { text: "fuse" },
  { text: "sculptural", accent: true },
  { text: "3D", accent: true },
  { text: "craft", accent: true },
  { text: "with" },
  { text: "razor-sharp" },
  { text: "digital" },
  { text: "product" },
  { text: "design." },
  { text: "Every" },
  { text: "frame" },
  { text: "is" },
  { text: "engineered" },
  { text: "for" },
  { text: "60fps", accent: true },
  { text: "fluidity,", accent: true },
  { text: "unmistakable" },
  { text: "spatial", accent: true },
  { text: "hierarchy,", accent: true },
  { text: "and" },
  { text: "commercial" },
  { text: "clarity." },
];

/**
 * About section featuring outline-to-fill scroll-scrubbed heading,
 * word-by-word luminance highlight reveal, and lazy-loaded floating 3D primitives.
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingFillRef = useRef<HTMLSpanElement>(null);
  const shapesWrapRef = useRef<HTMLDivElement>(null);
  const scrollToAnchor = useAnchorScroll();
  const reduceMotion = useReducedMotionPreference();

  useGSAP(
    () => {
      registerGsapPlugins();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fillEl = headingFillRef.current;
        const words = gsap.utils.toArray<HTMLElement>("[data-about-word]");

        if (fillEl) {
          gsap.fromTo(
            fillEl,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                end: "top 32%",
                scrub: 0.7,
              },
            }
          );
        }

        if (words.length > 0) {
          gsap.fromTo(
            words,
            { color: "#4A4A55" },
            {
              color: (index: number) => {
                const token = ABOUT_TOKENS[index];
                return token?.accent ? "#C084FC" : "#FFFFFF";
              },
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-about-paragraph]",
                start: "top 78%",
                end: "bottom 48%",
                scrub: 0.65,
              },
            }
          );
        }

        if (shapesWrapRef.current) {
          gsap.fromTo(
            shapesWrapRef.current,
            { y: 40 },
            {
              y: -40,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }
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
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="container-guides relative overflow-hidden bg-obsidian py-28 md:py-44"
    >
      {/* Parallax Wrapper for Lightweight 3D Floating Primitives */}
      <div
        ref={shapesWrapRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <AboutFloatingShapes />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-5 text-center md:px-14">
        <span className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          01 — PHILOSOPHY &amp; CRAFT
        </span>

        {/* Outline-to-Fill Scroll-Driven Heading */}
        <h2
          id="about-heading"
          className="relative inline-block font-display text-[clamp(2.25rem,7.4vw,6.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]"
        >
          <span className="display-outline select-none">
            {portfolioProfile.aboutHeading}
          </span>
          <span
            ref={headingFillRef}
            aria-hidden="true"
            className="display-sheen absolute inset-0 block"
            style={
              reduceMotion ? undefined : { clipPath: "inset(100% 0% 0% 0%)" }
            }
          >
            {portfolioProfile.aboutHeading}
          </span>
        </h2>

        {/* Scroll-Scrubbed Word-by-Word Highlight Reveal */}
        <p
          data-about-paragraph
          aria-label={portfolioProfile.aboutBody}
          className="mt-10 max-w-[44ch] text-lg font-medium leading-[1.6] tracking-[-0.01em] text-white sm:text-xl md:mt-12 md:text-2xl"
        >
          {ABOUT_TOKENS.map((token, index) => (
            <span key={`${token.text}-${index}`}>
              <span
                data-about-word
                aria-hidden="true"
                className={
                  reduceMotion
                    ? token.accent
                      ? "text-accent-glow"
                      : "text-white"
                    : "text-[#4A4A55]"
                }
              >
                {token.text}
              </span>
              {index < ABOUT_TOKENS.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:mt-12">
          <PillButton
            variant="primary-glow"
            onClick={scrollToContact}
            className="shadow-[0_0_28px_-6px_rgba(124,58,237,0.7)]"
          >
            CONTACT ME
            <ArrowIndicator />
          </PillButton>

          <PillLink
            href="/mohamed-vance-cv.pdf"
            download="Mohamed-Vance-Resume-2026.pdf"
            variant="outline-dark"
          >
            <ArrowDownToLine size={15} aria-hidden="true" />
            DOWNLOAD RESUME
          </PillLink>
        </div>
      </div>
    </section>
  );
}
