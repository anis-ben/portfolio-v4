import Image from "next/image";
import { SectionBadge } from "@/components/atoms/SectionBadge";
import type { ProjectItem } from "@/data/schemas";
import { LaunchShowcaseButton } from "@/features/project-detail/CaseStudyLightboxContext";

interface CaseStudyHeroProps {
  project: ProjectItem;
}

/**
 * Case study Hero header pairing architectural display typography, project metadata,
 * interactive showcase launch CTA, and priority-loaded full-bleed hero frame.
 */
export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  const heroSlot = project.visualSlots[2];

  return (
    <section
      aria-labelledby="case-study-title"
      className="container-guides relative bg-obsidian pb-20 pt-10 md:pb-28 md:pt-16"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-14">
        {/* Eyebrow & Classification */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-glow">
            {project.projectType} · {project.year}
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            {project.client}
          </span>
        </div>

        {/* Display Headline + Overview */}
        <h1
          id="case-study-title"
          className="display-sheen mt-5 font-display text-[clamp(1.38rem,5.4vw,5.5rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] sm:text-[clamp(2.25rem,6vw,5.5rem)]"
        >
          {project.title}
        </h1>

        <div className="mt-6 grid items-end gap-8 border-b border-white/12 pb-10 lg:grid-cols-12 lg:pb-12">
          <div className="lg:col-span-7">
            <p className="font-display text-lg font-semibold tracking-tight text-white md:text-2xl">
              {project.subtitle}
            </p>
            <p className="mt-3 max-w-[58ch] text-base leading-[1.65] text-ink-muted md:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <ul aria-label="Technology stack" className="flex flex-wrap gap-2 lg:justify-end">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <SectionBadge tone="dark">{tech}</SectionBadge>
                </li>
              ))}
            </ul>

            <LaunchShowcaseButton
              label="VISIT LIVE EXPERIENCE"
              slotIndex={2}
            />
          </div>
        </div>

        {/* Full-Bleed Priority Hero Visual */}
        <figure className="mt-10 md:mt-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] border border-white/12 bg-surface-dark md:aspect-[21/10] md:rounded-[2.25rem]">
            <Image
              src={heroSlot.imageSrc}
              alt={heroSlot.alt}
              fill
              priority
              quality={85}
              sizes="(max-width: 768px) 100vw, 92vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 p-5 md:p-8">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-glow">
                  {heroSlot.shaderPreset} · HERO VIEWPORT
                </span>
                <p className="mt-1 font-display text-base font-bold tracking-tight text-white md:text-xl">
                  {heroSlot.title}
                </p>
              </div>
              <p className="max-w-[42ch] text-xs leading-relaxed text-ink-light/85 md:text-sm">
                {heroSlot.caption}
              </p>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
