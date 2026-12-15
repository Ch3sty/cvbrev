/**
 * Resultatets topp (skissen A4, A5, C1, E3): väggen med testets namn,
 * rubriken ur de som sticker ut och jämförelseraden, färgkortet direkt under
 * rubriken (mittemellan: bara en liten rad), och de tre där du skiljer dig
 * mest. På desktop står färgkortet till höger om rubriken.
 *
 * Serverkomponent. Dela-knappen i färgkortet öppnar delningsdialogen med
 * färg och djur förvalt (P6).
 */

import type { ReactNode } from 'react'
import Link from 'next/link'
import Fargkort from '../Fargkort'
import { DelaFargKnapp } from '../delning/DelaKnappar'
import { DragIkon, IkonX } from './Bilder'
import { COPY, FARG_ID, TESTER_HREF } from './resultat-copy'
import type { ResultatVyData } from './vy'

/**
 * `topprad` satt (även null): profilen i appens ram. Rummets topprad står
 * överst och krysset ut ur sessionsramen ritas inte. Utelämnad: sessionsramen.
 */
export function Vagg({ vy, topprad }: { vy: ResultatVyData; topprad?: ReactNode }) {
  const T = COPY.topp
  const farg = vy.farg
  const iRam = topprad !== undefined
  return (
    <div className="pers-res-vagg">
      <div className="pers-res-inre">
        {iRam ? topprad : null}
        <div className={iRam ? 'pers-vagg-topp pers-vagg-topp-ram' : 'pers-vagg-topp'}>
          <div className="min-w-0">
            <p className="pers-vagg-namn">{vy.titel}</p>
            <p className="pers-vagg-under">{vy.under}</p>
          </div>
          {iRam ? null : (
            <Link href={TESTER_HREF} className="pers-stang" aria-label={COPY.stang} data-kryss="">
              <IkonX />
            </Link>
          )}
        </div>
        <div className="pers-topp-grid">
          <div className="min-w-0" role="status">
            <p className="pers-vagg-ey">{T.eyebrow}</p>
            <h1 className="pers-vagg-h1" data-resultat-rubrik="">
              {vy.rubrik}
            </h1>
            <p className="pers-vagg-text">{T.text}</p>
          </div>
          {farg.nyckel !== 'mittemellan' ? (
            <div className="pers-topp-farg pers-topp-farg-desk">
              <Fargkort farg={farg.nyckel} ey={T.fargEy} stor andas hoger={vy.delning ? <DelaFargKnapp delning={vy.delning} /> : undefined} />
              {farg.byttRad ? <p className="pers-farg-bytt pers-farg-bytt-vagg">{farg.byttRad}</p> : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

/** Golvets första del: färgkortet på telefon och de tre. */
export function ToppGolv({ vy }: { vy: ResultatVyData }) {
  const T = COPY.topp
  const farg = vy.farg
  return (
    <>
      {farg.nyckel === 'mittemellan' ? (
        <div className="pers-fargrad">
          <span className="pers-prick4" aria-hidden="true">
            <i style={{ background: 'var(--pers-gron)' }} />
            <i style={{ background: 'var(--pers-gul)' }} />
            <i style={{ background: 'var(--pers-bla)' }} />
            <i style={{ background: 'var(--pers-rod)' }} />
          </span>
          <span>
            {T.fargEy}: <b>{T.mittemellanRad}</b>
          </span>
          <a className="pers-fr-mer" href={`#${FARG_ID}`}>
            {T.mittemellanMer}
          </a>
        </div>
      ) : (
        <div className="pers-topp-farg-mob">
          <Fargkort farg={farg.nyckel} ey={T.fargEy} andas hoger={vy.delning ? <DelaFargKnapp delning={vy.delning} /> : undefined} />
          {farg.byttRad ? <p className="pers-farg-bytt">{farg.byttRad}</p> : null}
        </div>
      )}
    </>
  )
}

export function Tre({ vy }: { vy: ResultatVyData }) {
  const R = COPY.tre
  const tre = vy.tre
  return (
    <section className="pers-kort pers-kort-lyft" aria-labelledby="pers-tre-ey" data-tre="">
      <p className="pers-kort-ey" id="pers-tre-ey">
        {R.ey}
      </p>
      {tre.length ? (
        <>
          <ul className="pers-tre">
            {tre.map((t) => (
              <li key={t.faktor} className="pers-utstick">
                <span className="pers-utstick-ikon">
                  <DragIkon faktor={t.faktor} />
                </span>
                <div>
                  <b>{t.ord}</b>
                  <span>
                    {t.kort}
                    <span className="pers-niva5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <i key={i} className={i < t.steg ? 'pa' : undefined} />
                      ))}
                    </span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="pers-liten">{tre.length === 3 ? R.liten : R.litenFarre(tre.length)}</p>
        </>
      ) : (
        <p className="pers-text">{R.ingen}</p>
      )}
    </section>
  )
}
