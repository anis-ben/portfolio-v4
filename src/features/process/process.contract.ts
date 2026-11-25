import type { ProcessStep } from "@/data/schemas";

export interface ProcessFeatureContract {
  readonly id: "process";
  readonly surface: "obsidian";
  readonly steps: readonly ProcessStep[];
}
