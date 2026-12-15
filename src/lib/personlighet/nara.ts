/**
 * "Nära gräns" (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.4).
 * Ett personlighetsdrag är nära en gräns när z ligger närmare någon av
 * lägesgränserna än 0,25. Högst två visas, kortast avstånd först.
 */

import { LAGESGRANSER } from './niva'
import { LIKA_ORDNING, type Faktor } from './typer'

export const NARA_AVSTAND = 0.25

export function avstandTillGrans(z: number): number {
  return Math.min(...LAGESGRANSER.map((g) => Math.abs(z - g)))
}

export function arNara(z: number): boolean {
  return avstandTillGrans(z) < NARA_AVSTAND
}

export function naraGrans(z: Record<Faktor, number>, max = 2): Faktor[] {
  return LIKA_ORDNING.filter((f) => arNara(z[f]))
    .map((f, i) => ({ f, i, a: avstandTillGrans(z[f]) }))
    .sort((a, b) => a.a - b.a || a.i - b.i)
    .slice(0, max)
    .map((x) => x.f)
}
