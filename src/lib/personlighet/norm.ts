/**
 * Normen (docs/plan-personlighet-resultat-2026-12.md avsnitt 2.4 och 3.1).
 *
 * Klientsäker, inga databasanrop. Den provisoriska normen ligger här som
 * konstant så att den versioneras med git. Läsningen av månadsnormerna ur
 * personality_norms ligger i norm.server.ts (hamtaNorm).
 *
 * Allt i visad riktning: Stabilitet = 100 minus neuroticism, och
 * Stabilitetens delar likaså (högt = tryggare).
 */

import type { Facet } from '@/lib/personalityTest/types'
import type { NormParam } from './niva'
import type { Faktor, TestVersion } from './typer'

export interface Norm {
  version: string
  testVersion: TestVersion
  drag: Record<Faktor, NormParam>
  delar: Partial<Record<Facet, NormParam>>
  /** Giltiga egna observationer som vägts in, 0 för priorn. */
  nEgen: number
}

/**
 * Versionen på priorn. 'prior-2026-12a' är Kajonius 2017 med
 * sökandejusteringen. Kalibreringsgrinden (3.1) föll 2026-12-15 på färgen:
 * gul 67 procent av 42 (docs/qa/personlighet-kalibrering-2026-12.md). Medlet
 * för de två drag som ensamma avgör färgen, Utåtriktning och Vänlighet, är
 * därför vårt eget v1-medel på v2:s 30 g-påståenden. SD står kvar.
 *
 * Bytet gäller bara personlighetstestet (grund-v1 och grund-v2), där medlen
 * är mätta. Snabbtestet (andra påståenden) och Fördjupat (IPIP-NEO-120 som
 * Kajonius) behåller a.
 */
export const PRIOR_B_MEDEL: Partial<Record<Faktor, number>> = { extraversion: 67.4, agreeableness: 75.9 }
const PRIOR_B_VERSIONER: ReadonlySet<TestVersion> = new Set<TestVersion>(['grund-v1', 'grund-v2'])

export function priorVersion(testVersion: TestVersion): string {
  return PRIOR_B_VERSIONER.has(testVersion) && Object.keys(PRIOR_B_MEDEL).length > 0 ? 'prior-2026-12b' : 'prior-2026-12a'
}

/** Personlighetstestets prior, versionen som resultaten efter 50 bär tills egen norm finns. */
export const NORM_PRIOR_VERSION = priorVersion('grund-v2')

/** Vikten på priorn i blandningen: M = (200·Mp + n·Me) / (200 + n). */
export const PRIOR_VIKT = 200

/**
 * Kajonius 2017, Sverige, omräknat (x − 4)/16 × 100, plus sökandejusteringen
 * (Birkeland m.fl. 2006, d i dragets SD). α gäller 24 påståenden.
 */
export const PRIOR_DRAG: Record<Faktor, { m: number; sd: number; alfa24: number; d: number }> = {
  stability: { m: 66.1, sd: 15.6, alfa24: 0.89, d: 0.44 },
  extraversion: { m: 59.4, sd: 15.7, alfa24: 0.9, d: 0.11 },
  openness: { m: 69.4, sd: 11.9, alfa24: 0.81, d: 0.13 },
  agreeableness: { m: 68.7, sd: 13.3, alfa24: 0.88, d: 0 },
  conscientiousness: { m: 71.0, sd: 14.4, alfa24: 0.89, d: 0.45 },
}

/** Antagen reliabilitet per drag för testets längd (3.1, 3.3). */
const ALFA_FOR_VERSION: Record<TestVersion, number | null> = {
  prov: 0.6,
  'grund-v1': 0.8,
  'grund-v2': 0.8,
  'avancerad-v1': null,
}

/**
 * Korta skalor sprider mer: SD skalas med f = √(α24 / αk). Ger ungefär 1,05
 * för 50 och 1,21 för snabbtestet; 120 har f = 1.
 */
export function skalfaktor(faktor: Faktor, testVersion: TestVersion): number {
  const ak = ALFA_FOR_VERSION[testVersion]
  if (ak === null) return 1
  return Math.sqrt(PRIOR_DRAG[faktor].alfa24 / ak)
}

/**
 * Kajonius & Johnson 2019, tabell A1 (amerikansk, saknas för Sverige),
 * summa av fyra påståenden 4–20. Omräknas × 6,25 efter (x − 4).
 */
const FACETT_A1: Record<Facet, [number, number]> = {
  n1_anxiety: [12.07, 3.77],
  n2_anger: [11.51, 4.11],
  n3_depression: [9.35, 3.87],
  n4_self_consciousness: [11.69, 3.64],
  n5_immoderation: [11.94, 3.44],
  n6_vulnerability: [10.07, 3.63],
  e1_friendliness: [14.48, 3.6],
  e2_gregariousness: [12.36, 4.02],
  e3_assertiveness: [14.56, 3.43],
  e4_activity_level: [12.84, 3.15],
  e5_excitement_seeking: [12.52, 3.32],
  e6_cheerfulness: [15.35, 3.2],
  o1_imagination: [14.6, 3.41],
  o2_artistic_interests: [14.67, 3.58],
  o3_emotionality: [15.2, 3.01],
  o4_adventurousness: [12.28, 3.26],
  o5_intellect: [14.5, 3.55],
  o6_liberalism: [11.03, 3.67],
  a1_trust: [13.43, 3.54],
  a2_morality: [16.63, 2.88],
  a3_altruism: [16.72, 2.56],
  a4_cooperation: [15.1, 3.49],
  a5_modesty: [12.34, 3.35],
  a6_sympathy: [15.03, 3.1],
  c1_self_efficacy: [16.32, 2.4],
  c2_orderliness: [13.23, 4.31],
  c3_dutifulness: [16.32, 2.57],
  c4_achievement_striving: [16.06, 3.09],
  c5_self_discipline: [14.07, 3.16],
  c6_cautiousness: [13.68, 4.09],
}

export const ALLA_DELAR = Object.keys(FACETT_A1) as Facet[]

export function faktorForDel(del: Facet): Faktor {
  switch (del[0]) {
    case 'n':
      return 'stability'
    case 'e':
      return 'extraversion'
    case 'o':
      return 'openness'
    case 'a':
      return 'agreeableness'
    default:
      return 'conscientiousness'
  }
}

/** Delens poäng i visad riktning (Stabilitetens delar vänds). */
export function visadDelpoang(del: Facet, x: number): number {
  return faktorForDel(del) === 'stability' ? 100 - x : x
}

/** Delarnas prior i visad riktning, med dragets sökandejustering i delens SD. */
export const PRIOR_DELAR: Record<Facet, NormParam> = Object.fromEntries(
  ALLA_DELAR.map((del) => {
    const [m4, sd4] = FACETT_A1[del]
    const m = (m4 - 4) * 6.25
    const sd = sd4 * 6.25
    const d = PRIOR_DRAG[faktorForDel(del)].d
    const visad = faktorForDel(del) === 'stability' ? 100 - m : m
    return [del, { m: avrunda(visad + d * sd), sd: avrunda(sd) }]
  })
) as Record<Facet, NormParam>

function avrunda(v: number): number {
  return Math.round(v * 100) / 100
}

/** Priorn för en testversion, med skalfaktorn på SD. */
export function priorNorm(testVersion: TestVersion): Norm {
  const drag = {} as Record<Faktor, NormParam>
  const b = PRIOR_B_VERSIONER.has(testVersion)
  for (const f of Object.keys(PRIOR_DRAG) as Faktor[]) {
    const m = (b ? PRIOR_B_MEDEL[f] : undefined) ?? PRIOR_DRAG[f].m
    drag[f] = { m, sd: PRIOR_DRAG[f].sd * skalfaktor(f, testVersion) }
  }
  return {
    version: priorVersion(testVersion),
    testVersion,
    drag,
    delar: testVersion === 'avancerad-v1' ? { ...PRIOR_DELAR } : {},
    nEgen: 0,
  }
}

export const NORM_PRIOR = priorNorm

/** Andelen prior i blandningen vid n egna observationer. */
export function priorAndel(n: number): number {
  return PRIOR_VIKT / (PRIOR_VIKT + Math.max(0, n))
}

function blanda(p: NormParam, e: NormParam, n: number): NormParam {
  const w = priorAndel(n)
  return { m: w * p.m + (1 - w) * e.m, sd: w * p.sd + (1 - w) * e.sd }
}

/** Egen statistik, i visad riktning. */
export interface EgenStatistik {
  n: number
  drag: Record<Faktor, NormParam>
  delar?: Partial<Record<Facet, NormParam>>
}

/** Priorn blandad med egen data (research 1.6), SD på samma sätt. */
export function blandaNorm(prior: Norm, egen: EgenStatistik, version: string): Norm {
  const drag = {} as Record<Faktor, NormParam>
  for (const f of Object.keys(prior.drag) as Faktor[]) drag[f] = blanda(prior.drag[f], egen.drag[f], egen.n)
  const delar: Partial<Record<Facet, NormParam>> = {}
  for (const [del, p] of Object.entries(prior.delar) as Array<[Facet, NormParam]>) {
    const e = egen.delar?.[del]
    delar[del] = e ? blanda(p, e, egen.n) : p
  }
  return { version, testVersion: prior.testVersion, drag, delar, nEgen: egen.n }
}

/** Medel och SD (stickprov, n − 1). */
export function medelSd(v: readonly number[]): NormParam {
  if (v.length === 0) return { m: 0, sd: 0 }
  const m = v.reduce((a, b) => a + b, 0) / v.length
  if (v.length < 2) return { m, sd: 0 }
  const s2 = v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)
  return { m, sd: Math.sqrt(s2) }
}

/** Testversionen för en session; null i databasen betyder v1. */
export function testVersionFor(testType: string, testVersion: string | null | undefined): Exclude<TestVersion, 'prov'> {
  if (testVersion === 'grund-v2' || testVersion === 'grund-v1' || testVersion === 'avancerad-v1') return testVersion
  return testType === 'personlighet-avancerad' ? 'avancerad-v1' : 'grund-v1'
}

/** Månadsnormens namn, `<testVersion>-ÅÅÅÅ-MM`. */
export function normVersionsnamn(testVersion: TestVersion, nu: Date): string {
  return `${testVersion}-${nu.getUTCFullYear()}-${String(nu.getUTCMonth() + 1).padStart(2, '0')}`
}

/** Tolkar params ur personality_norms. Null om formen inte håller. */
export function normUrParams(rad: { norm_version: string; test_version: string; params: unknown; n_egen: number }): Norm | null {
  const p = rad.params as { drag?: Record<string, NormParam>; delar?: Record<string, NormParam> } | null
  if (!p?.drag) return null
  for (const f of Object.keys(PRIOR_DRAG) as Faktor[]) {
    const d = p.drag[f]
    if (!d || typeof d.m !== 'number' || !(d.sd > 0)) return null
  }
  return {
    version: rad.norm_version,
    testVersion: rad.test_version as TestVersion,
    drag: p.drag as Record<Faktor, NormParam>,
    delar: (p.delar ?? {}) as Partial<Record<Facet, NormParam>>,
    nEgen: rad.n_egen,
  }
}
