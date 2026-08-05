-- Run this entire file once in Supabase Dashboard > SQL Editor.
-- It creates one isolated family area per invitation code. Never put a service_role key in the website.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.vaccine_families (
  id uuid primary key default extensions.gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete cascade,
  invite_code_hash text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.vaccine_family_members (
  family_id uuid not null references public.vaccine_families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (family_id, user_id)
);

create table if not exists public.baby_profiles (
  family_id uuid primary key references public.vaccine_families(id) on delete cascade,
  baby_name text not null default '洺岚',
  birth_date date,
  updated_at timestamptz not null default now()
);

create table if not exists public.vaccination_records (
  id uuid primary key default extensions.gen_random_uuid(),
  family_id uuid not null references public.vaccine_families(id) on delete cascade,
  vaccine_id text not null,
  vaccine_name text not null,
  dose text not null,
  vaccinated_on date not null,
  status text not null default 'done' check (status in ('done', 'skipped')),
  notes text not null default '',
  updated_at timestamptz not null default now(),
  unique (family_id, vaccine_id)
);

create index if not exists vaccination_records_family_id_idx on public.vaccination_records(family_id);

create or replace function public.set_row_updated_at()
returns trigger language plpgsql security invoker set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists baby_profiles_updated_at on public.baby_profiles;
create trigger baby_profiles_updated_at before update on public.baby_profiles for each row execute function public.set_row_updated_at();
drop trigger if exists vaccination_records_updated_at on public.vaccination_records;
create trigger vaccination_records_updated_at before update on public.vaccination_records for each row execute function public.set_row_updated_at();

-- The helper is SECURITY DEFINER so membership checks do not recurse through RLS.
create or replace function public.is_vaccine_family_member(p_family_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.vaccine_family_members
    where family_id = p_family_id and user_id = auth.uid()
  );
$$;

create or replace function public.create_vaccine_family(
  p_baby_name text,
  p_birth_date date,
  p_invite_code text
)
returns table(family_id uuid, baby_name text, birth_date date)
language plpgsql security definer set search_path = public, extensions as $$
declare
  new_family_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if char_length(trim(p_invite_code)) < 8 then raise exception '邀请码至少需要 8 位'; end if;
  insert into public.vaccine_families(created_by, invite_code_hash)
    values (auth.uid(), extensions.crypt(trim(p_invite_code), extensions.gen_salt('bf')))
    returning id into new_family_id;
  insert into public.vaccine_family_members(family_id, user_id) values (new_family_id, auth.uid());
  insert into public.baby_profiles(family_id, baby_name, birth_date)
    values (new_family_id, coalesce(nullif(trim(p_baby_name), ''), '洺岚'), p_birth_date);
  return query select new_family_id, coalesce(nullif(trim(p_baby_name), ''), '洺岚'), p_birth_date;
end;
$$;

create or replace function public.join_vaccine_family(p_invite_code text)
returns table(family_id uuid, baby_name text, birth_date date)
language plpgsql security definer set search_path = public, extensions as $$
declare
  found_family_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select id into found_family_id from public.vaccine_families
    where invite_code_hash = extensions.crypt(trim(p_invite_code), invite_code_hash);
  if found_family_id is null then raise exception '邀请码不正确'; end if;
  insert into public.vaccine_family_members(family_id, user_id)
    values (found_family_id, auth.uid()) on conflict do nothing;
  return query select p.family_id, p.baby_name, p.birth_date from public.baby_profiles p where p.family_id = found_family_id;
end;
$$;

alter table public.vaccine_families enable row level security;
alter table public.vaccine_family_members enable row level security;
alter table public.baby_profiles enable row level security;
alter table public.vaccination_records enable row level security;

drop policy if exists "members read their family" on public.vaccine_families;
create policy "members read their family" on public.vaccine_families for select to authenticated using (public.is_vaccine_family_member(id));
drop policy if exists "members read family members" on public.vaccine_family_members;
create policy "members read family members" on public.vaccine_family_members for select to authenticated using (public.is_vaccine_family_member(family_id));
drop policy if exists "members manage baby profile" on public.baby_profiles;
create policy "members manage baby profile" on public.baby_profiles for all to authenticated using (public.is_vaccine_family_member(family_id)) with check (public.is_vaccine_family_member(family_id));
drop policy if exists "members manage vaccination records" on public.vaccination_records;
create policy "members manage vaccination records" on public.vaccination_records for all to authenticated using (public.is_vaccine_family_member(family_id)) with check (public.is_vaccine_family_member(family_id));

revoke all on function public.is_vaccine_family_member(uuid) from public;
revoke all on function public.create_vaccine_family(text, date, text) from public;
revoke all on function public.join_vaccine_family(text) from public;
grant execute on function public.is_vaccine_family_member(uuid) to authenticated;
grant execute on function public.create_vaccine_family(text, date, text) to authenticated;
grant execute on function public.join_vaccine_family(text) to authenticated;
grant select, insert, update, delete on public.baby_profiles to authenticated;
grant select, insert, update, delete on public.vaccination_records to authenticated;
grant select on public.vaccine_families, public.vaccine_family_members to authenticated;

-- Enable live updates for family members. These checks make the script safe to re-run.
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'baby_profiles') then
    alter publication supabase_realtime add table public.baby_profiles;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'vaccination_records') then
    alter publication supabase_realtime add table public.vaccination_records;
  end if;
end;
$$;
