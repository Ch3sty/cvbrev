/**
 * Så svarade du (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.8).
 *
 * Ur råsvaren före omvändningen. Referenserna är egna beräkningar på
 * IPIP-FFM, Sverige. Inga tal lämnar motorn: bara lägen.
 */

import type { Dimension, PersonalityAnswer, PersonalityItem } from '@/lib/personalityTest/types'
import { faktorKonsekvent } from './smakprov-tolkning'
import type { NivaStil, SvarsstilResultat } from './typer'

export const HOLL_REF = { m: 3.09, sd: 0.22 }
export const YTTER_REF = { m: 0.34, sd: 0.19 }

export function stilNiva(z: number): NivaStil {
  const a = Math.abs(z)
  if (a < 1) return 'somDeFlesta'
  if (a <= 2) return z > 0 ? 'nagotOftare' : 'nagotMerSallan'
  return z > 0 ? 'mycketOftare' : 'mycketMerSallan'
}

const DIMENSIONER: Dimension[] = ['conscientiousness', 'extraversion', 'openness', 'agreeableness', 'neuroticism']

export interface SvarsstilMatt {
  zHoll: number
  andelYtter: number
  zYtter: number
  konsekventa: number
  langstaSvit: number
}

/** Svaren i den ordning de gavs (answers-arrayen), bara bankens id. */
export function raknaSvarsstilMatt(items: readonly PersonalityItem[], answers: readonly PersonalityAnswer[]): SvarsstilMatt {
  const perId = new Map(items.map((i) => [i.id, i]))
  const giltiga = answers.filter((a) => perId.has(a.questionId))
  const varden = giltiga.map((a) => a.value)
  const n = varden.length || 1
  const medel = varden.reduce((a, b) => a + b, 0) / n
  const andelYtter = varden.filter((v) => v === 1 || v === 5).length / n

  const sista = new Map(giltiga.map((a) => [a.questionId, a.value]))
  let konsekventa = 0
  for (const d of DIMENSIONER) {
    const raka: number[] = []
    const omvanda: number[] = []
    for (const i of items) {
      if (i.dimension !== d) continue
      const v = sista.get(i.id)
      if (v === undefined) continue
      ;(i.reverse ? omvanda : raka).push(v)
    }
    if (faktorKonsekvent(raka, omvanda)) konsekventa++
  }

  let langstaSvit = 0
  let svit = 0
  for (let i = 0; i < varden.length; i++) {
    svit = i > 0 && varden[i] === varden[i - 1] ? svit + 1 : 1
    langstaSvit = Math.max(langstaSvit, svit)
  }

  return {
    zHoll: (medel - HOLL_REF.m) / HOLL_REF.sd,
    andelYtter,
    zYtter: (andelYtter - YTTER_REF.m) / YTTER_REF.sd,
    konsekventa,
    langstaSvit,
  }
}

/** Normfiltret: false betyder att sessionen inte räknas in i normen. */
export function normOkFor(m: SvarsstilMatt, antalSvar: number, timeSpentSek: number | null | undefined): boolean {
  if (m.zHoll > 2.5) return false
  if (m.andelYtter > 0.85) return false
  if (m.konsekventa <= 2) return false
  if (typeof timeSpentSek === 'number' && timeSpentSek < 2 * antalSvar) return false
  if (m.langstaSvit >= 15) return false
  return true
}

export function raknaSvarsstil(
  items: readonly PersonalityItem[],
  answers: readonly PersonalityAnswer[],
  timeSpentSek?: number | null
): SvarsstilResultat {
  const m = raknaSvarsstilMatt(items, answers)
  return {
    holl: stilNiva(m.zHoll),
    ytter: stilNiva(m.zYtter),
    konsekventa: m.konsekventa,
    normOk: normOkFor(m, answers.length, timeSpentSek),
  }
}

/** Svarar konsekvensen Ja, Delvis eller Nej (3.8). */
export function konsekvensOrd(konsekventa: number): 'ja' | 'delvis' | 'nej' {
  if (konsekventa >= 4) return 'ja'
  if (konsekventa === 3) return 'delvis'
  return 'nej'
}
