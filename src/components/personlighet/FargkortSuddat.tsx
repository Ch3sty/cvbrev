/**
 * Det suddade färgkortet i snabbtestet (skissen B1 och B2, beslut: färg och
 * djur är framräknade men dolda före kontot).
 *
 * Kortet vet aldrig vilken färg personen har. Tonerna bakom är alla fyra
 * färgerna, och siluetten är alla fyra djuren så suddiga att inget går att
 * känna igen. Samma bild för alla, så att varken bilden eller datan
 * avslöjar något (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.6
 * punkt 4).
 */

import Djur from './Djur'

export interface FargkortSuddatProps {
  ey: string
  klar: string
  /** Stora varianten i förhandsvisningen (B2), utan hänglås. */
  stor?: boolean
}

export default function FargkortSuddat({ ey, klar, stor = false }: FargkortSuddatProps) {
  return (
    <div className={`pers-fargdold ${stor ? 'pers-fargdold-stor' : ''}`.trim()} data-fargkort-suddat="">
      <span className="pers-fd-bild" aria-hidden="true">
        <Djur farg="mittemellan" storlek={stor ? 84 : 64} className="pers-silhuett" />
      </span>
      <div className="min-w-0">
        <p className="pers-fd-ey">{ey}</p>
        <p className="pers-fd-klar">{klar}</p>
        <div className="pers-fd-sudd" aria-hidden="true">
          <i style={{ width: stor ? 58 : 64 }} />
          <i style={{ width: stor ? 96 : 84 }} />
        </div>
      </div>
      {stor ? null : (
        <span className="pers-fd-las" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <rect x="5" y="11" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      )}
    </div>
  )
}
