/**
 * Så svarade du (skissen C3): hur ofta du höll med, de starkaste svaren och
 * om svaren hänger ihop, i ord och lägen, aldrig "6 av 10". Slår
 * normfiltret till erbjuds en ny omgång.
 */

import Link from 'next/link'
import { COPY } from './resultat-copy'
import type { ResultatVyData } from './vy'

/** Linjen under De starkaste svaren: punktens läge i fem steg, inga tal. */
const YTTER_X: Record<ResultatVyData['svarsstil']['ytter'], number> = {
  mycketMerSallan: 40,
  nagotMerSallan: 90,
  somDeFlesta: 150,
  nagotOftare: 190,
  mycketOftare: 250,
}

export default function SaSvaradeDu({ vy }: { vy: ResultatVyData }) {
  const S = COPY.svarsstil
  const s = vy.svarsstil
  const positiv = (n: string) => (n === 'somDeFlesta' || n === 'ja' ? 'pers-chip-positiv' : 'pers-chip-ton')
  return (
    <section className="pers-kort" aria-labelledby="pers-stil-rubrik" data-svarsstil="">
      <p className="pers-kort-ey">{S.ey}</p>
      <h2 className="pers-kort-h" id="pers-stil-rubrik">
        {S.rubrik}
      </h2>
      <p className="pers-text">{S.text}</p>
      <div className="pers-stil">
        <div className="pers-stil-rad">
          <span className="pers-s-namn">{S.holl}</span>
          <span className={positiv(s.holl)}>{S.chip[s.holl]}</span>
          <span className="pers-s-text">{S.hollText[s.holl]}</span>
        </div>
        <div className="pers-stil-rad">
          <span className="pers-s-namn">{S.ytter}</span>
          <span className={positiv(s.ytter)}>{S.chip[s.ytter]}</span>
          <span className="pers-s-text pers-s-text-grid">
            <svg viewBox="0 0 300 22" role="img" aria-label={`${S.ytter}: ${S.chip[s.ytter].toLowerCase()}`}>
              <rect x="0" y="7" width="300" height="8" rx="4" fill="var(--papper-2)" />
              <rect x="60" y="7" width="110" height="8" rx="4" fill="var(--pers-kurva)" />
              <circle cx={YTTER_X[s.ytter]} cy="11" r="7" fill="#E07A2F" stroke="var(--papper)" strokeWidth="2.5" />
            </svg>
            {S.ytterText[s.ytter]}
          </span>
        </div>
        <div className="pers-stil-rad">
          <span className="pers-s-namn">{S.konsekvens}</span>
          <span className={positiv(s.konsekvens)}>{S.konsekvensChip[s.konsekvens]}</span>
          <span className="pers-s-text">{S.konsekvensText[s.konsekvens]}</span>
        </div>
      </div>
      {!s.normOk ? (
        <div className="pers-ruta">
          {S.nyOmgang}{' '}
          <Link href={vy.hubHref} className="pers-lank">
            {S.nyOmgangKnapp}
          </Link>
        </div>
      ) : null}
    </section>
  )
}
