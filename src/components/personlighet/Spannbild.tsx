/**
 * Bandet efter 20 och efter 50 påståenden (skissen .spannbild, B2, H4 och
 * H6): samma punkt, två band. Visar att fler svar ger ett säkrare svar,
 * utan ett enda tal om personen.
 */

import { BAND } from '@/lib/personlighet/band'
import Matare from './Matare'

export interface SpannbildProps {
  /** Punkten: det personlighetsdrag som sticker ut mest. */
  z: number
  /** Etiketten under 20, "Nu". */
  nu: string
  /** Etiketten under 50, "Med konto" eller "Efter detta". */
  efter: string
  /** På väggens mörka kort. */
  glas?: boolean
}

export default function Spannbild({ z, nu, efter, glas = false }: SpannbildProps) {
  return (
    <div className={`pers-spannbild ${glas ? 'pers-spannbild-glas' : ''}`.trim()} data-spannbild="">
      <div className="pers-sb-rad">
        <span className="pers-sb-tal">
          <b>20</b>
          <small>{nu}</small>
        </span>
        <Matare z={z} band={BAND.prov} etikett="Bandet efter 20 påståenden" />
      </div>
      <div className="pers-sb-rad pers-sb-nu">
        <span className="pers-sb-tal">
          <b>50</b>
          <small>{efter}</small>
        </span>
        <Matare z={z} band={BAND.grund} etikett="Bandet efter 50 påståenden" />
      </div>
    </div>
  )
}
