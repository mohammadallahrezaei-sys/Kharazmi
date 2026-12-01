-- Expert monthly evaluation sample storage
create table if not exists public.expert_eval_samples (
  id uuid primary key default gen_random_uuid(),
  month_key text not null check (month_key ~ '^1[34][0-9]{2}-(0[1-9]|1[0-2])$'),
  expert text not null,
  sample_type text not null check (sample_type in ('finding_quality','inspection_accuracy')),
  source_id uuid not null,
  source_date date,
  status text not null default 'pending' check (status in ('pending','reviewed','excluded')),
  score numeric(5,2) check (score is null or (score >= 0 and score <= 100)),
  detail jsonb not null default '{}'::jsonb,
  note text,
  selected_by text not null default lower(coalesce(auth.jwt() ->> 'email','')),
  reviewed_by text,
  sampled_at timestamptz not null default now(),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint expert_eval_samples_unique unique (month_key, expert, sample_type, source_id)
);
alter table public.expert_eval_samples enable row level security;
grant select, insert, update, delete on public.expert_eval_samples to authenticated;
drop policy if exists expert_eval_samples_manager_only on public.expert_eval_samples;
create policy expert_eval_samples_manager_only on public.expert_eval_samples
for all to authenticated
using (lower(coalesce(auth.jwt() ->> 'email','')) = 'm.rezaei@gmail.com')
with check (lower(coalesce(auth.jwt() ->> 'email','')) = 'm.rezaei@gmail.com');
drop policy if exists expert_eval_samples_subject_read on public.expert_eval_samples;
create policy expert_eval_samples_subject_read on public.expert_eval_samples
for select to authenticated
using (lower(coalesce(auth.jwt() ->> 'email','')) = lower(expert));
create index if not exists expert_eval_samples_month_expert_idx
on public.expert_eval_samples (month_key, expert, sample_type);
