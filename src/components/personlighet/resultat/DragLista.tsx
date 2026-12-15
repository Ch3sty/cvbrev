/**
 * Dina fem personlighetsdrag (skissen C1, A5): namnet med undertext, läget i
 * ord, mätaren med punkt, band och den grå kurvan, polerna, och raden om
 * nära gräns där den gäller (högst två, bara efter 50). Ett tryck på ett
 * personlighetsdrag fäller ut vad det betyder i jobbet (C2). Utfällningen är
 * <details>, så inget skript behövs och inget flyttar sig vid laddning.
 */

import Matare from '../Matare'
import { IkonLins, IkonNed } from './Bilder'
import DragOppnat from './DragOppnat'
import { COPY, PREMIUMKORT_ID } from './resultat-copy'
import type { ResultatVyData } from './vy'

export default function DragLista({ vy }: { vy: ResultatVyData }) {
  const D = COPY.drag
  return (
    <section className="pers-kort" aria-labelledby="pers-drag-ey" data-draglista="">
      <p className="pers-kort-ey" id="pers-drag-ey">
        {D.ey}
      </p>
      <p className="pers-liten pers-liten-upp">{D.liten}</p>
      <ul className="pers-draglista">
        {vy.drag.map((d) => (
          <li key={d.faktor} className="pers-drag" data-drag={d.faktor}>
            <details className="pers-drag-det">
              <summary className="pers-drag-sum">
                <span className="pers-drag-topp">
                  <span className="pers-drag-namn">
                    {d.namn}
                    <small>{d.undertext}</small>
                  </span>
                  <span className="pers-drag-hoger">
                    {d.stickerUt ? <span className="pers-chip">{D.stickerUt}</span> : null}
                    <IkonNed className="pers-drag-pil" />
                  </span>
                </span>
                <span className="pers-drag-niva">{d.nivaOrd}</span>
                <Matare z={d.z} band={vy.band} etikett={D.matare(d.namn)} />
                <span className="pers-poler">
                  <span>{d.polord.mindre}</span>
                  <span>{d.polord.mer}</span>
                </span>
              </summary>
              <DragOppnat d={d} />
            </details>
            {d.nara ? (
              <a className="pers-sakrare" href={`#${PREMIUMKORT_ID}`} data-nara-grans="">
                <IkonLins />
                <span>{D.nara}</span>
              </a>
            ) : null}
            {d.avgjort ? <p className="pers-avgjort">{d.avgjort}</p> : null}
          </li>
        ))}
      </ul>
      <div className="pers-tecken">
        <span>
          <svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true">
            <rect x="1" y="2" width="24" height="8" rx="4" fill="var(--pers-spann)" />
            <circle cx="13" cy="6" r="5" fill="#E07A2F" stroke="var(--papper)" strokeWidth="2" />
          </svg>
          {D.tecken.orange}
        </span>
        <span>
          <svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true">
            <path d="M1 11 C8 11 9 1 13 1 C17 1 18 11 25 11 Z" fill="var(--pers-kurva)" />
          </svg>
          {D.tecken.gratt}
        </span>
      </div>
    </section>
  )
}
