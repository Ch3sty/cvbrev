// Personlighetstestet i sessionsramen (plan-testflode-2026-11-20, etapp 4).
// De sparade svaren läses på servern, så att första påståendet målas ur
// första HTML utan laddskelett (LCP, CLS 0). Utan svar från servern hämtar
// vyn själv som förut.

import { redirect } from 'next/navigation'
import TestSessionView from '@/components/personalityTest/TestSessionView'
import { ITEMS_GRUND } from '@/lib/personalityTest/itemsGrund'
import { ordningForSession, SNABBTEST_ANTAL } from '@/lib/personalityTest/itemsGrundV2'
import { lasPersonlighetSvar } from '@/lib/personalityTest/sparade.server'

const BAS = '/dashboard/tester/personlighet-grund/test'

export default async function PersonlighetGrundTestPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params
  const sparade = await lasPersonlighetSvar(sessionId)
  if (sparade?.completed) redirect(`${BAS}/${sessionId}/results`)
  // Påståendena efter testversion (docs/plan-personlighet-resultat-2026-12.md
  // avsnitt 4.2 och 4.3): v1-sessioner (test_version null) avslutas på v1,
  // allt nytt är grund-v2 i sessionens seedade ordning, med provets 20 först.
  // Gick läsningen inte är sessionen med största sannolikhet ny, alltså v2.
  const v1 = Boolean(sparade && sparade.testVersion === null)
  const items = v1 ? ITEMS_GRUND : ordningForSession(sessionId, sparade?.snabbtestToken ?? null)
  // Snabbtestet för inloggade (P6): de 20 första är snabbtestet, och efter
  // påstående 20 visas delresultatet. Inte för den som redan sett snabbtestet
  // före kontot (sessionen bär provets token och börjar på 21).
  const delresultatEfter = !v1 && !sparade?.snabbtestToken ? SNABBTEST_ANTAL : undefined
  return (
    <TestSessionView
      sessionId={sessionId}
      testType="personlighet-grund"
      items={items}
      resultsBasePath={BAS}
      sparade={sparade}
      delresultatEfter={delresultatEfter}
    />
  )
}
