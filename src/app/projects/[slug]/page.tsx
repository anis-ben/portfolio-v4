import { Suspense, ViewTransition } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  projectsData,
} from "@/data/projects.data";
import { CaseStudyGallery } from "@/features/project-detail/CaseStudyGallery";
import { CaseStudyHero } from "@/features/project-detail/CaseStudyHero";
import { CaseStudyLightboxProvider } from "@/features/project-detail/CaseStudyLightboxContext";
import { CaseStudyNarrative } from "@/features/project-detail/CaseStudyNarrative";
import { CaseStudyTopBar } from "@/features/project-detail/CaseStudyTopBar";
import { NextProjectBanner } from "@/features/project-detail/NextProjectBanner";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const heroImage = project.visualSlots[2].imageSrc;

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      type: "article",
      images: [
        {
          url: heroImage,
          alt: project.visualSlots[2].alt,
        },
      ],
    },
  };
}

async function ProjectCaseStudyContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const currentIndex = projectsData.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projectsData[currentIndex];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  if (!project || !nextProject) {
    notFound();
  }

  return (
    <CaseStudyLightboxProvider
      projectTitle={project.title}
      slots={project.visualSlots}
    >
      <CaseStudyTopBar project={project} totalCount={projectsData.length} />

      <main
        id="main-content"
        tabIndex={-1}
        className="bg-obsidian text-ink-light focus:outline-none"
      >
        <CaseStudyHero project={project} />
        <CaseStudyNarrative project={project} />
        <CaseStudyGallery slots={project.visualSlots} />
      </main>

      <NextProjectBanner
        nextProject={nextProject}
        totalCount={projectsData.length}
      />
    </CaseStudyLightboxProvider>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "nav-crossfade",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "nav-crossfade",
      }}
      default="none"
    >
      <div className="min-h-dvh bg-obsidian text-ink-light route-enter-fallback">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1440px] px-5 py-20 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted md:px-14">
              Loading case study…
            </div>
          }
        >
          <ProjectCaseStudyContent paramsPromise={params} />
        </Suspense>
      </div>
    </ViewTransition>
  );
}
