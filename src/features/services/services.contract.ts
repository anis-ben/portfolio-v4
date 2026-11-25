import type { ServiceItem } from "@/data/schemas";

export interface ServicesFeatureContract {
  readonly id: "services";
  readonly surface: "sheet-light";
  readonly items: readonly ServiceItem[];
}
