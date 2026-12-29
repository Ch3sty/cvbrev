'use client'

/**
 * De närmaste 30 dagarna som en rad, från lg. Ett tryck på en dag visar vilka
 * kunder det gäller, med länk till kundkortet. På mobil används VeckoLista.
 */

import Link from 'next/link'
import { useState } from 'react'
import { kortDag, visaNamn, type KalenderDag } from './kalender'
import { Fornyas, Slutar } from './Markeringar'

/** Fler än så skrivs som ett tal ovanför. */
const MAX_HOG = 3

export default function KalenderRad({ dagar }: { dagar: KalenderDag[] }) {
  const antal = (d: KalenderDag) => d.fornyas.length + d.slutar.length
  const forstaSlut = dagar.findIndex((d) => d.slutar.length > 0)
  const [vald, setVald] = useState<number>(forstaSlut >= 0 ? forstaSlut : dagar.findIndex((d) => antal(d) > 0))
  const v = vald >= 0 ? dagar[vald] : null
  const hogst = Math.min(MAX_HOG, Math.max(1, ...dagar.map(antal)))
  // Rutan hålls innanför kanterna i båda ändar.
  const flytt = vald < 4 ? '-12%' : vald > dagar.length - 5 ? '-88%' : '-50%'

  return (
    <div className="hidden lg:block">
      <div className="relative flex min-h-[92px] items-end" aria-live="polite">
        {v ? (
          <div
            className="relative rounded-xl bg-papper px-4 py-2.5 text-ink-1 shadow-lyft"
            style={{ left: `${((vald + 0.5) / dagar.length) * 100}%`, transform: `translateX(${flytt})` }}
          >
            <p className="text-xs font-medium text-ink-3">{kortDag(v.dag)}</p>
            <ul className="max-h-40 overflow-y-auto">
              {[...v.fornyas, ...v.slutar].map((k) => (
                <li key={k.id} className="whitespace-nowrap text-sm leading-6">
                  <Link href={`/admin/anvandare/${k.id}`} className="font-semibold underline decoration-kant-stark underline-offset-4">
                    {visaNamn(k)}
                  </Link>{' '}
                  {k.slutar ? 'slutar' : 'förnyas'}
                  <span className="text-ink-2">, {k.kr === null ? 'okänt pris' : `${k.kr} kr`}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="pb-3 text-sm text-vagg-mjuk">Ingen prenumeration förnyas eller slutar de närmaste 30 dagarna.</p>
        )}
      </div>
      <ol className="mt-3 grid" style={{ gridTemplateColumns: `repeat(${dagar.length}, minmax(0, 1fr))` }}>
        {dagar.map((d, i) => {
          const n = antal(d)
          const allt = [...d.slutar.map((k) => ({ k, s: true })), ...d.fornyas.map((k) => ({ k, s: false }))].slice(-MAX_HOG)
          const inre = (
            <>
              <span className="flex w-full flex-col items-center justify-end gap-1.5" style={{ height: hogst * 34 + 18 }}>
                {n > MAX_HOG ? <span className="text-xs font-semibold">+{n - MAX_HOG}</span> : null}
                {allt.map(({ k, s }) =>
                  s ? <Slutar key={k.id} className="h-7 w-full max-w-7 text-vagg-ink" /> : <Fornyas key={k.id} className="h-7 w-full max-w-7" />,
                )}
              </span>
              <span className={`mt-2 h-[3px] w-[72%] rounded-full ${n ? 'bg-vagg-ink' : 'bg-white/[.16]'}`} />
              <span className={`mt-2 text-[13px] leading-[18px] ${n ? 'font-semibold text-vagg-ink' : 'text-vagg-mjuk'}`}>{d.datum}</span>
              <span className="h-[18px] w-0 self-start whitespace-nowrap pl-[20%] text-[13px] leading-[18px] text-vagg-mjuk">{d.manad ?? ''}</span>
            </>
          )
          return (
            <li key={d.dag} className="min-w-0">
              {n ? (
                <button
                  type="button"
                  onClick={() => setVald(i)}
                  aria-pressed={i === vald}
                  aria-label={`${kortDag(d.dag)}: ${d.fornyas.length} förnyas, ${d.slutar.length} slutar`}
                  className={`flex w-full flex-col items-center rounded-lg pb-1 ${i === vald ? 'bg-white/[.1]' : 'hover:bg-white/[.06]'}`}
                >
                  {inre}
                </button>
              ) : (
                <div className="flex w-full flex-col items-center pb-1">{inre}</div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
