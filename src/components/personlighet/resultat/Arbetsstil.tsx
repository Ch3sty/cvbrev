/**
 * Din arbetsstil (skissen D3, bara Premium efter 120): arketypen, två
 * spektra och det som ger och tar energi, ur samma härledning som
 * /dashboard/arbetsstil (deriveCandidateOwnReport). Ingen övning, inga
 * STAR-fält. Energin är privat och delas aldrig.
 */

import { Batteri } from './Bilder'
import { COPY } from './resultat-copy'
import type { VyArbetsstil } from './vy'

export default function Arbetsstil({ stil }: { stil: VyArbetsstil }) {
  const A = COPY.arbetsstil
  return (
    <section className="pers-arbetsstil" aria-labelledby="pers-stil-h" data-arbetsstil="">
      <div className="pers-kort pers-kort-vagg">
        <p className="pers-kort-ey">{A.ey}</p>
        <h2 className="pers-arketyp" id="pers-stil-h">
          {stil.titel}
        </h2>
        <p>{stil.text}</p>
      </div>
      {stil.spektra.length ? (
        <div className="pers-kort">
          <p className="pers-kort-ey">{A.saJobbar}</p>
          {stil.spektra.map((s) => (
            <div key={s.vanster} className="pers-spektrum">
              <div className="pers-sp-skala" role="img" aria-label={`Mellan ${s.vanster.toLowerCase()} och ${s.hoger.toLowerCase()}`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <i key={i} className={i === s.band ? 'pa' : undefined} />
                ))}
              </div>
              <div className="pers-sp-poler">
                <span>{s.vanster}</span>
                <span>{s.hoger}</span>
              </div>
            </div>
          ))}
        </div>
      ) : null}
      {stil.energi.length ? (
        <div className="pers-kort">
          <p className="pers-kort-ey">{A.energiEy}</p>
          {stil.energi.map((t) => (
            <div key={t} className="pers-energi">
              <span className="pers-batteri">
                <Batteri />
              </span>
              <span>{t}</span>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  )
}
