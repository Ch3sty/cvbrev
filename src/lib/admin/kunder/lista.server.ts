// src/lib/admin/kunder/lista.server.ts
//
// Läser kundlistan. Alla konton hämtas med de få kolumner rutorna och filtren
// behöver, och räknas sedan med reglerna i urval.ts. Tester och skäl hämtas
// bara för sidans konton, i en samlad fråga per tabell.

import 'server-only'
import { cache } from 'react'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { priceIdToPlanKey } from '@/lib/stripe/planPrices'
import { lasAlla } from '@/lib/email/omgang'
import {
  MAX_MARKERADE,
  SIDSTORLEK,
  SKAL,
  dagISverige,
  matchar,
  perVecka,
  raknaGrupper,
  senaste,
  sortera,
  type Grupp,
  type KundFilter,
  type KundRad,
  type ListRad,
  type Mottagare,
} from './urval'
import { nyaKonton, type NyaKonton, type Period } from './utveckling'

type Rad = Record<string, unknown>
const text = (v: unknown): string | null => (typeof v === 'string' && v ? v : null)

export const VY_KOLUMNER =
  'id, email, full_name, created_at, last_active, last_activity_at, subscription_status, premium_until, premium_source, premium_scope, acquisition_source, undantag, letter_count, cv_count'
export const PROFIL_KOLUMNER =
  'id, price_id, current_period_end, cancel_at_period_end, paket_started_at, quota_emails_opt_out, erbjudanden_mejl'

/** En rad ur vyn och profilen, i listans form. */
export function tillRad(r: Rad, p: Rad, provdatum: string | null): KundRad {
  const kalla = (r.acquisition_source && typeof r.acquisition_source === 'object' ? r.acquisition_source : {}) as Rad
  return {
    id: String(r.id),
    epost: text(r.email),
    namn: text(r.full_name),
    skapad: text(r.created_at),
    // Loggen missar besök där inget gjordes. last_active skrivs vid varje besök.
    senast: senaste(text(r.last_activity_at), text(r.last_active)),
    status: text(r.subscription_status),
    uppsagd: p.cancel_at_period_end === true,
    periodSlut: text(p.current_period_end),
    premiumTill: text(r.premium_until),
    premiumKalla: text(r.premium_source),
    scope: text(r.premium_scope),
    planKey: priceIdToPlanKey(text(p.price_id)),
    kundSedan: text(p.paket_started_at),
    undantag: r.undantag === 'admin' ? 'admin' : r.undantag === 'test' ? 'test' : null,
    kalla: text(kalla.kalla),
    referrer: text(kalla.referrer),
    avbojt: p.quota_emails_opt_out === true || p.erbjudanden_mejl === false,
    provdatum,
    brev: Number(r.letter_count ?? 0),
    cv: Number(r.cv_count ?? 0),
  }
}

/** Alla konton, även admin och test (de sorteras bort i urval.ts). */
export const hamtaKunder = cache(async (): Promise<KundRad[]> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = getSupabaseAdmin() as any
  const [vy, profiler, planer] = await Promise.all([
    lasAlla<Rad>((fran, till) =>
      admin
        .from('admin_user_rows')
        .select(VY_KOLUMNER)
        .order('id')
        .range(fran, till)
    ),
    lasAlla<Rad>((fran, till) =>
      admin
        .from('profiles')
        .select(PROFIL_KOLUMNER)
        .order('id')
        .range(fran, till)
    ),
    lasAlla<Rad>((fran, till) =>
      admin
        .from('test_planer')
        .select('user_id, provdatum')
        .gte('provdatum', dagISverige(Date.now()))
        .order('user_id')
        .range(fran, till)
    ),
  ])

  const profil = new Map(profiler.map((p) => [String(p.id), p]))
  const prov = new Map(planer.map((p) => [String(p.user_id), text(p.provdatum)]))

  return vy.map((r) => tillRad(r, profil.get(String(r.id)) ?? {}, prov.get(String(r.id)) ?? null))
})

/** Raderna som matchar filtret, sorterade. Samma väg för listan och exporten. */
export async function filtreradeKunder(f: KundFilter, nu: number): Promise<KundRad[]> {
  return sortera(
    (await hamtaKunder()).filter((r) => matchar(r, f, nu)),
    f.sortering,
    nu
  )
}

export interface KundSida {
  antal: Record<Grupp, number>
  rader: ListRad[]
  total: number
  sida: number
  antalSidor: number
  /** De första i urvalet, för "Markera alla". Lika många som ett utskick tar. */
  markerbara: Mottagare[]
  kallor: { kalla: string; antal: number }[]
}

/** Nya konton per dag, vecka eller månad. */
export async function hamtaNyaKonton(period: Period, nu: number): Promise<NyaKonton> {
  return nyaKonton(await hamtaKunder(), period, nu)
}

export async function hamtaKundSida(f: KundFilter, nu: number = Date.now()): Promise<KundSida> {
  const [alla, urval] = await Promise.all([hamtaKunder(), filtreradeKunder(f, nu)])
  const antalSidor = Math.max(1, Math.ceil(urval.length / SIDSTORLEK))
  const sida = Math.min(f.sida, antalSidor)
  const rader = urval.slice((sida - 1) * SIDSTORLEK, sida * SIDSTORLEK)

  const kallor = new Map<string, number>()
  for (const r of alla) if (r.kalla && !r.undantag) kallor.set(r.kalla, (kallor.get(r.kalla) ?? 0) + 1)

  return {
    antal: raknaGrupper(alla, nu),
    rader: await medTester(rader, nu),
    total: urval.length,
    sida,
    antalSidor,
    markerbara: urval.slice(0, MAX_MARKERADE).map(({ id, namn, epost, avbojt }) => ({ id, namn, epost, avbojt })),
    kallor: [...kallor].map(([kalla, antal]) => ({ kalla, antal })).sort((a, b) => b.antal - a.antal),
  }
}

/** Tester och skäl för sidans konton. En fråga per tabell, aldrig per rad. */
async function medTester(rader: KundRad[], nu: number): Promise<ListRad[]> {
  if (rader.length === 0) return []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = getSupabaseAdmin() as any
  const ids = rader.map((r) => r.id)
  const klara = (tabell: string) =>
    lasAlla<{ user_id: string; test_type: string; completed_at: string }>((fran, till) =>
      admin
        .from(tabell)
        .select('user_id, test_type, completed_at')
        .in('user_id', ids)
        .not('completed_at', 'is', null)
        .order('id')
        .range(fran, till)
    )
  const [logik, personlighet, skalRes] = await Promise.all([
    klara('logic_test_v4_sessions'),
    klara('personality_test_sessions'),
    admin
      .from('cancel_intents')
      .select('user_id, reason, created_at')
      .in('user_id', ids)
      .eq('completed_cancel', true)
      .order('created_at', { ascending: true }),
  ])

  const perKonto = new Map<string, { typ: string; tid: string }[]>()
  const lagg = (id: string, typ: string, tid: string) => {
    const l = perKonto.get(id)
    if (l) l.push({ typ, tid })
    else perKonto.set(id, [{ typ, tid }])
  }
  for (const s of logik) lagg(s.user_id, s.test_type, s.completed_at)
  for (const s of personlighet) lagg(s.user_id, 'personlighet', s.completed_at)

  const skal = new Map<string, string>()
  for (const s of (skalRes?.data ?? []) as { user_id: string; reason: string }[]) {
    skal.set(s.user_id, SKAL[s.reason] ?? s.reason)
  }

  return rader.map((r) => {
    const t = (perKonto.get(r.id) ?? []).sort((a, b) => a.tid.localeCompare(b.tid))
    return {
      ...r,
      veckor: perVecka(t.map((x) => x.tid), nu),
      antalTester: t.length,
      senasteTest: t.length ? t[t.length - 1] : null,
      skal: skal.get(r.id) ?? null,
    }
  })
}
