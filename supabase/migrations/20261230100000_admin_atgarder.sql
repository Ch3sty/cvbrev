-- Nya adminen (skissen 2026-12-29): åtgärdslogg, anteckningar och hanterade
-- rapporter.
--
-- KÖRS INTE I PROD UTAN ÄGARENS JA (reference_prod_migreringar_sakerhet).
-- Additiv: nya kolumner med standardvärden och en ny tabell. Koden som är
-- ute i dag påverkas inte.
--
--   admin_actions       status, nyckel och klar_at. En rad skrivs FÖRE
--                       åtgärden och uppdateras efter, så att ett avbrutet
--                       anrop till Stripe syns. nyckel är unik: samma tryck
--                       kan aldrig ge två återbetalningar.
--   admin_anteckningar  adminens anteckningar om ett konto. Raderas med
--                       kontot (cascade).
--   fraga_rapporter     hanterad_at och hanterad_utfall, så att en rapport
--                       kan markeras som klar.
--
-- Säkerhet: RLS på, inga policyer på den nya tabellen. Bara servern
-- (service_role) läser och skriver.

alter table public.admin_actions
  add column if not exists status text not null default 'klar',
  add column if not exists nyckel text,
  add column if not exists klar_at timestamptz;

alter table public.admin_actions drop constraint if exists admin_actions_status_ok;
alter table public.admin_actions
  add constraint admin_actions_status_ok check (status in ('paborjad', 'klar', 'misslyckad'));

create unique index if not exists admin_actions_nyckel on public.admin_actions (nyckel) where nyckel is not null;
create index if not exists admin_actions_tid on public.admin_actions (created_at desc);
create index if not exists admin_actions_mal on public.admin_actions (target_user_id, created_at desc);

create table if not exists public.admin_anteckningar (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  admin_id uuid references auth.users (id) on delete set null,
  text text not null check (char_length(text) between 1 and 2000),
  created_at timestamptz not null default now()
);

comment on table public.admin_anteckningar is
  'Adminens anteckningar om ett konto. Bara servern läser och skriver. Raderas med kontot.';

create index if not exists admin_anteckningar_konto on public.admin_anteckningar (user_id, created_at desc);

alter table public.admin_anteckningar enable row level security;
revoke all on public.admin_anteckningar from anon, authenticated;
grant select, insert, delete on public.admin_anteckningar to service_role;

alter table public.fraga_rapporter
  add column if not exists hanterad_at timestamptz,
  add column if not exists hanterad_utfall text;

alter table public.fraga_rapporter drop constraint if exists fraga_rapporter_utfall_ok;
alter table public.fraga_rapporter
  add constraint fraga_rapporter_utfall_ok
  check (hanterad_utfall is null or hanterad_utfall in ('rattad', 'fragan_stammer', 'pensionerad'));

grant update (hanterad_at, hanterad_utfall) on public.fraga_rapporter to service_role;

-- Rollback:
-- drop table if exists public.admin_anteckningar;
-- alter table public.admin_actions drop column if exists status, drop column if exists nyckel, drop column if exists klar_at;
-- alter table public.fraga_rapporter drop column if exists hanterad_at, drop column if exists hanterad_utfall;
