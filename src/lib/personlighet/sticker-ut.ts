/**
 * De tre som sticker ut (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.5).
 * Sortera på |z|, störst först, och ta högst tre utanför "som de flesta"
 * (|z| > 0,25; snabbtestet |z| > 0,5). Lika |z|: Vänlighet, Utåtriktning,
 * Samvetsgrannhet, Öppenhet, Stabilitet.
 */

import { LIKA_ORDNING, type Faktor } from './typer'

/** Alla fem i |z|-ordning, med den fasta ordningen vid lika. */
export function iAbsZOrdning(z: Record<Faktor, number>): Faktor[] {
  return LIKA_ORDNING.map((f, i) => ({ f, i, a: Math.abs(z[f]) }))
    .sort((a, b) => b.a - a.a || a.i - b.i)
    .map((x) => x.f)
}

export function stickerUt(z: Record<Faktor, number>, grans = 0.25, max = 3): Faktor[] {
  return iAbsZOrdning(z)
    .filter((f) => Math.abs(z[f]) > grans)
    .slice(0, max)
}
