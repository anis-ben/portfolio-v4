import Image from "next/image";
import Link from "next/link";
import { ArrowIndicator } from "@/components/atoms/ArrowIndicator";
import { portfolioProfile } from "@/data/portfolio.data";
import type { ProjectItem } from "@/data/schemas";

interface NextProjectBannerProps {
  nextProject: ProjectItem;
  totalCount: number;
}

/**
 * Edge-to-edge dark interactive footer banner transitioning directly into the next project
 * in the portfolio sequence (01 -> 02 -> ... -> 05 -> 01).
 */
export function NextProjectBanner({
  nextProject,
  totalCount,
}: NextProjectBannerProps) {
  const heroSlot = nextProject.visualSlots[2];
  const paddedTotal = String(totalCount).padStart(2, "0");

  return (
    <footer className="border-t border-white/12 bg-obsidian">
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 md:px-14 md:pb-16 md:pt-24">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-glow">
          NEXT CASE STUDY · {nextProject.index} / {paddedTotal}
        </span>

        <Link
          href={`/projects/${nextProject.slug}`}
          transitionTypes={["nav-forward"]}
          className="group mt-5 grid items-center gap-8 rounded-[1.75rem] border border-white/15 bg-surface-dark p-6 transition-[border-color,background-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent-glow/65 hover:bg-surface-dark/90 md:grid-cols-12 md:p-8"
        >
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {nextProject.client} · {nextProject.year}
            </p>
            <h2 className="display-sheen mt-2 font-display text-[clamp(1.35rem,4.5vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-[clamp(2rem,4.5vw,3.75rem)]">
              {nextProject.title}
            </h2>
            <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-muted md:text-base">
              {nextProject.subtitle}
            </p>
            <span className="mt-6 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors group-hover:text-accent-glow">
              OPEN CASE STUDY
              <ArrowIndicator />
            </span>
          </div>

          <div className="md:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.125rem] border border-white/12 bg-obsidian">
              <Image
                src={heroSlot.imageSrc}
                alt={heroSlot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 460px"
                className="object-cover object-center transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </Link>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <p>{portfolioProfile.copyright}</p>
          <Link
            href="/#projects"
            transitionTypes={["nav-back"]}
            className="inline-flex min-h-11 items-center text-ink-light transition-colors hover:text-accent-glow"
          >
            VIEW ALL PROJECTS
          </Link>
        </div>
      </div>
    </footer>
  );
}
