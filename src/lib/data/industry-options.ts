/**
 * Contact-form industry values. Shared by the client form and the server
 * validation, so this file holds no client or business names.
 */
export const industryOptions = [
  { value: "fitness-wellness", label: "Fitness & Wellness" },
  { value: "fashion-apparel", label: "Fashion & Apparel" },
  { value: "bpo-business-services", label: "BPO & Business Services" },
  { value: "import-export", label: "Import & Export" },
  { value: "real-estate-property", label: "Real Estate & Property Management" },
  { value: "home-textiles", label: "Home Textiles" },
  { value: "nutrition-supplements", label: "Nutrition & Supplements" },
  { value: "food-hospitality", label: "Food & Hospitality" },
  { value: "beauty-skincare", label: "Beauty & Skincare" },
] as const;

export const additionalIndustryOptions = [
  { value: "other", label: "Other" },
  { value: "recruitment", label: "Recruitment / Career Opportunity" },
  { value: "prefer-not-to-say", label: "Prefer not to specify" },
] as const;

export const allIndustryOptions = [...industryOptions, ...additionalIndustryOptions] as const;

export type IndustryValue = (typeof allIndustryOptions)[number]["value"];
export type IndustrySlug = (typeof industryOptions)[number]["value"];

export const industryValues = allIndustryOptions.map((option) => option.value) as [IndustryValue, ...IndustryValue[]];

/** Validates a `?industry=` value from a URL. Returns undefined for anything unknown. */
export function parseIndustryParam(value: string | null | undefined): IndustryValue | undefined {
  return allIndustryOptions.find((option) => option.value === value)?.value;
}

export const industryOtherMaxLength = 80;
