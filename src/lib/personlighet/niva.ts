/**
 * Från poäng till läge (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.2).
 *
 * Klientsäker. Gränserna i z är stanine-gränserna, så lägena och stanine kan
 * aldrig skilja sig. Halva stanine-steg avrundas mot mitten (5), vilket är
 * precis tabellens ≤ och < vid −1,25, −0,25, 0,25 och 1,25.
 */

import type { Niva3, Niva5, NivaProv } from './typer'

export interface NormParam {
  m: number
  sd: number
}

export function zFor(x: number, norm: NormParam): number {
  if (!(norm.sd > 0)) return 0
  return (x - norm.m) / norm.sd
}

/** Stanine 1 till 9 ur z, halva steg avrundade mot 5. */
export function stanine(z: number): number {
  const v = 2 * z + 5
  const s = v > 5 ? Math.ceil(v - 0.5) : Math.floor(v + 0.5)
  return Math.min(9, Math.max(1, s))
}

export function nivaForStanine(s: number): Niva5 {
  if (s <= 2) return 'tydligtMindre'
  if (s <= 4) return 'nagotMindre'
  if (s === 5) return 'somDeFlesta'
  if (s <= 7) return 'nagotMer'
  return 'tydligtMer'
}

/** Fem lägen ur z (tabellen i 3.2). */
export function niva5(z: number): Niva5 {
  if (z < -1.25) return 'tydligtMindre'
  if (z < -0.25) return 'nagotMindre'
  if (z <= 0.25) return 'somDeFlesta'
  if (z <= 1.25) return 'nagotMer'
  return 'tydligtMer'
}

/** Lägesgränserna i z, för "nära gräns" (3.4). */
export const LAGESGRANSER: readonly number[] = [-1.25, -0.25, 0.25, 1.25]

/** Snabbtestets bredare mitt, ±0,5. */
export const PROV_MITT = 0.5
export function nivaProv(z: number): NivaProv {
  if (z < -PROV_MITT) return 'troligenMindre'
  if (z > PROV_MITT) return 'troligenMer'
  return 'troligenSomDeFlesta'
}

/** Delarnas tre lägen, 23/54/23 procent. */
export const DEL_GRANS = 0.74
export function niva3(z: number): Niva3 {
  if (z < -DEL_GRANS) return 'mindre'
  if (z > DEL_GRANS) return 'mer'
  return 'somDeFlesta'
}

/** Lägenas ordning, för jämförelser (tydligtMindre 0 … tydligtMer 4). */
export function nivaIndex(n: Niva5): number {
  return ['tydligtMindre', 'nagotMindre', 'somDeFlesta', 'nagotMer', 'tydligtMer'].indexOf(n)
}
