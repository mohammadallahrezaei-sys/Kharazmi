-- The existing application grants occupational examination access only to its
-- manager account (auth.js). Keep this address aligned with that configuration.
-- These restrictive policies supplement existing permissive policies; review
-- those policies and all database views/functions before applying this migration.
BEGIN;

DO $$
DECLARE
  table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY['clinic_exams', 'clinic_visits', 'clinic_followups'] LOOP
    IF NOT EXISTS (
      SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relname = table_name
        AND c.relkind IN ('r', 'p') AND c.relrowsecurity
    ) THEN
      RAISE EXCEPTION 'Expected public.% with existing row level security enabled', table_name;
    END IF;
  END LOOP;
END $$;

DROP POLICY IF EXISTS hse_occupational_exams_restrict ON public.clinic_exams;
CREATE POLICY hse_occupational_exams_restrict ON public.clinic_exams
  AS RESTRICTIVE FOR ALL TO PUBLIC
  USING (lower(coalesce(auth.jwt()->>'email', '')) = 'm.rezaei@gmail.com')
  WITH CHECK (lower(coalesce(auth.jwt()->>'email', '')) = 'm.rezaei@gmail.com');

DROP POLICY IF EXISTS hse_occupational_visits_restrict ON public.clinic_visits;
CREATE POLICY hse_occupational_visits_restrict ON public.clinic_visits
  AS RESTRICTIVE FOR ALL TO PUBLIC
  USING (
    lower(coalesce(auth.jwt()->>'email', '')) = 'm.rezaei@gmail.com'
    OR NOT (coalesce(visit_reason, '') ~ '(^checkup|معاینه[[:space:]]*دوره)')
  )
  WITH CHECK (
    lower(coalesce(auth.jwt()->>'email', '')) = 'm.rezaei@gmail.com'
    OR NOT (coalesce(visit_reason, '') ~ '(^checkup|معاینه[[:space:]]*دوره)')
  );

DROP POLICY IF EXISTS hse_occupational_followups_restrict ON public.clinic_followups;
CREATE POLICY hse_occupational_followups_restrict ON public.clinic_followups
  AS RESTRICTIVE FOR ALL TO PUBLIC
  USING (
    lower(coalesce(auth.jwt()->>'email', '')) = 'm.rezaei@gmail.com'
    OR NOT (coalesce(title, '') ~ '^[[:space:]]*(پیگیری معاینه طب کار:|پیگیری یافته‌های معاینه طب کار|معاینه طب کار بعدی)')
  )
  WITH CHECK (
    lower(coalesce(auth.jwt()->>'email', '')) = 'm.rezaei@gmail.com'
    OR NOT (coalesce(title, '') ~ '^[[:space:]]*(پیگیری معاینه طب کار:|پیگیری یافته‌های معاینه طب کار|معاینه طب کار بعدی)')
  );

COMMIT;
