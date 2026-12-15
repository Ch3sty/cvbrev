/**
 * Jobb där din profil är en styrka (skissen C4): förklaringen av färgerna
 * före listan, ett chip per yrkesområde (En styrka här eller Ha ett svar redo
 * om hur du …, aldrig procent och aldrig "passar"), de första fyra synliga
 * och resten bakom "Visa alla". Efter 120 (Premium) alla yrkesområden med
 * källa och skälraden; annars de sex och de tre suddade (C4b).
 */

import { IkonNed } from './Bilder'
import YrkenSuddade from './YrkenSuddade'
import { COPY } from './resultat-copy'
import type { ResultatVyData, VyYrke } from './vy'

const FORST = 4

function Rad({ y }: { y: VyYrke }) {
  return (
    <li data-yrke={y.typ}>
      <span className="pers-k-namn">{y.namn}</span>
      <span className="pers-k-tung">{y.bruka}</span>
      <span className={y.typ === 'styrka' ? 'pers-chip-positiv' : 'pers-chip'}>{y.chip}</span>
      {y.skal ? <span className="pers-k-skal">{y.skal}</span> : null}
    </li>
  )
}

export default function Yrken({ vy }: { vy: ResultatVyData }) {
  const J = COPY.jobb
  const harPremium = vy.behorighet === 'premium'
  const lista = vy.yrken.lista
  const forst = lista.slice(0, FORST)
  const resten = lista.slice(FORST)
  return (
    <section className="pers-kort pers-kort-lyft" aria-labelledby="pers-jobb-rubrik" data-yrken="">
      <p className="pers-kort-ey">{J.ey}</p>
      <h2 className="pers-kort-h" id="pers-jobb-rubrik">
        {J.rubrik}
      </h2>
      <div className="pers-forklaring">
        <span>
          <i style={{ background: 'var(--positiv)' }} />
          {J.gront}
        </span>
        <span>
          <i style={{ background: 'var(--koppar)' }} />
          {J.orange}
        </span>
      </div>
      <ul className="pers-krav2">
        {forst.map((y) => (
          <Rad key={y.namn} y={y} />
        ))}
      </ul>
      {resten.length ? (
        <details className="pers-visa-alla">
          <summary className="pers-lank pers-visa-alla-sum">
            {J.visaAlla(lista.length)}
            <IkonNed className="pers-visa-pil" />
          </summary>
          <ul className="pers-krav2">
            {resten.map((y) => (
              <Rad key={y.namn} y={y} />
            ))}
          </ul>
        </details>
      ) : null}
      {harPremium ? null : <YrkenSuddade namn={vy.yrken.suddade} antal={vy.yrken.antalTotalt} matas={vy.premiumkort?.medPris ?? false} />}
      <p className="pers-liten">{harPremium ? J.fotPremium : J.fot}</p>
    </section>
  )
}
