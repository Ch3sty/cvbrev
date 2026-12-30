// src/lib/admin/kunder/kundkort.server.ts
//
// Kundkortets uppgifter ur databasen. Stripe läses för sig, så att kortet
// syns direkt även när Stripe är långsamt. Aldrig text ur brev eller CV.

import 'server-only'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { lasAlla } from '@/lib/email/omgang'
import { PROFIL_KOLUMNER, VY_KOLUMNER, tillRad } from './lista.server'
import type { AtgardRad, MejlRad, Test } from './lage'
import { UUID } from './rutt.server'
import type { KundRad } from './urval'

type Rad = Record<string, unknown>

export interface Kundkort {
  rad: KundRad
  stripeKund: string | null
  /** Vilket prov kunden övar inför. */
  prov: string | null
  tester: Test[]
  smakprov: string | null
  uppsagningar: { id: string; skal: string; tid: string }[]
  mejl: MejlRad[]
  atgarder: AtgardRad[]
  brev: string[]
  cv: string[]
  prisbesok: number
  /** Tidpunkter i loggen de senaste 31 dagarna. */
  besok: string[]
  /** Alla inloggningar sedan kontot skapades. */
  inloggningar: number
  /** De senaste inloggningarna, nyast först. */
  inloggad: string[]
  /** Null när tabellen inte finns än. */
  anteckningar: { id: string; text: string; tid: string; egen: boolean }[] | null
}

const s = (v: unknown): string | null => (typeof v === 'string' && v ? v : null)
const tal = (v: unknown): number | null => {
  const n = typeof v === 'string' ? Number(v) : v
  return typeof n === 'number' && Number.isFinite(n) ? n : null
}

export async function hamtaKundkort(id: string, adminId: string | null): Promise<Kundkort | null> {
  if (!UUID.test(id)) return null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = getSupabaseAdmin() as any
  const [vy, profil, plan, logik, personlighet, smak, upp, mejl, atg, brev, cv, pris, ant, besok, inlogg] = await Promise.all([
    admin.from('admin_user_rows').select(VY_KOLUMNER).eq('id', id).maybeSingle(),
    admin.from('profiles').select(`${PROFIL_KOLUMNER}, stripe_customer_id`).eq('id', id).maybeSingle(),
    admin.from('test_planer').select('provdatum, leverantor, mitt_test').eq('user_id', id).maybeSingle(),
    lasAlla<Rad>((fran, till) =>
      admin
        .from('logic_test_v4_sessions')
        .select('id, test_type, completed_at, score, antal:meta->antal')
        .eq('user_id', id)
        .not('completed_at', 'is', null)
        .order('id')
        .range(fran, till)
    ),
    admin.from('personality_test_sessions').select('completed_at').eq('user_id', id).not('completed_at', 'is', null),
    admin.from('anon_test_sessions').select('created_at').eq('claimed_by', id).order('created_at').limit(1),
    admin
      .from('cancel_intents')
      .select('id, reason, created_at')
      .eq('user_id', id)
      .eq('completed_cancel', true)
      .order('created_at', { ascending: false }),
    admin
      .from('email_log')
      .select('id, resend_id, email_type, subject, sent_at')
      .eq('user_id', id)
      .order('sent_at', { ascending: false })
      .limit(40),
    // Alla kolumner: status finns först när migreringen är körd.
    admin.from('admin_actions').select('*').eq('target_user_id', id).order('created_at', { ascending: false }).limit(40),
    admin.from('letters').select('created_at').eq('user_id', id).order('created_at', { ascending: false }).limit(40),
    admin.from('cv_texts').select('created_at').eq('user_id', id).order('created_at', { ascending: false }).limit(40),
    admin
      .from('user_activities')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', id)
      .eq('activity_type', 'pricing_viewed'),
    admin
      .from('admin_anteckningar')
      .select('id, text, created_at, admin_id')
      .eq('user_id', id)
      .order('created_at', { ascending: false })
      .limit(50),
    admin
      .from('user_activities')
      .select('created_at')
      .eq('user_id', id)
      .gte('created_at', new Date(Date.now() - 31 * 86_400_000).toISOString())
      .order('created_at', { ascending: false })
      .limit(1000),
    admin
      .from('user_activities')
      .select('created_at', { count: 'exact' })
      .eq('user_id', id)
      .eq('activity_type', 'login')
      .order('created_at', { ascending: false })
      .limit(40),
  ])
  if (vy.error) throw new Error(`admin_user_rows: ${vy.error.message}`)
  if (!vy.data) return null

  const mejlRader = (mejl.data ?? []) as Rad[]
  const resendId = mejlRader.map((m) => s(m.resend_id)).filter((x): x is string => x !== null)
  const lasta = new Map<string, Set<string>>()
  if (resendId.length) {
    const { data } = await admin
      .from('email_events')
      .select('resend_id, event_type')
      .in('resend_id', resendId)
      .in('event_type', ['opened', 'clicked'])
    for (const e of (data ?? []) as { resend_id: string; event_type: string }[]) {
      lasta.set(e.resend_id, (lasta.get(e.resend_id) ?? new Set()).add(e.event_type))
    }
  }

  const tider = (r: { data: Rad[] | null }) => (r.data ?? []).map((x) => s(x.created_at)).filter((x): x is string => x !== null)
  return {
    rad: tillRad(vy.data as Rad, (profil.data ?? {}) as Rad, s((plan.data as Rad | null)?.provdatum)),
    stripeKund: s((profil.data as Rad | null)?.stripe_customer_id),
    prov: s((plan.data as Rad | null)?.mitt_test) ?? s((plan.data as Rad | null)?.leverantor),
    tester: [
      ...logik.map((t) => ({
        typ: String(t.test_type ?? ''),
        tid: String(t.completed_at),
        ratt: tal(t.score),
        antal: tal(t.antal),
      })),
      ...((personlighet.data ?? []) as Rad[]).map((t) => ({ typ: 'personlighet', tid: String(t.completed_at), ratt: null, antal: null })),
    ],
    smakprov: s(((smak.data ?? []) as Rad[])[0]?.created_at),
    uppsagningar: ((upp.data ?? []) as Rad[]).map((u) => ({ id: String(u.id), skal: String(u.reason), tid: String(u.created_at) })),
    mejl: mejlRader
      .filter((m) => s(m.sent_at))
      .map((m) => {
        const h = lasta.get(String(m.resend_id))
        return {
          id: String(m.id),
          typ: String(m.email_type ?? ''),
          amne: s(m.subject),
          tid: String(m.sent_at),
          oppnat: h?.has('opened') ?? false,
          klickat: h?.has('clicked') ?? false,
        }
      }),
    atgarder: ((atg.data ?? []) as Rad[]).map((a) => ({
      id: String(a.id),
      typ: String(a.action_type ?? ''),
      beskrivning: s(a.description),
      status: s(a.status),
      tid: String(a.created_at),
    })),
    brev: tider(brev),
    cv: tider(cv),
    prisbesok: pris.count ?? 0,
    besok: tider(besok),
    inloggningar: inlogg.count ?? 0,
    inloggad: tider(inlogg),
    anteckningar: ant.error
      ? null
      : ((ant.data ?? []) as Rad[]).map((a) => ({
          id: String(a.id),
          text: String(a.text),
          tid: String(a.created_at),
          egen: a.admin_id === adminId,
        })),
  }
}
