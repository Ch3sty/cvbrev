/**
 * Hur snabbt de köpte, och vad de gjorde dagarna före. Server components.
 */

import Kort from '@/components/rum/Kort'
import AdminIkonen, { type IkonNamn } from '@/components/admin/ny/Ikoner'
import { foreRubrik, koptidRubrik, type Fore, type Koptid } from '@/lib/admin/resan/resan'

/** Koppar som bleknar med tiden. Texten på banden är alltid mörk. */
const BAND: Record<Koptid['delar'][number]['nyckel'], string> = {
  timme: '#E07A2F',
  dygn: '#EBA06A',
  vecka: '#F0C6A3',
  senare: '#D8D5CE',
}

export function KoptidKort({ tid }: { tid: Koptid }) {
  const delar = tid.delar.filter((d) => d.antal > 0)
  return (
    <Kort label="Tiden till köpet" className="lg:!p-6">
      <h2 className="text-kort-t text-ink-1">{koptidRubrik(tid)}</h2>
      <p className="mt-1 text-[15px] leading-[22px] text-ink-2">Räknat från att kontot skapades.</p>
      <div
        role="img"
        aria-label={`${tid.totalt} köp: ${delar.map((d) => `${d.antal} ${d.etikett}`).join(', ')}`}
        className="mt-4 flex h-14 gap-1.5"
      >
        {delar.map((d) => (
          <span
            key={d.nyckel}
            className="flex min-w-9 basis-0 items-center justify-center rounded-[10px] font-display text-[26px] font-extrabold text-[color:#1A1206]"
            style={{ flexGrow: d.antal, background: BAND[d.nyckel] }}
          >
            {d.antal}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-2">
        {delar.map((d) => (
          <span key={d.nyckel} className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full" style={{ background: BAND[d.nyckel] }} />
            {d.etikett}
          </span>
        ))}
      </div>
    </Kort>
  )
}

const IKON: Record<Fore['rader'][number]['nyckel'], IkonNamn> = { test: 'tester', resultat: 'trafik', cv: 'cv', brev: 'penna' }

export function ForeKort({ fore }: { fore: Fore }) {
  const mest = Math.max(...fore.rader.map((r) => r.antal))
  return (
    <Kort label="Före köpet" className="lg:!p-6">
      <h2 className="text-kort-t text-ink-1">{foreRubrik(fore)}</h2>
      {fore.totalt ? (
        <>
          <p className="mt-1 text-[15px] leading-[22px] text-ink-2">De sista tre dygnen före köpet.</p>
          <ul className="mt-4 grid grid-cols-2 gap-2.5">
            {fore.rader.map((r) => {
              const topp = r.antal > 0 && r.antal === mest
              return (
                <li key={r.nyckel} className={`flex flex-col gap-2 rounded-[14px] p-3.5 sm:flex-row sm:items-center sm:gap-3.5 ${topp ? 'bg-ton' : 'bg-papper-2'}`}>
                  <AdminIkonen namn={IKON[r.nyckel]} size={30} className={topp ? 'text-ton-ink' : 'text-ink-1'} />
                  <span>
                    <span className="block font-display text-[26px] font-extrabold leading-[30px] text-ink-1">
                      {r.antal} <span className="font-sans text-sm font-normal text-ink-2">av {fore.totalt}</span>
                    </span>
                    <span className="block text-[13px] leading-[18px] text-ink-2">{r.etikett}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </>
      ) : null}
    </Kort>
  )
}
