export type Country = {
  id: string;
  name: string;
  slug: string;
  code: string;
  flag_code: string | null;
};

export type CountryWithRegions = Country & {
  regions: { count: number }[];
};

export type Region = {
  id: string;
  name: string;
  slug: string;
  region_type: string;
  code: string | null;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

export type BenefitListItem = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  program_type: string;
  published_at: string | null;
  last_verified_at: string | null;
  country: { name: string; slug: string };
  categories: { category: { name: string; slug: string } }[];
  regions: { region: { name: string; slug: string } }[];
};

export type Source = {
  id: string;
  source_name: string;
  source_url: string;
  source_type: string;
  is_primary: boolean;
  checked_at: string;
};

export type BenefitDetail = BenefitListItem & {
  content: unknown;
  administering_agency: string | null;
  eligibility_summary: string | null;
  amount_description: string | null;
  application_method: string | null;
  application_url: string | null;
  official_url: string | null;
  sources: Source[];
  eligibility_conditions: {
    condition_type: string;
    condition_description: string;
    is_required: boolean;
  }[];
  application_steps: {
    step_number: number;
    title: string;
    description: string | null;
    external_url: string | null;
  }[];
};
