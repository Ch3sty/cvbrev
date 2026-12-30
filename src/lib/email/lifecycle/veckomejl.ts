// src/lib/email/lifecycle/veckomejl.ts
// =============================================================================
// Urvalet till veckans mejl. Tisdag morgon, högst ett per person:
//
//   veckans_uppgift   den som övat, och varit inne eller klickat senaste 14 dygnen
//   veckans_jobb      den som har ett matchnings-CV, varit inne senaste 30 dygnen
//                     och har minst två nya träffar
//
// Har personen både och växlar det vecka för vecka. Och en gång, vilken dag
// som helst:
//
//   forsta_uppgiften  nytt konto, två till nio dygn gammalt, som inte gjort något
//
// Bara till den som inte sagt nej till tips (villHaTips). Inget veckomejl går
// ut veckan före en kampanj, till den som fått veckans
// mejl de senaste tretton dygnen med takten varannan vecka, eller när typen
// har stängts av för att för få klickar (arAvstangd). Spärren (sparr.ts)
// gäller alltid, här och en gång till när mejlet skickas.
// =============================================================================

import type { AnySupabase } from './types';
import { isoWeekKey, scheduleEmail } from './schedule';
import { arAvstangd, lasMejlhistorik, sparrBesked, villHaTips, type SkickatMejl } from './sparr';
import { FORSTA_UPPGIFTEN_TYPE, VECKANS_JOBB_TYPE, VECKANS_UPPGIFT_TYPE, type MejlJobb } from './templates/veckomejl';
import { nastaUppgift, type UppgiftNiva } from '@/lib/veckouppgift/bank';
import { hamtaUndantag } from '@/lib/admin/undantag';
import { KAMPANJER } from '@/lib/kampanj/kampanj';
import { dagSthlm } from '@/lib/traning/datum';
import { giltigMejladress, lasAlla } from '../omgang';
import { hittaVeckansJobb } from './veckans-jobb';

const DYGN = 86400000;
/** Jobben hämtas från Arbetsförmedlingen, ett par anrop per person. */
const MAX_JOBBSOKNINGAR = 60;
const JOBB_TIDSBUDGET_MS = 12_000;

export interface VeckoProfil {
  id: string;
  email: string | null;
  last_active: string | null;
  created_at: string | null;
  quota_emails_opt_out: boolean | null;
  weekly_digest_opt_out: boolean | null;
  erbjudanden_mejl: boolean | null;
  test_installningar: { veckomejl_varannan?: boolean; veckomejl_ja?: boolean } | null;
  job_preferences?: unknown;
}

const vill = (p: VeckoProfil) =>
  giltigMejladress(p.email) && p.quota_emails_opt_out !== true && p.weekly_digest_opt_out !== true && villHaTips(p, true);

export const arTisdag = (now: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Stockholm', weekday: 'short' }).format(now) === 'Tue';

/** Startar en kampanj inom sju dygn? Då är veckans enda mejl kampanjens. */
export const kampanjSnart = (now: Date) =>
  KAMPANJER.some((k) => {
    const t = Date.parse(k.start) - now.getTime();
    return t > 0 && t <= 7 * DYGN;
  });

/** Vad personen ska få den här tisdagen, i ordning. Ren funktion. */
export function veckansVal(p: VeckoProfil, x: { ovat: boolean; harCv: boolean; mejl: readonly SkickatMejl[] }, now: Date): ('uppgift' | 'jobb')[] {
  if (!vill(p) || sparrBesked(VECKANS_UPPGIFT_TYPE, x.mejl, p.last_active, now) !== 'ok') return [];
  if (p.test_installningar?.veckomejl_varannan && x.mejl.some((m) => m.typ.startsWith('veckans_') && now.getTime() - Date.parse(m.sentAt) < 13 * DYGN)) return [];
  const inne = p.last_active ? now.getTime() - Date.parse(p.last_active) : Infinity;
  const klickade = x.mejl.some((m) => m.klickat && now.getTime() - Date.parse(m.sentAt) < 14 * DYGN);
  const uppgift = x.ovat && (inne < 14 * DYGN || klickade);
  const jobb = x.harCv && (inne < 30 * DYGN || klickade);
  if (uppgift && jobb) return Number(isoWeekKey(now).split('w')[1]) % 2 === 0 ? ['jobb', 'uppgift'] : ['uppgift', 'jobb'];
  return uppgift ? ['uppgift'] : jobb ? ['jobb'] : [];
}

/** Uppgifterna personen redan fått, all tid. */
async function lasFatt(admin: AnySupabase): Promise<Map<string, Set<string>>> {
  const rader = await lasAlla<{ user_id: string; email_type: string; metadata: { uppgift?: string } | null }>((a, b) =>
    (admin as any)
      .from('email_schedule')
      .select('user_id, email_type, metadata')
      .like('email_type', '%uppgift%')
      .not('sent_at', 'is', null)
      .order('id')
      .range(a, b)
  );
  const ut = new Map<string, Set<string>>();
  for (const r of rader) {
    if (!r.metadata?.uppgift) continue;
    const s = ut.get(r.user_id) ?? new Set<string>();
    s.add(r.metadata.uppgift);
    ut.set(r.user_id, s);
  }
  return ut;
}

/** Vilka av personerna som gjort något alls: test, CV, brev, sökt tjänst eller personlighetstest. */
async function harGjortNagot(admin: AnySupabase, ids: string[]): Promise<Set<string>> {
  const ut = new Set<string>();
  if (ids.length === 0) return ut;
  const svar = await Promise.all(
    ['logic_test_v4_sessions', 'cv_texts', 'letters', 'job_applications', 'personality_test_sessions'].map((t) =>
      (admin as any).from(t).select('user_id').in('user_id', ids).limit(1000)
    )
  );
  for (const s of svar) {
    if (s.error) throw s.error;
    for (const r of s.data ?? []) ut.add(r.user_id);
  }
  return ut;
}

export interface VeckoUrval {
  userId: string;
  typ: typeof VECKANS_UPPGIFT_TYPE | typeof VECKANS_JOBB_TYPE | typeof FORSTA_UPPGIFTEN_TYPE;
  metadata: Record<string, unknown>;
}

export async function valjVeckomejl(admin: AnySupabase, now: Date = new Date(), hoppaOver: Iterable<string> = []): Promise<VeckoUrval[]> {
  if (kampanjSnart(now)) return [];
  const hoppa = new Set(hoppaOver);
  const tisdag = arTisdag(now);
  const sedan = (d: number) => new Date(now.getTime() - d * DYGN).toISOString();

  const undantag = await hamtaUndantag(admin);
  // 90 dygn räcker: den som klickat i mejlen utan att logga in ryms också.
  const profiler = (
    await lasAlla<VeckoProfil>((a, b) =>
      (admin as any)
        .from('profiles')
        .select('id, email, last_active, created_at, quota_emails_opt_out, weekly_digest_opt_out, erbjudanden_mejl, test_installningar, job_preferences')
        .not('email', 'is', null)
        .or(`last_active.gte.${sedan(90)},created_at.gte.${sedan(9)}`)
        .order('id')
        .range(a, b)
    )
  ).filter((p) => vill(p) && !undantag.har(p.id) && !hoppa.has(p.id));

  const ut: VeckoUrval[] = [];
  const nya = profiler.filter((p) => p.created_at && p.created_at <= sedan(2) && p.created_at > sedan(9));
  const gjort = await harGjortNagot(admin, nya.map((p) => p.id));
  const orord = nya.filter((p) => !gjort.has(p.id));
  const kandidater = tisdag ? profiler : orord;
  if (kandidater.length === 0) return ut;

  const [historik, fatt] = await Promise.all([lasMejlhistorik(admin, kandidater.map((p) => p.id), now), lasFatt(admin)]);

  if (orord.length > 0 && !(await arAvstangd(admin, FORSTA_UPPGIFTEN_TYPE, now))) {
    for (const p of orord) {
      const mejl = historik.get(p.id) ?? [];
      if (mejl.some((m) => m.typ.startsWith(FORSTA_UPPGIFTEN_TYPE)) || sparrBesked(FORSTA_UPPGIFTEN_TYPE, mejl, p.last_active, now) !== 'ok') continue;
      const u = nastaUppgift(fatt.get(p.id) ?? new Set(), 1);
      if (u) ut.push({ userId: p.id, typ: FORSTA_UPPGIFTEN_TYPE, metadata: { uppgift: u.id } });
    }
  }
  if (!tisdag) return ut;

  const [ovade, nivaer, cvn, uppgiftAv, jobbAv] = await Promise.all([
    lasAlla<{ user_id: string }>((a, b) =>
      (admin as any).from('logic_test_v4_sessions').select('user_id').gte('completed_at', sedan(90)).order('id').range(a, b)
    ),
    lasAlla<{ user_id: string; niva: number | string | null }>((a, b) =>
      (admin as any).from('test_nivapunkter').select('user_id, niva').gte('skapad_at', sedan(180)).order('skapad_at').range(a, b)
    ),
    lasAlla<{ user_id: string }>((a, b) => (admin as any).from('active_cv_for_matching').select('user_id').order('user_id').range(a, b)),
    arAvstangd(admin, VECKANS_UPPGIFT_TYPE, now),
    arAvstangd(admin, VECKANS_JOBB_TYPE, now),
  ]);
  const harOvat = new Set(ovade.map((r) => r.user_id));
  const harCv = new Set(cvn.map((r) => r.user_id));
  // Läst i tidsordning: den senaste nivån står kvar.
  const niva = new Map(nivaer.map((r) => [r.user_id, Number(r.niva)]));

  const start = Date.now();
  let sokningar = 0;
  for (const p of profiler) {
    if (ut.some((u) => u.userId === p.id)) continue;
    for (const val of veckansVal(p, { ovat: harOvat.has(p.id), harCv: harCv.has(p.id), mejl: historik.get(p.id) ?? [] }, now)) {
      if (val === 'jobb') {
        if (jobbAv || sokningar >= MAX_JOBBSOKNINGAR || Date.now() - start > JOBB_TIDSBUDGET_MS) continue;
        sokningar += 1;
        const jobb: MejlJobb[] = await hittaVeckansJobb(admin, p.id, p.job_preferences, now).catch((e) => {
          console.error('[veckomejl] jobbsökningen föll:', e instanceof Error ? e.message : String(e));
          return [];
        });
        if (jobb.length < 2) continue;
        ut.push({ userId: p.id, typ: VECKANS_JOBB_TYPE, metadata: { jobb } });
        break;
      }
      if (uppgiftAv) continue;
      const n: UppgiftNiva = (niva.get(p.id) ?? 0) >= 6 ? 2 : 1;
      const u = nastaUppgift(fatt.get(p.id) ?? new Set(), n);
      if (!u) continue;
      ut.push({ userId: p.id, typ: VECKANS_UPPGIFT_TYPE, metadata: { uppgift: u.id } });
      break;
    }
  }
  return ut;
}

/** Lägger dagens veckomejl i kön till samma körning. */
export async function scheduleVeckomejl(
  admin: AnySupabase,
  now: Date = new Date(),
  hoppaOver: Iterable<string> = []
): Promise<Record<string, number>> {
  const antal: Record<string, number> = {};
  for (const u of await valjVeckomejl(admin, now, hoppaOver)) {
    await scheduleEmail(admin, u.userId, `${u.typ}_${dagSthlm(now)}`, now, u.metadata);
    antal[u.typ] = (antal[u.typ] ?? 0) + 1;
  }
  console.log('[veckomejl] schemalagt:', JSON.stringify(antal));
  return antal;
}
