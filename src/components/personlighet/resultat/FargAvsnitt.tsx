/**
 * Avsnittet Din färg efter de fem personlighetsdragen (skissen E1 till E4):
 * färgkortet med djuret, beskrivningen, I jobbet och baksidan som ljus och
 * skugga, planet med punkten, raden om nära gräns (E2), förklaringen om vad
 * färgen och djuret är och inte är, de tre andra personlighetsdragen, och
 * hur de fyra färgerna fungerar.
 *
 * Ordregeln gäller: färgen säger aldrig noggrann, strukturerad eller
 * pålitlig. De tre andra personlighetsdragen står alltid under färgen.
 */

import Djur from '../Djur'
import { FARGER } from '@/lib/personlighet/innehall'
import type { Farg } from '@/lib/personlighet/typer'
import { IkonInfo, IkonLins, LjusSkuggaBild, TsVag, harBildparFarg } from './Bilder'
import { Fargplan } from './Diagram'
import { COPY, FARG_ID, PREMIUMKORT_ID } from './resultat-copy'
import type { ResultatVyData } from './vy'

const FYRA: Farg[] = ['gron', 'gul', 'bla', 'rod']

export default function FargAvsnitt({ vy }: { vy: ResultatVyData }) {
  const F = COPY.farg
  const f = vy.farg
  const bild = harBildparFarg(f.nyckel)
  return (
    <section className="pers-farg-avsnitt" id={FARG_ID} aria-labelledby="pers-farg-h" data-farg-avsnitt={f.nyckel}>
      <p className="pers-lagre">{F.lagre}</p>
      <h2 className="pers-avsnitt" id="pers-farg-h">
        {F.avsnitt}
      </h2>
      <div className="pers-farg-grid">
        <div className="pers-fargkort" data-farg={f.nyckel}>
          <div className="pers-fk-topp">
            <div className="min-w-0">
              <p className="pers-fk-ey">{F.ey}</p>
              <p className="pers-fk-h">{f.rubrik}</p>
              <p className="pers-fk-typ">{f.typnamn}</p>
              <span className="pers-fk-djur">
                <small>{F.dittDjur}</small>
                {f.djur}
              </span>
              {f.typ === 'tva' && f.inslag ? (
                <p className="pers-fk-inslag" data-inslag={f.inslag}>
                  <span aria-hidden="true" />
                  {F.medInslag(F.gemenNamn[f.inslag])}
                </p>
              ) : null}
            </div>
            <Djur farg={f.nyckel} storlek={112} className="pers-andas" />
          </div>
          <p className="pers-fk-text">{f.beskrivning}</p>
          <div className="pers-tvasidor">
            <div className={`pers-ts pers-ts-ljus pers-ts-papper ${bild ? '' : 'pers-ts-utan'}`.trim()}>
              <div>
                <span className="pers-ts-ey pers-ts-ey-farg">
                  <i />
                  {F.iJobbet}
                </span>
                <p>{f.iJobbet}</p>
              </div>
              <LjusSkuggaBild farg={f.nyckel} sida={0} />
            </div>
            <div className={`pers-ts pers-ts-skugga ${bild ? '' : 'pers-ts-utan'}`.trim()}>
              <TsVag />
              <div>
                <span className="pers-ts-ey">
                  <i />
                  {F.baksidan}
                </span>
                <p>{f.baksidan}</p>
              </div>
              <LjusSkuggaBild farg={f.nyckel} sida={1} />
            </div>
          </div>
        </div>
        <div className="pers-farg-kol">
          <div className="pers-kort">
            <Fargplan zE={f.zE} zA={f.zA} band={f.band} />
            {f.naraRad ? <p className="pers-liten">{f.naraRad}</p> : null}
            {f.naraFordjupat ? (
              <a className="pers-sakrare" href={`#${PREMIUMKORT_ID}`} data-nara-farg="">
                <IkonLins />
                <span>{F.naraFordjupat}</span>
              </a>
            ) : null}
          </div>
          <div className="pers-kort">
            <div className="pers-arlig">
              <IkonInfo />
              <span>{F.arlig}</span>
            </div>
            <p className="pers-kort-ey">{F.visarInte}</p>
            <ul className="pers-ovriga">
              {f.ovriga.map((o) => (
                <li key={o.namn}>
                  <b>{o.namn}</b>
                  <span>{o.kort}</span>
                </li>
              ))}
            </ul>
            {f.avslut ? <p className="pers-liten">{f.avslut}</p> : null}
          </div>
        </div>
      </div>
      <div className="pers-kort">
        <p className="pers-kort-ey">{F.alla.ey}</p>
        <h3 className="pers-kort-h">{F.alla.rubrik}</h3>
        <p className="pers-text">{F.alla.text}</p>
        <div className="pers-fyrfarg">
          {FYRA.map((k) => (
            <div key={k} className={`pers-ff ${f.nyckel === k ? 'pers-ff-ar' : ''}`.trim()} data-farg={k}>
              <Djur farg={k} storlek={56} />
              <b>
                {FARGER[k].namn}
                <br />
                {FARGER[k].typnamn}
              </b>
              <em>{FARGER[k].djurObestamd}</em>
              <span>{FARGER[k].kort}</span>
            </div>
          ))}
        </div>
        <p className="pers-liten">{F.alla.axlar}</p>
        <p className="pers-kort-ey pers-kort-ey-mitt">{F.alla.braEy}</p>
        <ul className="pers-lista">
          {F.alla.bra.map((t) => (
            <li key={t}>
              <IkonInfo />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="pers-lagre">{F.harnast}</p>
    </section>
  )
}
