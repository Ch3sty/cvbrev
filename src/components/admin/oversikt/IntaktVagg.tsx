/**
 * Översiktens huvudtal: löpande intäkt, meningen om vad som är uppsagt,
 * perioden och kurvan. Samma komponent medan Stripe svarar och efteråt, med
 * samma mått, så att ingenting flyttar sig när beloppen kommer.
 *
 * Server component.
 */

import MrrDiagram from '@/app/admin/MrrDiagram'
import PeriodVal, { type PeriodAlternativ } from '@/components/admin/ny/PeriodVal'
import { kurvSerie, uppsagtText } from '@/app/api/admin/oversikt/vy'
import type { Prognos } from '@/app/api/admin/oversikt/vyData'
import type { DagligaMetrik } from '@/lib/admin/collect'

export interface IntaktVaggProps {
  rader: DagligaMetrik[]
  idag: string
  dagar: number
  perioder: readonly PeriodAlternativ[]
  /** Uppsagda kunder enligt kundregistret, med dagen då den sista slutar. */
  uppsagda: { antal: number; sista: string | null }
  /** undefined medan Stripe svarar, null när Stripe inte svarade. */
  prognos: Prognos | null | undefined
}

export default function IntaktVagg({ rader, idag, dagar, perioder, uppsagda, prognos }: IntaktVaggProps) {
  const senaste = rader.find((r) => r.mrr_ore !== null && r.mrr_ore !== undefined)
  const nuKr = prognos?.totaltKr ?? (senaste ? Math.round(Number(senaste.mrr_ore) / 100) : null)
  const steg = prognos?.steg ?? []
  const sista = steg.length ? steg[steg.length - 1].dag : uppsagda.sista
  const text =
    prognos === undefined ? null : uppsagtText(prognos?.antal ?? uppsagda.antal, prognos?.kvarKr ?? null, sista)

  return (
    <div className="flex flex-col gap-5 pb-4 pt-3 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
      <div className="flex flex-col lg:w-[300px] lg:shrink-0">
        <p className="text-sm font-medium text-vagg-mjuk">Löpande intäkt per månad</p>
        <h1 className="mt-2 whitespace-nowrap font-display text-[52px] font-extrabold leading-none tracking-[-.025em] text-vagg-ink lg:text-[68px]">
          {nuKr === null ? 'Saknas' : `${nuKr.toLocaleString('sv-SE')} kr`}
        </h1>
        <div className="mt-3 min-h-[48px] text-base leading-6 text-vagg-ink lg:min-h-[72px]" aria-busy={text === null}>
          {text === null ? (
            <>
              <span className="sr-only">Hämtar vad som är uppsagt</span>
              <span className="skelett-vagg mt-1 block h-4 w-full max-w-[280px]" />
              <span className="skelett-vagg mt-2 block h-4 w-2/3 max-w-[200px]" />
            </>
          ) : (
            text
          )}
        </div>
        <div className="mt-4">
          <PeriodVal val={perioder} />
        </div>
      </div>
      <MrrDiagram
        className="min-w-0 flex-1"
        serie={kurvSerie(rader, idag, dagar, nuKr)}
        steg={steg}
        horisont={sista}
      />
    </div>
  )
}
