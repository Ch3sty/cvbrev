// src/lib/email/lifecycle/sparr.ts
// =============================================================================
// Spärren som varje mejl passerar (förslaget "Mejl värda att öppna", godkänt av
// ägaren 2026-12-30: "vi måste sluta spamma alla").
//
//   1. Minst sju dygn sedan förra mejlet.
//   2. Två mejl utan klick eller besök ger tystnad tills personen är tillbaka.
//   3. "Fick du jobbet?" är det sista mejlet: efter det inget mer.
//
// Alltid fram: kvitton, betalningar och uppsägningar. Undantag från punkt 1
// och 2 är svar på något personen själv gjort: genomgången morgonen efter
// Nivåkollen och mejlet dagen före provdatumet.
//
// Ett svar är ett klick eller ett besök. Öppningar räknas inte, eftersom
// många mejlprogram öppnar bilder åt läsaren.
// =============================================================================

import type { AnySupabase } from './types';

const DYGN = 86400000;
export const VILA_DYGN = 7;
export const MAX_UTAN_SVAR = 2;
/** Morgonkörningen startar inte på exakt samma minut varje vecka. */
const MARGINAL_MS = 2 * 3600000;

/** Rör betalningen eller kontot. Stoppas aldrig och räknas inte som utskick. */
const ALLTID = /^(receipt|payment_failed|cancel_immediate|uppsagt_galler_ut|onetime_expired|paket_fornyas|admin)/;
/** Svar på det personen själv gjort. Räknas som utskick men stoppas inte. */
const EGEN_HANDLING = /^(pass_dag2|dagen_fore_provet|quota_back|interest|saved_search)/;
const SISTA = /^winback_30/;

/**
 * Har personen sagt ja till tips? Rutan vid registreringen heter "Mejla mig
 * erbjudanden och tips om tester och jobbsök", och integritetspolicyn lovar
 * att den som inte kryssat i den slipper. Veckans mejl går också att slå på
 * för sig i inställningarna (veckomejl_ja).
 */
export function villHaTips(
  p: { erbjudanden_mejl?: boolean | null; test_installningar?: { veckomejl_ja?: boolean } | null },
  veckomejl = false
): boolean {
  return p.erbjudanden_mejl !== false || (veckomejl && p.test_installningar?.veckomejl_ja === true);
}

export interface SkickatMejl {
  typ: string;
  sentAt: string;
  klickat: boolean;
}

export type Sparrbesked = 'ok' | 'for_tatt' | 'tyst';

/** Får ett mejl av den här typen gå ut nu? Ren funktion. */
export function sparrBesked(
  typ: string,
  mejl: readonly SkickatMejl[],
  senastBesok: string | null,
  now: Date
): Sparrbesked {
  if (ALLTID.test(typ) || EGEN_HANDLING.test(typ)) return 'ok';
  const raknas = mejl.filter((m) => !ALLTID.test(m.typ));
  const senaste = Math.max(0, ...raknas.map((m) => Date.parse(m.sentAt)));
  if (now.getTime() - senaste < VILA_DYGN * DYGN - MARGINAL_MS) return 'for_tatt';

  const besok = senastBesok ? Date.parse(senastBesok) : 0;
  // Efter den sista frågan räknas bara ett besök: ett klick på "Ja, jag fick
  // det" är inget skäl att börja mejla igen.
  if (raknas.some((m) => SISTA.test(m.typ) && Date.parse(m.sentAt) > besok)) return 'tyst';
  const svar = Math.max(
    besok,
    ...raknas.filter((m) => m.klickat).map((m) => Date.parse(m.sentAt))
  );
  const utanSvar = raknas.filter((m) => Date.parse(m.sentAt) > svar);
  if (SISTA.test(typ)) return 'ok';
  return utanSvar.length >= MAX_UTAN_SVAR ? 'tyst' : 'ok';
}

const delar = <T,>(lista: readonly T[], n: number): T[][] =>
  Array.from({ length: Math.ceil(lista.length / n) }, (_, i) => lista.slice(i * n, (i + 1) * n));

/** Allt PostgREST lämnar ut, sida för sida. */
async function allaRader<T>(fraga: (fran: number, till: number) => any): Promise<T[]> {
  const ut: T[] = [];
  for (let i = 0; ; i += 1000) {
    const { data, error } = await fraga(i, i + 999);
    if (error) throw error;
    ut.push(...((data ?? []) as T[]));
    if ((data ?? []).length < 1000) return ut;
  }
}

/** Högst fyra läsningar åt gången: databasen är liten. */
async function iOmgangar<A, B>(delarna: readonly A[], las: (d: A) => Promise<B[]>): Promise<B[]> {
  const ut: B[] = [];
  for (const grupp of delar(delarna, 4)) ut.push(...(await Promise.all(grupp.map(las))).flat());
  return ut;
}

/** Vilka av utskicken som någon klickat i. */
async function lasKlick(admin: AnySupabase, resendIds: readonly string[]): Promise<Set<string>> {
  const rader = await iOmgangar(delar(resendIds, 100), (ids) =>
    allaRader<{ resend_id: string }>((a, b) =>
      (admin as any).from('email_events').select('resend_id').in('resend_id', ids).eq('event_type', 'clicked').order('id').range(a, b)
    )
  );
  return new Set(rader.map((r) => r.resend_id));
}

/** Mejlen de senaste 90 dygnen per person, med klick. Kastar vid läsfel. */
export async function lasMejlhistorik(
  admin: AnySupabase,
  userIds: readonly string[],
  now: Date = new Date()
): Promise<Map<string, SkickatMejl[]>> {
  const ut = new Map<string, SkickatMejl[]>();
  const fran = new Date(now.getTime() - 90 * DYGN).toISOString();
  type Rad = { user_id: string; email_type: string; sent_at: string; resend_id: string | null };
  const rader = await iOmgangar(delar(userIds, 100), (ids) =>
    allaRader<Rad>((a, b) =>
      (admin as any)
        .from('email_log')
        .select('user_id, email_type, sent_at, resend_id')
        .in('user_id', ids)
        .gte('sent_at', fran)
        .order('id')
        .range(a, b)
    )
  );
  const resendIds = rader.map((r) => r.resend_id).filter((x): x is string => Boolean(x));
  const klick = await lasKlick(admin, resendIds);
  for (const r of rader) {
    const lista = ut.get(r.user_id) ?? [];
    lista.push({ typ: r.email_type, sentAt: r.sent_at, klickat: r.resend_id !== null && klick.has(r.resend_id) });
    ut.set(r.user_id, lista);
  }
  return ut;
}

/** Kampanjer: samma spärr, och högst en på 28 dygn. */
export async function genomKampanjsparren<T extends { id: string; last_active?: string | null }>(
  admin: AnySupabase,
  mottagare: readonly T[],
  now: Date = new Date()
): Promise<T[]> {
  if (mottagare.length === 0) return [];
  const historik = await lasMejlhistorik(admin, mottagare.map((m) => m.id), now);
  const grans = now.getTime() - 28 * DYGN;
  return mottagare.filter((m) => {
    const mejl = historik.get(m.id) ?? [];
    if (mejl.some((x) => x.typ.startsWith('campaign') && Date.parse(x.sentAt) > grans)) return false;
    return sparrBesked('campaign', mejl, m.last_active ?? null, now) === 'ok';
  });
}

export const MIN_FOR_DOM = 100;
export const LAGSTA_KLICK = 0.05;

/** Har typen fått minst 100 utskick och under fem procent klick? Då stängs den av. */
export async function arAvstangd(admin: AnySupabase, typ: string, now: Date = new Date()): Promise<boolean> {
  const fran = new Date(now.getTime() - 90 * DYGN).toISOString();
  const rader = await allaRader<{ resend_id: string | null }>((a, b) =>
    (admin as any)
      .from('email_log')
      .select('resend_id')
      .like('email_type', `${typ}%`)
      .gte('sent_at', fran)
      // Det sista dygnets mejl har inte hunnit läsas.
      .lte('sent_at', new Date(now.getTime() - DYGN).toISOString())
      .order('id')
      .range(a, b)
  );
  const ids = rader.map((r) => r.resend_id).filter((x): x is string => Boolean(x));
  if (ids.length < MIN_FOR_DOM) return false;
  const klick = await lasKlick(admin, ids);
  return klick.size / ids.length < LAGSTA_KLICK;
}
