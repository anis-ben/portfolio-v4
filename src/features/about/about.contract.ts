import type { PortfolioProfile } from "@/data/schemas";

export interface AboutFeatureContract {
  readonly id: "about";
  readonly surface: "obsidian";
  readonly heading: PortfolioProfile["aboutHeading"];
  readonly body: PortfolioProfile["aboutBody"];
}
