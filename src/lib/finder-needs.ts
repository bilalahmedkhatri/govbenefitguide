// Plain-language discovery only: the value is a category slug, not an
// eligibility rule. No amount is calculated and no decision is made.
export const FINDER_NEEDS = [
  { value: "financial-assistance", label: "I have a low income" },
  { value: "food-nutrition", label: "I need help with food" },
  { value: "housing-rental", label: "I am struggling with rent or housing" },
  { value: "utility-energy", label: "My energy bills are too high" },
  { value: "healthcare-medical", label: "I need health coverage or medical help" },
  { value: "education-student", label: "I am studying or training" },
  { value: "employment-unemployment", label: "I lost my job" },
  { value: "disability-support", label: "I have a disability or health condition" },
  { value: "seniors-retirement", label: "I am retired or approaching retirement" },
  { value: "family-childcare", label: "I am raising children" },
  { value: "internet-mobile", label: "I need internet or phone service" },
  { value: "business-grants", label: "I run a small business" },
  { value: "tax-credits-rebates", label: "I am filing taxes or want a rebate" },
  { value: "transport-travel", label: "I use public transport" },
  { value: "emergency-disaster", label: "I have been affected by a disaster" },
  { value: "community-local", label: "I need local or community help" },
] as const;

export function finderNeedLabel(value: string | undefined) {
  return FINDER_NEEDS.find((need) => need.value === value)?.label;
}
