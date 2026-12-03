-- Atomic save for HSE committee meetings.
-- Apply once to the Supabase project before using the updated committee.html.
create or replace function public.committee_save_meeting(
  p_meeting jsonb,
  p_items jsonb,
  p_submissions jsonb default '[]'::jsonb
) returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_id uuid;
  v_count integer := 0;
  v_item jsonb;
  v_sub jsonb;
begin
  if jsonb_typeof(p_meeting) <> 'object' then
    raise exception 'اطلاعات سربرگ جلسه معتبر نیست';
  end if;
  if jsonb_typeof(p_items) <> 'array' then
    raise exception 'فهرست بندهای جلسه معتبر نیست';
  end if;
  if jsonb_typeof(coalesce(p_submissions, '[]'::jsonb)) <> 'array' then
    raise exception 'اطلاعات ارسال جلسه معتبر نیست';
  end if;

  v_id := nullif(p_meeting->>'id','')::uuid;
  if v_id is null then raise exception 'شناسه جلسه مشخص نیست'; end if;
  if nullif(p_meeting->>'jdate','') is null then raise exception 'تاریخ جلسه مشخص نیست'; end if;
  if nullif(p_meeting->>'year','') is null or nullif(p_meeting->>'no','') is null then
    raise exception 'سال یا شماره جلسه مشخص نیست';
  end if;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    if nullif(btrim(coalesce(v_item->>'text','')),'') is null then
      raise exception 'شرح یکی از بندهای جلسه خالی است';
    end if;
    if coalesce(v_item->>'kind','') not in ('done','ongoing','new') then
      raise exception 'دسته‌بندی یکی از بندهای جلسه معتبر نیست';
    end if;
  end loop;

  insert into public.committee_meetings
    (id, year, no, no_label, jdate, t1, t2, place, workers, next_date, att, absent, guests, notes, files)
  values
    (v_id, (p_meeting->>'year')::integer, (p_meeting->>'no')::integer,
     nullif(p_meeting->>'no_label',''), p_meeting->>'jdate',
     nullif(p_meeting->>'t1',''), nullif(p_meeting->>'t2',''),
     nullif(p_meeting->>'place',''), nullif(p_meeting->>'workers','')::integer,
     nullif(p_meeting->>'next_date',''), coalesce(p_meeting->'att','{}'::jsonb),
     nullif(p_meeting->>'absent',''), nullif(p_meeting->>'guests',''),
     nullif(p_meeting->>'notes',''), coalesce(p_meeting->'files','[]'::jsonb))
  on conflict (id) do update set
    year=excluded.year, no=excluded.no, no_label=excluded.no_label, jdate=excluded.jdate,
    t1=excluded.t1, t2=excluded.t2, place=excluded.place, workers=excluded.workers,
    next_date=excluded.next_date, att=excluded.att, absent=excluded.absent,
    guests=excluded.guests, notes=excluded.notes, files=excluded.files;

  delete from public.committee_items where meeting_id = v_id;

  insert into public.committee_items
    (id, meeting_id, seq, kind, text, actor, follower, deadline, result, ref)
  select
    coalesce(nullif(x.id,'')::uuid, gen_random_uuid()), v_id, x.seq, x.kind, x.text,
    x.actor, x.follower, x.deadline, x.result, x.ref
  from jsonb_to_recordset(p_items) as x(
    id text, seq integer, kind text, text text, actor text,
    follower text, deadline text, result text, ref text
  );
  get diagnostics v_count = row_count;

  for v_sub in select value from jsonb_array_elements(coalesce(p_submissions,'[]'::jsonb))
  loop
    insert into public.committee_submissions
      (meeting_id, target, letter_no, letter_date, receipt_no, receipt_date, files, note)
    values
      (v_id, v_sub->>'target', nullif(v_sub->>'letter_no',''),
       nullif(v_sub->>'letter_date',''), nullif(v_sub->>'receipt_no',''),
       nullif(v_sub->>'receipt_date',''), coalesce(v_sub->'files','[]'::jsonb),
       nullif(v_sub->>'note',''))
    on conflict (meeting_id,target) do update set
      letter_no=excluded.letter_no, letter_date=excluded.letter_date,
      receipt_no=excluded.receipt_no, receipt_date=excluded.receipt_date,
      files=excluded.files, note=excluded.note;
  end loop;

  return jsonb_build_object('ok', true, 'meeting_id', v_id, 'items_saved', v_count);
end;
$$;

grant execute on function public.committee_save_meeting(jsonb,jsonb,jsonb) to anon, authenticated;
