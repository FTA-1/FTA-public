-- FTA 21+ eligibility gate (self-declaration; DOB is never stored)
-- Apply only after reviewing this migration. This file does not alter live Supabase.

create table if not exists public.age_eligibility (
  user_id uuid primary key references auth.users(id) on delete cascade,
  is_eligible boolean not null,
  assessed_at timestamptz not null default now(),
  assessment_method text not null default 'self_declaration'
    check (assessment_method = 'self_declaration'),
  policy_version text not null,
  consented_at timestamptz not null
);

alter table public.age_eligibility enable row level security;

revoke all on table public.age_eligibility from anon, authenticated;
grant all on table public.age_eligibility to service_role;

create or replace function public.is_age_eligible()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.age_eligibility as ae
    where ae.user_id = (select auth.uid())
      and ae.is_eligible is true
      and ae.policy_version = 'fta-21plus-v1'
  );
$$;

revoke all on function public.is_age_eligible() from public, anon, authenticated;
grant execute on function public.is_age_eligible() to authenticated;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
on public.profiles
for select
to authenticated
using (id = (select auth.uid()) and public.is_age_eligible());

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own
on public.profiles
for insert
to authenticated
with check (id = (select auth.uid()) and public.is_age_eligible());

drop policy if exists "profiles self update" on public.profiles;
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_eligible_own
on public.profiles
for update
to authenticated
using (id = (select auth.uid()) and public.is_age_eligible())
with check (id = (select auth.uid()) and public.is_age_eligible());

drop policy if exists trades_all_own on public.trades;
create policy trades_all_own
on public.trades
for all
to authenticated
using (user_id = (select auth.uid()) and public.is_age_eligible())
with check (user_id = (select auth.uid()) and public.is_age_eligible());

comment on table public.age_eligibility is
  'Stores 21+ self-declaration status only. Date of birth is not retained.';
