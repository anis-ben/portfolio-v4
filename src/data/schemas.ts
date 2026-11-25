import { z } from "zod";

export const NavLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export const FloatingTagSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  tone: z.enum(["emerald", "coral", "indigo", "cyan"]),
});

export const ClientLogoSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  sector: z.string().min(1),
});

export const MarqueeShowcaseItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  row: z.union([z.literal(1), z.literal(2)]),
  palette: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
  summary: z.string().min(1),
  imageSrc: z.string().min(1),
});

export const SocialLinkSchema = z.object({
  platform: z.string().min(1),
  handle: z.string().min(1),
  href: z.url(),
});

export const VisualSlotSchema = z.object({
  id: z.string().min(1),
  slotRole: z.enum(["secondary-top", "secondary-bottom", "primary-hero"]),
  title: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().min(1),
  palette: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
  shaderPreset: z.enum(["botanical", "fragrance", "parametric", "holographic", "kinetic"]),
  imageSrc: z.string().min(1),
});

export const ServiceSchema = z.object({
  index: z.string().regex(/^\d{2}$/),
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  deliverables: z.array(z.string().min(1)).min(3),
});

export const ProjectCaseStudySchema = z.object({
  challenge: z.string().min(1),
  solution: z.string().min(1),
  results: z
    .array(
      z.object({
        metric: z.string().min(1),
        label: z.string().min(1),
      })
    )
    .min(2),
});

export const ProjectSchema = z.object({
  index: z.string().regex(/^\d{2}$/),
  slug: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  projectType: z.enum(["CLIENT PROJECT", "PERSONAL EXPLORATION"]),
  client: z.string().min(1),
  year: z.string().regex(/^\d{4}$/),
  role: z.string().min(1),
  techStack: z.array(z.string().min(1)).min(3),
  liveUrl: z.url(),
  summary: z.string().min(1),
  caseStudy: ProjectCaseStudySchema,
  visualSlots: z.tuple([VisualSlotSchema, VisualSlotSchema, VisualSlotSchema]),
});

export const ProcessStepSchema = z.object({
  index: z.string().regex(/^\d{2}$/),
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  deliverables: z.array(z.string().min(1)).min(3),
  duration: z.string().min(1),
});

export const TestimonialSchema = z.object({
  id: z.string().min(1),
  quote: z.string().min(1),
  author: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  row: z.union([z.literal(1), z.literal(2)]),
  initials: z.string().min(2).max(3),
  avatarSrc: z.string().min(1),
});

export const PROJECT_SCOPE_OPTIONS = [
  "3D & WebGL Flagship",
  "Product Design System",
  "Motion & Brand Direction",
  "Custom Advisory",
] as const;

export const ContactInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.email("Please enter a valid email address."),
  projectScope: z.enum(PROJECT_SCOPE_OPTIONS, {
    error: "Please select a project scope.",
  }),
  message: z
    .string()
    .trim()
    .min(12, "Share a brief outline of your timeline and goals (12+ chars)."),
});

export const PortfolioProfileSchema = z.object({
  ownerName: z.string().min(1),
  shortName: z.string().min(1),
  roleHeadline: z.string().min(1),
  tagline: z.string().min(1),
  location: z.string().min(1),
  availability: z.string().min(1),
  email: z.email(),
  heroSplit: z.object({
    left: z.string().min(1),
    right: z.string().min(1),
  }),
  floatingTags: z.array(FloatingTagSchema).min(2),
  aboutHeading: z.string().min(1),
  aboutBody: z.string().min(1),
  navLinks: z.array(NavLinkSchema).min(4),
  clientLogos: z.array(ClientLogoSchema).min(5),
  marqueeShowcase: z.array(MarqueeShowcaseItemSchema).min(8),
  socialLinks: z.array(SocialLinkSchema).min(4),
  footerHeadline: z.string().min(1),
  footerSubline: z.string().min(1),
  copyright: z.string().min(1),
});

export type NavLink = z.infer<typeof NavLinkSchema>;
export type FloatingTag = z.infer<typeof FloatingTagSchema>;
export type ClientLogo = z.infer<typeof ClientLogoSchema>;
export type MarqueeShowcaseItem = z.infer<typeof MarqueeShowcaseItemSchema>;
export type SocialLink = z.infer<typeof SocialLinkSchema>;
export type VisualSlot = z.infer<typeof VisualSlotSchema>;
export type ServiceItem = z.infer<typeof ServiceSchema>;
export type ProjectItem = z.infer<typeof ProjectSchema>;
export type ProcessStep = z.infer<typeof ProcessStepSchema>;
export type TestimonialItem = z.infer<typeof TestimonialSchema>;
export type ContactInquiryInput = z.infer<typeof ContactInquirySchema>;
export type PortfolioProfile = z.infer<typeof PortfolioProfileSchema>;
