import { z } from "zod";
import { ServiceSchema, type ServiceItem } from "@/data/schemas";

const rawServices: ServiceItem[] = [
  {
    index: "01",
    slug: "3d-modeling-worlds",
    title: "3D Modeling & Worlds",
    description:
      "Bespoke hard-surface objects, sculptural hero assets, and stylized spatial environments engineered with clean topology for real-time web and high-resolution editorial campaigns.",
    deliverables: [
      "Hero Product & Prop Sculpting",
      "Clean Sub-D & Real-Time Retopology",
      "Procedural Spatial Environments",
    ],
  },
  {
    index: "02",
    slug: "photorealistic-rendering",
    title: "Photorealistic Rendering",
    description:
      "Physically accurate studio lighting, custom dielectric and metallic shaders, and optical camera look-development that elevate physical hardware and luxury packaging before production.",
    deliverables: [
      "PBR Look-Dev & Custom Materials",
      "Studio & Caustic Lighting Rigs",
      "4K Campaign Stills & Turntables",
    ],
  },
  {
    index: "03",
    slug: "interactive-motion-design",
    title: "Interactive Motion Design",
    description:
      "Scroll-choreographed storytelling, executive micro-interactions, and kinetic typography tuned to 60fps GPU budgets using GSAP ScrollTrigger and Lenis.",
    deliverables: [
      "ScrollTrigger Choreography",
      "Product Launch Motion Films",
      "Design System Motion Tokens",
    ],
  },
  {
    index: "04",
    slug: "brand-identity-systems",
    title: "Brand Identity Systems",
    description:
      "Cohesive visual languages uniting bold display typography, dimensional 3D brand marks, and scalable UI component libraries across marketing and product surfaces.",
    deliverables: [
      "3D Dimensional Brand Marks",
      "Editorial Typography & Color Systems",
      "Figma-to-Code Token Architecture",
    ],
  },
  {
    index: "05",
    slug: "webgl-web-experience",
    title: "WebGL & Web Experience",
    description:
      "Production Next.js and React Three Fiber flagships engineered with progressive asset compression, instanced geometry, and effortless accessibility across desktop and mobile.",
    deliverables: [
      "React Three Fiber & Custom GLSL",
      "Next.js App Router Flagships",
      "Core Web Vitals & 60fps Tuning",
    ],
  },
];

export const servicesData: readonly ServiceItem[] = z
  .array(ServiceSchema)
  .parse(rawServices);
