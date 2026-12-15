/**
 * Typerna för personlighetstestets nya resultat
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 2.3 och 3).
 *
 * Klientsäker. Inga tal här visas någonsin för användaren: z, stanine och
 * normens medel är motorns inre, användaren ser bara lägen i ord.
 */

import type { Facet } from '@/lib/personalityTest/types'
import type { Faktor } from './smakprov-tolkning'

export type { Faktor } from './smakprov-tolkning'
export type { Facet } from '@/lib/personalityTest/types'

/** Fem lägen efter 50 och 120 påståenden (stanine 1–2, 3–4, 5, 6–7, 8–9). */
export type Niva5 = 'tydligtMindre' | 'nagotMindre' | 'somDeFlesta' | 'nagotMer' | 'tydligtMer'

/** Tre lägen för delarna i 120. */
export type Niva3 = 'mindre' | 'somDeFlesta' | 'mer'

/** Snabbtestets tre lägen, alltid med "troligen". */
export type NivaProv = 'troligenMindre' | 'troligenSomDeFlesta' | 'troligenMer'

/** Svarsstilens lägen (Så svarade du), fem steg. */
export type NivaStil = 'mycketMerSallan' | 'nagotMerSallan' | 'somDeFlesta' | 'nagotOftare' | 'mycketOftare'

export type Riktning = 'mer' | 'mindre'

export type Farg = 'rod' | 'gul' | 'gron' | 'bla'

export type FargTyp = 'ren' | 'tva' | 'mittemellan'

/** Testversionerna. Null i databasen betyder v1 för sessionens test_type. */
export type TestVersion = 'prov' | 'grund-v1' | 'grund-v2' | 'avancerad-v1'

export const NIVAER5: readonly Niva5[] = ['tydligtMindre', 'nagotMindre', 'somDeFlesta', 'nagotMer', 'tydligtMer']

/** Fast ordning när |z| är lika (spec 3.5). */
export const LIKA_ORDNING: readonly Faktor[] = ['agreeableness', 'extraversion', 'conscientiousness', 'openness', 'stability']

export const ALLA_FAKTORER: readonly Faktor[] = ['conscientiousness', 'extraversion', 'stability', 'agreeableness', 'openness']

export interface FargResultat {
  typ: FargTyp
  farg: Farg | null
  inslag: Farg | null
  zE: number
  zA: number
  nara: boolean
}

export interface SvarsstilResultat {
  holl: NivaStil
  ytter: NivaStil
  /** 0 till 5: i hur många personlighetsdrag raka och vända svar hänger ihop. */
  konsekventa: number
  /** false: sessionen räknas inte in i normen, och Så svarade du erbjuder en ny omgång. */
  normOk: boolean
}

export interface DragResultat {
  z: number
  niva: Niva5
  /** Närmare en lägesgräns än 0,25. */
  nara: boolean
}

/** Det som fryses i personality_test_sessions.resultat (spec 2.3). */
export interface PersonlighetResultat {
  schema: 1
  testVersion: Exclude<TestVersion, 'prov'>
  normVersion: string
  antal: 50 | 120
  drag: Record<Faktor, DragResultat>
  /** 0 till 3, störst |z| först. */
  stickerUt: Faktor[]
  /** 0 till 2, bara antal 50. */
  narGrans: Faktor[]
  farg: FargResultat
  /** Satt när färgen bytt sedan snabbtestet (B3). */
  fargFranSnabbtest?: Farg | 'mittemellan'
  svarsstil: SvarsstilResultat
  /** Bara 120. Stabilitetens delar i visad riktning (högt = tryggare). */
  delar?: Partial<Record<Facet, { z: number; niva: Niva3 }>>
  /** 0 till 3, bara 120. */
  skiljer?: Array<{ del: Facet; faktor: Faktor; riktning: Riktning }>
  /** 120: läget för de drag där senaste 50-resultatet låg nära en gräns. */
  avgjort?: Partial<Record<Faktor, Niva5>>
}

/** Snabbtestets resultat. Räknas vid varje visning, sparas aldrig. */
export interface ProvResultat {
  normVersion: string
  drag: Record<Faktor, { z: number; niva: NivaProv }>
  stickerUt: Faktor[]
  /** Färgen räknas men lämnar aldrig servern före kontot (spec 3.6 punkt 4). */
  farg: FargResultat
}
