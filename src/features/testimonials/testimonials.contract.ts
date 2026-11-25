import type { TestimonialItem } from "@/data/schemas";

export interface TestimonialsFeatureContract {
  readonly id: "testimonials";
  readonly surface: "obsidian";
  readonly items: readonly TestimonialItem[];
}
