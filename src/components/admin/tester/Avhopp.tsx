/** Påbörjade, slutförda och avbrutna tester per typ. Server component. */

import Kort from '@/components/rum/Kort'
import { Prick } from '../pren/Markeringar'
import type { TypRad } from './berakning'

export default function Avhopp({ typer, pagaende }: { typer: TypRad[]; pagaende: number }) {
  const max = Math.max(1, ...typer.map((t) => t.paborjade))
  return (
    <Kort label="Var folk hoppar av" className="lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-kort-t text-ink-1">Var folk hoppar av</h2>
        <div className="flex gap-4 text-ink-2">
          <Prick hel farg="var(--rum)">Slutförda</Prick>
          <Prick hel farg="var(--koppar)">Avbrutna</Prick>
        </div>
      </div>
      {typer.length ? (
        <ul className="mt-4 flex flex-col gap-3.5">
          {typer.map((t) => {
            const avbrutna = t.paborjade - t.slutforda
            return (
              <li key={t.namn} className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="w-[100px] text-[15px] font-semibold text-ink-1">{t.namn}</span>
                <span className="ml-auto text-sm text-ink-2 lg:order-last lg:ml-0 lg:w-[150px] lg:text-right">
                  {t.slutforda} av {t.paborjade} slutförda
                </span>
                <div aria-hidden="true" className="w-full lg:w-auto lg:flex-1">
                  <div className="flex h-[18px] gap-[3px]" style={{ width: `${Math.max(4, (t.paborjade / max) * 100)}%` }}>
                    {t.slutforda ? <span className="min-w-[3px] rounded-[5px] bg-rum" style={{ flexGrow: t.slutforda }} /> : null}
                    {avbrutna ? <span className="min-w-[4px] rounded bg-koppar" style={{ flexGrow: avbrutna }} /> : null}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-3 text-[15px] text-ink-2">Inga tester i perioden.</p>
      )}
      {pagaende ? (
        <p className="mt-4 text-meta text-ink-3">
          {pagaende === 1
            ? 'Ett test som startade det senaste dygnet är inte klart än. Det räknas inte som avbrutet.'
            : `${pagaende} tester som startade det senaste dygnet är inte klara än. De räknas inte som avbrutna.`}
        </p>
      ) : null}
    </Kort>
  )
}
