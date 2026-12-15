/**
 * Sara på verktygssidan: en person över hela sidan (SEO-rättelse F16).
 * Allt räknas ur exempelrapportens Sara (rapport/exempel.ts, SARA_Z) med
 * produktens egna funktioner, så att hjälten, exemplet efter snabbtestet,
 * trappan, kravprofilväljaren och exempelrapporten visar samma profil.
 * Inget här skrivs av för hand.
 */

import type { BigFiveScores } from '@/lib/personalityTest/types'
import { raknaFarg } from '@/lib/personlighet/farg'
import { FARGER } from '@/lib/personlighet/innehall'
import { nivaProv } from '@/lib/personlighet/niva'
import { priorVersion } from '@/lib/personlighet/norm'
import { provSvar } from '@/lib/personlighet/prov-svar'
import { SARA_Z } from '@/lib/personlighet/rapport/exempel'
import { stickerUt } from '@/lib/personlighet/sticker-ut'
import { ALLA_FAKTORER, type Faktor, type ProvResultat } from '@/lib/personlighet/typer'

export { SARA_Z }

/** Saras snabbtest, ur samma z som rapporten och med snabbtestets egna regler (raknaProv). */
const SARA_PROV: ProvResultat = {
  normVersion: priorVersion('prov'),
  drag: Object.fromEntries(ALLA_FAKTORER.map((f) => [f, { z: SARA_Z[f], niva: nivaProv(SARA_Z[f]) }])) as ProvResultat['drag'],
  stickerUt: stickerUt(SARA_Z, 0.5),
  farg: raknaFarg(SARA_Z.extraversion, SARA_Z.agreeableness, { prov: true }),
}

/** Det besökaren ser efter 20 påståenden, i produktens form (prov-svar.ts). */
export const SARA_SVAR = provSvar(SARA_PROV)

/** Saras färg (exempelrapporten: grön, ren). */
export const SARA_FARG = FARGER[SARA_PROV.farg.farg ?? 'gron']

/** Normalfördelningens kumulativa funktion (Abramowitz och Stegun 26.2.17). */
function phi(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z))
  const d = 0.3989423 * Math.exp((-z * z) / 2)
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))))
  return z > 0 ? 1 - p : p
}

const pct = (f: Faktor) => Math.round(phi(SARA_Z[f]) * 100)

/**
 * Saras profil på skalan 0 till 100 för kravprofilväljaren (visadPoang,
 * bandFor): percentilen ur samma z. Stabilitet är vänd neuroticism.
 */
export const SARA_POANG: BigFiveScores = {
  conscientiousness: pct('conscientiousness'),
  extraversion: pct('extraversion'),
  neuroticism: 100 - pct('stability'),
  agreeableness: pct('agreeableness'),
  openness: pct('openness'),
}
