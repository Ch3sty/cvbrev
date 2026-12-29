/**
 * Gårdagens fyra tal och vägen från besök till köp. Server components.
 */

import AdminIkonen, { type IkonNamn } from '@/components/admin/ny/Ikoner'
import Kort from '@/components/rum/Kort'
import { trattBana, trattHojder, type GarTal, type TrattVecka } from '@/app/api/admin/oversikt/vy'

const antal = (n: number | null) => (n === null ? 'Saknas' : n.toLocaleString('sv-SE'))

/** Ett tal för gårdagen, med samma veckodag veckan före uppe till höger. */
export function TalKort({
  ikon,
  tal,
  etikett,
  laddar,
}: {
  ikon: IkonNamn
  tal: GarTal
  etikett: string
  laddar?: boolean
}) {
  return (
    <Kort as="div" className="flex min-h-[132px] flex-col justify-between gap-3 lg:min-h-[176px] lg:!p-[22px]">
      <div className="flex items-start justify-between gap-2">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[14px] bg-ton text-ton-ink lg:h-12 lg:w-12">
          <AdminIkonen namn={ikon} size={26} />
        </span>
        <span className="pt-1 text-[13px] text-ink-2 lg:pt-3">{tal.da === null || laddar ? '' : `${antal(tal.da)} då`}</span>
      </div>
      <div aria-busy={laddar || undefined}>
        {laddar ? (
          <span className="block h-9 w-14 rounded-lg bg-papper-2 lg:h-11" />
        ) : (
          <p
            className={`font-display font-extrabold leading-none tracking-[-.02em] text-ink-1 ${
              tal.nu === null ? 'text-2xl' : 'text-4xl lg:text-[44px]'
            }`}
          >
            {antal(tal.nu)}
          </p>
        )}
        <p className="mt-1.5 text-[15px] leading-5 text-ink-2">{etikett}</p>
      </div>
    </Kort>
  )
}

export function TrattKort({ tratt }: { tratt: TrattVecka }) {
  const hojder = trattHojder(tratt.steg.map((s) => s.nu))
  const beskrivning = tratt.steg.map((s) => `${antal(s.nu)} ${s.etikett}`).join(', ')
  return (
    <Kort label="Från besök till köp" className="lg:!p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-kort-t text-ink-1">Från besök till köp</h2>
        <p className="text-sm text-ink-2">
          Vecka {tratt.vecka} jämfört med vecka {tratt.foreVecka}
        </p>
      </div>

      <ul className="mt-4 flex flex-col gap-4 lg:flex-row lg:gap-0">
        {tratt.steg.map((s, i) => (
          <li key={s.nyckel} className="lg:flex-1">
            <div className="flex items-baseline gap-2 lg:block">
              <p
                className={`font-display text-[28px] font-extrabold leading-none tracking-[-.02em] lg:text-4xl ${
                  s.nyckel === 'kop' && s.nu ? 'text-koppar-ink' : 'text-ink-1'
                }`}
              >
                {antal(s.nu)}
              </p>
              <p className="text-[15px] font-semibold text-ink-1 lg:mt-1.5">{s.etikett}</p>
              <p className="ml-auto text-[13px] text-ink-2 lg:ml-0 lg:mt-0.5">
                {s.fore === null ? 'veckan före saknas' : `${antal(s.fore)} veckan före`}
              </p>
            </div>
            <span
              aria-hidden="true"
              className={`mt-2 block h-2.5 rounded-full lg:hidden ${s.nyckel === 'kop' ? 'bg-koppar' : 'bg-ton-ink'}`}
              style={{ width: `${Math.round((hojder[i] / Math.max(...hojder)) * 100)}%` }}
            />
          </li>
        ))}
      </ul>

      <svg
        viewBox="0 0 1060 150"
        preserveAspectRatio="none"
        role="img"
        aria-label={`Vecka ${tratt.vecka}: ${beskrivning}`}
        className="mt-5 hidden h-[150px] w-full lg:block"
      >
        <defs>
          <linearGradient id="tratt-yta">
            <stop offset="0" style={{ stopColor: 'var(--ton-ink)' }} />
            <stop offset=".55" style={{ stopColor: 'var(--vagg-svag)' }} />
            <stop offset="1" style={{ stopColor: 'var(--koppar)' }} />
          </linearGradient>
        </defs>
        <path d={trattBana(hojder, 1060, 75)} fill="url(#tratt-yta)" />
      </svg>

      <p className="mt-4 text-[13px] text-ink-2">Köpsteget underskattas, eftersom alla besök inte går att mäta.</p>
    </Kort>
  )
}
