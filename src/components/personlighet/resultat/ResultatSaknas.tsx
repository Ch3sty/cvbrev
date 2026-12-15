/**
 * När resultatet inte går att visa: sessionen finns inte, är inte hennes
 * eller är inte avslutad. Samma ram som resultatet, en rad och vägen
 * tillbaka till testets startskärm. `inline` som ResultatVy: i appens ram
 * med rummets topprad och utan krysset.
 */

import type { ReactNode } from 'react'
import Link from 'next/link'
import { IkonX } from './Bilder'
import { COPY, TESTER_HREF } from './resultat-copy'

export const SAKNAS = 'Resultatet går inte att visa. Testet är kanske inte avslutat än.'

export default function ResultatSaknas({
  titel,
  hubHref,
  inline = false,
  topprad,
}: {
  titel: string
  hubHref: string
  inline?: boolean
  topprad?: ReactNode
}) {
  const Yta = inline ? 'div' : 'main'
  return (
    <div
      className={`pers-res flex flex-col bg-golv font-sess-text ${inline ? 'flex-1' : 'fixed inset-0 z-50 h-dvh'}`}
      data-sessionsram="resultat"
      data-resultatskarm="personlighet"
      data-personlighet-ram={inline ? 'sida' : 'session'}
    >
      <Yta className={inline ? 'flex-1' : 'min-h-0 flex-1 overflow-y-auto'}>
        <div className="pers-res-vagg">
          <div className="pers-res-inre">
            {inline ? topprad : null}
            <div className={inline ? 'pers-vagg-topp pers-vagg-topp-ram' : 'pers-vagg-topp'}>
              <p className="pers-vagg-namn">{titel}</p>
              {inline ? null : (
                <Link href={TESTER_HREF} className="pers-stang" aria-label={COPY.stang}>
                  <IkonX />
                </Link>
              )}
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
      </Yta>
    </div>
  )
}
