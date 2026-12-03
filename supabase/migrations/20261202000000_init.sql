-- Initial schema for the multi-country benefits directory.
-- Published content is separated from drafts; every published benefit must have
-- a source and a verification date (enforced by trigger below).

create table public.countries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,          -- ISO 3166-1 alpha-2
  slug text not null unique,
  flag_code text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.regions (
  id uuid primary key default gen_random_uuid(),
  country_id uuid not null references public.countries(id) on delete cascade,
  name text not null,
  region_type text not null check (region_type in ('state', 'province', 'territory', 'nation')),
  code text,
  slug text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (country_id, slug)
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  icon text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_country uuid references public.countries(id) on delete set null,
  preferred_region uuid references public.regions(id) on delete set null,
  role text not null default 'user' check (role in ('user', 'researcher', 'editor', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.benefits (
  id uuid primary key default gen_random_uuid(),
  country_id uuid not null references public.countries(id) on delete restrict,
  title text not null,
  slug text not null unique,
  summary text,
  content jsonb,
  program_type text not null check (program_type in ('benefit', 'grant', 'discount', 'service')),
  administering_agency text,
  eligibility_summary text,
  amount_description text,
  application_method text,
  application_url text,
  official_url text,
  status text not null default 'draft' check (status in ('draft', 'in_review', 'published', 'archived')),
  published_at timestamptz,
  last_verified_at timestamptz,
  next_review_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.benefit_regions (
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  region_id uuid not null references public.regions(id) on delete cascade,
  primary key (benefit_id, region_id)
);

create table public.benefit_categories (
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  primary key (benefit_id, category_id)
);

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  source_name text not null,
  source_url text not null,
  source_type text not null check (source_type in ('government', 'legislation', 'agency', 'other')),
  published_date date,
  checked_at timestamptz not null default now(),
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.eligibility_conditions (
  id uuid primary key default gen_random_uuid(),
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  condition_type text not null,
  condition_description text not null,
  is_required boolean not null default true
);

create table public.application_steps (
  id uuid primary key default gen_random_uuid(),
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  step_number integer not null,
  title text not null,
  description text,
  external_url text,
  unique (benefit_id, step_number)
);

create table public.benefit_revisions (
  id uuid primary key default gen_random_uuid(),
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  previous_data jsonb,
  new_data jsonb,
  changed_by uuid references public.profiles(id) on delete set null,
  change_reason text,
  created_at timestamptz not null default now()
);

create table public.saved_benefits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, benefit_id)
);

create table public.content_reviews (
  id uuid primary key default gen_random_uuid(),
  benefit_id uuid not null references public.benefits(id) on delete cascade,
  reviewer_id uuid references public.profiles(id) on delete set null,
  status text not null check (status in ('approved', 'rejected', 'changes_required')),
  review_notes text,
  reviewed_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create index benefits_country_status_idx on public.benefits (country_id, status);
create index benefits_last_verified_idx on public.benefits (last_verified_at);
create index benefits_next_review_idx on public.benefits (next_review_at);
create index regions_country_slug_idx on public.regions (country_id, slug);
create index benefit_regions_region_idx on public.benefit_regions (region_id, benefit_id);
create index benefit_categories_category_idx on public.benefit_categories (category_id, benefit_id);
create index sources_benefit_idx on public.sources (benefit_id);
create index content_reviews_benefit_idx on public.content_reviews (benefit_id);

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

create function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger benefits_set_updated_at before update on public.benefits
  for each row execute function public.set_updated_at();

-- Security definer so policies on other tables never re-enter profiles RLS.
create function public.has_role(roles text[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = any(roles)
  );
$$;

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data ->> 'display_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Editorial integrity: a benefit can only be published with a source and a
-- verification date. Drafts are created first, so this guards the transition.
create function public.enforce_publish_requirements() returns trigger
language plpgsql as $$
begin
  if new.status = 'published' and old.status is distinct from 'published' then
    if new.last_verified_at is null then
      raise exception 'published benefits require last_verified_at';
    end if;
    if not exists (select 1 from public.sources s where s.benefit_id = new.id) then
      raise exception 'published benefits require at least one source';
    end if;
    if new.published_at is null then
      new.published_at = now();
    end if;
  end if;
  return new;
end;
$$;

create trigger benefits_enforce_publish before update on public.benefits
  for each row execute function public.enforce_publish_requirements();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.countries enable row level security;
alter table public.regions enable row level security;
alter table public.categories enable row level security;
alter table public.profiles enable row level security;
alter table public.benefits enable row level security;
alter table public.benefit_regions enable row level security;
alter table public.benefit_categories enable row level security;
alter table public.sources enable row level security;
alter table public.eligibility_conditions enable row level security;
alter table public.application_steps enable row level security;
alter table public.benefit_revisions enable row level security;
alter table public.saved_benefits enable row level security;
alter table public.content_reviews enable row level security;
alter table public.audit_logs enable row level security;

-- Reference data: readable when active, managed by editors/admins.
create policy "read active countries" on public.countries for select using (is_active);
create policy "read active regions" on public.regions for select using (is_active);
create policy "read active categories" on public.categories for select using (is_active);
create policy "manage countries" on public.countries for all
  using (public.has_role(array['editor', 'admin'])) with check (public.has_role(array['editor', 'admin']));
create policy "manage regions" on public.regions for all
  using (public.has_role(array['editor', 'admin'])) with check (public.has_role(array['editor', 'admin']));
create policy "manage categories" on public.categories for all
  using (public.has_role(array['editor', 'admin'])) with check (public.has_role(array['editor', 'admin']));

-- Profiles: own row, admins all.
create policy "read own profile" on public.profiles for select using (id = (select auth.uid()));
create policy "update own profile" on public.profiles for update
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "admin manage profiles" on public.profiles for all
  using (public.has_role(array['admin'])) with check (public.has_role(array['admin']));

-- Benefits: public sees published only; researchers own drafts; editors/admins all.
create policy "read published benefits" on public.benefits for select using (status = 'published');
create policy "read staff benefits" on public.benefits for select
  using (public.has_role(array['researcher', 'editor', 'admin']));
create policy "researcher insert own drafts" on public.benefits for insert
  with check (public.has_role(array['researcher', 'editor', 'admin']) and created_by = (select auth.uid()));
create policy "researcher update own unpublished" on public.benefits for update
  using (
    public.has_role(array['editor', 'admin'])
    or (created_by = (select auth.uid()) and status in ('draft', 'in_review'))
  )
  with check (
    public.has_role(array['editor', 'admin'])
    or (created_by = (select auth.uid()) and status in ('draft', 'in_review'))
  );
create policy "admin delete benefits" on public.benefits for delete
  using (public.has_role(array['admin']));

-- Child content: readable with a published parent, writable by staff.
create policy "read published benefit regions" on public.benefit_regions for select
  using (exists (select 1 from public.benefits b where b.id = benefit_id and b.status = 'published'));
create policy "staff manage benefit regions" on public.benefit_regions for all
  using (public.has_role(array['researcher', 'editor', 'admin']))
  with check (public.has_role(array['researcher', 'editor', 'admin']));

create policy "read published benefit categories" on public.benefit_categories for select
  using (exists (select 1 from public.benefits b where b.id = benefit_id and b.status = 'published'));
create policy "staff manage benefit categories" on public.benefit_categories for all
  using (public.has_role(array['researcher', 'editor', 'admin']))
  with check (public.has_role(array['researcher', 'editor', 'admin']));

create policy "read published sources" on public.sources for select
  using (exists (select 1 from public.benefits b where b.id = benefit_id and b.status = 'published'));
create policy "staff manage sources" on public.sources for all
  using (public.has_role(array['researcher', 'editor', 'admin']))
  with check (public.has_role(array['researcher', 'editor', 'admin']));

create policy "read published eligibility" on public.eligibility_conditions for select
  using (exists (select 1 from public.benefits b where b.id = benefit_id and b.status = 'published'));
create policy "staff manage eligibility" on public.eligibility_conditions for all
  using (public.has_role(array['researcher', 'editor', 'admin']))
  with check (public.has_role(array['researcher', 'editor', 'admin']));

create policy "read published steps" on public.application_steps for select
  using (exists (select 1 from public.benefits b where b.id = benefit_id and b.status = 'published'));
create policy "staff manage steps" on public.application_steps for all
  using (public.has_role(array['researcher', 'editor', 'admin']))
  with check (public.has_role(array['researcher', 'editor', 'admin']));

-- Editorial history is never public.
create policy "staff read revisions" on public.benefit_revisions for select
  using (public.has_role(array['researcher', 'editor', 'admin']));
create policy "staff insert revisions" on public.benefit_revisions for insert
  with check (public.has_role(array['researcher', 'editor', 'admin']));

create policy "staff read reviews" on public.content_reviews for select
  using (public.has_role(array['researcher', 'editor', 'admin']));
create policy "editors write reviews" on public.content_reviews for insert
  with check (public.has_role(array['editor', 'admin']));

-- Saved benefits: owner only.
create policy "read own saved benefits" on public.saved_benefits for select
  using (user_id = (select auth.uid()));
create policy "save own benefits" on public.saved_benefits for insert
  with check (user_id = (select auth.uid()));
create policy "remove own saved benefits" on public.saved_benefits for delete
  using (user_id = (select auth.uid()));

-- Audit logs: admins read; writes come from the server (service role).
create policy "admin read audit logs" on public.audit_logs for select
  using (public.has_role(array['admin']));
