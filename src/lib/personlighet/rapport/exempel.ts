/**
 * Exempelrapportens profil: Sara, påhittad (docs/plan-personlighet-resultat-2026-12.md
 * P5, beslut-premium avsnitt 4). Samma persona som i skissen och i
 * resultatvyns tester: Vänlighet 1,6 (inte nära gränsen 1,25), Utåtriktning
 * −0,9, Samvetsgrannhet 0,7, Öppenhet 0,15, Stabilitet −0,2. Grön, ren.
 *
 * Resultatet räknas med samma motor som ett riktigt fördjupat test (lägen,
 * färg, det som skiljer dig), ur fasta z-värden. Råpoängen för arbetsstilen
 * räknas tillbaka ur samma z mot priorn, så att Din arbetsstil kommer ur
 * samma härledning som för en riktig användare. Inget här är en verklig
 * person, och rapporten säger det på varje sida.
 */

import type { BigFiveScores, Facet, FacetScores } from '@/lib/personalityTest/types'
import { arbetsstilFor } from '../arbetsstil'
import { raknaFarg } from '../farg'
import { arNara } from '../nara'
import { niva3, niva5 } from '../niva'
import { ALLA_DELAR, faktorForDel, priorNorm } from '../norm'
import { skiljer } from '../skiljer'
import { stickerUt } from '../sticker-ut'
import { ALLA_FAKTORER, type Faktor, type PersonlighetResultat } from '../typer'
import type { RapportProfil } from './data'

export const SARA_Z: Record<Faktor, number> = {
  agreeableness: 1.6,
  extraversion: -0.9,
  conscientiousness: 0.7,
  openness: 0.15,
  stability: -0.2,
}

/**
 * Saras 30 delar (Stabilitetens i visad riktning). Tre drar åt andra hållet
 * än sitt personlighetsdrag, som i skissen D1 och rapportens sida 5:
 * Ordning, Samarbetsvilja och Att ta ledningen.
 */
export const SARA_DELAR_Z: Record<Facet, number> = {
  c1_self_efficacy: 0.3,
  c2_orderliness: -1.1,
  c3_dutifulness: 1.0,
  c4_achievement_striving: 0.9,
  c5_self_discipline: 1.0,
  c6_cautiousness: 0.4,
  a1_trust: 1.0,
  a2_morality: 1.3,
  a3_altruism: 1.5,
  a4_cooperation: -0.9,
  a5_modesty: 0.9,
  a6_sympathy: 1.8,
  e1_friendliness: -0.3,
  e2_gregariousness: -1.3,
  e3_assertiveness: 0.8,
  e4_activity_level: -0.6,
  e5_excitement_seeking: -1.1,
  e6_cheerfulness: -0.2,
  o1_imagination: 0.4,
  o2_artistic_interests: 0.6,
  o3_emotionality: 0.5,
  o4_adventurousness: -0.3,
  o5_intellect: 0.1,
  o6_liberalism: -0.4,
  n1_anxiety: -0.5,
  n2_anger: 0.3,
  n3_depression: 0.2,
  n4_self_consciousness: -0.6,
  n5_immoderation: 0.1,
  n6_vulnerability: -0.3,
}

/** Saras fördjupade test som fryst resultat, räknat med motorn. */
export function saraResultat(): PersonlighetResultat {
  const z = SARA_Z
  const delar = Object.fromEntries(ALLA_DELAR.map((d) => [d, { z: SARA_DELAR_Z[d], niva: niva3(SARA_DELAR_Z[d]) }]))
  return {
    schema: 1,
    testVersion: 'avancerad-v1',
    normVersion: priorNorm('avancerad-v1').version,
    antal: 120,
    drag: Object.fromEntries(ALLA_FAKTORER.map((f) => [f, { z: z[f], niva: niva5(z[f]), nara: arNara(z[f]) }])) as PersonlighetResultat['drag'],
    stickerUt: stickerUt(z),
    narGrans: [],
    farg: raknaFarg(z.extraversion, z.agreeableness),
    svarsstil: { holl: 'somDeFlesta', ytter: 'somDeFlesta', konsekventa: 5, normOk: true },
    delar,
    skiljer: skiljer(z, SARA_DELAR_Z),
  }
}

/** Råpoängen ur Saras z mot priorn (0 till 100, neuroticism som den lagras), bara för arbetsstilen. */
function saraRapoang(): { scores: BigFiveScores; facet_scores: FacetScores } {
  const norm = priorNorm('avancerad-v1')
  const kl = (v: number) => Math.max(0, Math.min(100, Math.round(v)))
  const visad = (f: Faktor) => norm.drag[f].m + SARA_Z[f] * norm.drag[f].sd
  const scores: BigFiveScores = {
    conscientiousness: kl(visad('conscientiousness')),
    extraversion: kl(visad('extraversion')),
    agreeableness: kl(visad('agreeableness')),
    openness: kl(visad('openness')),
    neuroticism: kl(100 - visad('stability')),
  }
  const facet_scores: FacetScores = {}
  for (const d of ALLA_DELAR) {
    const p = norm.delar[d]
    if (!p) continue
    const v = p.m + SARA_DELAR_Z[d] * p.sd
    facet_scores[d] = kl(faktorForDel(d) === 'stability' ? 100 - v : v)
  }
  return { scores, facet_scores }
}

export const SARA_PROFIL: RapportProfil = {
  namn: 'Sara Lind',
  /** Skissens datum för Saras fördjupade test. */
  datum: '2026-12-14T10:00:00.000Z',
}

/** Allt rapportmotorn behöver för exempelrapporten. */
export function saraRapportIndata() {
  return { resultat: saraResultat(), profil: SARA_PROFIL, arbetsstil: arbetsstilFor(saraRapoang()) }
}
