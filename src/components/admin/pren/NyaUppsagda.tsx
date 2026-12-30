/** Nya och uppsagda per månad. En prick är en kund. Server component. */

import Kort from '@/components/rum/Kort'
import { kortDag, manadNamn } from './kalender'
import { Prick } from './Markeringar'
import type { ManadRad } from './skal'

/** Fler än så per månad ritas som staplar i stället. */
const MAX_PRICKAR = 12
const HOJD = 240

function Stapel({ n, max, hel }: { n: number; max: number; hel: boolean }) {
  const prickar = max <= MAX_PRICKAR
  return (
    <div className="flex w-4 flex-col items-center justify-end">
      <span className="mb-1 text-xs font-semibold text-ink-2" aria-hidden="true">
        {n}
      </span>
      {prickar ? (
        <div className="flex flex-col gap-1" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => (
            <span key={i} className={`h-3.5 w-3.5 rounded-full ${hel ? 'bg-rum' : 'border-[2.5px] border-koppar'}`} />
          ))}
        </div>
      ) : (
        <span
          aria-hidden="true"
          style={{ height: Math.max(n ? 3 : 0, (n / max) * (HOJD - 20)) }}
          className={`w-3.5 rounded ${hel ? 'bg-rum' : 'border-[2.5px] border-koppar'}`}
        />
      )}
    </div>
  )
}

export default function NyaUppsagda({ manader }: { manader: ManadRad[] }) {
  const max = Math.max(0, ...manader.flatMap((m) => [m.nya, m.uppsagda]))
  const ofullstandig = manader.find((m) => m.fran)
  return (
    <Kort label="Nya och uppsagda" className="lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-kort-t text-ink-1">Nya och uppsagda</h2>
        <div className="flex gap-4 text-ink-2">
          <Prick hel farg="var(--rum)">Ny betalande</Prick>
          <Prick hel={false} farg="var(--koppar)">Uppsagd</Prick>
        </div>
      </div>
      {manader.length ? (
        <ul className="mt-6 flex items-end justify-between gap-1" style={{ minHeight: HOJD }}>
          {manader.map((m) => (
            <li key={m.manad} className="flex flex-col items-center">
              <div className="flex items-end gap-1 sm:gap-2">
                <Stapel n={m.nya} max={max} hel />
                <Stapel n={m.uppsagda} max={max} hel={false} />
              </div>
              <span className="mt-2 text-[13px] text-ink-2">
                <span aria-hidden="true">{manadNamn(`${m.manad}-01`).slice(0, 3)}</span>
                <span className="sr-only">
                  {manadNamn(`${m.manad}-01`)}: {m.nya} nya, {m.uppsagda} uppsagda
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-[15px] text-ink-2">Inga dagssiffror har samlats in än.</p>
      )}
      {ofullstandig?.fran ? <p className="mt-3 text-meta text-ink-3">Siffrorna börjar {kortDag(ofullstandig.fran)}.</p> : null}
    </Kort>
  )
}
