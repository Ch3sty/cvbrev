/**
 * Vägen till varje köp, från källan till köpet. Server component.
 *
 * Beloppet och platsen kommer ur Stripe och strömmas in i egna gränser med
 * reserverad höjd, så att raden aldrig hoppar.
 */

import { Suspense } from 'react'
import Link from 'next/link'
import Kort from '@/components/rum/Kort'
import KundAvatar from '@/components/admin/ny/KundAvatar'
import { KNAPP_SEKUNDAR, KNAPP_SEKUNDAR_LAG } from '@/components/shell/knappar'
import { datumSmal } from '@/app/api/admin/oversikt/vy'
import { svenskDag } from '@/app/api/admin/oversikt/sedanIgar'
import { platsText, type KopUppgift, type Vag, type VagSteg } from '@/lib/admin/resan/resan'
import type { Person } from '@/lib/admin/resan/hamta.server'

export type Uppgifter = Promise<Record<string, KopUppgift> | null>

/** På mobil visas så här många innan alla fälls ut. Stegen står under varandra där. */
const MOBIL = 2

async function Belopp({ id, uppgifter }: { id: string; uppgifter: Uppgifter }) {
  const u = (await uppgifter)?.[id]
  return (
    <>
      {u?.kr ? `, ${u.kr.toLocaleString('sv-SE')} kr` : ''}
      {u?.koptForut ? <span className="block">Har köpt förut</span> : null}
    </>
  )
}

async function Plats({ id, uppgifter }: { id: string; uppgifter: Uppgifter }) {
  const alla = await uppgifter
  return <>{alla ? platsText(alla[id]?.plats ?? null) : 'Stripe svarade inte'}</>
}

function Steg({ steg }: { steg: VagSteg }) {
  return (
    <li className="flex min-w-0 items-start gap-2.5">
      <span
        aria-hidden="true"
        className={`mt-px inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${steg.saknas ? 'border border-dashed border-kant-stark' : 'bg-ton'}`}
      >
        {steg.saknas ? null : <span className="h-2.5 w-2.5 rounded-full bg-ton-ink" />}
      </span>
      <span className="min-w-0">
        <span className={`block font-display text-[15px] font-bold leading-5 ${steg.saknas ? 'text-ink-2' : 'text-ink-1'}`}>{steg.titel}</span>
        <span className="block hyphens-auto break-words text-[13px] leading-[18px] text-ink-2">{steg.text}</span>
      </span>
    </li>
  )
}

function VagRad({ vag, person, uppgifter, dold }: { vag: Vag; person: Person | undefined; uppgifter: Uppgifter; dold: boolean }) {
  return (
    <li className={`flex-col gap-4 border-t border-kant py-[18px] lg:flex-row lg:gap-5 ${dold ? 'hidden sm:flex' : 'flex'}`}>
      <Link href={`/admin/anvandare/${vag.id}`} className="group flex shrink-0 items-start gap-3 lg:w-[170px]">
        <KundAvatar id={vag.id} namn={person?.namn} epost={person?.epost} />
        <span className="min-w-0">
          <span className="block truncate font-display text-base font-bold leading-[22px] text-ink-1 group-hover:underline group-hover:underline-offset-4">
            {person?.visas ?? 'Namnet saknas'}
          </span>
          <span className="block min-h-[18px] text-[13px] leading-[18px] text-ink-2">
            {datumSmal(svenskDag(vag.kopt))}
            <Suspense fallback={null}>
              <Belopp id={vag.id} uppgifter={uppgifter} />
            </Suspense>
          </span>
        </span>
      </Link>
      <ol className="grid min-w-0 flex-1 gap-3 sm:grid-cols-3 min-[1400px]:grid-cols-[repeat(5,minmax(0,1fr))_minmax(0,1.35fr)]">
        {vag.steg.map((s, i) => (
          <Steg key={i} steg={s} />
        ))}
        <li className="flex min-w-0 items-start gap-2.5 min-[1400px]:col-start-6">
          <span aria-hidden="true" className="mt-px inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-koppar">
            <svg viewBox="0 0 28 28" width={28} height={28} fill="none" stroke="#1A1206" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M8.5 14.5l4 4 7-8" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block font-display text-[15px] font-bold leading-5 text-ink-1">Köpte</span>
            <span className="block text-[13px] leading-[18px] text-ink-2">{vag.efterKonto}</span>
            <span className="block min-h-[36px] hyphens-auto break-words text-[13px] leading-[18px] text-ink-2">
              <Suspense fallback={null}>
                <Plats id={vag.id} uppgifter={uppgifter} />
              </Suspense>
            </span>
          </span>
        </li>
      </ol>
    </li>
  )
}

export default function Vagar({
  vagar,
  totalt,
  alla,
  vaxla,
  personer,
  uppgifter,
}: {
  vagar: Vag[]
  totalt: number
  alla: boolean
  /** Länken som visar alla, eller bara de senaste. */
  vaxla: string
  personer: Record<string, Person>
  uppgifter: Uppgifter
}) {
  const knapp = alla ? 'Visa bara de senaste' : 'Visa alla köp'
  return (
    <Kort label="Vägen till varje köp" className="lg:!p-6">
      <div className="flex items-start justify-between gap-4 pb-4">
        <div>
          <h2 className="text-kort-t text-ink-1">Vägen till varje köp</h2>
          <p className="mt-1 text-[15px] leading-[22px] text-ink-2">
            Senaste köpet först. Den som har köpt flera gånger visas med sitt senaste köp.
          </p>
        </div>
        {alla || totalt > vagar.length ? (
          <Link href={vaxla} scroll={false} className={`${KNAPP_SEKUNDAR_LAG} shrink-0 !hidden sm:!inline-flex`}>
            {knapp}
          </Link>
        ) : null}
      </div>
      <ul>
        {vagar.map((v, i) => (
          <VagRad key={v.id} vag={v} person={personer[v.id]} uppgifter={uppgifter} dold={!alla && i >= MOBIL} />
        ))}
      </ul>
      {alla || totalt > MOBIL ? (
        <Link href={vaxla} scroll={false} className={`${KNAPP_SEKUNDAR} sm:!hidden`}>
          {knapp}
        </Link>
      ) : null}
    </Kort>
  )
}
