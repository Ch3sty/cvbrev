/**
 * Resultatet räknat ur svaren (docs/plan-personlighet-resultat-2026-12.md
 * avsnitt 2.3 och 3). Klientsäker och ren: inga databasanrop. Läsning och
 * frysning ligger i resultat.server.ts.
 */

import { computeScores } from '@/lib/personalityTest/scoring'
import type { BigFiveScores, Facet, FacetScores, PersonalityAnswer, PersonalityItem } from '@/lib/personalityTest/types'
import { raknaFarg } from './farg'
import { arNara, naraGrans } from './nara'
import { niva3, niva5, nivaProv, zFor } from './niva'
import { visadDelpoang, type Norm } from './norm'
import { skiljer } from './skiljer'
import { stickerUt } from './sticker-ut'
import { raknaSvarsstil } from './svarsstil'
import { visadPoang } from './smakprov-tolkning'
import { ALLA_FAKTORER, type Farg, type Faktor, type PersonlighetResultat, type ProvResultat } from './typer'

/** Visade poäng (Stabilitet = 100 minus neuroticism) mot normen. */
export function dragZ(scores: BigFiveScores, norm: Norm): Record<Faktor, number> {
  return Object.fromEntries(ALLA_FAKTORER.map((f) => [f, zFor(visadPoang(scores, f), norm.drag[f])])) as Record<Faktor, number>
}

export function delZ(facetScores: FacetScores, norm: Norm): Partial<Record<Facet, number>> {
  const ut: Partial<Record<Facet, number>> = {}
  for (const [del, x] of Object.entries(facetScores) as Array<[Facet, number]>) {
    const p = norm.delar[del]
    if (typeof x !== 'number' || !p) continue
    ut[del] = zFor(visadDelpoang(del, x), p)
  }
  return ut
}

export interface RaknaIndata {
  items: readonly PersonalityItem[]
  /** I den ordning de gavs. */
  answers: readonly PersonalityAnswer[]
  testVersion: PersonlighetResultat['testVersion']
  norm: Norm
  timeSpentSek?: number | null
  /** Bara 120: kontots senaste 50-resultat, för `avgjort`. */
  tidigare?: Pick<PersonlighetResultat, 'narGrans'> | null
  /** Bara grund-v2 från snabbtest: provets färg, sätts om den bytt. */
  provFarg?: Farg | 'mittemellan' | null
}

export function raknaResultat(inn: RaknaIndata): PersonlighetResultat {
  const profil = computeScores([...inn.items], [...inn.answers])
  return resultatUrPoang(profil.scores, profil.facetScores ?? null, inn)
}

/**
 * Samma räkning ur redan sparade poäng (scores, facet_scores), för v1-resultat
 * som fryses vid första visningen. Svaren behövs för svarsstilen.
 */
export function resultatUrPoang(
  scores: BigFiveScores,
  facetScores: FacetScores | null,
  inn: Omit<RaknaIndata, 'items' | 'answers'> & { items: readonly PersonalityItem[]; answers: readonly PersonalityAnswer[] }
): PersonlighetResultat {
  const antal: 50 | 120 = inn.testVersion === 'avancerad-v1' ? 120 : 50
  const z = dragZ(scores, inn.norm)
  const drag = Object.fromEntries(
    ALLA_FAKTORER.map((f) => [f, { z: avrunda(z[f]), niva: niva5(z[f]), nara: arNara(z[f]) }])
  ) as PersonlighetResultat['drag']
  const farg = raknaFarg(z.extraversion, z.agreeableness)

  const res: PersonlighetResultat = {
    schema: 1,
    testVersion: inn.testVersion,
    normVersion: inn.norm.version,
    antal,
    drag,
    stickerUt: stickerUt(z),
    narGrans: antal === 50 ? naraGrans(z) : [],
    farg: { ...farg, zE: avrunda(farg.zE), zA: avrunda(farg.zA) },
    svarsstil: raknaSvarsstil(inn.items, inn.answers, inn.timeSpentSek),
  }

  if (antal === 120 && facetScores) {
    const dz = delZ(facetScores, inn.norm)
    res.delar = Object.fromEntries(
      (Object.entries(dz) as Array<[Facet, number]>).map(([d, v]) => [d, { z: avrunda(v), niva: niva3(v) }])
    )
    res.skiljer = skiljer(z, dz)
    if (inn.tidigare?.narGrans?.length) {
      res.avgjort = Object.fromEntries(inn.tidigare.narGrans.map((f) => [f, drag[f].niva]))
    }
  }

  if (antal === 50 && inn.provFarg) {
    const nu = farg.typ === 'mittemellan' || !farg.farg ? 'mittemellan' : farg.farg
    if (nu !== inn.provFarg) res.fargFranSnabbtest = inn.provFarg
  }

  return res
}

/** Snabbtestets resultat ur provets poäng, mot provnormen. Sparas aldrig. */
export function raknaProv(scores: BigFiveScores, norm: Norm): ProvResultat {
  const z = dragZ(scores, norm)
  return {
    normVersion: norm.version,
    drag: Object.fromEntries(ALLA_FAKTORER.map((f) => [f, { z: avrunda(z[f]), niva: nivaProv(z[f]) }])) as ProvResultat['drag'],
    stickerUt: stickerUt(z, 0.5),
    farg: raknaFarg(z.extraversion, z.agreeableness, { prov: true }),
  }
}

function avrunda(v: number): number {
  return Math.round(v * 1000) / 1000
}
