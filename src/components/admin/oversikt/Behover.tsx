/**
 * De två lyfta korten på Översikt: det som behöver en åtgärd och kunderna
 * som slutar. Server components.
 */

import Link from 'next/link'
import LyftKort from '@/components/rum/LyftKort'
import AdminIkonen from '@/components/admin/ny/Ikoner'
import KundAvatar from '@/components/admin/ny/KundAvatar'
import { KNAPP_PRIMAR, LANK } from '@/components/shell/knappar'
import { dagarMellan, datumSmal, datumUt, slutarRubrik, type BehoverRad } from '@/app/api/admin/oversikt/vy'
import type { SlutarKund } from '@/app/api/admin/oversikt/vyData'

export function BehoverKort({
  rader,
  nastaFornyelse,
  saknas,
}: {
  rader: BehoverRad[]
  nastaFornyelse: string | null
  saknas: string[]
}) {
  return (
    <LyftKort label="Behöver dig" titel="Behöver dig" className="lg:!p-6">
      {rader.length ? (
        <ul className="mt-3">
          {rader.map((r) => (
            <li key={r.nyckel} className="border-t border-kant">
              <Link href={r.href} className="group flex min-h-[68px] items-center gap-3.5 py-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ton text-ton-ink">
                  <AdminIkonen namn={r.ikon} size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-[22px] text-ink-1 group-hover:underline group-hover:underline-offset-4">
                    {r.rubrik}
                  </span>
                  <span className="block text-sm leading-5 text-ink-2">{r.text}</span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  width={20}
                  height={20}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 text-ink-3"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 border-t border-kant pt-4">
          <p className="text-[15px] font-semibold text-ink-1">Inget behöver dig i dag</p>
          <p className="mt-1 text-sm text-ink-2">
            {nastaFornyelse ? `Nästa förnyelse är den ${datumUt(nastaFornyelse)}.` : 'Ingen förnyelse är på väg.'}
          </p>
        </div>
      )}
      {saknas.length ? (
        <p className="mt-2 border-t border-kant pt-3 text-sm text-fel">Gick inte att läsa just nu: {saknas.join(', ')}.</p>
      ) : null}
    </LyftKort>
  )
}

/** Så många får plats på en rad med namn och datum. */
const VISAS = 5

export function SlutarKort({ kunder, idag }: { kunder: SlutarKund[]; idag: string }) {
  const fler = kunder.length - VISAS
  return (
    <LyftKort
      label="Betalande användare som slutar"
      titel={slutarRubrik(kunder.map((k) => k.dag))}
      text={kunder.length ? 'Ringen visar tiden som är kvar.' : 'Här står användarna som har sagt upp, tills deras tid är slut.'}
      utanOverlapp
      className="flex flex-col lg:!-mt-[30px] lg:!p-6"
    >
      {kunder.length ? (
        <>
          <ul className="my-5 grid grid-cols-5 gap-1 sm:gap-2">
            {kunder.slice(0, VISAS).map((k) => {
              const namn = k.namn?.trim().split(/\s+/)[0] || k.epost?.split('@')[0] || 'Utan namn'
              const kvar = dagarMellan(idag, k.dag)
              return (
                <li key={k.id} className="min-w-0">
                  <Link
                    href={`/admin/anvandare/${k.id}`}
                    aria-label={`${namn}, slutar ${datumUt(k.dag)}, ${kvar} ${kvar === 1 ? 'dag' : 'dagar'} kvar`}
                    className="group flex flex-col items-center gap-1.5 rounded-xl py-1"
                  >
                    <span className="flex w-full max-w-[80px] [&>svg]:h-auto [&>svg]:w-full">
                      <KundAvatar id={k.id} namn={k.namn} epost={k.epost} storlek={80} kvar={kvar / 30} />
                    </span>
                    <span className="hidden w-full truncate text-center font-display text-base font-bold text-ink-1 group-hover:underline sm:block">
                      {namn}
                    </span>
                    <span className="whitespace-nowrap text-[13px] text-ink-2">{datumSmal(k.dag)}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/admin/intakter" className={`${KNAPP_PRIMAR} sm:w-auto`}>
              Se vilka och varför
            </Link>
            {fler > 0 ? <p className="text-sm text-ink-2">och {fler} till</p> : null}
          </div>
        </>
      ) : (
        <p className="mt-4">
          <Link href="/admin/intakter" className={LANK}>
            Se alla prenumerationer
          </Link>
        </p>
      )}
    </LyftKort>
  )
}
