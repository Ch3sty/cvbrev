/**
 * Exempelrapporten (docs/plan-personlighet-resultat-2026-12.md P5, skissen
 * I3 till I5, beslut-premium avsnitt 4). Saras rapport, påhittad, ur samma
 * mall och motor som PDF:en efter Personlighetstest Fördjupat. Publik och
 * bläddringsbar, aldrig nedladdningsbar.
 *
 * noindex i metadata och som X-Robots-Tag (next.config.ts), inte i
 * sajtkartan. ?sida=n öppnar en viss sida, ?fran=<yta> bär ytan som
 * öppnade visningen till mätningen (report_example_opened).
 */

import type { Metadata } from 'next'
import Exempelrapport, { type ExempelKalla } from '@/components/personlighet/Exempelrapport'
import { saraRapportIndata } from '@/lib/personlighet/rapport/exempel'
import { EXEMPEL_YTOR, type ExempelYta } from '@/lib/personlighet/rapport/lankar'
import { RAPPORT_CSS, rapportFontFace, rapportSidorHtml } from '@/lib/personlighet/rapport/mall'

export const metadata: Metadata = {
  title: 'Exempel på personlighetsrapport',
  description: 'Bläddra i rapporten för Sara, en påhittad jobbsökare, efter Personlighetstest Fördjupat.',
  robots: { index: false, follow: true },
}

// Rapporten är densamma för alla: byggs en gång per serverinstans.
const EXEMPEL = rapportSidorHtml({ ...saraRapportIndata(), exempel: true })
const CSS = `${rapportFontFace()}\n${RAPPORT_CSS}`

export default async function ExempelrapportSida({ searchParams }: { searchParams: Promise<{ fran?: string; sida?: string }> }) {
  const { fran, sida } = await searchParams
  const kalla: ExempelKalla = EXEMPEL_YTOR.includes(fran as ExempelYta) ? (fran as ExempelYta) : 'direkt'
  const start = Number.parseInt(sida ?? '1', 10)
  return (
    <>
      <h1 className="sr-only">Exempel på personlighetsrapport. Sara är påhittad.</h1>
      <Exempelrapport sidor={EXEMPEL.html} css={CSS} kalla={kalla} start={Number.isFinite(start) ? start : 1} stangHref="/verktyg/personlighetstest#exempelrapport" />
    </>
  )
}
