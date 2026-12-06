-- Adds the five detail columns the research JSON (json-v2) carries but the
-- original schema did not have. Idempotent, safe to re-run.
alter table public.benefits
  add column if not exists audience text,
  add column if not exists required_documents text[] not null default '{}',
  add column if not exists payment_frequency text
    check (payment_frequency in ('one_time', 'monthly', 'quarterly', 'annual', 'ongoing')),
  add column if not exists processing_time text,
  add column if not exists application_deadline date;
