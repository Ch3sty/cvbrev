/**
 * Ny personlighetssession, med eller utan snabbtestets svar
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 4.3 punkt 3 till 6).
 *
 * Alla nya grundsessioner är grund-v2. Med `franSnabbtest` kontrolleras att
 * provet tillhör kontot (samma anspråk som claim-rutten), och är det högst
 * 90 dagar gammalt när sessionen skapas följer dess 20 svar med och sessionen
 * bär provets token. Begäran är idempotent: finns redan en påbörjad v2-session
 * med samma token returneras den.
 */

import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { hamtaEllerGorAnsprak } from '@/lib/personlighet/smakprov-rad'
import type { PersonalityAnswer, PersonalityTestType } from './types'
import { SNABBTEST_GILTIG_DAGAR_KLIENT } from '@/lib/personlighet/startlage-konstanter'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Admin = SupabaseClient<any>

export const SNABBTEST_GILTIG_DAGAR = SNABBTEST_GILTIG_DAGAR_KLIENT
const DAG_MS = 24 * 60 * 60 * 1000

export type SkapaSvar =
  | { ok: true; session: Record<string, unknown>; franSnabbtest: boolean; aterbrukad: boolean }
  | { ok: false; status: 404 | 500; fel: string }

/** Är provet tillräckligt nytt för att fortsätta på påstående 21? */
export function provGiltigt(createdAt: string, nu: number = Date.now()): boolean {
  const t = new Date(createdAt).getTime()
  return Number.isFinite(t) && nu - t <= SNABBTEST_GILTIG_DAGAR * DAG_MS
}

export async function skapaPersonlighetSession(
  admin: Admin,
  userId: string,
  testType: PersonalityTestType,
  franSnabbtest: string | null,
  nu: number = Date.now()
): Promise<SkapaSvar> {
  const testVersion = testType === 'personlighet-grund' ? 'grund-v2' : 'avancerad-v1'
  let answers: PersonalityAnswer[] = []
  let token: string | null = null

  if (testType === 'personlighet-grund' && franSnabbtest) {
    const prov = await hamtaEllerGorAnsprak(admin, franSnabbtest, userId)
    if (!prov) return { ok: false, status: 404, fel: 'Provet finns inte' }

    if (provGiltigt(prov.created_at, nu)) {
      const { data: finns } = await admin
        .from('personality_test_sessions')
        .select('*')
        .eq('user_id', userId)
        .eq('test_type', testType)
        .eq('test_version', 'grund-v2')
        .eq('snabbtest_token', prov.token)
        .is('completed_at', null)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()
      if (finns) return { ok: true, session: finns as Record<string, unknown>, franSnabbtest: true, aterbrukad: true }
      token = prov.token
      answers = (prov.answers ?? []).map((a) => ({ questionId: a.id, value: a.value }))
    }
  }

  const { data: session, error } = await admin
    .from('personality_test_sessions')
    .insert({
      user_id: userId,
      test_type: testType,
      test_version: testVersion,
      snabbtest_token: token,
      answers,
    })
    .select()
    .single()
  if (error || !session) {
    console.error('Error creating personality session:', error)
    return { ok: false, status: 500, fel: 'Failed to create session' }
  }
  return { ok: true, session: session as Record<string, unknown>, franSnabbtest: token !== null, aterbrukad: false }
}
