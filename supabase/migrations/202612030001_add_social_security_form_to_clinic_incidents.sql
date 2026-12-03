-- Persist the editable Social Security accident report independently from the original incident fields.
alter table public.clinic_incidents
  add column if not exists social_security_form jsonb;
