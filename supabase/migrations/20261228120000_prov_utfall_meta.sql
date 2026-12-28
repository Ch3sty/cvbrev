-- D18: vilken sida provet startades från (plan-omtag-tester-v3-2026-12-28,
-- avsnitt 6, ägarbeslut 3 den 28 december 2026).
--
-- prov_utfall får kolumnen meta. När provet startades från en artikel eller
-- en verktygssida står sidans slug i meta.artikel (samma värde som
-- anon_test_sessions.meta.artikel, satt av api/public/test-session). Inget
-- konto, ingen IP, ingen token: bara sidans slug.
--
-- Additiv: ny kolumn med standardvärdet '{}', inga befintliga rader skrivs
-- om, rättigheterna och RLS är oförändrade. spara_prov_utfall ersätts med en
-- version som är identisk utom att den skriver meta.

alter table public.prov_utfall
  add column if not exists meta jsonb not null default '{}'::jsonb;

comment on column public.prov_utfall.meta is
  'D18 (2026-12-28): {"artikel": "<slug>"} när provet startades från en artikel eller verktygssida, annars {}. Inga personuppgifter.';

create or replace function public.spara_prov_utfall(p_token uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  r record;
  v_artikel text;
begin
  select token, questions, score, ip_hash, claimed_by, created_at, meta
    into r
    from public.anon_test_sessions
    where token = p_token
    for update;

  if not found or r.score is null then
    return false;
  end if;

  if coalesce(r.meta ->> 'utfall_sparat', '') = 'true' then
    return false;
  end if;

  if exists (
    select 1 from public.admin_undantagna_konton() u
    where u.user_id = r.claimed_by
  ) or exists (
    select 1
    from public.anon_test_sessions s
    join public.admin_undantagna_konton() u on u.user_id = s.claimed_by
    where s.ip_hash = r.ip_hash
  ) then
    return false;
  end if;

  v_artikel := nullif(r.meta ->> 'artikel', '');

  insert into public.prov_utfall (skapad, testtyp, ratt, totalt, version, meta)
  values (
    (r.created_at at time zone 'Europe/Stockholm')::date,
    'matris-prova',
    r.score,
    case
      when jsonb_typeof(r.questions) = 'array' and jsonb_array_length(r.questions) > 0
        then jsonb_array_length(r.questions)
      else 5
    end,
    'v' || case coalesce(r.meta ->> 'bank_version', '') when '3' then '3' when '2' then '2' else '1' end,
    case when v_artikel is null then '{}'::jsonb else jsonb_build_object('artikel', v_artikel) end
  );

  update public.anon_test_sessions
    set meta = coalesce(meta, '{}'::jsonb) || '{"utfall_sparat": true}'::jsonb
    where token = p_token;

  return true;
end;
$$;

revoke execute on function public.spara_prov_utfall(uuid) from public, anon, authenticated;
grant execute on function public.spara_prov_utfall(uuid) to service_role;

-- Återställning (manuellt läge, kräver ägarens ja): kör om funktionen ur
-- 20261109120000_prov_utfall.sql och ta bort kolumnen meta.
