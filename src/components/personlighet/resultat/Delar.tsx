/**
 * Personlighetsdraget i sex delar (skissen D1 och D2, bara Premium efter
 * 120): tre lägen per del, ingen siffra. Stabilitetens delar med de vända
 * namnen, där höger alltid är den lugna sidan. En del som drar åt andra
 * hållet (det som skiljer dig) är orange. Det första personlighetsdraget
 * står öppet, de andra fälls ut.
 *
 * Grundstämning och de andra känsliga delarna visas bara här, för personen
 * själv.
 */

import Matare from '../Matare'
import { BAND } from '@/lib/personlighet/band'
import { IkonNed } from './Bilder'
import { COPY } from './resultat-copy'
import type { VyDelarDrag } from './vy'

const LAGE_INDEX = { mindre: 0, somDeFlesta: 1, mer: 2 } as const

function DelLista({ d }: { d: VyDelarDrag }) {
  const L = COPY.delar
  return (
    <>
      <div className="pers-tre-niva-etik" aria-hidden="true">
        <span />
        <span>
          {L.lagen.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </span>
      </div>
      <ul className="pers-delf">
        {d.delar.map((del) => (
          <li key={del.del} data-del={del.del}>
            <span className="pers-df-namn">
              {del.namn}
              <small>{del.undertext}</small>
            </span>
            <span className="pers-tre-niva" role="img" aria-label={`${del.namn}: ${L.lagen[LAGE_INDEX[del.niva]].toLowerCase()}`}>
              {[0, 1, 2].map((i) => (
                <i key={i} className={i === LAGE_INDEX[del.niva] ? (del.mot ? 'pa mot' : 'pa') : undefined} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

function DragHuvud({ d }: { d: VyDelarDrag }) {
  return (
    <div className="pers-drag">
      <span className="pers-drag-namn">
        {d.namn}
        <small>{d.undertext}</small>
      </span>
      <span className="pers-drag-niva">{d.nivaOrd}</span>
      <Matare z={d.z} band={BAND.fordjupat} etikett={COPY.drag.matare(d.namn)} />
      <span className="pers-poler">
        <span>{d.polord.mindre}</span>
        <span>{d.polord.mer}</span>
      </span>
    </div>
  )
}

export default function Delar({ delar }: { delar: VyDelarDrag[] }) {
  const L = COPY.delar
  const [forsta, ...andra] = delar
  if (!forsta) return null
  return (
    <>
      <section className="pers-kort pers-kort-lyft" aria-labelledby="pers-delar-ey" data-delar={forsta.faktor}>
        <DragHuvud d={forsta} />
        <p className="pers-kort-ey" id="pers-delar-ey">
          {L.ey}
        </p>
        <p className="pers-liten pers-liten-upp">{forsta.faktor === 'stability' ? L.stabilitet : L.liten}</p>
        <DelLista d={forsta} />
      </section>
      {andra.length ? (
        <section className="pers-kort" aria-labelledby="pers-delar-andra">
          <p className="pers-kort-ey" id="pers-delar-andra">
            {L.andra}
          </p>
          <ul className="pers-ovriga-det">
            {andra.map((d) => (
              <li key={d.faktor} data-delar={d.faktor}>
                <details>
                  <summary>
                    <b>{d.namn}</b>
                    <span>
                      {L.seDelarna}
                      <IkonNed className="pers-visa-pil" />
                    </span>
                  </summary>
                  <div className="pers-ovriga-inne">
                    <DragHuvud d={d} />
                    {d.faktor === 'stability' ? <p className="pers-liten">{L.stabilitet}</p> : null}
                    <DelLista d={d} />
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
