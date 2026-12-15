/**
 * Normen på servern (docs/plan-personlighet-resultat-2026-12.md avsnitt 2.4
 * och 3.1): läsning av senaste månadsnormen och den månatliga beräkningen.
 *
 * personality_norms har RLS utan policies och läses och skrivs bara med
 * admin-klienten.
 */

import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { computeScores } from '@/lib/personalityTest/scoring'
import { bankForVersion } from '@/lib/personalityTest/bank'
import type { BigFiveScores, Facet, FacetScores, PersonalityAnswer, PersonalityItem } from '@/lib/personalityTest/types'
import { visadPoang } from './smakprov-tolkning'
import {
  ALLA_DELAR,
  blandaNorm,
  medelSd,
  normUrParams,
  normVersionsnamn,
  priorNorm,
  testVersionFor,
  visadDelpoang,
  type EgenStatistik,
  type Norm,
} from './norm'
import { normOkFor, raknaSvarsstilMatt } from './svarsstil'
import { ALLA_FAKTORER, type Faktor, type TestVersion } from './typer'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Admin = SupabaseClient<any>

const CACHE_MS = 10 * 60 * 1000
const cache = new Map<TestVersion, { norm: Norm; tid: number }>()

/** Senaste normen för versionen, annars priorn. Faller aldrig: vid fel priorn. */
export async function hamtaNorm(admin: Admin, testVersion: TestVersion): Promise<Norm> {
  const c = cache.get(testVersion)
  if (c && Date.now() - c.tid < CACHE_MS) return c.norm
  let norm = priorNorm(testVersion)
  try {
    const { data, error } = await admin
      .from('personality_norms')
      .select('norm_version, test_version, params, n_egen')
      .eq('test_version', testVersion)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
    if (!error && data) norm = normUrParams(data as never) ?? norm
  } catch (e) {
    console.error('[personlighet] normen kunde inte läsas, priorn används:', e)
  }
  cache.set(testVersion, { norm, tid: Date.now() })
  return norm
}

/** En namngiven norm, för att räkna om ett fryst resultat exakt. Null om den saknas. */
export async function hamtaNormVersion(admin: Admin, normVersion: string, testVersion: TestVersion): Promise<Norm | null> {
  const prior = priorNorm(testVersion)
  if (normVersion === prior.version) return prior
  const { data } = await admin
    .from('personality_norms')
    .select('norm_version, test_version, params, n_egen')
    .eq('norm_version', normVersion)
    .maybeSingle()
  return data ? normUrParams(data as never) : null
}

/* ------------------------------------------------------- beräkningen */

export interface SessionRad {
  id: string
  user_id: string
  test_type: string
  test_version: string | null
  answers: unknown
  scores: BigFiveScores | null
  facet_scores: FacetScores | null
  time_spent: number | null
  completed_at: string
}

const itemsFor = bankForVersion
async function lasSessioner(admin: Admin, testType: string): Promise<SessionRad[]> {
  const ut: SessionRad[] = []
  const SIDA = 1000
  for (let fran = 0; ; fran += SIDA) {
    const { data, error } = await admin
      .from('personality_test_sessions')
      .select('id, user_id, test_type, test_version, answers, scores, facet_scores, time_spent, completed_at')
      .eq('test_type', testType)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: true })
      .range(fran, fran + SIDA - 1)
    if (error) throw new Error(`personality_test_sessions: ${error.message}`)
    ut.push(...((data ?? []) as SessionRad[]))
    if (!data || data.length < SIDA) break
  }
  return ut
}

function svarFor(rad: SessionRad): PersonalityAnswer[] {
  return Array.isArray(rad.answers) ? (rad.answers as PersonalityAnswer[]) : []
}

/**
 * Egen statistik för en testversion: första avslutade sessionen per konto,
 * undantagna konton bort, normfiltret (svarsstilen) bort. Provets norm räknas
 * ur grund-v2-sessionernas 20 provpåståenden, poängsatta som provet.
 */
export function egenStatistik(rader: readonly SessionRad[], testVersion: TestVersion, undantagna: ReadonlySet<string>): EgenStatistik {
  const kalla: TestVersion = testVersion === 'prov' ? 'grund-v2' : testVersion
  const items = itemsFor(testVersion)
  const sedda = new Set<string>()
  const drag: Record<Faktor, number[]> = Object.fromEntries(ALLA_FAKTORER.map((f) => [f, []])) as never
  const delar = new Map<Facet, number[]>()
  let n = 0
  for (const rad of rader) {
    if (testVersionFor(rad.test_type, rad.test_version) !== kalla) continue
    if (undantagna.has(rad.user_id) || sedda.has(rad.user_id)) continue
    sedda.add(rad.user_id)
    const svar = svarFor(rad)
    const ids = new Set(items.map((i) => i.id))
    const egna = svar.filter((a) => ids.has(a.questionId))
    const matt = raknaSvarsstilMatt(items, egna)
    // Tiden gäller hela sessionen; för provdelen räknas den inte.
    if (!normOkFor(matt, egna.length, testVersion === 'prov' ? null : rad.time_spent)) continue
    const profil = testVersion === 'prov' || !rad.scores ? computeScores(items, egna) : { scores: rad.scores, facetScores: rad.facet_scores ?? undefined }
    n++
    for (const f of ALLA_FAKTORER) drag[f].push(visadPoang(profil.scores, f))
    if (testVersion === 'avancerad-v1' && profil.facetScores) {
      for (const del of ALLA_DELAR) {
        const x = profil.facetScores[del]
        if (typeof x !== 'number') continue
        if (!delar.has(del)) delar.set(del, [])
        delar.get(del)!.push(visadDelpoang(del, x))
      }
    }
  }
  return {
    n,
    drag: Object.fromEntries(ALLA_FAKTORER.map((f) => [f, medelSd(drag[f])])) as EgenStatistik['drag'],
    delar: Object.fromEntries([...delar.entries()].map(([d, v]) => [d, medelSd(v)])),
  }
}

const VERSIONER: Array<{ tv: TestVersion; testType: string }> = [
  { tv: 'grund-v1', testType: 'personlighet-grund' },
  { tv: 'grund-v2', testType: 'personlighet-grund' },
  { tv: 'prov', testType: 'personlighet-grund' },
  { tv: 'avancerad-v1', testType: 'personlighet-avancerad' },
]

/**
 * Ny normversion per testversion, den första i varje månad (cronens
 * midnattsslot). Skrivs en gång och ändras aldrig; finns versionen redan
 * görs inget. Utan egna observationer skrivs ingen rad (priorn gäller).
 */
export async function uppdateraNormer(admin: Admin, nu: Date = new Date()): Promise<Record<string, number | string>> {
  const ut: Record<string, number | string> = {}
  const { data: und, error: undFel } = await admin.rpc('admin_undantagna_konton')
  if (undFel) throw new Error(`admin_undantagna_konton: ${undFel.message}`)
  const undantagna = new Set(((und ?? []) as Array<{ user_id: string }>).map((r) => r.user_id))
  const perTyp = new Map<string, SessionRad[]>()

  for (const { tv, testType } of VERSIONER) {
    const version = normVersionsnamn(tv, nu)
    const { data: finns } = await admin.from('personality_norms').select('norm_version').eq('norm_version', version).maybeSingle()
    if (finns) {
      ut[version] = 'fanns'
      continue
    }
    if (!perTyp.has(testType)) perTyp.set(testType, await lasSessioner(admin, testType))
    const egen = egenStatistik(perTyp.get(testType)!, tv, undantagna)
    if (egen.n === 0) {
      ut[version] = 0
      continue
    }
    const norm = blandaNorm(priorNorm(tv), egen, version)
    const params = {
      prior: priorNorm(tv).version,
      drag: norm.drag,
      delar: norm.delar,
      egen: { drag: egen.drag, delar: egen.delar },
    }
    const { error } = await admin
      .from('personality_norms')
      .insert({ norm_version: version, test_version: tv, params, n_egen: egen.n })
    if (error && !/duplicate key/i.test(error.message)) throw new Error(`personality_norms: ${error.message}`)
    ut[version] = egen.n
  }
  cache.clear()
  return ut
}
