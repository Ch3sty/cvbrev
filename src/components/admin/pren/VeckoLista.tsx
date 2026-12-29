/** Kalendern på mobil: en lista per vecka. Server component. */

import Link from 'next/link'
import { kortDag, perVecka, visaNamn, type KalenderDag } from './kalender'
import { Fornyas, Slutar } from './Markeringar'

export default function VeckoLista({ dagar }: { dagar: KalenderDag[] }) {
  const veckor = perVecka(dagar)
  if (!veckor.length) return <p className="text-sm text-ink-2">Ingen prenumeration förnyas eller slutar de närmaste 30 dagarna.</p>
  return (
    <div className="flex flex-col gap-5">
      {veckor.map((v) => (
        <section key={v.rubrik}>
          <h2 className="border-b border-kant pb-1.5 font-display text-base font-bold text-ink-1">{v.rubrik}</h2>
          <ul className="divide-y divide-kant">
            {v.rader.map(({ kund, dag }) => (
              <li key={kund.id}>
                <Link href={`/admin/anvandare/${kund.id}`} className="flex min-h-11 items-center gap-3 text-sm">
                  {kund.slutar ? <Slutar className="h-5 w-5 shrink-0 text-fel" /> : <Fornyas className="h-5 w-5 shrink-0" />}
                  <span className="min-w-0 flex-1 truncate font-semibold text-ink-1">{visaNamn(kund)}</span>
                  <span className="shrink-0 text-ink-2">
                    {kund.slutar ? 'Slutar' : 'Förnyas'} {kortDag(dag)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
