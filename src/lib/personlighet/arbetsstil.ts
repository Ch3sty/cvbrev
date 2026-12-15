/**
 * Din arbetsstil (skissen D3, rapportens sida 9) ur samma härledning som
 * /dashboard/arbetsstil (deriveCandidateOwnReport), utan övningar och utan
 * råpoäng. Ren funktion: resultatsidan, PDF-rutten och exempelrapporten
 * använder samma.
 */

import { deriveCandidateOwnReport, deriveWorkStyle } from '@/lib/recruiter/workStyle'
import type { BigFiveScores, FacetScores } from '@/lib/personalityTest/types'
import type { ArbetsstilIndata } from '@/components/personlighet/resultat/vy'

export function arbetsstilFor(rad: { scores: BigFiveScores | null; facet_scores: FacetScores | null }): ArbetsstilIndata | null {
  if (!rad.scores) return null
  const domains = {
    openness: rad.scores.openness,
    conscientiousness: rad.scores.conscientiousness,
    extraversion: rad.scores.extraversion,
    agreeableness: rad.scores.agreeableness,
    neuroticism: rad.scores.neuroticism,
  }
  const facets = (rad.facet_scores ?? null) as Record<string, number> | null
  const eget = deriveCandidateOwnReport(domains, facets)
  if (eget) {
    const arbete = eget.work.spectra.find((s) => s.key === 'c2_orderliness') ?? eget.work.spectra[0] ?? null
    const samarbete = eget.collaboration.spectrum
    const spektra = [arbete, samarbete]
      .filter((s): s is NonNullable<typeof s> => s !== null && s !== undefined)
      .map((s) => ({ vanster: s.leftLabel, hoger: s.rightLabel, band: s.band }))
    return { titel: eget.archetype.title, text: eget.archetype.description, spektra, energi: eget.energyBudget }
  }
  const stil = deriveWorkStyle(domains, facets)
  if (!stil) return null
  return { titel: stil.archetype.title, text: stil.archetype.description, spektra: [], energi: [] }
}
