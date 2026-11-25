import { ArrowLeft } from "lucide-react";
import { PillLink } from "@/components/atoms/PillButton";
import { SectionBadge } from "@/components/atoms/SectionBadge";

export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-guides flex min-h-dvh flex-col items-center justify-center bg-obsidian px-5 py-24 text-center text-ink-light focus:outline-none md:px-14"
    >
      <SectionBadge tone="accent">404 — ROUTE NOT FOUND</SectionBadge>

      <h1 className="display-sheen mt-6 font-display text-[clamp(3rem,10vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em]">
        OFF COURSE
      </h1>

      <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink-muted md:text-lg">
        The case study or portfolio archive route you requested does not exist
        or has been moved.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <PillLink
          href="/"
          variant="primary-glow"
          transitionTypes={["nav-back"]}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          RETURN TO PORTFOLIO
        </PillLink>

        <PillLink
          href="/#projects"
          variant="outline-dark"
          transitionTypes={["nav-back"]}
        >
          VIEW SELECTED WORKS
        </PillLink>
      </div>
    </main>
  );
}
