/**
 * Ett personlighetsdrag öppnat (skissen C2): I jobbet som en scen, styrkan
 * och baksidan som samma personlighetsdrag i ljus och skugga, och raden om
 * den andra sidan. Bildparet står där skissen har ritat det.
 */

import { LjusSkuggaBild, ScenMote, TsVag, harBildparDrag } from './Bilder'
import { COPY } from './resultat-copy'
import type { VyDrag } from './vy'

export default function DragOppnat({ d }: { d: VyDrag }) {
  const D = COPY.drag
  const bild = harBildparDrag(d.faktor)
  return (
    <div className="pers-drag-oppnat">
      <div className="pers-scen">
        <ScenMote />
        <div>
          <span className="pers-sc-ey">{D.iJobbet}</span>
          <p>{d.iJobbet}</p>
        </div>
      </div>
      <div className="pers-tvasidor">
        <div className={`pers-ts pers-ts-ljus ${bild ? '' : 'pers-ts-utan'}`.trim()}>
          <div>
            <span className="pers-ts-ey">
              <i />
              {D.styrkan}
            </span>
            <p>{d.styrkan}</p>
          </div>
          <LjusSkuggaBild drag={d.faktor} sida={0} />
        </div>
        <div className={`pers-ts pers-ts-skugga ${bild ? '' : 'pers-ts-utan'}`.trim()}>
          <TsVag />
          <div>
            <span className="pers-ts-ey">
              <i />
              {D.baksidan}
            </span>
            <p>{d.baksidan}</p>
          </div>
          <LjusSkuggaBild drag={d.faktor} sida={1} />
        </div>
      </div>
      {d.andraSidan ? <p className="pers-liten">{d.andraSidan}</p> : null}
    </div>
  )
}
