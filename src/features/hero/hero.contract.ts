import type { PortfolioProfile } from "@/data/schemas";

export interface HeroFeatureContract {
  readonly id: "hero";
  readonly surface: "obsidian";
  readonly profile: Pick<
    PortfolioProfile,
    "heroSplit" | "tagline" | "floatingTags" | "navLinks"
  >;
}
