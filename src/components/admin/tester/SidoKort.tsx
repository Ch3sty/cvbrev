/** Prov på gång och hur många frågor som har en mätt svårighetsgrad. Server components. */

import Link from 'next/link'
import Kort from '@/components/rum/Kort'
import { MIN_KONTON, MIN_SVAR } from '@/lib/kalibrering/flaggor'
import { kortDag, visaNamn } from '../pren/kalender'
import { storBokstav, talOrd } from '../pren/ord'
import type { Prov } from './berakning'

export function ProvKort({ prov }: { prov: { alla: Prov[]; snart: number } | null }) {
  return (
    <Kort label="Prov på gång" className="lg:p-6">
      <h2 className="text-kort-t text-ink-1">Prov på gång</h2>
      {!prov ? (
        <p className="mt-2 text-[15px] text-ink-2">Provdatumen gick inte att läsa. Ladda om sidan om en stund.</p>
      ) : prov.alla.length === 0 ? (
        <p className="mt-2 text-[15px] text-ink-2">Ingen har satt ett kommande provdatum.</p>
      ) : (
        <>
          <p className="mt-1.5 flex items-center gap-3.5">
            <span className="font-display text-[52px] font-extrabold leading-[58px] tracking-[-.03em] text-ink-1">{prov.alla.length}</span>
            <span className="text-[15px] text-ink-2">har satt ett provdatum</span>
          </p>
          <p className="text-[15px] text-ink-2">
            {prov.snart === 0 ? 'Inget av proven är inom 14 dagar.' : `${prov.snart === 1 ? 'Ett' : storBokstav(talOrd(prov.snart))} av proven är inom 14 dagar.`}
          </p>
          <details className="mt-2">
            <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-ink-1 underline decoration-kant-stark underline-offset-4">Se vilka</summary>
            <ul className="max-h-72 divide-y divide-kant overflow-y-auto">
              {prov.alla.map((p) => (
                <li key={p.id}>
                  <Link href={`/admin/anvandare/${p.id}`} className="flex min-h-11 items-center justify-between gap-3 text-sm">
                    <span className="min-w-0 truncate font-semibold text-ink-1">{visaNamn(p)}</span>
                    <span className="shrink-0 text-ink-2">{kortDag(p.provdatum)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </>
      )}
    </Kort>
  )
}

/** klara är null medan svaren räknas eller när de inte gick att läsa. text säger vilket. */
export function SvarighetKort({ klara, totalt, text }: { klara: number | null; totalt?: number; text?: string }) {
  return (
    <Kort label="Svårighetsgrad" className="min-h-[170px] flex-1 lg:p-6">
      <h2 className="text-kort-t text-ink-1">Svårighetsgrad</h2>
      {klara === null ? (
        <p className="mt-2 text-[15px] text-ink-2" role="status">
          {text}
        </p>
      ) : (
        <>
          <p className="mt-1.5 font-display text-[30px] font-extrabold leading-9 tracking-[-.02em] text-ink-1">
            {klara.toLocaleString('sv-SE')} av {(totalt ?? 0).toLocaleString('sv-SE')}
          </p>
          <p className="mt-1 text-[15px] leading-[22px] text-ink-2">
            frågor har nog med svar för att visa sin svårighetsgrad. Det krävs {MIN_SVAR} svar från {MIN_KONTON} konton.
          </p>
        </>
      )}
    </Kort>
  )
}
