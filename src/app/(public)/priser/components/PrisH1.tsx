/**
 * Prissidans h1 i ordinarie läge (släpp 2, SEO-villkor 2 och 3).
 *
 * Textinnehållet är exakt paketMedPris(SALD_PLAN), "Jobbcoach Premium, 149 kr
 * i månaden", med mellanrummet efter kommat och utan <br>. Priset
 * (pr-h1-pris) flyttar ned som en enhet, och under 360 px står bara "149 kr"
 * utan radbrytning (pr-h1-belopp), så att rubriken aldrig klipps i en smal
 * skärm (priser.css). Testet i __tests__/PrisH1.test.tsx vaktar texten.
 */

import { PLAN_BY_KEY, SALD_PLAN, paketNamn, prisPeriod } from '@/lib/plans/plans'

export default function PrisH1() {
  const pris = prisPeriod(SALD_PLAN)
  const belopp = `${PLAN_BY_KEY[SALD_PLAN].amount} kr`
  // "149 kr i månaden" börjar alltid med beloppet; resten är " i månaden".
  const rest = pris.startsWith(belopp) ? pris.slice(belopp.length) : null
  return (
    <>
      {`${paketNamn(SALD_PLAN)}, `}
      <span className="pr-h1-pris">
        {rest === null ? (
          pris
        ) : (
          <>
            <span className="pr-h1-belopp">{belopp}</span>
            {rest}
          </>
        )}
      </span>
    </>
  )
}
