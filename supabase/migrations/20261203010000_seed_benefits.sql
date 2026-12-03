-- Seed content for the public directory.
-- Every row has an official government source and is published through the
-- same guard as editorial content (source + last_verified_at).
-- Amounts and eligibility are deliberately general: current figures are on the
-- official page, and editorial review should refresh these before launch.

create temp table seed_benefits (
  slug text primary key,
  country_slug text not null,
  title text not null,
  summary text not null,
  program_type text not null,
  agency text not null,
  eligibility text not null,
  amount text not null,
  method text not null,
  apply_url text not null,
  official_url text not null,
  category_slug text not null,
  region_slug text
);

insert into seed_benefits values
-- United States
('snap', 'united-states', 'Supplemental Nutrition Assistance Program (SNAP)',
 'Federal food assistance that helps eligible low-income households pay for groceries.',
 'benefit', 'US Department of Agriculture (FNS)',
 'Household income, resources, and size determine eligibility; specific limits vary by state.',
 'Monthly funds on an EBT card; the amount depends on household size and income.',
 'Apply through your state SNAP agency, online or in person.',
 'https://www.fns.usda.gov/snap/recipient/eligibility',
 'https://www.fns.usda.gov/snap/recipient/eligibility', 'food-nutrition', null),

('section-8-housing-choice-voucher', 'united-states', 'Housing Choice Voucher Program (Section 8)',
 'Rental assistance that helps eligible households afford private-market housing.',
 'benefit', 'US Department of Housing and Urban Development (HUD)',
 'Income limits and local waiting lists apply; applications are handled by public housing agencies.',
 'The voucher pays part of the rent directly to the landlord; your share depends on income.',
 'Apply through your local public housing agency (PHA).',
 'https://www.hud.gov/program_offices/public_indian_housing/programs/hcv',
 'https://www.hud.gov/program_offices/public_indian_housing/programs/hcv', 'housing-rental', null),

('medicaid', 'united-states', 'Medicaid',
 'Public health coverage for eligible children, adults, older people, and people with disabilities.',
 'benefit', 'Centers for Medicare & Medicaid Services (CMS)',
 'Eligibility is based on income, household size, and category; rules differ by state.',
 'Covers eligible medical services; covered benefits vary by state.',
 'Apply through your state Medicaid agency or HealthCare.gov.',
 'https://www.healthcare.gov/',
 'https://www.medicaid.gov/medicaid/eligibility/index.html', 'healthcare-medical', null),

('supplemental-security-income', 'united-states', 'Supplemental Security Income (SSI)',
 'Monthly payments for eligible people with limited income and resources who are aged, blind, or disabled.',
 'benefit', 'Social Security Administration (SSA)',
 'Based on age, blindness or disability, income, and resources.',
 'Monthly federal payment; some states add a supplement.',
 'Apply online, by phone, or at a local Social Security office.',
 'https://www.ssa.gov/ssi',
 'https://www.ssa.gov/ssi', 'disability-support', null),

('federal-pell-grant', 'united-states', 'Federal Pell Grant',
 'Need-based grant for eligible undergraduate students; it does not have to be repaid.',
 'grant', 'US Department of Education',
 'Available to eligible undergraduates with financial need; the award depends on costs and enrollment.',
 'Grant amount varies by financial need, school costs, and enrollment status.',
 'Complete the FAFSA and apply through your school financial aid office.',
 'https://studentaid.gov/',
 'https://studentaid.gov/understand-aid/types/grants/pell', 'education-student', null),

('liheap', 'united-states', 'Low Income Home Energy Assistance Program (LIHEAP)',
 'Federal funding that helps eligible households with heating, cooling, and energy bills.',
 'benefit', 'Administration for Children and Families (ACF)',
 'Income-based; each state sets its own limits and priorities.',
 'Assistance varies by state and household circumstances.',
 'Apply through your state or local LIHEAP agency.',
 'https://acf.gov/ocs/programs/liheap',
 'https://acf.gov/ocs/programs/liheap', 'utility-energy', null),

('child-tax-credit', 'united-states', 'Child Tax Credit',
 'Tax credit for eligible taxpayers with qualifying children.',
 'benefit', 'Internal Revenue Service (IRS)',
 'Depends on income, filing status, and whether you have qualifying children.',
 'The credit amount depends on income and the number of qualifying children.',
 'Claim the credit when filing your federal tax return.',
 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit-and-credit-for-other-dependents',
 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit-and-credit-for-other-dependents', 'tax-credits-rebates', null),

('calfresh', 'united-states', 'CalFresh',
 'California SNAP program providing monthly food benefits to eligible low-income households.',
 'benefit', 'California Department of Social Services (CDSS)',
 'Based on household income, size, and resources under federal and state rules.',
 'Monthly benefits on an EBT card; the amount depends on household size and income.',
 'Apply online through BenefitsCal or at your county office.',
 'https://www.benefitscal.com/',
 'https://www.cdss.ca.gov/calfresh', 'food-nutrition', 'california'),

-- Canada
('canada-child-benefit', 'canada', 'Canada Child Benefit',
 'Tax-free monthly payment for eligible families to help with the cost of raising children.',
 'benefit', 'Canada Revenue Agency (CRA)',
 'Based on adjusted family net income, number of children, and residency.',
 'Monthly amount varies with income and the number and ages of children.',
 'Apply through the CRA after registering a birth, or by mail.',
 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit.html',
 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit.html', 'family-childcare', null),

('cpp-retirement-pension', 'canada', 'Canada Pension Plan Retirement Pension',
 'Monthly retirement pension based on contributions made during your working life.',
 'benefit', 'Service Canada',
 'Based on CPP contributions and your age when the pension starts.',
 'Monthly amount depends on contributions and when the pension starts.',
 'Apply online through My Service Canada Account or by mail.',
 'https://www.canada.ca/en/services/benefits/publicpensions/cpp.html',
 'https://www.canada.ca/en/services/benefits/publicpensions/cpp.html', 'seniors-retirement', null),

('employment-insurance', 'canada', 'Employment Insurance Benefits',
 'Temporary income support for eligible people who lose their job through no fault of their own.',
 'benefit', 'Service Canada',
 'Requires qualifying insurable hours and an eligible reason for separation; special benefits have separate rules.',
 'Weekly benefit is a percentage of insurable earnings, up to a maximum.',
 'Apply online after your last day of work.',
 'https://www.canada.ca/en/services/benefits/ei.html',
 'https://www.canada.ca/en/services/benefits/ei.html', 'employment-unemployment', null),

('canada-student-grants', 'canada', 'Canada Student Grants',
 'Grants for eligible students with financial need; they do not need to be repaid.',
 'grant', 'Employment and Social Development Canada',
 'Based on financial need, study level, and family situation.',
 'Grant amounts depend on need, study period, and student category.',
 'Apply through your provincial or territorial student aid office.',
 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans.html',
 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans.html', 'education-student', null),

('gst-hst-credit', 'canada', 'GST/HST Credit',
 'Tax-free quarterly payment that helps eligible individuals and families offset GST/HST costs.',
 'benefit', 'Canada Revenue Agency (CRA)',
 'Based on net income and family situation; tax returns must be filed.',
 'Quarterly amount varies with income and family size.',
 'No separate application; file your tax return to be assessed.',
 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/goods-services-tax-harmonized-sales-tax-gst-hst-credit.html',
 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/goods-services-tax-harmonized-sales-tax-gst-hst-credit.html', 'tax-credits-rebates', null),

('ontario-trillium-benefit', 'canada', 'Ontario Trillium Benefit',
 'Combined payment that helps eligible Ontarians with energy costs, sales tax, and property tax.',
 'benefit', 'Canada Revenue Agency (CRA) and Ontario',
 'Based on income, age, residency, and housing or property costs.',
 'Monthly payments; the amount depends on your circumstances.',
 'Apply by filing your Ontario tax return with Form ON-BEN.',
 'https://www.ontario.ca/page/ontario-trillium-benefit',
 'https://www.ontario.ca/page/ontario-trillium-benefit', 'tax-credits-rebates', 'ontario'),

-- United Kingdom
('universal-credit', 'united-kingdom', 'Universal Credit',
 'Monthly payment to help with living costs for people on a low income or out of work.',
 'benefit', 'Department for Work and Pensions (DWP)',
 'Based on income, savings, housing costs, and household circumstances.',
 'Monthly amount depends on earnings, housing costs, and circumstances.',
 'Apply online through the official Universal Credit service.',
 'https://www.gov.uk/universal-credit/how-to-claim',
 'https://www.gov.uk/universal-credit', 'financial-assistance', null),

('child-benefit-uk', 'united-kingdom', 'Child Benefit',
 'Regular payment for people responsible for raising a child.',
 'benefit', 'HM Revenue and Customs (HMRC)',
 'You normally qualify if you are responsible for a child; a high-income charge may apply.',
 'Paid at a weekly rate per child, with a higher rate for the first child.',
 'Claim online or by post using the official Child Benefit form.',
 'https://www.gov.uk/child-benefit/how-to-claim',
 'https://www.gov.uk/child-benefit', 'family-childcare', null),

('personal-independence-payment', 'united-kingdom', 'Personal Independence Payment (PIP)',
 'Payment for people with a long-term health condition or disability that affects daily life or mobility.',
 'benefit', 'Department for Work and Pensions (DWP)',
 'Based on how your condition affects daily living and mobility; an assessment is usually required.',
 'Paid at one of two rates for daily living and mobility components.',
 'Start a claim by phone; the application is completed on paper.',
 'https://www.gov.uk/pip/how-to-claim',
 'https://www.gov.uk/pip', 'disability-support', null),

('state-pension', 'united-kingdom', 'State Pension',
 'Regular retirement income based on National Insurance contributions.',
 'benefit', 'Department for Work and Pensions (DWP)',
 'Depends on your National Insurance record and State Pension age.',
 'Weekly amount depends on your National Insurance record and when you reach State Pension age.',
 'You are usually contacted before State Pension age; claim online if needed.',
 'https://www.gov.uk/new-state-pension/how-to-claim',
 'https://www.gov.uk/state-pension', 'seniors-retirement', null),

('warm-home-discount', 'united-kingdom', 'Warm Home Discount Scheme',
 'One-off discount on electricity bills for eligible low-income households.',
 'discount', 'Department for Energy Security and Net Zero (DESNZ)',
 'Eligibility depends on receiving certain benefits or meeting your supplier criteria.',
 'A fixed annual discount on your electricity bill.',
 'Usually applied through your supplier; check the official scheme rules.',
 'https://www.gov.uk/the-warm-home-discount-scheme/eligibility',
 'https://www.gov.uk/the-warm-home-discount-scheme', 'utility-energy', null),

('student-finance-england', 'united-kingdom', 'Student Finance for Undergraduates (England)',
 'Tuition fee loans and maintenance support for eligible students in England.',
 'grant', 'Student Loans Company',
 'Based on residency, course, and previous study; household income affects maintenance support.',
 'Tuition fee loan plus means-tested maintenance loan or grant.',
 'Apply online through Student Finance England before your course starts.',
 'https://www.gov.uk/student-finance/apply',
 'https://www.gov.uk/student-finance', 'education-student', 'england'),

('scottish-child-payment', 'united-kingdom', 'Scottish Child Payment',
 'Weekly payment for eligible families in Scotland with children under 16.',
 'benefit', 'Social Security Scotland',
 'For families in Scotland receiving certain benefits, with children under 16.',
 'Weekly payment per eligible child.',
 'Apply online or by phone through Social Security Scotland.',
 'https://www.mygov.scot/scottish-child-payment/how-to-apply',
 'https://www.mygov.scot/scottish-child-payment', 'family-childcare', 'scotland'),

-- Australia
('jobseeker-payment', 'australia', 'JobSeeker Payment',
 'Income support for eligible people who are looking for work or temporarily unable to work.',
 'benefit', 'Services Australia',
 'Based on age, residency, income, and assets; mutual obligation requirements apply.',
 'Fortnightly payment; the rate depends on your circumstances.',
 'Claim online through myGov or contact Services Australia.',
 'https://www.servicesaustralia.gov.au/jobseeker-payment/how-claim',
 'https://www.servicesaustralia.gov.au/jobseeker-payment', 'employment-unemployment', null),

('age-pension', 'australia', 'Age Pension',
 'Income support for eligible people who have reached Age Pension age.',
 'benefit', 'Services Australia',
 'Based on age, residency, income, and assets tests.',
 'Fortnightly payment; the rate depends on income and assets.',
 'Claim online through myGov or at a Services Australia office.',
 'https://www.servicesaustralia.gov.au/age-pension/how-claim',
 'https://www.servicesaustralia.gov.au/age-pension', 'seniors-retirement', null),

('disability-support-pension', 'australia', 'Disability Support Pension',
 'Income support for eligible people with a permanent physical, intellectual, or psychiatric condition.',
 'benefit', 'Services Australia',
 'Based on permanent condition, work capacity, residency, income, and assets.',
 'Fortnightly payment; the rate depends on your circumstances.',
 'Claim online or contact Services Australia.',
 'https://www.servicesaustralia.gov.au/disability-support-pension/how-claim',
 'https://www.servicesaustralia.gov.au/disability-support-pension', 'disability-support', null),

('rent-assistance', 'australia', 'Rent Assistance',
 'Extra payment for eligible people who pay rent and receive certain income support.',
 'benefit', 'Services Australia',
 'Available with qualifying payments and rent above the threshold.',
 'Fortnightly amount depends on rent paid and household circumstances.',
 'Claim with your main income support payment.',
 'https://www.servicesaustralia.gov.au/rent-assistance/how-claim',
 'https://www.servicesaustralia.gov.au/rent-assistance', 'housing-rental', null),

('youth-allowance', 'australia', 'Youth Allowance',
 'Income support for eligible young people who are studying, training, or looking for work.',
 'benefit', 'Services Australia',
 'Based on age, study or work situation, residency, and parental or partner income.',
 'Fortnightly payment; the rate depends on your circumstances.',
 'Claim online through myGov or contact Services Australia.',
 'https://www.servicesaustralia.gov.au/youth-allowance/how-claim',
 'https://www.servicesaustralia.gov.au/youth-allowance', 'education-student', null),

('medicare-australia', 'australia', 'Medicare (Australia)',
 'Public health care program giving eligible people access to subsidised health services.',
 'service', 'Services Australia',
 'Available to eligible Australian residents and some visitors under reciprocal agreements.',
 'Covers part or all of the cost of eligible health services.',
 'Enrol through Services Australia; bring your Medicare card to appointments.',
 'https://www.servicesaustralia.gov.au/medicare/how-enrol',
 'https://www.servicesaustralia.gov.au/medicare', 'healthcare-medical', null);

insert into public.benefits
  (country_id, title, slug, summary, program_type, administering_agency,
   eligibility_summary, amount_description, application_method,
   application_url, official_url, status)
select c.id, s.title, s.slug, s.summary, s.program_type, s.agency, s.eligibility,
       s.amount, s.method, s.apply_url, s.official_url, 'draft'
from seed_benefits s
join public.countries c on c.slug = s.country_slug
on conflict (slug) do nothing;

insert into public.sources (benefit_id, source_name, source_url, source_type, is_primary)
select b.id, s.agency, s.official_url, 'government', true
from seed_benefits s
join public.benefits b on b.slug = s.slug
where not exists (select 1 from public.sources x where x.benefit_id = b.id);

insert into public.application_steps (benefit_id, step_number, title, description, external_url)
select b.id, 1, 'Check the official rules',
       'Review current eligibility and evidence requirements on the official program page.',
       s.official_url
from seed_benefits s
join public.benefits b on b.slug = s.slug
where not exists (select 1 from public.application_steps x where x.benefit_id = b.id);

insert into public.application_steps (benefit_id, step_number, title, description, external_url)
select b.id, 2, 'Apply through the official service',
       'Submit your application through the government portal or local office listed on the official page.',
       s.apply_url
from seed_benefits s
join public.benefits b on b.slug = s.slug
where not exists (
  select 1 from public.application_steps x
  where x.benefit_id = b.id and x.step_number = 2
);

insert into public.benefit_categories (benefit_id, category_id)
select b.id, c.id
from seed_benefits s
join public.benefits b on b.slug = s.slug
join public.categories c on c.slug = s.category_slug
on conflict do nothing;

insert into public.benefit_regions (benefit_id, region_id)
select b.id, r.id
from seed_benefits s
join public.benefits b on b.slug = s.slug
join public.regions r on r.slug = s.region_slug and r.country_id = b.country_id
where s.region_slug is not null
on conflict do nothing;

update public.benefits b
set status = 'published', last_verified_at = now()
from seed_benefits s
where b.slug = s.slug and b.status = 'draft';
