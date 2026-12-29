/**
 * Det lyfta kortet: vad de som är kvar och de som slutat gjorde efter köpet,
 * och kunderna som rubriken pekar ut. Server component.
 */

import Link from 'next/link'
import LyftKort from '@/components/rum/LyftKort'
import KundAvatar from '@/components/admin/ny/KundAvatar'
import { KNAPP_PRIMAR, KNAPP_SEKUNDAR } from '@/components/shell/knappar'
import { datumSmal } from '@/app/api/admin/oversikt/vy'
import { svenskDag } from '@/app/api/admin/oversikt/sedanIgar'
import {
  andraVeckanText,
  forbehall,
  jamforRubrik,
  jamforText,
  seDemText,
  type Andel,
  type JamforRad,
  type Jamforelse,
  type Slutade,
  type VeckaTester,
} from '@/lib/admin/resan/resan'
import type { Person } from '@/lib/admin/resan/hamta.server'

const PUNKT = 'absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full'

const del = (a: Andel) => (a.av ? a.antal / a.av : null)

function Hantel({ rad }: { rad: JamforRad }) {
  const k = del(rad.kvar)
  const s = del(rad.slutat)
  // Ligger punkterna på varandra växer ringen, så att båda syns.
  const lika = k !== null && s !== null && Math.abs(k - s) < 0.04
  return (
    <span aria-hidden="true" className="relative block h-[30px]">
      <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-kant" />
      <span className="absolute inset-x-3.5 inset-y-0">
        {k !== null && s !== null ? (
          <span
            className={`absolute top-1/2 h-1.5 -translate-y-1/2 ${k > s ? 'bg-koppar-ljus' : 'bg-kant-stark'}`}
            style={{ left: `${Math.min(k, s) * 100}%`, width: `${Math.abs(k - s) * 100}%` }}
          />
        ) : null}
        {s !== null ? (
          <span
            className={`${PUNKT} border-4 border-koppar bg-papper ${lika ? 'h-[30px] w-[30px]' : 'h-[22px] w-[22px]'}`}
            style={{ left: `${s * 100}%` }}
          />
        ) : null}
        {k !== null ? (
          <span className={`${PUNKT} bg-ton-ink ${lika ? 'h-4 w-4' : 'h-[22px] w-[22px]'}`} style={{ left: `${k * 100}%` }} />
        ) : null}
      </span>
    </span>
  )
}

const antalAv = (a: Andel, ord: string) => (a.av ? `${a.antal} av ${a.av} ${ord}` : `ingen ${ord}`)

/** Tester per vecka: två staplar per vecka, med talet ovanför. */
function Veckor({ veckor }: { veckor: VeckaTester[] }) {
  const tak = Math.max(1, ...veckor.flatMap((v) => [v.kvar.median ?? 0, v.slutat.median ?? 0]))
  const tal = (n: number) => n.toLocaleString('sv-SE')
  const text = andraVeckanText(veckor)
  return (
    <div className="mt-6 border-t border-kant pt-5">
      <h3 className="text-[17px] font-bold leading-6 text-ink-1">Tester per vecka efter köpet</h3>
      <p className="mt-1 text-sm leading-5 text-ink-2">
        {text ? `${text} ` : ''}Staplarna visar medianen, alltså kunden i mitten av varje grupp.
      </p>
      <ol className="mt-4 grid grid-cols-4 gap-2 lg:gap-6">
        {veckor.map((v) => (
          <li key={v.vecka} className="min-w-0">
            <div className="flex h-[132px] items-end justify-center gap-1.5 border-b border-kant-stark lg:gap-3">
              {(['kvar', 'slutat'] as const).map((g) => {
                const m = v[g].median
                return (
                  <span key={g} className="flex w-8 flex-col items-center gap-1 lg:w-14">
                    <span className="font-display text-base font-bold leading-5 text-ink-1">
                      <span className="sr-only">{g === 'kvar' ? 'Kvar: ' : 'Har slutat: '}</span>
                      {m === null ? <span className="text-[13px] font-normal text-ink-2">inga</span> : tal(m)}
                    </span>
                    {m !== null ? (
                      <span
                        aria-hidden="true"
                        className={`block w-full rounded-t-md ${g === 'kvar' ? 'bg-ton-ink' : 'border-2 border-b-0 border-koppar bg-papper'}`}
                        style={{ height: Math.max(3, Math.round((m / tak) * 100)) }}
                      />
                    ) : null}
                  </span>
                )
              })}
            </div>
            <p className="mt-2 text-center text-sm font-semibold leading-5 text-ink-1">Vecka {v.vecka}</p>
            <p className="text-center text-[13px] leading-[18px] text-ink-2">
              {v.kvar.av} kvar, <span className="whitespace-nowrap">{v.slutat.av} slutat</span>
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[13px] leading-[18px] text-ink-2">En kund räknas först när hela veckan har gått.</p>
    </div>
  )
}

function Kunden({ k, person }: { k: Slutade; person: Person | undefined }) {
  return (
    <li className="border-t border-kant">
      <Link href={`/admin/anvandare/${k.id}`} className="group flex min-h-[68px] items-center gap-3 py-3">
        <KundAvatar id={k.id} namn={person?.namn} epost={person?.epost} />
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-semibold text-ink-1 group-hover:underline group-hover:underline-offset-4">
            {person?.visas ?? 'Namnet saknas'}
          </span>
          <span className="block text-[13px] leading-[18px] text-ink-2">
            Köpte {datumSmal(svenskDag(k.kopt))},{' '}
            {k.uppsagd ? `sa upp ${datumSmal(k.uppsagd)}. ${k.skal}` : 'uppsägningsdagen saknas'}
          </span>
        </span>
      </Link>
    </li>
  )
}

export default function ForstaVeckan({
  j,
  oppen,
  oppna,
  stang,
  personer,
}: {
  j: Jamforelse
  oppen: boolean
  /** Länkarna som fäller ut och ihop listan. */
  oppna: string
  stang: string
  personer: Record<string, Person>
}) {
  const kunder = (n: number) => `${n} ${n === 1 ? 'kund' : 'kunder'}`
  const antal = j.pekar?.kunder.length ?? 0
  const rubrik = jamforRubrik(j)
  const noter = forbehall(j)
  return (
    <LyftKort label="Kvar och slutat efter köpet" className="lg:!p-7">
      <div className="lg:flex lg:items-start lg:justify-between lg:gap-6">
        <div>
          <h2 className="text-kort-t text-ink-1 lg:text-[28px] lg:leading-[34px]">{rubrik}</h2>
          <p className="mt-1 text-[15px] leading-[22px] text-ink-2">{jamforText(j)}</p>
        </div>
        {antal ? (
          <Link href={oppen ? stang : oppna} scroll={!oppen} className={`${oppen ? KNAPP_SEKUNDAR : KNAPP_PRIMAR} mt-4 shrink-0 lg:mt-0 lg:!w-auto`}>
            {oppen ? 'Dölj listan' : seDemText(antal)}
          </Link>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-2">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-4 w-4 rounded-full bg-ton-ink" />
          Kvar i dag, {kunder(j.kvar)}
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-4 w-4 rounded-full border-[3px] border-koppar bg-papper" />
          Har slutat, {kunder(j.slutat)}
        </span>
      </div>

      <ul className="mt-4 flex flex-col gap-4 lg:gap-2.5">
        {j.rader.map((r) => (
          <li key={r.nyckel} className="grid grid-cols-[1fr_auto] items-center gap-x-3 lg:grid-cols-[230px_1fr_230px] lg:gap-x-5">
            <span className="text-[15px] font-semibold leading-5 text-ink-1">
              {r.etikett}
              {r.not ? <span className="block text-[13px] font-normal leading-[18px] text-ink-2">{r.not}</span> : null}
            </span>
            <span className="text-right text-[13px] leading-[18px] text-ink-2 lg:order-last lg:text-[15px]">
              {antalAv(r.kvar, 'kvar')}, <span className="whitespace-nowrap">{antalAv(r.slutat, 'slutat')}</span>
            </span>
            <span className="col-span-2 lg:col-span-1">
              <Hantel rad={r} />
            </span>
          </li>
        ))}
      </ul>

      {noter.length ? <p className="mt-5 text-sm leading-5 text-ink-2">{noter.join(' ')}</p> : null}

      <Veckor veckor={j.veckor} />

      {oppen && j.pekar ? (
        <div id="kunderna" className="mt-6 scroll-mt-6">
          <h3 className="pb-3 text-[17px] font-bold text-ink-1">Kunderna i rubriken</h3>
          <ul className="grid lg:grid-cols-2 lg:gap-x-8">
            {j.pekar.kunder.map((k) => (
              <Kunden key={k.id} k={k} person={personer[k.id]} />
            ))}
          </ul>
        </div>
      ) : null}
    </LyftKort>
  )
}
