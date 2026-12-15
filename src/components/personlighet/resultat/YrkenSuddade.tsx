/**
 * Efter de sex (skissen C4b): tre yrkesområden till med namnen synliga och
 * bedömningen suddad i neutral grå, raden om alla yrkesområden hos
 * Arbetsförmedlingen och knappen till Premiumkortet (surface
 * personlighet_resultat_jobb). Utfallet skickas aldrig.
 */

import { IkonKarta } from './Bilder'
import { PrisYta, TillKortet } from './Matning'
import { COPY } from './resultat-copy'

export default function YrkenSuddade({ namn, antal, matas }: { namn: string[]; antal: number; matas: boolean }) {
  const J = COPY.jobb
  if (!namn.length) return null
  return (
    <PrisYta plats="personlighet_resultat_jobb" aktiv={matas} className="pers-forts">
      <ul className="pers-fh-jobb" aria-label={J.suddAria}>
        {namn.map((n) => (
          <li key={n}>
            {n}
            <i aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="pers-text-ink">{J.sudd(antal)}</p>
      <TillKortet plats="personlighet_resultat_jobb" aktiv={matas} text={J.suddKnapp} ikon={<IkonKarta />} />
    </PrisYta>
  )
}
