// Personlighetstestets resultat (docs/plan-personlighet-resultat-2026-12.md
// P3). Serverrenderat ur det frysta resultatet: inga klientanrop före första
// innehåll, och inget låst innehåll i HTML eller RSC-datan för den som
// saknar Premium. Gamla resultat fryses vid första visningen (P1).

import ResultatVy from '@/components/personlighet/resultat/ResultatVy'
import ResultatSaknas from '@/components/personlighet/resultat/ResultatSaknas'
import { lasResultatSida } from '@/lib/personlighet/resultat-sida.server'

export default async function PersonlighetResultatSida({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params
  const vy = await lasResultatSida(sessionId, 'personlighet-avancerad')
  if (!vy) return <ResultatSaknas titel="Personlighetstest Fördjupat" hubHref="/dashboard/tester/personlighet-avancerad" />
  return <ResultatVy vy={vy} />
}
