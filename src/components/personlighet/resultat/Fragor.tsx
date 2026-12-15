/**
 * Frågor du sannolikt får på intervjun (skissen C3). Varje fråga: chippet
 * Varför, frågan och vad rekryteraren lyssnar efter. Efter 120 (Premium)
 * alla tio till tretton, med exemplet att ha redo och etiketten Det som
 * skiljer dig. Förberedelse, inte träning: inga fält att skriva i.
 */

import FragorSuddade from './FragorSuddade'
import { COPY } from './resultat-copy'
import type { ResultatVyData } from './vy'

export default function Fragor({ vy }: { vy: ResultatVyData }) {
  const F = COPY.fragor
  const premium = vy.behorighet === 'premium'
  return (
    <section className="pers-kort pers-kort-lyft" aria-labelledby="pers-fragor-rubrik" data-fragor="">
      <p className="pers-kort-ey">{F.ey}</p>
      <h2 className="pers-kort-h" id="pers-fragor-rubrik">
        {premium ? F.rubrik[120] : F.rubrik[50]}
      </h2>
      <p className="pers-text">{F.text}</p>
      {vy.fragor.oppna.map((f, i) => (
        <div key={i} className="pers-fraga" data-fraga="">
          {f.skiljer ? <span className="pers-fr-etikett">{F.skiljer}</span> : null}
          <span className="pers-chip-ton">{f.varfor}</span>
          <q>{f.text}</q>
          <div className="pers-lyssna">
            <b>{F.lyssnar}</b>
            {f.lyssnarEfter}
          </div>
          {f.exempelRedo ? (
            <div className="pers-lyssna">
              <b>{F.exempel}</b>
              {f.exempelRedo}
            </div>
          ) : null}
        </div>
      ))}
      {premium ? null : <FragorSuddade lasta={vy.fragor.lasta} matas={vy.premiumkort?.medPris ?? false} />}
    </section>
  )
}
