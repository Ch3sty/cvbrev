/**
 * Din arbetsstil (skissen D3, rapportens sida 9) ur samma härledning som
 * /dashboard/arbetsstil (deriveCandidateOwnReport), utan övningar och utan
 * råpoäng. Ren funktion: resultatsidan, PDF-rutten och exempelrapporten
 * använder samma.
 *
 * Arketypen väljs i workStyle.ts ur de två högsta råpoängen, alltså inom
 * personen och utan norm. Ligger något av de två personlighetsdragen under de
 * flesta i det frysta resultatet skulle titeln säga emot resten av sidan
 * ("Strukturerad analytiker" för den som är något mer flexibel). Då står en
 * neutral rubrik i stället (QA personlighet 2026-12-15). workStyle.ts och
 * rekryterarvyn rörs inte.
 */

import { deriveCandidateOwnReport, deriveWorkStyle } from '@/lib/recruiter/workStyle'
import type { BigFiveScores, FacetScores } from '@/lib/personalityTest/types'
import type { ArbetsstilIndata } from '@/components/personlighet/resultat/vy'
import type { Faktor, PersonlighetResultat } from './typer'

export const NEUTRAL_ARBETSSTIL = {
  titel: 'Så tar du dig an jobbet',
  text: 'Dina svar pekar inte ut en enda arbetsstil. Här ser du hur du brukar planera och samarbeta, och vad som ger och tar energi.',
} as const

const MINDRE = new Set(['nagotMindre', 'tydligtMindre'])

/** Samma par som archetypeFor i workStyle.ts: de två högsta råpoängen. */
function arketypensDrag(scores: BigFiveScores): [Faktor, Faktor] {
  const lista: Array<{ f: Faktor; v: number }> = [
    { f: 'openness', v: scores.openness },
    { f: 'conscientiousness', v: scores.conscientiousness },
    { f: 'extraversion', v: scores.extraversion },
    { f: 'agreeableness', v: scores.agreeableness },
    { f: 'stability', v: 100 - scores.neuroticism },
  ]
  const rangordnade = [...lista].sort((a, b) => b.v - a.v)
  return [rangordnade[0].f, rangordnade[1].f]
}

function sagerEmot(scores: BigFiveScores, resultat: PersonlighetResultat | null | undefined): boolean {
  if (!resultat) return false
  return arketypensDrag(scores).some((f) => MINDRE.has(resultat.drag[f]?.niva))
}

export function arbetsstilFor(
  rad: { scores: BigFiveScores | null; facet_scores: FacetScores | null },
  resultat?: PersonlighetResultat | null
): ArbetsstilIndata | null {
  if (!rad.scores) return null
  const domains = {
    openness: rad.scores.openness,
    conscientiousness: rad.scores.conscientiousness,
    extraversion: rad.scores.extraversion,
    agreeableness: rad.scores.agreeableness,
    neuroticism: rad.scores.neuroticism,
  }
  const neutral = sagerEmot(rad.scores, resultat)
  const facets = (rad.facet_scores ?? null) as Record<string, number> | null
  const eget = deriveCandidateOwnReport(domains, facets)
  if (eget) {
    const arbete = eget.work.spectra.find((s) => s.key === 'c2_orderliness') ?? eget.work.spectra[0] ?? null
    const samarbete = eget.collaboration.spectrum
    const spektra = [arbete, samarbete]
      .filter((s): s is NonNullable<typeof s> => s !== null && s !== undefined)
      .map((s) => ({ vanster: s.leftLabel, hoger: s.rightLabel, band: s.band }))
    const { titel, text } = neutral ? NEUTRAL_ARBETSSTIL : { titel: eget.archetype.title, text: eget.archetype.description }
    return { titel, text, spektra, energi: eget.energyBudget }
  }
  const stil = deriveWorkStyle(domains, facets)
  if (!stil) return null
  const { titel, text } = neutral ? NEUTRAL_ARBETSSTIL : { titel: stil.archetype.title, text: stil.archetype.description }
  return { titel, text, spektra: [], energi: [] }
}
