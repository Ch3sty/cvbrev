/**
 * Startskärmen för personlighet-grund i sessionsramens mall (etapp 5).
 *
 * Personlighetstesten har annan struktur än de kognitiva och ligger därför
 * kvar som egna routes. Innehållet kommer ur testConfig; försöken, en
 * påbörjad session, snabbtestet och nivåns spärr läses på servern, så att
 * skärmen målas rätt ur första HTML.
 *
 * ?fran=<token> kommer från claim efter kontot (docs/plan-personlighet-
 * resultat-2026-12.md 4.3 punkt 1): rubriken blir B3:s "Här är din färg och
 * ditt djur". Läget avgörs ändå bara av serverns startläge.
 */

import { notFound } from 'next/navigation'
import PersonalityHubPage from '@/components/tests/shared/PersonalityHubPage'
import { lasPersonlighetStart } from '@/lib/personalityTest/sparade.server'
import { getTestConfig } from '../testConfig'

export default async function Page({ searchParams }: { searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const config = getTestConfig('personlighet-grund')
  if (!config) notFound()
  const [startlage, sp] = await Promise.all([
    lasPersonlighetStart('personlighet-grund', config.totalQuestions, config.requiresFeature ?? null),
    searchParams ?? Promise.resolve({} as Record<string, string | string[] | undefined>),
  ])
  const fran = typeof sp.fran === 'string' ? sp.fran : null
  // ?snabbtest=1: kortets Börja med snabbtestet (P6), de 20 första i sessionsramen.
  const snabbtest = sp.snabbtest === '1'
  return <PersonalityHubPage config={config} startlage={startlage} fran={fran} snabbtest={snabbtest} />
}
