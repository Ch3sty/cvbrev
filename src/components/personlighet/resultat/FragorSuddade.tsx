/**
 * Fler frågor ur din profil (skissen C3b): två av frågorna som en stapel
 * kort, bara de fyra första orden läsbara och resten grå linjer. Hela
 * frågetexten finns aldrig i webbläsaren; servern skickar bara början och
 * antalet ord. Knappen leder till Premiumkortet (surface
 * personlighet_resultat_fragor).
 */

import { PrisYta, TillKortet } from './Matning'
import { COPY } from './resultat-copy'
import type { VyLastFraga } from './vy'

function Glimt({ f }: { f: VyLastFraga }) {
  const rest = Math.max(30, Math.min(100, (f.antalOrd - 4) * 9))
  return (
    <div className="pers-glimt" aria-hidden="true">
      <span className="pers-glimt-forsta">
        <span>{`”${f.borjan}`}</span>
        <i />
      </span>
      <i style={{ width: `${rest}%` }} />
    </div>
  )
}

export default function FragorSuddade({ lasta, matas }: { lasta: VyLastFraga[]; matas: boolean }) {
  const F = COPY.fragor
  if (!lasta.length) return null
  const [a, b] = lasta
  return (
    <PrisYta plats="personlighet_resultat_fragor" aktiv={matas} className="pers-mer-fragor">
      <span className="pers-mf-ey">{F.merEy}</span>
      <h3 className="pers-mf-h">{F.merRubrik}</h3>
      <div className="pers-stapel" role="img" aria-label={F.merAria}>
        <div className="pers-sk pers-sk-bak" aria-hidden="true" />
        <div className="pers-sk pers-sk-mitt">
          <span className="pers-sk-chip">{a.varfor}</span>
          <Glimt f={a} />
        </div>
        {b ? (
          <div className="pers-sk pers-sk-fram">
            <span className="pers-sk-chip">{b.varfor}</span>
            <Glimt f={b} />
          </div>
        ) : null}
      </div>
      <p className="pers-text-ink">{F.merText}</p>
      <TillKortet plats="personlighet_resultat_fragor" aktiv={matas} text={F.merKnapp} />
      <p className="pers-liten">{F.merFot}</p>
    </PrisYta>
  )
}
