import type { ContactInquiryInput, PortfolioProfile } from "@/data/schemas";

export interface ContactFeatureContract {
  readonly id: "contact";
  readonly surface: "sheet-light";
  readonly profile: Pick<
    PortfolioProfile,
    "email" | "availability" | "location" | "socialLinks"
  >;
  readonly onSubmit?: (payload: ContactInquiryInput) => Promise<void>;
}
