/**
 * Läsning, räkning och frysning av personlighetsresultatet
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 2.3).
 *
 * Grund-v2 och nya fördjupade får `resultat` i samma uppdatering som
 * completed_at. Grund-v1 och avancerad-v1 utan `resultat` räknas och fryses
 * vid första visningen, villkorat på `resultat is null`, så att ett resultat
 * aldrig byter läge. Rådata i scores rörs aldrig.
 */

import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { bankForSession } from '@/lib/personalityTest/bank'
import type { BigFiveScores, FacetScores, PersonalityAnswer } from '@/lib/personalityTest/types'
import { fargNyckel } from './farg'
import { testVersionFor } from './norm'
import { hamtaNorm } from './norm.server'
import { raknaProv, resultatUrPoang } from './resultat'
import type { Farg, PersonlighetResultat } from './typer'
import { arUuid } from './smakprov-validering'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Klient = SupabaseClient<any>

export interface SessionForResultat {
  id: string
  user_id: string
  test_type: string
  test_version: string | null
  answers: unknown
  scores: BigFiveScores | null
  facet_scores: FacetScores | null
  time_spent: number | null
  completed_at: string | null
  snabbtest_token: string | null
  resultat: PersonlighetResultat | null
  norm_version: string | null
}

export const RESULTAT_KOLUMNER =
  'id, user_id, test_type, test_version, answers, scores, facet_scores, time_spent, completed_at, snabbtest_token, resultat, norm_version'

function svar(rad: { answers: unknown }): PersonalityAnswer[] {
  return Array.isArray(rad.answers) ? (rad.answers as PersonalityAnswer[]) : []
}

/** Provets färg, om provet finns kvar. Null annars. */
async function provFargFor(admin: Klient, token: string | null): Promise<Farg | 'mittemellan' | null> {
  if (!token || !arUuid(token)) return null
  const { data } = await admin.from('anon_personality_samples').select('scores').eq('token', token).maybeSingle()
  const scores = (data as { scores?: BigFiveScores } | null)?.scores
  if (!scores) return null
  const norm = await hamtaNorm(admin, 'prov')
  return fargNyckel(raknaProv(scores, norm).farg)
}

/** Kontots senaste frysta 50-resultat, för `avgjort` efter 120. */
async function senaste50(admin: Klient, userId: string): Promise<Pick<PersonlighetResultat, 'narGrans'> | null> {
  const { data } = await admin
    .from('personality_test_sessions')
    .select('resultat')
    .eq('user_id', userId)
    .eq('test_type', 'personlighet-grund')
    .not('completed_at', 'is', null)
    .not('resultat', 'is', null)
    .order('completed_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  const r = (data as { resultat?: PersonlighetResultat } | null)?.resultat
  return r && Array.isArray(r.narGrans) ? { narGrans: r.narGrans } : null
}

/**
 * Resultatet för en session med svaren och poängen satta. Används av
 * avslutsrutten (med tidigare och provets färg) och av frysningen.
 */
export async function raknaForSession(
  admin: Klient,
  rad: Pick<SessionForResultat, 'user_id' | 'test_type' | 'test_version' | 'answers' | 'scores' | 'facet_scores' | 'time_spent' | 'snabbtest_token'>,
  opts: { medHistorik: boolean }
): Promise<PersonlighetResultat | null> {
  if (!rad.scores) return null
  const tv = testVersionFor(rad.test_type, rad.test_version)
  const norm = await hamtaNorm(admin, tv)
  const [tidigare, provFarg] = opts.medHistorik
    ? await Promise.all([
        tv === 'avancerad-v1' ? senaste50(admin, rad.user_id) : Promise.resolve(null),
        tv === 'grund-v2' ? provFargFor(admin, rad.snabbtest_token) : Promise.resolve(null),
      ])
    : [null, null]
  return resultatUrPoang(rad.scores, rad.facet_scores, {
    items: bankForSession(rad),
    answers: svar(rad),
    testVersion: tv,
    norm,
    timeSpentSek: rad.time_spent,
    tidigare,
    provFarg,
  })
}

/**
 * Fryser ett avslutat resultat som saknar `resultat`. Skriver en gång,
 * villkorat på `resultat is null`; har någon annan hunnit före läses deras.
 */
export async function frysOmSaknas(admin: Klient, rad: SessionForResultat): Promise<PersonlighetResultat | null> {
  if (rad.resultat) return rad.resultat
  if (!rad.completed_at || !rad.scores) return null
  const resultat = await raknaForSession(admin, rad, { medHistorik: false })
  if (!resultat) return null
  const { data, error } = await admin
    .from('personality_test_sessions')
    .update({ resultat, norm_version: resultat.normVersion })
    .eq('id', rad.id)
    .eq('user_id', rad.user_id)
    .is('resultat', null)
    .select('id')
  if (error) {
    console.error('[personlighet] frysningen misslyckades:', error.message)
    return resultat
  }
  if (!data || data.length === 0) {
    const { data: nu } = await admin.from('personality_test_sessions').select('resultat').eq('id', rad.id).maybeSingle()
    return ((nu as { resultat?: PersonlighetResultat } | null)?.resultat ?? resultat) as PersonlighetResultat
  }
  return resultat
}

/**
 * Läser en sessions resultat för ägaren och fryser det vid behov. Ägaren
 * kontrolleras med användarens klient (RLS, egna rader), frysningen görs med
 * admin-klienten. Null när sessionen inte finns, inte är hennes eller inte är klar.
 */
export async function lasOchFrys(
  anvandare: Klient,
  admin: Klient,
  sessionId: string,
  userId: string,
  testType: string
): Promise<{ rad: SessionForResultat; resultat: PersonlighetResultat } | null> {
  const { data, error } = await anvandare
    .from('personality_test_sessions')
    .select(RESULTAT_KOLUMNER)
    .eq('id', sessionId)
    .eq('user_id', userId)
    .eq('test_type', testType)
    .maybeSingle()
  if (error || !data) return null
  const rad = data as unknown as SessionForResultat
  const resultat = await frysOmSaknas(admin, rad)
  return resultat ? { rad, resultat } : null
}
