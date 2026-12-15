-- Personlighetstestets nya resultat (docs/plan-personlighet-resultat-2026-12.md avsnitt 2).
--
-- Strikt additiv: fyra nullbara kolumner, ett index och två nya tabeller med
-- RLS på och utan policies (bara servern läser och skriver dem, med
-- admin-klienten). Inga drops, inga ändrade kolumner, inga ändrade policies,
-- inga ändrade rader. test_version null betyder v1, så de befintliga
-- sessionerna behöver ingen uppdatering.
--
-- Rollback (bara om det behövs, ingen kod före P1 läser kolumnerna):
--   drop table if exists public.personality_shares;
--   drop table if exists public.personality_norms;
--   drop index if exists public.personality_sessions_version_completed_idx;
--   alter table public.personality_test_sessions
--     drop column if exists snabbtest_token, drop column if exists resultat,
--     drop column if exists norm_version, drop column if exists test_version;

alter table public.personality_test_sessions
  add column if not exists test_version text,      -- null = v1 (grund-v1 eller avancerad-v1)
  add column if not exists norm_version text,      -- normen resultatet räknades mot, fryst
  add column if not exists resultat jsonb,          -- frysta nivåer, färg, svarsstil (2.3)
  add column if not exists snabbtest_token uuid;    -- provet som följde med in (grund-v2)

create index if not exists personality_sessions_version_completed_idx
  on public.personality_test_sessions (test_type, test_version, completed_at);

create table if not exists public.personality_norms (
  norm_version text primary key,                    -- t.ex. 'grund-v2-2027-02'
  test_version text not null,                       -- 'prov', 'grund-v1', 'grund-v2', 'avancerad-v1'
  params jsonb not null,                            -- per drag och del: m, sd, n_egen (2.4)
  n_egen integer not null,
  created_at timestamptz not null default now()
);
alter table public.personality_norms enable row level security;

create table if not exists public.personality_shares (
  token text primary key,                           -- 22 tecken base64url, 128 bitar slump
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id uuid references public.personality_test_sessions (id) on delete cascade,
  kind text not null check (kind in ('words', 'color')),
  words text[],                                     -- polordsnycklar, t.ex. 'agreeableness:mer'
  color text check (color in ('rod', 'gul', 'gron', 'bla', 'mitt')),
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
create unique index if not exists personality_shares_en_aktiv
  on public.personality_shares (user_id) where revoked_at is null;
alter table public.personality_shares enable row level security;
