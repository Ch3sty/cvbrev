/**
 * Raderade konton (beslut-mejl-och-radering 2c punkt 8). Aldrig rad för rad,
 * aldrig korstabeller, fördelningen först vid fem raderade konton.
 */

import Kort from '@/components/rum/Kort'
import { KortRubrik } from '@/components/admin/kunder/delar'
import { MATSTART, nollSedan, tal, tidKort } from '@/lib/admin/tomt'
import { AVSLUT_MINSTA_ANTAL, type Andel, type AvslutSammanstallning } from './avslut'

function Fordelning({ rubrik, rader, av }: { rubrik: string; rader: Andel[]; av: number }) {
  return (
    <div className="min-w-0">
      <h3 className="text-sm font-semibold text-ink-1">{rubrik}</h3>
      <ul className="mt-2.5 flex flex-col gap-2.5">
        {rader.map((r) => {
          const andel = av > 0 ? Math.round((r.antal / av) * 100) : 0
          return (
            <li key={r.etikett}>
              <span className="flex items-baseline justify-between gap-3 text-sm leading-5">
                <span className="min-w-0 text-ink-2">{r.etikett}</span>
                <span className="font-semibold text-ink-1">{tal(r.antal)}</span>
              </span>
              <span aria-hidden="true" className="mt-1 block h-2 overflow-hidden rounded-full bg-papper-2">
                <span className="block h-full rounded-full bg-rum" style={{ width: `${andel}%` }} />
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function RaderadeKonton({ avslut }: { avslut: AvslutSammanstallning }) {
  return (
    <Kort className="lg:p-7">
      <KortRubrik>Raderade konton</KortRubrik>
      {avslut.antal === 0 ? (
        <p className="mt-2 text-sm text-ink-2">{`${nollSedan('raderade konton', MATSTART.avslut)}.`}</p>
      ) : (
        <p className="mt-2 text-sm text-ink-2">
          <span className="mr-1.5 font-display text-tal-tre text-ink-1">{tal(avslut.antal)}</span>
          {`sedan ${tidKort(MATSTART.avslut)}`}
        </p>
      )}
      {avslut.antal > 0 && avslut.antal < AVSLUT_MINSTA_ANTAL ? (
        <p className="mt-3 text-sm text-ink-2">
          Fördelningen visas när fem konton har raderats, så att ingen enskild rad går att känna igen.
        </p>
      ) : null}
      {avslut.antal >= AVSLUT_MINSTA_ANTAL ? (
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Fordelning rubrik="Per kvartal" rader={avslut.perKvartal} av={avslut.antal} />
          <Fordelning rubrik="Anledning" rader={avslut.anledning} av={avslut.antal} />
          <Fordelning rubrik="Kontots ålder" rader={avslut.alder} av={avslut.antal} />
          <Fordelning rubrik="Premium" rader={avslut.premium} av={avslut.antal} />
          <Fordelning rubrik="Senast aktiv" rader={avslut.senastAktiv} av={avslut.antal} />
          <Fordelning rubrik="Användning" rader={avslut.anvandning} av={avslut.antal} />
        </div>
      ) : null}
    </Kort>
  )
}
