/**
 * Resultatsidan efter 50 och 120 påståenden, läst på servern
 * (docs/plan-personlighet-resultat-2026-12.md P3). Sidan målas ur första
 * HTML med den här datan: inga klientanrop före första innehåll.
 *
 * Två frågor i parallell (sessionen med ägarkontroll och kontots
 * behörighet), plus frysningen en gång för gamla v1-resultat utan
 * `resultat` (P1, resultat.server.ts). Vyn byggs av byggResultatVy, som
 * lämnar ute allt låst för den som saknar Premium: inget låst innehåll når
 * webbläsaren, varken i HTML eller i RSC-datan.
 */

import 'server-only'
import { cookies } from 'next/headers'
import { unstable_rethrow } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { getUserScope } from '@/lib/supabase/premiumAccess'
import { scopeHasFeature } from '@/lib/access/features'
import { testSkrivKlient } from '@/lib/tests/skrivKlient'
import { deriveCandidateOwnReport, deriveWorkStyle } from '@/lib/recruiter/workStyle'
import type { PersonalityTestType } from '@/lib/personalityTest/types'
import { byggResultatVy, type ArbetsstilIndata, type ResultatVyData } from '@/components/personlighet/resultat/vy'
import { kortDag } from '@/components/personlighet/resultat/resultat-copy'
import { lasOchFrys, type SessionForResultat } from './resultat.server'

/** D3: Din arbetsstil ur samma härledning som /dashboard/arbetsstil, utan övningar och utan råpoäng. */
export function arbetsstilFor(rad: Pick<SessionForResultat, 'scores' | 'facet_scores'>): ArbetsstilIndata | null {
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

export async function lasResultatSida(sessionId: string, testType: PersonalityTestType): Promise<ResultatVyData | null> {
  try {
    const user = await hamtaVerifieradAnvandare()
    if (!user) return null
    const supabase = createServerClient({ cookies: await cookies() })
    const [las, scope] = await Promise.all([
      lasOchFrys(supabase as never, testSkrivKlient(), sessionId, user.id, testType),
      getUserScope(supabase as never, user.id).catch(() => null),
    ])
    if (!las) return null
    const premium = scopeHasFeature(scope, 'tests_above_base')
    const fullt = las.resultat.antal === 120 && premium
    return byggResultatVy({
      resultat: las.resultat,
      testType,
      completedAt: las.rad.completed_at,
      premium,
      arbetsstil: fullt ? arbetsstilFor(las.rad) : null,
      dag: kortDag(las.rad.completed_at),
    })
  } catch (e) {
    unstable_rethrow(e)
    console.error('[personlighet] resultatsidan:', e)
    return null
  }
}
