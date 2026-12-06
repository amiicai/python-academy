-- 001_user_state.sql
-- Python Academy (Learning section) cloud sync table.
-- Modular by design: one row per user per app section, so future Life OS sections
-- (personal, business, content, career) are new rows or new tables with the same
-- policy template, and can never read or break each other's data.

create table if not exists public.user_state (
  user_id uuid not null references auth.users on delete cascade,
  section text not null default 'learning',
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, section)
);

alter table public.user_state enable row level security;

create policy "read own" on public.user_state
  for select to authenticated using (auth.uid() = user_id);
create policy "insert own" on public.user_state
  for insert to authenticated with check (auth.uid() = user_id);
create policy "update own" on public.user_state
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own" on public.user_state
  for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.user_state to authenticated;

-- Template for a future section table, if a section ever needs its own table
-- instead of a row above: copy this file, rename the table, keep the policies
-- identical (auth.uid() = user_id on every operation, nothing for anon).
