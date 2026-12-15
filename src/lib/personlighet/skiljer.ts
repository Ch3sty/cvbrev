/**
 * Det som skiljer dig (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.7).
 *
 * En del kvalificerar när draget inte ligger som de flesta (|zF| > 0,25),
 * delens z har motsatt tecken mot dragets och |zD − zF| ≥ 1,0. Högst tre,
 * störst skillnad först. Känsliga delar tas aldrig med.
 */

import type { Facet } from '@/lib/personalityTest/types'
import { faktorForDel } from './norm'
import type { Faktor, Riktning } from './typer'

/** Samma skyddsräcke som workStyle.ts. Visas bara för personen själv (D2). */
export const KANSLIGA_DELAR: ReadonlySet<Facet> = new Set<Facet>([
  'n3_depression',
  'a2_morality',
  'o6_liberalism',
  'n5_immoderation',
])

export function arKanslig(del: Facet): boolean {
  return KANSLIGA_DELAR.has(del)
}

export interface Skillnad {
  del: Facet
  faktor: Faktor
  riktning: Riktning
}

export function skiljer(dragZ: Record<Faktor, number>, delZ: Partial<Record<Facet, number>>, max = 3): Skillnad[] {
  const kandidater: Array<Skillnad & { diff: number }> = []
  for (const [del, zD] of Object.entries(delZ) as Array<[Facet, number]>) {
    if (typeof zD !== 'number' || arKanslig(del)) continue
    const faktor = faktorForDel(del)
    const zF = dragZ[faktor]
    if (Math.abs(zF) <= 0.25) continue
    if (Math.sign(zD) === Math.sign(zF) || zD === 0) continue
    const diff = Math.abs(zD - zF)
    if (diff < 1.0) continue
    kandidater.push({ del, faktor, riktning: zD > 0 ? 'mer' : 'mindre', diff })
  }
  return kandidater
    .sort((a, b) => b.diff - a.diff || a.del.localeCompare(b.del))
    .slice(0, max)
    .map(({ del, faktor, riktning }) => ({ del, faktor, riktning }))
}
