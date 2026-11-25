import { z } from "zod";
import { TestimonialSchema, type TestimonialItem } from "@/data/schemas";

const rawTestimonials: TestimonialItem[] = [
  {
    id: "test-01",
    quote:
      "Mohamed translated our spatial hardware prototype into an interactive 3D web flagship that outperformed every campaign asset we shipped this year — and held 60fps on mobile.",
    author: "Hannah Lindqvist",
    role: "Creative Director",
    company: "Nordkapp Studio",
    row: 1,
    initials: "HL",
    avatarSrc: "/images/avatars/avatar-01.webp",
  },
  {
    id: "test-02",
    quote:
      "Rarely do you find a 3D artist who thinks like a staff frontend architect. Every shader, scroll transition, and typographic detail served conversion without visual clutter.",
    author: "Devon Callahan",
    role: "Head of Brand Experience",
    company: "Veridian Labs",
    row: 1,
    initials: "DC",
    avatarSrc: "/images/avatars/avatar-02.webp",
  },
  {
    id: "test-03",
    quote:
      "Our product launch site went from a generic SaaS deck to an unforgettable tactile story. Enterprise demos doubled within three weeks of going live.",
    author: "Nadia Benali",
    role: "VP of Product Design",
    company: "Lumina Atelier",
    row: 1,
    initials: "NB",
    avatarSrc: "/images/avatars/avatar-03.webp",
  },
  {
    id: "test-04",
    quote:
      "Mohamed brought architectural discipline to our WebGL showcase. The lighting look-dev and sticky chapter pacing elevated how museum boards perceive our work.",
    author: "Tomasz Kowalski",
    role: "Principal Architect",
    company: "Forma Studio",
    row: 2,
    initials: "TK",
    avatarSrc: "/images/avatars/avatar-04.webp",
  },
  {
    id: "test-05",
    quote:
      "Fast, decisive, and obsessed with craft. From initial wireframe choreography to final GLSL dispersion polish, collaboration felt seamless across every sprint.",
    author: "Claire Beauregard",
    role: "Executive Producer",
    company: "Atelier Solaire",
    row: 2,
    initials: "CB",
    avatarSrc: "/images/avatars/avatar-05.webp",
  },
  {
    id: "test-06",
    quote:
      "The motion system Mohamed delivered gave our engineering team clean presets, strict accessibility fallbacks, and an identity customers immediately recognize.",
    author: "Kenji Takahashi",
    role: "Founder",
    company: "Kanso Spatial",
    row: 2,
    initials: "KT",
    avatarSrc: "/images/avatars/avatar-06.webp",
  },
];

export const testimonialsData: readonly TestimonialItem[] = z
  .array(TestimonialSchema)
  .parse(rawTestimonials);
