/** Inbetalt per kalendermånad i svensk tid, ur kopliggaren. Ren funktion. */

import type { KopRad } from '@/lib/admin/kop'
import { dagSthlm } from '@/lib/traning/datum'

export interface Inbetalt {
  totaltOre: number
  manadOre: number
  engangsOre: number
  aterbetaltOre: number
}

/** manad är YYYY-MM. Interna köp räknas inte. */
export function inbetaltManad(rader: readonly KopRad[], manad: string): Inbetalt {
  const s: Inbetalt = { totaltOre: 0, manadOre: 0, engangsOre: 0, aterbetaltOre: 0 }
  for (const r of rader) {
    if (r.internt || dagSthlm(r.tid).slice(0, 7) !== manad) continue
    s.totaltOre += r.beloppOre
    if (r.aterbetalning) s.aterbetaltOre -= r.beloppOre
    else if (r.typ === 'lopande') s.manadOre += r.beloppOre
    else s.engangsOre += r.beloppOre
  }
  return s
}

export function forraManaden(manad: string): string {
  const [ar, m] = manad.split('-').map(Number)
  return m === 1 ? `${ar - 1}-12` : `${ar}-${String(m - 1).padStart(2, '0')}`
}
