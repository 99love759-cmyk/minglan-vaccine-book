-- Run once in Supabase Dashboard > SQL Editor before using the V2 "skipped" status.
-- This preserves all existing records and only expands the permitted status values.

alter table public.vaccination_records
  drop constraint if exists vaccination_records_status_check;

alter table public.vaccination_records
  add constraint vaccination_records_status_check
  check (status in ('done', 'skipped'));
