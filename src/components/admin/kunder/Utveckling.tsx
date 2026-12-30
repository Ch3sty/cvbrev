/**
 * Nya konton och vilka som varit inne, sida vid sida över användarlistan.
 * En stapel i Nya konton är en länk som visar just de kontona i listan.
 *
 * Server component.
 */

import Link from 'next/link'
import { Suspense } from 'react'
import { hamtaInne } from '@/lib/admin/kunder/utveckling.server'
import { PERIODER, type NyaKonton, type Period, type Stapel } from '@/lib/admin/kunder/utveckling'
import { STANDARDFILTER, sokFranFilter, type KundFilter } from '@/lib/admin/kunder/urval'
import { tal } from '@/lib/admin/tomt'
import { KortRubrik } from './delar'

interface Props {
  nya: NyaKonton
  filter: KundFilter
  nu: number
}

export default function Utveckling({ nya, filter, nu }: Props) {
  const { period } = filter
  const p = PERIODER.find((x) => x.nyckel === period)!
  return (
    <section
      aria-label="Nya konton och inloggningar"
      className="relative z-[2] -mt-[30px] rounded-2xl border border-[color:var(--lyft-kant)] bg-papper p-4 shadow-lyft lg:p-7"
    >
      <nav aria-label="Period" className="flex rounded-[15px] border border-kant bg-papper-2 p-1 sm:inline-flex">
        {PERIODER.map((v) => (
          <Link
            key={v.nyckel}
            href={`/admin/anvandare${sokFranFilter({ ...filter, skapatFran: '', skapatTill: '', sida: 1, period: v.nyckel })}`}
            scroll={false}
            prefetch={false}
            aria-current={v.nyckel === period ? 'true' : undefined}
            className={`inline-flex h-11 flex-1 items-center justify-center whitespace-nowrap rounded-[11px] px-3 text-sm font-semibold sm:px-4 ${
              v.nyckel === period ? 'bg-papper text-ink-1 shadow-sm' : 'text-ink-2 hover:text-ink-1'
            }`}
          >
            {v.etikett}
          </Link>
        ))}
      </nav>
      <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="min-w-0">
          <KortRubrik>Nya konton</KortRubrik>
          <Siffror
            delar={[
              { n: nya.totalt, ord: p.lang },
              { n: nya.innan, ord: 'lika lång tid innan', svag: true },
            ]}
          />
          <Staplar
            staplar={nya.staplar}
            enhet={['nytt konto', 'nya konton']}
            farg="bg-koppar"
            vald={filter.skapatFran && filter.skapatTill ? `${filter.skapatFran}|${filter.skapatTill}` : null}
            lank={(s) => `/admin/anvandare${sokFranFilter({ ...STANDARDFILTER, period, skapatFran: s.fran, skapatTill: s.till, sortering: 'skapad' })}`}
          />
          <p className="mt-3 text-[13px] leading-[18px] text-ink-2">Tryck på en stapel för att se vilka det var.</p>
        </div>
        <div className="min-w-0">
          <KortRubrik>Har varit inne</KortRubrik>
          <Suspense key={period} fallback={<Laddar />}>
            <InneDel period={period} lang={p.lang} nu={nu} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}

async function InneDel({ period, lang, nu }: { period: Period; lang: string; nu: number }) {
  const inne = await hamtaInne(period, nu)
  if (!inne) return <p className="mt-3 text-sm leading-[21px] text-ink-2">Besöken gick inte att läsa just nu. Ladda om sidan om en stund.</p>
  return (
    <>
      <Siffror
        delar={[
          { n: inne.anvandare, ord: `användare ${lang}` },
          { n: inne.inloggningar, ord: inne.inloggningar === 1 ? 'inloggning' : 'inloggningar', svag: true },
        ]}
      />
      <Staplar staplar={inne.staplar} enhet={['användare inne', 'användare inne']} farg="bg-rum" vald={null} />
      <p className="mt-3 text-[13px] leading-[18px] text-ink-2">De flesta är kvar inloggade och är därför inne utan att logga in på nytt.</p>
    </>
  )
}

function Siffror({ delar }: { delar: { n: number; ord: string; svag?: boolean }[] }) {
  return (
    <div className="mt-3 flex items-end gap-8">
      {delar.map((d) => (
        <div key={d.ord} className="min-w-0">
          <p className={`font-display font-bold tracking-[-.02em] ${d.svag ? 'text-[26px] leading-9 text-ink-2' : 'text-[40px] leading-[44px] text-ink-1'}`}>{tal(d.n)}</p>
          <p className="text-[13px] leading-[18px] text-ink-2">{d.ord}</p>
        </div>
      ))}
    </div>
  )
}

/** Den högsta stapeln i px. Ovanför får talet plats. */
const HOJD = 112

function Staplar({
  staplar,
  enhet,
  farg,
  vald,
  lank,
}: {
  staplar: Stapel[]
  enhet: [string, string]
  farg: string
  vald: string | null
  lank?: (s: Stapel) => string
}) {
  const tak = Math.max(4, ...staplar.map((s) => s.antal))
  const glest = staplar.length <= 13
  const topp = Math.max(...staplar.map((s) => s.antal))
  const forst = staplar[0]
  const sist = staplar[staplar.length - 1]
  return (
    <>
      <ul className={`mt-4 flex h-[132px] items-stretch ${glest ? 'gap-1.5' : 'gap-[3px]'}`}>
        {staplar.map((s, i) => {
          const text = `${s.namn}: ${s.antal} ${s.antal === 1 ? enhet[0] : enhet[1]}`
          const dampad = vald !== null && vald !== `${s.fran}|${s.till}`
          // Talet står över varje stapel när de är få, annars över den högsta och den sista.
          const visaTal = s.antal > 0 && (glest || i === staplar.length - 1 || i === staplar.findIndex((x) => x.antal === topp))
          const inre = (
            <>
              {visaTal ? <span className="pb-1 text-center text-xs font-semibold leading-4 text-ink-1">{s.antal}</span> : null}
              <span
                className={`block w-full shrink-0 rounded-[4px] transition-opacity ${s.antal ? farg : 'bg-kant-stark'} ${dampad ? 'opacity-35' : ''} ${lank ? 'group-hover:opacity-75' : ''}`}
                style={{ height: s.antal ? Math.max(8, Math.round((s.antal / tak) * HOJD)) : 3 }}
              />
            </>
          )
          return (
            <li key={s.fran} className="flex min-w-0 flex-1" title={text}>
              {lank && s.antal ? (
                <Link href={lank(s)} prefetch={false} scroll={false} aria-label={text} className="group flex w-full flex-col justify-end rounded-md">
                  {inre}
                </Link>
              ) : (
                <span role="img" aria-label={text} className="flex w-full flex-col justify-end">
                  {inre}
                </span>
              )}
            </li>
          )
        })}
      </ul>
      <div aria-hidden="true" className="mt-2 flex justify-between text-[13px] leading-[18px] text-ink-2">
        <span>{forst.namn.split(' till ')[0]}</span>
        <span>{sist.namn.includes(' till ') ? 'I dag' : sist.namn}</span>
      </div>
    </>
  )
}

function Laddar() {
  return (
    <div role="status" className="animate-pulse motion-reduce:animate-none">
      <span className="sr-only">Läser besöken</span>
      <span className="mt-3 block h-[62px] w-48 rounded-xl bg-papper-2" />
      <span className="mt-4 block h-[158px] rounded-xl bg-papper-2" />
      <span className="mt-3 block h-[18px] w-2/3 rounded bg-papper-2" />
    </div>
  )
}
