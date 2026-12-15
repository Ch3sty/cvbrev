/**
 * Färgkortet (skissen B3 och C1, .fargtopp): djuret, färgen med typnamnet
 * och djuret i bestämd form. Bara med konto. Märket och djuret följer
 * huvudfärgen; mittemellan har alla fyra djuren och inget femte.
 *
 * Texterna kommer ur innehållet (innehall-farg-och-delar.md), aldrig
 * skrivna här. Ordregeln gäller: färgen säger aldrig noggrann, strukturerad
 * eller pålitlig.
 */

import { FARGER, MITTEMELLAN } from '@/lib/personlighet/innehall'
import type { Farg } from '@/lib/personlighet/typer'
import Djur from './Djur'

export interface FargkortProps {
  farg: Farg | 'mittemellan'
  /** Eyebrow, till exempel "Din färg, troligen". */
  ey: string
  /** Stora varianten i resultatets topp. */
  stor?: boolean
  /** Andas långsamt (B3). Stängs av med prefers-reduced-motion i css. */
  andas?: boolean
  /** Plats till höger, till exempel Dela-knappen (P3, P6). */
  hoger?: React.ReactNode
  /** Etiketten före djuret. Delningssidan (G4) säger "Mitt djur". */
  djurEtikett?: string
}

export default function Fargkort({ farg, ey, stor = false, andas = false, hoger, djurEtikett = 'Ditt djur' }: FargkortProps) {
  const text = farg === 'mittemellan' ? null : FARGER[farg]
  const rubrik = text ? `${text.namn}, ${text.typnamn}` : MITTEMELLAN.namn
  const djur = text ? text.djur : MITTEMELLAN.djur
  return (
    <div className={`pers-fargtopp ${stor ? 'pers-fargtopp-stor' : ''} ${hoger ? 'pers-fargtopp-hoger' : ''}`.trim()} data-farg={farg} data-fargkort="">
      <Djur farg={farg} storlek={stor ? 96 : 76} className={andas ? 'pers-andas' : undefined} />
      <div className="min-w-0">
        <p className="pers-ft-ey">{ey}</p>
        <p className="pers-ft-farg">{rubrik}</p>
        <p className="pers-ft-djur">
          {djurEtikett}: <b>{djur}</b>
        </p>
      </div>
      {hoger ?? null}
    </div>
  )
}
