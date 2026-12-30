/** Sidorna där nya konton började. En prick är ett konto, fylld när det blev kund. Server component. */

import Link from 'next/link'
import LyftKort from '@/components/rum/LyftKort'
import { Prick } from '../pren/Markeringar'
import { kontonText } from './KallStaplar'
import type { KallData, Rad } from './kallor'

const VISA = 6
const MAX_PRICKAR = 100

function SidRad({ s }: { s: Rad }) {
  const visade = Math.min(s.konton, MAX_PRICKAR)
  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-1 py-2">
      <Link
        href={s.nyckel}
        target="_blank"
        className="flex min-h-11 min-w-0 flex-1 items-center font-display text-base font-bold leading-6 text-ink-1 underline-offset-4 hover:underline lg:w-[210px] lg:flex-none lg:text-[17px]"
      >
        {s.namn}
        <span className="sr-only">, {kontonText(s.konton)}, öppnas i ny flik</span>
      </Link>
      <div aria-hidden="true" className="order-last flex w-full flex-wrap gap-[3px] lg:order-none lg:w-auto lg:flex-1">
        {Array.from({ length: visade }, (_, i) => (
          <span key={i} className={`h-3.5 w-3.5 rounded-full ${i < s.kunder ? 'bg-koppar' : 'border-2 border-rum opacity-60'}`} />
        ))}
        {s.konton > visade ? <span className="text-xs text-ink-2">och {s.konton - visade} till</span> : null}
      </div>
      <p className="flex shrink-0 items-baseline justify-end gap-2 lg:w-[120px]">
        <span className={`font-display text-[22px] font-extrabold leading-7 lg:text-[26px] ${s.kunder ? 'text-koppar-ink' : 'text-ink-3'}`}>{s.kunder}</span>
        <span className="text-sm text-ink-2">betalande</span>
      </p>
    </li>
  )
}

export default function SidorKort({ data }: { data: KallData }) {
  const resten = data.sidor.slice(VISA)
  return (
    <LyftKort label="Sidorna som ger betalande användare" utanOverlapp className="lg:-mt-[30px] lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
        <h2 className="font-display text-[22px] font-extrabold leading-[27px] tracking-[-.02em] text-ink-1 lg:text-[28px] lg:leading-[34px]">
          Sidorna som ger betalande användare
        </h2>
        <div className="flex gap-4 text-ink-2">
          <Prick hel farg="var(--koppar)">Började betala</Prick>
          <Prick hel={false} farg="var(--rum)">Gratiskonto</Prick>
        </div>
      </div>
      {data.sidor.length ? (
        <ul className="divide-y divide-kant">
          {data.sidor.slice(0, VISA).map((s) => (
            <SidRad key={s.nyckel} s={s} />
          ))}
        </ul>
      ) : (
        <p className="py-3 text-[15px] text-ink-2">Inget nytt konto i perioden har en känd första sida.</p>
      )}
      {resten.length ? (
        <details className="border-t border-kant">
          <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-ink-1 underline decoration-kant-stark underline-offset-4">
            Visa {resten.length} sidor till
          </summary>
          <ul className="divide-y divide-kant">
            {resten.map((s) => (
              <SidRad key={s.nyckel} s={s} />
            ))}
          </ul>
        </details>
      ) : null}
      {data.utanSida ? (
        <p className="border-t border-kant pt-3 text-meta text-ink-3">
          {kontonText(data.utanSida)} saknar uppgift om första sida.
        </p>
      ) : null}
    </LyftKort>
  )
}
