import { z } from "zod";
import { ProcessStepSchema, type ProcessStep } from "@/data/schemas";

const rawProcessSteps: ProcessStep[] = [
  {
    index: "01",
    slug: "discover",
    title: "Discover",
    summary:
      "Audit product positioning, user friction, and visual differentiation to isolate the singular 3D and editorial thesis that makes the brand unmistakable.",
    deliverables: [
      "Product & Audience Audit",
      "Visual Direction Moodboards",
      "Performance & WebGL Feasibility Spec",
    ],
    duration: "Week 1",
  },
  {
    index: "02",
    slug: "define",
    title: "Define",
    summary:
      "Lock the information architecture, type scale, surface cadence, and motion timing rules before a single shader or component enters production.",
    deliverables: [
      "Chapter Storyboard & Wireframes",
      "Design Token & Motion System",
      "3D Asset & Shader Budget",
    ],
    duration: "Week 2",
  },
  {
    index: "03",
    slug: "design",
    title: "Design",
    summary:
      "Sculpt bespoke 3D focal forms, craft studio lighting rigs, and compose high-contrast editorial layouts that hold their clarity static or in motion.",
    deliverables: [
      "High-Poly & Real-Time 3D Assets",
      "Responsive Figma UI System",
      "Interactive Motion Prototypes",
    ],
    duration: "Weeks 3–4",
  },
  {
    index: "04",
    slug: "build-and-ship",
    title: "Build & Ship",
    summary:
      "Translate the system into strict TypeScript, React Three Fiber, GSAP ScrollTrigger, and Next.js App Router — verified for 60fps smoothness and WCAG AA accessibility.",
    deliverables: [
      "Production Next.js + WebGL Build",
      "Reduced-Motion & Mobile QA",
      "Core Web Vitals Optimization",
    ],
    duration: "Weeks 5–6",
  },
];

export const processData: readonly ProcessStep[] = z
  .array(ProcessStepSchema)
  .parse(rawProcessSteps);
