import type { ProjectItem } from "@/data/schemas";

interface CaseStudyNarrativeProps {
  project: ProjectItem;
}

/**
 * Rising High-Contrast Light Editorial Sheet displaying sticky project metadata & KPI impact
 * alongside Challenge, Creative Direction, and Systems Delivery narrative blocks.
 */
export function CaseStudyNarrative({ project }: CaseStudyNarrativeProps) {
  return (
    <section
      aria-labelledby="narrative-heading"
      className="sheet-light relative z-10 pb-24 pt-16 md:pb-32 md:pt-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Sticky Specs + Impact Figures */}
          <aside className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dark-muted">
              01 — CASE DOSSIER
            </span>
            <h2
              id="narrative-heading"
              className="mt-3 break-words font-display text-[clamp(1.6rem,4vw,2.5rem)] font-extrabold uppercase tracking-tight text-ink-dark"
            >
              Architecture &amp; Outcome
            </h2>

            <dl className="mt-8 divide-y divide-ink-dark/12 border-y border-ink-dark/12">
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted">
                  Client
                </dt>
                <dd className="text-right text-sm font-semibold text-ink-dark">
                  {project.client}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted">
                  Role
                </dt>
                <dd className="text-right text-sm font-semibold text-ink-dark">
                  {project.role}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted">
                  Year
                </dt>
                <dd className="font-mono text-sm font-semibold tabular-nums text-ink-dark">
                  {project.year}
                </dd>
              </div>
            </dl>

            <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {project.caseStudy.results.map((result) => (
                <div
                  key={result.label}
                  className="rounded-2xl border border-ink-dark/12 bg-white p-5"
                >
                  <p className="font-display text-2xl font-extrabold tabular-nums tracking-tight text-ink-dark md:text-3xl">
                    {result.metric}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase leading-snug tracking-[0.1em] text-ink-dark-muted">
                    {result.label}
                  </p>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Column: Editorial Narrative Chapters */}
          <div className="space-y-12 lg:col-span-7 md:space-y-16">
            <article className="border-t border-ink-dark/15 pt-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-primary">
                01 / THE CHALLENGE
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-dark md:text-3xl">
                Problem Space &amp; Technical Constraints
              </h3>
              <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-ink-dark-muted md:text-lg">
                {project.caseStudy.challenge}
              </p>
            </article>

            <article className="border-t border-ink-dark/15 pt-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-primary">
                02 / CREATIVE DIRECTION
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-dark md:text-3xl">
                Spatial Engineering &amp; Visual System
              </h3>
              <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-ink-dark-muted md:text-lg">
                {project.caseStudy.solution}
              </p>
            </article>

            <article className="border-t border-ink-dark/15 pt-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-primary">
                03 / PRODUCTION DELIVERABLES
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-dark md:text-3xl">
                Look-Dev, Shaders &amp; Stack
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.techStack.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-ink-dark/12 bg-white px-5 py-4"
                  >
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-dark">
                      {item}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-ink-dark-muted">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
