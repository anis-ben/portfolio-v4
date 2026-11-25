"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowIndicator } from "@/components/atoms/ArrowIndicator";
import { PillLink } from "@/components/atoms/PillButton";
import { BentoMediaFrame } from "@/components/molecules/BentoMediaFrame";
import { projectsData } from "@/data/projects.data";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";

/**
 * Rising Dark Obsidian Sheet containing 5 Sticky Stacking Project Cards (01-05),
 * each pairing a compact header strip with a 3-image asymmetric Bento showcase.
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");

          cards.forEach((card, index) => {
            const nextCard = cards[index + 1];
            if (!nextCard) {
              return;
            }

            gsap.to(card, {
              scale: 0.94,
              opacity: 0.68,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 82%",
                end: "top 22%",
                scrub: true,
              },
            });
          });
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="sheet-dark relative z-20 -mt-8 pb-28 pt-20 md:-mt-12 md:pb-36 md:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-14">
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            03 — SELECTED WORKS
          </span>
          <h2
            id="projects-heading"
            className="display-sheen mt-4 font-display text-[clamp(2.1rem,7.6vw,6.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]"
          >
            PROJECTS
          </h2>
        </div>

        <div className="mt-14 space-y-8 md:mt-20 md:space-y-12">
          {projectsData.map((project, idx) => (
            <article
              key={project.slug}
              data-project-card
              style={{
                top: `calc(5.25rem + ${idx * 18}px)`,
                zIndex: idx + 1,
              }}
              className="rounded-[1.75rem] border border-white/12 bg-surface-dark p-5 shadow-[0_24px_64px_-20px_rgba(0,0,0,0.85)] will-change-transform sm:p-7 md:sticky md:p-9"
            >
              {/* Card Header */}
              <header className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-display text-3xl font-extrabold tabular-nums tracking-tight text-white md:text-5xl">
                    {project.index}
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-accent-glow">
                      {project.projectType} · {project.year}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-tight text-white md:text-3xl">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <PillLink
                  href={`/projects/${project.slug}`}
                  variant="outline-dark"
                  transitionTypes={["nav-forward"]}
                  className="self-start sm:self-auto"
                >
                  LIVE PROJECT
                  <ArrowIndicator />
                </PillLink>
              </header>

              {/* 3-Image Asymmetric Bento Showcase Grid */}
              <div className="mt-5 grid gap-3.5 md:mt-6 md:grid-cols-12 md:gap-4">
                <div className="grid gap-3.5 md:col-span-5 md:gap-4">
                  <BentoMediaFrame
                    slot={project.visualSlots[0]}
                    aspectClassName="aspect-[16/10]"
                    sizes="(max-width: 768px) 100vw, 38vw"
                  />
                  <BentoMediaFrame
                    slot={project.visualSlots[1]}
                    aspectClassName="aspect-[16/10]"
                    sizes="(max-width: 768px) 100vw, 38vw"
                  />
                </div>

                <div className="md:col-span-7">
                  <BentoMediaFrame
                    slot={project.visualSlots[2]}
                    aspectClassName="aspect-[4/5] md:h-full md:aspect-auto"
                    sizes="(max-width: 768px) 100vw, 55vw"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
