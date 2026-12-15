/**
 * Skissens påhittade personer som frysta resultat, räknade med motorn ur
 * z-värden (docs/design/skiss-personlighet-resultat-2026-12-15.html).
 *
 * Sara: Vänlighet 1,6 (samordnarens avgörande: minst 1,5, så att hon inte
 * ligger nära gränsen 1,25), Utåtriktning −0,9, Samvetsgrannhet 0,7,
 * Öppenhet 0,15 och Stabilitet −0,2 (de två nära en gräns). Grön, ren.
 * Amir: gul med inslag av röd. Elin: mittemellan.
 */

import type { Facet } from '@/lib/personalityTest/types'
import { raknaFarg } from '@/lib/personlighet/farg'
import { arNara, naraGrans } from '@/lib/personlighet/nara'
import { niva3, niva5 } from '@/lib/personlighet/niva'
import { ALLA_DELAR } from '@/lib/personlighet/norm'
import { skiljer } from '@/lib/personlighet/skiljer'
import { stickerUt } from '@/lib/personlighet/sticker-ut'
import { ALLA_FAKTORER, type Faktor, type PersonlighetResultat } from '@/lib/personlighet/typer'

export function resultatUrZ(
  z: Record<Faktor, number>,
  opts: { antal?: 50 | 120; normVersion?: string; delZ?: Partial<Record<Facet, number>>; normOk?: boolean } = {}
): PersonlighetResultat {
  const antal = opts.antal ?? 50
  const farg = raknaFarg(z.extraversion, z.agreeableness)
  const r: PersonlighetResultat = {
    schema: 1,
    testVersion: antal === 120 ? 'avancerad-v1' : 'grund-v2',
    normVersion: opts.normVersion ?? (antal === 120 ? 'prior-2026-12a' : 'prior-2026-12b'),
    antal,
    drag: Object.fromEntries(ALLA_FAKTORER.map((f) => [f, { z: z[f], niva: niva5(z[f]), nara: arNara(z[f]) }])) as PersonlighetResultat['drag'],
    stickerUt: stickerUt(z),
    narGrans: antal === 50 ? naraGrans(z) : [],
    farg,
    svarsstil: { holl: 'somDeFlesta', ytter: 'nagotOftare', konsekventa: 5, normOk: opts.normOk ?? true },
  }
  if (antal === 120) {
    const dz: Partial<Record<Facet, number>> = {}
    for (const d of ALLA_DELAR) dz[d] = opts.delZ?.[d] ?? 0.1
    r.delar = Object.fromEntries(Object.entries(dz).map(([d, v]) => [d, { z: v as number, niva: niva3(v as number) }]))
    r.skiljer = skiljer(z, dz)
  }
  return r
}

export const SARA_Z: Record<Faktor, number> = {
  agreeableness: 1.6,
  extraversion: -0.9,
  conscientiousness: 0.7,
  openness: 0.15,
  stability: -0.2,
}

export const AMIR_Z: Record<Faktor, number> = {
  agreeableness: 0.18,
  extraversion: 0.95,
  conscientiousness: -0.6,
  openness: 0.6,
  stability: 0.7,
}

export const ELIN_Z: Record<Faktor, number> = {
  agreeableness: -0.28,
  extraversion: 0.2,
  conscientiousness: 1.4,
  openness: 0.1,
  stability: 0.8,
}

/** Saras delar efter 120 (skissen D1): tre som drar åt andra hållet. */
export const SARA_DELAR: Partial<Record<Facet, number>> = {
  c2_orderliness: -1.1,
  a4_cooperation: -0.9,
  e3_assertiveness: 0.8,
  c3_dutifulness: 1.0,
}

export const sara = (antal: 50 | 120 = 50) => resultatUrZ(SARA_Z, { antal, delZ: antal === 120 ? SARA_DELAR : undefined })
export const amir = () => resultatUrZ(AMIR_Z)
export const elin = () => resultatUrZ(ELIN_Z)
