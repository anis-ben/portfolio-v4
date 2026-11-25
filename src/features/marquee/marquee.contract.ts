import type { ClientLogo, MarqueeShowcaseItem } from "@/data/schemas";

export interface MarqueeFeatureContract {
  readonly id: "marquee";
  readonly surface: "obsidian";
  readonly clientLogos: readonly ClientLogo[];
  readonly showcaseItems: readonly MarqueeShowcaseItem[];
}
