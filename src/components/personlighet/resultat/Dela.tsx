/**
 * Dela ditt resultat (skissen C6). Knappen öppnar P6:s delningsdialog och
 * kortet visas först när dialogen finns (DELNING_FINNS). Fram till dess
 * ritas inget, så att ingen knapp leder ingenstans.
 */

import { IkonDela } from './Bilder'
import { COPY } from './resultat-copy'

/** Sätts av P6 när delningsdialogen och rutten finns. */
export const DELNING_FINNS = false

export default function Dela() {
  if (!DELNING_FINNS) return null
  const D = COPY.dela
  return (
    <section className="pers-kort" aria-labelledby="pers-dela-ey" data-dela="">
      <p className="pers-kort-ey" id="pers-dela-ey">
        {D.ey}
      </p>
      <p className="pers-text">{D.text}</p>
      <button type="button" className="pers-knapp-vit" data-dela-knapp="">
        <IkonDela storlek={18} />
        {D.knapp}
      </button>
    </section>
  )
}
