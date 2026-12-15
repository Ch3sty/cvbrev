/**
 * När resultatet inte går att visa: sessionen finns inte, är inte hennes
 * eller är inte avslutad. Samma ram som resultatet, en rad och vägen
 * tillbaka till testets startskärm.
 */

import Link from 'next/link'
import { IkonX } from './Bilder'
import { COPY, TESTER_HREF } from './resultat-copy'

export const SAKNAS = 'Resultatet går inte att visa. Testet är kanske inte avslutat än.'

export default function ResultatSaknas({ titel, hubHref }: { titel: string; hubHref: string }) {
  return (
    <div className="pers-res fixed inset-0 z-50 flex h-dvh flex-col bg-golv font-sess-text" data-sessionsram="resultat" data-resultatskarm="personlighet">
      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="pers-res-vagg">
          <div className="pers-res-inre">
            <div className="pers-vagg-topp">
              <p className="pers-vagg-namn">{titel}</p>
              <Link href={TESTER_HREF} className="pers-stang" aria-label={COPY.stang}>
                <IkonX />
              </Link>
            </div>
          </div>
        </div>
        <div className="pers-res-golv">
          <div className="pers-res-inre pers-res-stack">
            <div className="pers-golv-forst pers-kort pers-kort-lyft">
              <p className="pers-text">{SAKNAS}</p>
              <Link href={hubHref} className="pers-lank">
                Tillbaka
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
