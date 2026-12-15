-- Brevets gratis nedladdning (ägarens beslut 2026-12-14, docs/analys-nedladdning-kvot-2026-12-14.md
-- och docs/seo-avstamning-2026-12-14.md avsnitt 5.7 punkt 4).
--
-- Tillämpad i produktion 2026-12-15 med ägarens ja, via Supabase-MCP. MCP:n nekar
-- drop-satser, så triggern skapas med create or replace trigger.
--
-- Regeln: brevet får samma regel som CV:t, en gratis nedladdning per konto i
-- gratismallarna Linne och Björk, som PDF eller Word. Räknaren är en kolumn
-- per konto, som profiles.free_cv_exports_used, och skrivs bara av servern
-- (src/app/api/letters/download/route.ts med admin-klienten).
--
-- Koden fungerar före migreringen: rutten och vyerna läser kolumnen, och
-- saknas den behandlas gratisfilen som använd. Brevets nedladdning är då
-- spärrad för gratiskonton precis som i dag. Först när migreringen körts
-- öppnas gratisfilen.
--
-- Bara tillägg: en kolumn med standardvärde 0 och en egen spärrtrigger för
-- just den kolumnen. profiles_skydda_kolumner skrivs inte om, så inget annat
-- skydd kan falla bort om funktionen i produktion skiljer sig från filerna.
-- Ingen drop och ingen revoke. Går att köra flera gånger.
--
-- Rollback (först när koden som läser kolumnen är backad, eller direkt: koden
-- spärrar då som i dag):
--   drop trigger if exists profiles_skydda_brevexport on public.profiles;
--   drop function if exists public.profiles_skydda_brevexport();
--   alter table public.profiles drop column if exists free_letter_exports_used;

alter table public.profiles
  add column if not exists free_letter_exports_used integer not null default 0;

comment on column public.profiles.free_letter_exports_used is
  'Brevets gratis nedladdning per konto (0 eller 1). Skrivs bara av servern, se profiles_skydda_brevexport.';

-- Samma mönster som profiles_skydda_kolumner: anon och authenticated får inte
-- ändra räknaren (en gratisanvändare skulle annars nollställa sin egen fil
-- via PostgREST). service_role, postgres och SECURITY DEFINER-funktioner
-- berörs inte, och admin (public.is_admin()) släpps igenom.
create or replace function public.profiles_skydda_brevexport()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;

  if tg_op = 'UPDATE' then
    if new.free_letter_exports_used is not distinct from old.free_letter_exports_used then
      return new;
    end if;
  else
    if coalesce(new.free_letter_exports_used, 0) = 0 then
      return new;
    end if;
  end if;

  if public.is_admin() then
    return new;
  end if;

  raise exception 'Kolumnen free_letter_exports_used i profiles kan bara ändras av servern'
    using errcode = '42501',
          hint = 'Kvoter skrivs av servern med service role.';
end;
$$;

comment on function public.profiles_skydda_brevexport() is
  'Avvisar ändringar av profiles.free_letter_exports_used från anon/authenticated utom för admin. Se 20261214120000_brev_gratis_nedladdning.sql.';

create or replace trigger profiles_skydda_brevexport
  before insert or update on public.profiles
  for each row execute function public.profiles_skydda_brevexport();
