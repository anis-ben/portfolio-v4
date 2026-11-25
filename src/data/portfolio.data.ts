import { PortfolioProfileSchema, type PortfolioProfile } from "@/data/schemas";

const rawPortfolioProfile: PortfolioProfile = {
  ownerName: "Mohamed Vance",
  shortName: "MOHAMED",
  roleHeadline: "Creative 3D & Digital Product Designer",
  tagline:
    "A CREATIVE 3D & DIGITAL PRODUCT DESIGNER CRAFTING STRIKING, UNFORGETTABLE EXPERIENCES.",
  location: "Zurich / Remote Worldwide",
  availability: "Booking Q1 2027 Commissions",
  email: "hello@mohamedvance.design",
  heroSplit: {
    left: "HI, I'M",
    right: "MOHAMED",
  },
  floatingTags: [
    { id: "tag-3d", label: "3D Art Direction", tone: "indigo" },
    { id: "tag-webgl", label: "Interactive WebGL", tone: "cyan" },
  ],
  aboutHeading: "ABOUT ME",
  aboutBody:
    "Over the past six years I have partnered with product-led startups, luxury houses, and creative studios to fuse sculptural 3D craft with razor-sharp digital product design. Every frame is engineered for 60fps fluidity, unmistakable spatial hierarchy, and commercial clarity.",
  navLinks: [
    { label: "ABOUT", href: "/#about" },
    { label: "SERVICES", href: "/#services" },
    { label: "PROJECTS", href: "/#projects" },
    { label: "CONTACT", href: "/#contact" },
  ],
  clientLogos: [
    { id: "nextlevel", name: "NextLevel", sector: "Spatial Web" },
    { id: "aura-labs", name: "Aura Labs", sector: "Luxury 3D" },
    { id: "solaris", name: "Solaris", sector: "Architecture" },
    { id: "cyberpulse", name: "CyberPulse", sector: "Neural Systems" },
    { id: "vortex", name: "Vortex", sector: "Motion Lab" },
    { id: "kinetix", name: "Kinetix", sector: "Product UI" },
  ],
  marqueeShowcase: [
    {
      id: "mq-01",
      title: "Solaris Cantilevered Truss",
      category: "Architectural CGI",
      row: 1,
      palette: ["#12100E", "#F59E0B", "#E2E8F0"],
      summary: "Anodized titanium joinery and amber caustic glass simulations.",
      imageSrc: "/images/marquee/marquee-01.webp",
    },
    {
      id: "mq-02",
      title: "Nordic Concrete Interior",
      category: "Spatial Direction",
      row: 1,
      palette: ["#18181B", "#E4E4E7", "#A1A1AA"],
      summary: "Minimalist architectural framing with crisp daylight balance.",
      imageSrc: "/images/marquee/marquee-02.webp",
    },
    {
      id: "mq-03",
      title: "Iridescent Wave Form",
      category: "Real-Time Shader",
      row: 1,
      palette: ["#090D16", "#7C3AED", "#38BDF8"],
      summary: "Thin-film spectral gradients mapped across procedural mesh ripples.",
      imageSrc: "/images/marquee/marquee-03.webp",
    },
    {
      id: "mq-04",
      title: "Crystalline Facade Optics",
      category: "3D Visualization",
      row: 1,
      palette: ["#0B1220", "#38BDF8", "#F8FAFC"],
      summary: "Specular glass curtain-wall study calibrated for natural reflections.",
      imageSrc: "/images/marquee/marquee-04.webp",
    },
    {
      id: "mq-05",
      title: "Deep Canopy Atmosphere",
      category: "World Building",
      row: 2,
      palette: ["#0A1712", "#34D399", "#A7F3D0"],
      summary: "Volumetric woodland fog and organic light scattering studies.",
      imageSrc: "/images/marquee/marquee-05.webp",
    },
    {
      id: "mq-06",
      title: "Developer Telemetry UI",
      category: "Product Systems",
      row: 2,
      palette: ["#0D1117", "#38BDF8", "#C084FC"],
      summary: "High-contrast modular code and telemetry workflows for teams.",
      imageSrc: "/images/marquee/marquee-06.webp",
    },
    {
      id: "mq-07",
      title: "Liquid Dispersion Field",
      category: "Procedural Motion",
      row: 2,
      palette: ["#120D1F", "#C084FC", "#38BDF8"],
      summary: "Curvature-driven iridescent ripples tuned for 120Hz displays.",
      imageSrc: "/images/marquee/marquee-07.webp",
    },
    {
      id: "mq-08",
      title: "Monolith Glass Elevation",
      category: "Brand Architecture",
      row: 2,
      palette: ["#0E131A", "#94A3B8", "#F8FAFC"],
      summary: "Geometric structural rhythm translating physical towers into digital grids.",
      imageSrc: "/images/marquee/marquee-08.webp",
    },
  ],
  socialLinks: [
    { platform: "Instagram", handle: "@mohamedvance.studio", href: "https://instagram.com" },
    { platform: "LinkedIn", handle: "in/mohamedvance", href: "https://linkedin.com" },
    { platform: "Behance", handle: "behance.net/mohamedvance", href: "https://behance.net" },
    { platform: "Dribbble", handle: "dribbble.com/mohamedvance", href: "https://dribbble.com" },
  ],
  footerHeadline: "READY TO ELEVATE YOUR NEXT LAUNCH?",
  footerSubline:
    "Let's partner on tactile 3D experiences, photorealistic product narratives, and high-converting digital flagships.",
  copyright: "© 2026 MOHAMED VANCE — CREATIVE 3D & DIGITAL PRODUCT DESIGNER.",
};

export const portfolioProfile: PortfolioProfile =
  PortfolioProfileSchema.parse(rawPortfolioProfile);
