import { ArrowLeft } from "lucide-react";
import { PillLink } from "@/components/atoms/PillButton";
import { SectionBadge } from "@/components/atoms/SectionBadge";
import type { ProjectItem } from "@/data/schemas";

interface CaseStudyTopBarProps {
  project: ProjectItem;
  totalCount: number;
}

/**
 * Persistent minimal Obsidian header bar for project case study routes,
 * returning smoothly to Home (#projects) with directional View Transition support.
 */
export function CaseStudyTopBar({ project, totalCount }: CaseStudyTopBarProps) {
  const paddedTotal = String(totalCount).padStart(2, "0");

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:h-20 md:px-14">
        <PillLink
          href="/#projects"
          variant="outline-dark"
          transitionTypes={["nav-back"]}
          className="px-4 py-2 text-[11px]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>BACK TO PROJECTS</span>
        </PillLink>

        <div className="hidden min-w-0 items-center gap-3 md:flex">
          <span className="truncate font-display text-sm font-bold uppercase tracking-tight text-white">
            {project.title}
          </span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            {project.client}
          </span>
        </div>

        <SectionBadge tone="accent" className="tabular-nums">
          {project.index} / {paddedTotal}
        </SectionBadge>
      </div>
    </header>
  );
}
