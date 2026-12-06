# Task: extract verified government benefit data for our directory

You are researching government benefit programs for an independent public information directory. Output structured JSON that our importer writes directly into PostgreSQL. Accuracy beats coverage: anything you cannot verify on an official government page must be null or omitted — never guessed, never filled from a third-party site.

## Assignment
- Country code: US | CA | GB | AU  (the United Kingdom is **GB**, not UK)
- Programs: <names, or "10–12 programs in <category>">
- A list of existing program slugs is attached. If a program already exists, **skip it** and note it — do not output a duplicate slug.
- The region slug list for this country is attached. Use only slugs from that list. Empty array `[]` means the program is national.

## Allowed official domains
- US: `*.gov`
- CA: `canada.ca`, `*.canada.ca`, `*.gc.ca`, and the official provincial/territorial domain (`ontario.ca`, `gov.bc.ca`, `alberta.ca`, `quebec.ca`, `gov.ns.ca`, etc.)
- UK: `gov.uk`, `*.gov.uk`, `*.service.gov.uk`, `gov.scot`, `gov.wales`, `nidirect.gov.uk`
- AU: `*.gov.au`, `my.gov.au`

The source must be the program's own official page — not a news article, blog, aggregator, PDF mirror, or commercial site. If a rule comes from legislation, add that legislation page as a second source with `source_type: "legislation"`. If no official page exists, return the program with a `research_notes` explanation and no invented data.

## Output
One JSON object per program (wrap multiple in an array). No markdown fences, no commentary, no trailing commas.

```json
{
  "benefit": {
    "title": "Official program name exactly as the agency writes it",
    "slug": "kebab-case, unique, <= 60 chars",
    "country_code": "US",
    "regions": [],
    "categories": ["food-nutrition"],
    "program_type": "benefit",
    "summary": "1–2 plain-language sentences on what the program is",
    "audience": "Plain-language description of who it is for",
    "administering_agency": "Official agency name",
    "amount_description": "What the person receives, with currency and period; say 'varies' where the official page says so",
    "payment_frequency": "monthly",
    "eligibility_summary": "General eligibility overview, no verdict",
    "required_documents": ["Proof of income", "Photo ID"],
    "processing_time": "Official wording, e.g. '2–6 weeks'",
    "application_deadline": null,
    "application_method": "One readable sentence naming the channel(s), e.g. 'Apply online through your state agency; paper forms are accepted at local offices.'",
    "official_url": "https://…",
    "application_url": "https://…",
    "last_verified_at": "2026-12-04",
    "review_interval_days": 90
  },
  "eligibility_conditions": [
    {
      "condition_type": "income",
      "condition_description": "A checkable rule, e.g. 'Household income must be below the limit set by the state each year.'",
      "is_required": true
    }
  ],
  "application_steps": [
    {
      "step_number": 1,
      "title": "Check the official rules",
      "description": "Short actionable instruction",
      "external_url": "https://…"
    }
  ],
  "sources": [
    {
      "source_name": "Agency or legislation name",
      "source_url": "https://…",
      "source_type": "government",
      "published_date": null,
      "is_primary": true,
      "checked_at": "2026-12-04"
    }
  ],
  "research_notes": "Uncertainties, skipped duplicates, conflicting pages. Not stored in the database."
}
```

## Allowed values (exact)
- `program_type`: `benefit` | `grant` | `discount` | `service` — cash/income/food/housing support = `benefit`; business, education or research funding = `grant`; concessions and reduced rates = `discount`; public services = `service`. Do **not** use `financial_assistance`.
- `payment_frequency`: `one_time` | `monthly` | `quarterly` | `annual` | `ongoing`
- `condition_type`: `income` | `age` | `residency` | `employment` | `family_status` | `disability` | `other`
- `source_type`: `government` | `legislation` | `agency` | `other`
- `categories` (1–3 slugs, from this list only):
  `financial-assistance`, `food-nutrition`, `housing-rental`, `utility-energy`, `healthcare-medical`, `education-student`, `employment-unemployment`, `disability-support`, `seniors-retirement`, `family-childcare`, `internet-mobile`, `business-grants`, `tax-credits-rebates`, `transport-travel`, `emergency-disaster`, `community-local`

## Data rules
1. `last_verified_at` = the date **you actually opened** the official page, not the page's own publish date. Same for `sources[].checked_at`.
2. At least one source must have `is_primary: true` and `source_type` of `government` or `legislation`. Without it the record cannot be published.
3. Do not state amounts, income limits, ages or deadlines that are not written on the official page. If the page says "varies by state", write that.
4. Never write a verdict ("you qualify", "you are eligible") or advice. Describe the rule only.
5. `eligibility_conditions`: 2–6 rules, each a checkable statement, not advice.
6. `application_steps`: 2–6 steps in order; the last step is the actual submission. Add `external_url` only where an official page exists for that step.
7. Paraphrase. Do not copy paragraphs. Short official phrases in quotes are fine.
8. URLs: `https` only, no tracking parameters, no shortened links.
9. Dates: `YYYY-MM-DD`. Unknown single values: `null`. Unknown lists: `[]`.
10. Never ask for or store SSN/NIN/SIN/TFN, bank details, or government login credentials.
11. One record per official program page. Do not merge separate federal, state, provincial or territorial variants; create one record each only when they have their own official pages.

## Self-check before you output
- [ ] Every URL opens an allowed official domain.
- [ ] `slug` is kebab-case and not in the existing-slug list.
- [ ] All enum values match the allowed lists exactly.
- [ ] Country code is `GB` for the United Kingdom.
- [ ] At least one primary government source exists.
- [ ] `last_verified_at` and `checked_at` are today's date and you opened the pages today.
- [ ] No number or deadline that is not on the official page.
- [ ] Every region slug appears in the attached list, or `regions` is `[]`.
- [ ] The JSON parses and has no markdown around it.
Do pehle karne wali cheezein
1. Migration — prompt me 5 fields aise hain jo abhi DB me nahi: audience, required_documents, payment_frequency, processing_time, application_deadline. Import se pehle ye chalayein (main abhi apply nahi kar raha, aap bolein to kar deta hoon):
alter table public.benefits
  add column audience text,
  add column required_documents text[],
  add column payment_frequency text
    check (payment_frequency in ('one_time','monthly','quarterly','annual','ongoing')),
  add column processing_time text,
  add column application_deadline date;
2. Importer mapping — researcher ka JSON seedha DB me nahi jayega; ek import step chahiye jo:
- country_code → countries.code, regions[] → regions (country ke saath match), categories[] → categories.slug
- status = 'draft', created_by = auth user, content = null
- next_review_at = last_verified_at + review_interval_days
- sources.checked_at ko timestamptz (12:00 UTC) me set kare
- publish ke waqt DB trigger ka error surface kare
3. Research packet — har country assignment ke saath 2 cheezein bhejein: existing slugs ki list (duplicate rokne ke liye) aur us country ke region slugs ki list. Warna researcher guess karega.