/**
 * Väggen: en rad per kund, dagarna efter köpet och dagen de sa upp.
 * Server component. Ritad i HTML, så att prickarna är runda i alla bredder.
 */

import Link from 'next/link'
import { remsaBredd, remsaRubrik, remsaText, utanDagText, type Remsa as RemsaData, type RemsRad } from '@/lib/admin/resan/resan'
import type { Person } from '@/lib/admin/resan/hamta.server'

/** Så många rader ryms innan bilden blir en lista. */
const MAX_RADER = 12

const VAGGTECKEN = 'absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full'

function beskriv(r: RemsRad): string {
  const dagar = (n: number) => (n === 1 ? 'en dag' : `${n} dagar`)
  const nar = r.uppsagd === 0 ? 'samma dag som köpet' : `${dagar(r.uppsagd)} efter köpet`
  const tyst = r.tystFran === null ? '' : `, efter ${dagar(r.uppsagd - r.tystFran)} utan besök`
  return `Inne ${dagar(r.inne.length)}. Sa upp ${nar}${tyst}. ${r.skal}.`
}

function Rad({ r, bredd, person }: { r: RemsRad; bredd: number; person: Person | undefined }) {
  const x = (dag: number) => `${((dag + 0.5) / bredd) * 100}%`
  const inne = new Set(r.inne)
  const namn = person?.visas ?? 'Namnet saknas'
  return (
    <li className="flex items-center gap-2 lg:gap-4">
      <Link
        href={`/admin/anvandare/${r.id}`}
        className="flex h-[34px] w-14 shrink-0 items-center text-[15px] font-semibold text-vagg-ink hover:underline hover:underline-offset-4 lg:w-[76px]"
      >
        <span className="truncate">{namn}</span>
      </Link>
      <span className="sr-only">{beskriv(r)}</span>
      <span aria-hidden="true" className="relative block h-[34px] min-w-0 flex-1">
        {r.tystFran !== null ? (
          <span
            className="absolute top-1/2 -translate-y-1/2 border-t-2 border-dashed border-koppar-ljus"
            style={{ left: x(r.tystFran), width: `${((r.uppsagd - r.tystFran) / bredd) * 100}%` }}
          />
        ) : null}
        {Array.from({ length: bredd }, (_, dag) => {
          if (dag === r.uppsagd || dag > r.gatt) return null
          if (inne.has(dag)) return <span key={dag} className={`${VAGGTECKEN} h-3 w-3 bg-koppar lg:h-4 lg:w-4`} style={{ left: x(dag) }} />
          if (r.tystFran !== null && dag > r.tystFran && dag < r.uppsagd) return null
          return <span key={dag} className={`${VAGGTECKEN} h-1 w-1 bg-white/30`} style={{ left: x(dag) }} />
        })}
        <span className={`${VAGGTECKEN} flex h-5 w-5 items-center justify-center bg-white`} style={{ left: x(r.uppsagd) }}>
          <svg viewBox="0 0 12 12" width={12} height={12} fill="none" stroke="#8F2A21" strokeWidth={2.5} strokeLinecap="round">
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </span>
      </span>
      <span aria-hidden="true" className="hidden w-[130px] shrink-0 text-right text-sm text-vagg-mjuk lg:block">
        {r.skal}
      </span>
    </li>
  )
}

export default function Remsa({ remsa, personer }: { remsa: RemsaData; personer: Record<string, Person> }) {
  const rader = remsa.rader.slice(0, MAX_RADER)
  const fler = remsa.rader.length - rader.length
  const bredd = remsaBredd(rader)
  const utan = utanDagText(remsa.utanDag)
  // En etikett per vecka, eller varannan när remsan är lång.
  const steg = bredd > 45 ? 14 : 7
  const veckor = Array.from({ length: Math.floor((bredd - 1) / steg) }, (_, i) => ((i + 1) * steg) / 7)
  return (
    <div className="pb-3 pt-3 lg:pt-4">
      <h1 className="text-h1 text-vagg-ink">{remsaRubrik(remsa.tysta, remsa.rader.length)}</h1>
      <p className="mt-2 text-[15px] leading-[22px] text-vagg-mjuk">{remsaText(remsa)}</p>
      {rader.length ? (
        <>
          <div className="mt-4 flex gap-5 text-sm text-vagg-ink">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-4 w-4 rounded-full bg-koppar" />
              Var inne
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-4 w-4 rounded-full bg-white" />
              Sa upp
            </span>
          </div>
          <ul className="mt-5">
            {rader.map((r) => (
              <Rad key={r.id} r={r} bredd={bredd} person={personer[r.id]} />
            ))}
          </ul>
          <div aria-hidden="true" className="mt-1 flex gap-2 text-[13px] text-vagg-mjuk lg:gap-4">
            <span className="w-14 shrink-0 lg:w-[76px]" />
            <span className="relative block h-5 min-w-0 flex-1">
              <span className="absolute left-0">Köpte</span>
              {veckor.map((v) => (
                <span
                  key={v}
                  className={`absolute -translate-x-1/2 whitespace-nowrap ${v % 2 || (steg === 14 && v % 4) ? 'hidden lg:block' : ''}`}
                  style={{ left: `${((v * 7 + 0.5) / bredd) * 100}%` }}
                >
                  {v === 1 ? '1 vecka' : `${v} veckor`}
                </span>
              ))}
            </span>
            <span className="hidden w-[130px] shrink-0 lg:block" />
          </div>
        </>
      ) : null}
      {fler > 0 || utan ? (
        <p className="mt-3 text-sm text-vagg-mjuk">
          {[fler > 0 ? `${fler} till har sagt upp, bilden visar de första ${MAX_RADER}.` : null, utan].filter(Boolean).join(' ')}
        </p>
      ) : null}
    </div>
  )
}
