/**
 * Om testet (skissen C4 hopfällt, C5 utfällt). Det enda stället i
 * resultatet där Big Five nämns. Jämförelsetexten väljs ur resultatets
 * normversion (jamforelse.ts), så att den är sann för just det här
 * resultatet.
 */

import { IkonInfo, IkonNed } from './Bilder'
import { COPY } from './resultat-copy'
import type { ResultatVyData } from './vy'

export default function OmTestet({ vy }: { vy: ResultatVyData }) {
  const O = COPY.omTestet
  return (
    <section className="pers-kort" aria-labelledby="pers-om-ey" data-om-testet="">
      <p className="pers-kort-ey" id="pers-om-ey">
        {O.ey}
      </p>
      <div className="pers-om-rad">
        <IkonInfo />
        <span>{O.rad}</span>
      </div>
      <details className="pers-om-det">
        <summary className="pers-las-mer">
          <span className="pers-las-stangd">{O.lasMer}</span>
          <span className="pers-las-oppen">{O.visaMindre}</span>
          <IkonNed />
        </summary>
        <ul className="pers-om-lista">
          <li>{O.modellen}</li>
          <li data-jamforelse="">{vy.omTestet.jamforelse}</li>
          <li>{O.egen}</li>
          <li>{O.haller}</li>
        </ul>
      </details>
    </section>
  )
}
