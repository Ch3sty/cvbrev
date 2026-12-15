/**
 * Färg och djur (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.6).
 *
 * Bara zE (Utåtriktning) och zA (Vänlighet) avgör färgen. Mittemellan när
 * r < 0,5 (snabbtestet 0,6). Två färger när |zE| eller |zA| < 0,35: grannen
 * ligger på andra sidan om den närmaste axeln. Märket och djuret följer
 * huvudfärgen.
 */

import type { Farg, FargResultat } from './typer'

export const MITT_RADIE = 0.5
export const MITT_RADIE_PROV = 0.6
export const TVA_GRANS = 0.35

export const DJUR: Record<Farg, { namn: string; djur: string }> = {
  rod: { namn: 'Pådrivaren', djur: 'lejon' },
  gul: { namn: 'Kontaktskaparen', djur: 'utter' },
  gron: { namn: 'Lyssnaren', djur: 'golden retriever' },
  bla: { namn: 'Iakttagaren', djur: 'bäver' },
}

export function kvadrant(zE: number, zA: number): Farg {
  if (zE >= 0) return zA < 0 ? 'rod' : 'gul'
  return zA >= 0 ? 'gron' : 'bla'
}

export function raknaFarg(zE: number, zA: number, opts: { prov?: boolean } = {}): FargResultat {
  const r = Math.sqrt(zE * zE + zA * zA)
  if (r < (opts.prov ? MITT_RADIE_PROV : MITT_RADIE)) {
    return { typ: 'mittemellan', farg: null, inslag: null, zE, zA, nara: false }
  }
  const farg = kvadrant(zE, zA)
  if (Math.abs(zE) < TVA_GRANS || Math.abs(zA) < TVA_GRANS) {
    // Närmaste axeln: den koordinat som ligger närmast noll byter tecken.
    const inslag = Math.abs(zE) < Math.abs(zA) ? kvadrant(-zE || -Number.EPSILON, zA) : kvadrant(zE, zA >= 0 ? -1 : 1)
    return { typ: 'tva', farg, inslag, zE, zA, nara: true }
  }
  return { typ: 'ren', farg, inslag: null, zE, zA, nara: false }
}

/** Färgen som den jämförs mellan snabbtest och 50 (B3). */
export function fargNyckel(f: FargResultat): Farg | 'mittemellan' {
  return f.typ === 'mittemellan' || !f.farg ? 'mittemellan' : f.farg
}
