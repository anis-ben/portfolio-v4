import type { ProjectItem } from "@/data/schemas";

export interface ProjectsFeatureContract {
  readonly id: "projects";
  readonly surface: "sheet-dark";
  readonly items: readonly ProjectItem[];
}
