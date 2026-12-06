-- schema.sql — benefits directory (PostgreSQL / Supabase)
-- Matches import-benefits.mjs. If your tables already exist, run only the "ALTER" block at the bottom.

create extension if not exists pgcrypto;

-- ───────── lookup tables ─────────
create table if not exists public.countries (
  id   uuid primary key default gen_random_uuid(),
  code text not null unique check (code in ('US','CA','GB','AU')),
  name text not null
);

create table if not exists public.regions (
  id         uuid primary key default gen_random_uuid(),
  country_id uuid not null references public.countries(id) on delete cascade,
  slug       text not null,
  name       text not null,
  unique (country_id, slug)
);

create table if not exists public.categories (
  id   uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null
);

insert into public.countries (code, name) values
  ('US','United States'),('CA','Canada'),('GB','United Kingdom'),('AU','Australia')
on conflict (code) do nothing;

insert into public.categories (slug, name) values
  ('financial-assistance','Financial assistance'),('food-nutrition','Food & nutrition'),
  ('housing-rental','Housing & rental'),('utility-energy','Utilities & energy'),
  ('healthcare-medical','Healthcare & medical'),('education-student','Education & students'),
  ('employment-unemployment','Employment & unemployment'),('disability-support','Disability support'),
  ('seniors-retirement','Seniors & retirement'),('family-childcare','Family & childcare'),
  ('internet-mobile','Internet & mobile'),('business-grants','Business grants'),
  ('tax-credits-rebates','Tax credits & rebates'),('transport-travel','Transport & travel'),
  ('emergency-disaster','Emergency & disaster'),('community-local','Community & local')
on conflict (slug) do nothing;

-- ───────── main table ─────────
create table if not exists public.benefits (
  id                    uuid primary key default gen_random_uuid(),
  title                 text not null,
  slug                  text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 60),
  country_id            uuid not null references public.countries(id),
  program_type          text not null check (program_type in ('benefit','grant','discount','service')),
  summary               text not null,
  audience              text,
  administering_agency  text not null,
  amount_description    text,
  payment_frequency     text check (payment_frequency in ('one_time','monthly','quarterly','annual','ongoing')),
  eligibility_summary   text,
  required_documents    text[] not null default '{}',
  processing_time       text,
  application_deadline  date,
  application_method    text,
  official_url          text not null check (official_url ~ '^https://'),
  application_url       text check (application_url is null or application_url ~ '^https://'),
  content               jsonb check (content is null or content->>'type' = 'doc'),   -- TipTap document
  status                text not null default 'draft' check (status in ('draft','published','archived')),
  last_verified_at      date,
  review_interval_days  integer check (review_interval_days is null or review_interval_days > 0),
  next_review_at        date,
  created_by            uuid references auth.users(id),     -- Supabase; change/remove if not using auth schema
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);
create index if not exists benefits_country_idx on public.benefits(country_id);
create index if not exists benefits_status_idx  on public.benefits(status);
create index if not exists benefits_review_idx  on public.benefits(next_review_at);
create index if not exists benefits_content_gin on public.benefits using gin (content jsonb_path_ops);

-- ───────── joins ─────────
create table if not exists public.benefit_regions (
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  region_id  uuid not null references public.regions(id)  on delete cascade,
  primary key (benefit_id, region_id)
);
create table if not exists public.benefit_categories (
  benefit_id  uuid not null references public.benefits(id)   on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  primary key (benefit_id, category_id)
);

-- ───────── children ─────────
create table if not exists public.eligibility_conditions (
  id                    uuid primary key default gen_random_uuid(),
  benefit_id            uuid not null references public.benefits(id) on delete cascade,
  condition_type        text not null check (condition_type in ('income','age','residency','employment','family_status','disability','other')),
  condition_description text not null,
  is_required           boolean not null default true,
  sort_order            integer not null default 1
);
create index if not exists conditions_benefit_idx on public.eligibility_conditions(benefit_id);

create table if not exists public.application_steps (
  id           uuid primary key default gen_random_uuid(),
  benefit_id   uuid not null references public.benefits(id) on delete cascade,
  step_number  integer not null check (step_number > 0),
  title        text not null,
  description  text not null,
  external_url text check (external_url is null or external_url ~ '^https://'),
  unique (benefit_id, step_number)
);

create table if not exists public.benefit_sources (
  id             uuid primary key default gen_random_uuid(),
  benefit_id     uuid not null references public.benefits(id) on delete cascade,
  source_name    text not null,
  source_url     text not null check (source_url ~ '^https://'),
  source_type    text not null check (source_type in ('government','legislation','agency','other')),
  published_date date,
  is_primary     boolean not null default false,
  checked_at     timestamptz not null
);
create index if not exists sources_benefit_idx on public.benefit_sources(benefit_id);

-- ───────── triggers ─────────
create or replace function public.touch_benefit() returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  if new.last_verified_at is not null and new.review_interval_days is not null then
    new.next_review_at := coalesce(new.next_review_at, new.last_verified_at + new.review_interval_days);
  end if;
  return new;
end $$;
drop trigger if exists trg_touch_benefit on public.benefits;
create trigger trg_touch_benefit before insert or update on public.benefits
  for each row execute function public.touch_benefit();

-- Publish gate: the importer prints these messages and leaves the record as draft.
create or replace function public.check_publishable() returns trigger language plpgsql as $$
begin
  if new.status = 'published' and (tg_op = 'INSERT' or old.status is distinct from 'published') then
    if not exists (select 1 from public.benefit_sources s
                   where s.benefit_id = new.id and s.is_primary and s.source_type in ('government','legislation')) then
      raise exception 'Cannot publish %: needs a primary source of type government or legislation', new.slug;
    end if;
    if new.content is null then
      raise exception 'Cannot publish %: content (TipTap JSON) is empty', new.slug;
    end if;
    if new.last_verified_at is null then
      raise exception 'Cannot publish %: last_verified_at is missing', new.slug;
    end if;
    if (select count(*) from public.eligibility_conditions c where c.benefit_id = new.id) < 2 then
      raise exception 'Cannot publish %: needs at least 2 eligibility conditions', new.slug;
    end if;
    if (select count(*) from public.application_steps a where a.benefit_id = new.id) < 2 then
      raise exception 'Cannot publish %: needs at least 2 application steps', new.slug;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_check_publishable on public.benefits;
create trigger trg_check_publishable before insert or update on public.benefits
  for each row execute function public.check_publishable();

-- ───────── ONLY IF public.benefits ALREADY EXISTS: add the new columns ─────────
-- alter table public.benefits
--   add column if not exists audience text,
--   add column if not exists required_documents text[] not null default '{}',
--   add column if not exists payment_frequency text check (payment_frequency in ('one_time','monthly','quarterly','annual','ongoing')),
--   add column if not exists processing_time text,
--   add column if not exists application_deadline date;
-- alter table public.benefits alter column content type jsonb using content::jsonb;   -- if content is still text
