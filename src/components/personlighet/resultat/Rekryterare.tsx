/**
 * Det här säger din personlighet i ett rekryteringstest (skissen C2, andra
 * kortet): jämförelsen förklarad utan facktermer, en rad per
 * personlighetsdrag som sticker ut ("kan", aldrig "kommer"), raden om de
 * som ligger som de flesta och rutan Inför ett riktigt test.
 */

import { DragIkon } from './Bilder'
import { JamforFigur } from './Diagram'
import { COPY } from './resultat-copy'
import type { ResultatVyData } from './vy'

export default function Rekryterare({ vy }: { vy: ResultatVyData }) {
  const R = COPY.rekryterare
  return (
    <section className="pers-kort" aria-labelledby="pers-rek-rubrik" data-rekryterare="">
      <p className="pers-kort-ey">{R.ey}</p>
      <h2 className="pers-kort-h" id="pers-rek-rubrik">
        {R.rubrik}
      </h2>
      <JamforFigur />
      <p className="pers-text">{R.text}</p>
      {vy.rekryterare.rader.length ? (
        <ul className="pers-lista">
          {vy.rekryterare.rader.map((r) => (
            <li key={r.faktor}>
              <DragIkon faktor={r.faktor} storlek={20} />
              <span>
                <b>{r.namn}.</b> {r.text}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {vy.rekryterare.somDeFlesta ? <p className="pers-liten">{vy.rekryterare.somDeFlesta}</p> : null}
      <div className="pers-ruta">
        <b>{R.inforEy}</b>
        {R.infor}
      </div>
    </section>
  )
}
