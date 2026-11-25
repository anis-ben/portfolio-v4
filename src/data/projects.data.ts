import { z } from "zod";
import { ProjectSchema, type ProjectItem } from "@/data/schemas";

const rawProjects: ProjectItem[] = [
  {
    index: "01",
    slug: "nextlevel-studio",
    title: "NextLevel Studio",
    subtitle: "Immersive Spatial Web & 3D Botanical World",
    projectType: "CLIENT PROJECT",
    client: "NextLevel Creative Group",
    year: "2026",
    role: "Lead 3D & Interactive Product Designer",
    techStack: ["Next.js 16", "React Three Fiber", "Custom GLSL", "GSAP ScrollTrigger", "Lenis"],
    liveUrl: "https://nextlevel-studio.example.com",
    summary:
      "A real-time botanical conservatory built for the browser where visitors scrub camera elevation through bioluminescent flora, refractive glass terrariums, and dynamic pollen light shafts.",
    caseStudy: {
      challenge:
        "NextLevel Studio needed a flagship launch site that proved their mastery of spatial web storytelling without forcing visitors to endure multi-megabyte WebGL stalls on mobile connections.",
      solution:
        "We authored instanced botanical clusters with custom vertex wind shaders, compressed KTX2 normal maps under a 2.8MB initial payload, and synchronized camera depth directly to Lenis scroll progress.",
      results: [
        { metric: "60fps", label: "Sustained Desktop & Mobile Frame Rate" },
        { metric: "2.4x", label: "Increase in Qualified Enterprise Inquiries" },
        { metric: "0.7s", label: "First Contentful Paint on 4G" },
      ],
    },
    visualSlots: [
      {
        id: "nl-top",
        slotRole: "secondary-top",
        title: "Bioluminescent Flora Canopy",
        alt: "Close-up 3D render of translucent botanical petals illuminated by amber and violet rim light.",
        caption: "Subsurface petal shader study with depth-cued particle embers.",
        palette: ["#0C1814", "#10B981", "#F59E0B"],
        shaderPreset: "botanical",
        imageSrc: "/images/projects/nextlevel-studio-top.webp",
      },
      {
        id: "nl-bottom",
        slotRole: "secondary-bottom",
        title: "Terrarium Lighting Rig",
        alt: "Atmospheric nocturnal meadow scene with volumetric mist and glowing lavender clusters.",
        caption: "Volumetric dusk lighting pass balancing warm foreground glow and cool mist.",
        palette: ["#130F1E", "#8B5CF6", "#EC4899"],
        shaderPreset: "botanical",
        imageSrc: "/images/projects/nextlevel-studio-bottom.webp",
      },
      {
        id: "nl-hero",
        slotRole: "primary-hero",
        title: "Spore Field Hero Viewport",
        alt: "Primary WebGL botanical vista showing floating golden light particles drifting over wildflower beds.",
        caption: "Interactive hero viewport with real-time depth-of-field and camera parallax.",
        palette: ["#091310", "#FBBF24", "#C084FC"],
        shaderPreset: "botanical",
        imageSrc: "/images/projects/nextlevel-studio-hero.webp",
      },
    ],
  },
  {
    index: "02",
    slug: "aura-brand-identity",
    title: "Aura Brand Identity",
    subtitle: "Luxury Fragrance 3D Visual System",
    projectType: "PERSONAL EXPLORATION",
    client: "Atelier Aura Paris",
    year: "2026",
    role: "3D Art Director & Brand Designer",
    techStack: ["Blender Cycles", "Three.js PBR", "Next.js", "Tailwind CSS v4", "Motion"],
    liveUrl: "https://aura-identity.example.com",
    summary:
      "A sensory visual identity system pairing sculpted amethyst glass flacons, twilight architectural landscapes, and stark Swiss typography for a contemporary niche fragrance house.",
    caseStudy: {
      challenge:
        "Digital fragrance launches struggle to communicate olfactive depth and tactile bottle weight through flat product photography alone.",
      solution:
        "Developed a spectral dispersion shader pipeline alongside twilight lavender horizon studies, translating top, heart, and base scent notes into tactile material transitions across the digital flagship.",
      results: [
        { metric: "38%", label: "Higher Sample Discovery Completion" },
        { metric: "4.6 min", label: "Average Editorial Story Session Time" },
        { metric: "100%", label: "WCAG AA Contrast Across Light & Dark Sheets" },
      ],
    },
    visualSlots: [
      {
        id: "aura-top",
        slotRole: "secondary-top",
        title: "Smoked Amethyst Vessel",
        alt: "Minimalist frosted amethyst crystal fragrance vessel resting on dark porous volcanic stone.",
        caption: "Tactile stone-and-glass material study calibrated for dusk lighting.",
        palette: ["#1A1428", "#A78BFA", "#DDD6FE"],
        shaderPreset: "fragrance",
        imageSrc: "/images/projects/aura-brand-identity-top.webp",
      },
      {
        id: "aura-bottom",
        slotRole: "secondary-bottom",
        title: "Symmetry & Refraction Study",
        alt: "Symmetrical lavender concrete corridor reflecting into calm obsidian water at dusk.",
        caption: "Editorial crop system calibrated for responsive bento product storytelling.",
        palette: ["#141022", "#7C3AED", "#C4B5FD"],
        shaderPreset: "fragrance",
        imageSrc: "/images/projects/aura-brand-identity-bottom.webp",
      },
      {
        id: "aura-hero",
        slotRole: "primary-hero",
        title: "Sculpted Flacon Horizon",
        alt: "Sculpted smoked amethyst crystal perfume flacon on wet obsidian basalt beside a violet mirror lake.",
        caption: "Hero campaign frame driving the Aura digital unboxing scroll sequence.",
        palette: ["#0E0B1A", "#8B5CF6", "#E0E7FF"],
        shaderPreset: "fragrance",
        imageSrc: "/images/projects/aura-brand-identity-hero.webp",
      },
    ],
  },
  {
    index: "03",
    slug: "solaris-architectural",
    title: "Solaris Architectural",
    subtitle: "Parametric Glass & Light Pavilion Showcase",
    projectType: "CLIENT PROJECT",
    client: "Solaris Spatial Partners",
    year: "2026",
    role: "Creative Technologist & 3D Designer",
    techStack: ["Three.js", "React Three Fiber", "GLSL Caustics", "TypeScript", "GSAP"],
    liveUrl: "https://solaris-pavilion.example.com",
    summary:
      "An architectural monograph and interactive structural showcase celebrating faceted bronze trusses, cantilevered glass membranes, and sun-path lighting simulations.",
    caseStudy: {
      challenge:
        "Solaris needed prospective cultural institutions to inspect complex faceted steel-and-glass geometry at multiple solar angles without installing proprietary CAD viewers.",
      solution:
        "Engineered a browser-native physical lighting showcase with baked directional irradiance probes, razor-sharp anodized brass materials, and sticky modular chapter cards.",
      results: [
        { metric: "99/100", label: "Lighthouse Performance Score" },
        { metric: "1.9s", label: "Time to Interactive on Mid-Tier Devices" },
        { metric: "3", label: "International Museum Commissions Secured" },
      ],
    },
    visualSlots: [
      {
        id: "sol-top",
        slotRole: "secondary-top",
        title: "Site Context Horizon",
        alt: "Golden sunlight sweeping across calm alpine water and amber horizon hills.",
        caption: "Environmental calibration plate matching physical site solar azimuth.",
        palette: ["#1F1A0E", "#F59E0B", "#FDE68A"],
        shaderPreset: "parametric",
        imageSrc: "/images/projects/solaris-architectural-top.webp",
      },
      {
        id: "sol-bottom",
        slotRole: "secondary-bottom",
        title: "Faceted Brass Node Detail",
        alt: "Macro 3D render of interlocking dark titanium and brushed amber glass parametric polyhedra.",
        caption: "Joinery and anisotropic specular highlight validation at close focal length.",
        palette: ["#12100E", "#D97706", "#F3F4F6"],
        shaderPreset: "parametric",
        imageSrc: "/images/projects/solaris-architectural-bottom.webp",
      },
      {
        id: "sol-hero",
        slotRole: "primary-hero",
        title: "Cantilevered Pavilion Sculpture",
        alt: "Hero 3D architectural sculpture crafted from dark titanium framing and luminous amber glass.",
        caption: "Primary structural centerpiece suspended inside a dark studio void.",
        palette: ["#0B0B0D", "#F59E0B", "#94A3B8"],
        shaderPreset: "parametric",
        imageSrc: "/images/projects/solaris-architectural-hero.webp",
      },
    ],
  },
  {
    index: "04",
    slug: "cyberpulse-nexus",
    title: "CyberPulse Nexus",
    subtitle: "Real-Time WebGL AI Interface & Holographic Brand",
    projectType: "CLIENT PROJECT",
    client: "CyberPulse Systems",
    year: "2025",
    role: "Principal Product & WebGL Designer",
    techStack: ["Next.js", "Three.js Instancing", "TSL / GLSL", "Zod", "Tailwind CSS"],
    liveUrl: "https://cyberpulse-nexus.example.com",
    summary:
      "A high-contrast holographic brand platform and spatial telemetry explorer visualizing real-time neural inference clusters with ice-cyan rim optics and legible typography.",
    caseStudy: {
      challenge:
        "Enterprise AI infrastructure platforms often drown users in unreadable neon dashboards or generic dark SaaS templates that lack technical credibility.",
      solution:
        "Designed an obsidian architectural frame anchored by an instanced 3D holographic globe core, deterministic telemetry states, and crisp monospaced diagnostic typography.",
      results: [
        { metric: "42%", label: "Faster Enterprise Demo-to-Pilot Conversion" },
        { metric: "14ms", label: "Median WebGL Frame Budget Under Load" },
        { metric: "0", label: "Layout Shifts During Telemetry Streaming" },
      ],
    },
    visualSlots: [
      {
        id: "cp-top",
        slotRole: "secondary-top",
        title: "Neon Chromatic Signal Study",
        alt: "High-contrast luminous magenta and electric cyan chromatic gradients on obsidian black.",
        caption: "Chromatic contrast study informing alert and signal accent legibility.",
        palette: ["#101018", "#EC4899", "#38BDF8"],
        shaderPreset: "holographic",
        imageSrc: "/images/projects/cyberpulse-nexus-top.webp",
      },
      {
        id: "cp-bottom",
        slotRole: "secondary-bottom",
        title: "Spatial Node Skyline",
        alt: "Wireframe volumetric data towers illuminated with cyan and violet telemetry pulses.",
        caption: "Instanced cluster skyline mapping active compute regions in real time.",
        palette: ["#06111C", "#38BDF8", "#7C3AED"],
        shaderPreset: "holographic",
        imageSrc: "/images/projects/cyberpulse-nexus-bottom.webp",
      },
      {
        id: "cp-hero",
        slotRole: "primary-hero",
        title: "Holographic Nexus Sphere",
        alt: "Translucent 3D holographic data orb floating above dark digital architectural geometry.",
        caption: "Interactive orbital telemetry core with selective bloom and fresnel rim lighting.",
        palette: ["#070D17", "#38BDF8", "#C084FC"],
        shaderPreset: "holographic",
        imageSrc: "/images/projects/cyberpulse-nexus-hero.webp",
      },
    ],
  },
  {
    index: "05",
    slug: "vortex-kinetic-waves",
    title: "Vortex Kinetic Waves",
    subtitle: "Procedural Fluid Sculpture & Motion System",
    projectType: "PERSONAL EXPLORATION",
    client: "Vance Motion Lab",
    year: "2025",
    role: "Creator, Shader Artist & Motion Designer",
    techStack: ["Houdini / Blender", "React Three Fiber", "Custom Dispersion GLSL", "GSAP"],
    liveUrl: "https://vortex-kinetic.example.com",
    summary:
      "An experimental study in thin-film iridescent fluid dynamics, capturing frozen chrome crests and liquid dispersion ripples that respond directly to scroll momentum.",
    caseStudy: {
      challenge:
        "Simulating realistic chromatic dispersion and liquid chrome curl waves in real time typically requires heavy post-processing passes that degrade laptop battery life.",
      solution:
        "Built a custom analytical curl-noise vertex shader paired with dual-lobe studio reflection matcaps, achieving liquid-glass refraction clarity in a single lightweight render pass.",
      results: [
        { metric: "120Hz", label: "ProMotion Smoothness on Apple Silicon" },
        { metric: "1 Pass", label: "Analytical Thin-Film Dispersion Shader" },
        { metric: "180K+", label: "Organic Design Community Views" },
      ],
    },
    visualSlots: [
      {
        id: "vk-top",
        slotRole: "secondary-top",
        title: "Warm Reference Spectrum",
        alt: "Luminous golden botanical spectrum contrasting cool iridescent chrome specular tones.",
        caption: "Color temperature counterbalance study before thin-film specular tuning.",
        palette: ["#1C1508", "#FACC15", "#78350F"],
        shaderPreset: "kinetic",
        imageSrc: "/images/projects/vortex-kinetic-waves-top.webp",
      },
      {
        id: "vk-bottom",
        slotRole: "secondary-bottom",
        title: "Iridescent Crest Plinth",
        alt: "Liquid chrome wave frozen mid-curl atop an obsidian stone plinth with spectral highlights.",
        caption: "Close-range normal map silhouette validation under soft top-down area lights.",
        palette: ["#0B0B10", "#38BDF8", "#C084FC"],
        shaderPreset: "kinetic",
        imageSrc: "/images/projects/vortex-kinetic-waves-bottom.webp",
      },
      {
        id: "vk-hero",
        slotRole: "primary-hero",
        title: "Spectral Vortex Centerpiece",
        alt: "Sweeping iridescent liquid-metal wave sculpture suspended over dark reflective studio tiles.",
        caption: "Signature sculptural crest driven by damped Lenis scroll velocity.",
        palette: ["#08080C", "#C084FC", "#38BDF8"],
        shaderPreset: "kinetic",
        imageSrc: "/images/projects/vortex-kinetic-waves-hero.webp",
      },
    ],
  },
];

export const projectsData: readonly ProjectItem[] = z
  .array(ProjectSchema)
  .parse(rawProjects);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projectsData.map((project) => project.slug);
}
