'use client'

/**
 * Rapporten som PDF (P5), bara Premium efter 120. Knappen hämtar filen från
 * /api/personlighet/rapport/[sessionId], som kontrollerar behörigheten igen.
 * report_downloaded mäts vid tryck, utan egenskaper om personen.
 */

import { capture } from '@/lib/analytics/events'
import { IkonPdf } from './Bilder'
import { COPY } from './resultat-copy'

export default function Rapport({ href }: { href: string }) {
  const R = COPY.rapport
  return (
    <section className="pers-kort" aria-labelledby="pers-rapport-ey" data-rapport="">
      <p className="pers-kort-ey" id="pers-rapport-ey">
        {R.ey}
      </p>
      <p>{R.text}</p>
      <a href={href} download className="pers-knapp-vit" data-rapport-pdf="" onClick={() => capture('report_downloaded', {})}>
        <IkonPdf />
        {R.knapp}
      </a>
    </section>
  )
}
