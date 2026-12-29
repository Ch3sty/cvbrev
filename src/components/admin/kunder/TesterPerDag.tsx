/** Klara tester per dag: en fylld ruta för varje test. */

import Kort from '@/components/rum/Kort'
import AdminIkonen from '@/components/admin/ny/Ikoner'
import { datumKort } from '@/lib/admin/tomt'
import { RUTNAT_DAGAR, rutnat, type Test } from '@/lib/admin/kunder/lage'
import { dagISverige } from '@/lib/admin/kunder/urval'
import { KortRubrik } from './delar'

/** Dagar som får plats på mobil. */
const MOBIL = 14

export default function TesterPerDag({ tester, nu }: { tester: readonly Test[]; nu: number }) {
  const r = rutnat(tester.map((t) => t.tid), nu)
  const dolda = RUTNAT_DAGAR - MOBIL
  const datum = (dag: string) => (dag === dagISverige(nu) ? 'I dag' : datumKort(`${dag}T12:00:00Z`))
  const iRutan = r.dagar.reduce((a, d) => a + d.antal, 0)

  return (
    <Kort className="lg:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <KortRubrik>Tester per dag</KortRubrik>
        {tester.length ? (
          <p className="text-sm text-ink-2">
            <span className="mr-1.5 font-display text-tal-tre text-ink-1">{tester.length}</span>totalt
          </p>
        ) : null}
      </div>
      {tester.length === 0 ? (
        <div className="flex flex-col items-center py-10 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ton text-ton-ink">
            <AdminIkonen namn="tester" size={28} />
          </span>
          <p className="mt-3 text-sm text-ink-2">Har inte gjort något test än.</p>
        </div>
      ) : (
        <>
          <div role="img" aria-label={`${iRutan} av ${tester.length} tester gjordes ${datumKort(`${r.dagar[0].dag}T12:00:00Z`)} till ${datumKort(`${r.dagar[RUTNAT_DAGAR - 1].dag}T12:00:00Z`)}`} className="mt-6 flex items-end gap-1 lg:gap-1.5">
            {r.dagar.map((d, i) => (
              <div key={d.dag} title={`${datum(d.dag)}: ${d.antal}`} className={`flex-1 flex-col gap-1.5 ${i < dolda ? 'hidden sm:flex' : 'flex'}`}>
                {d.antal > r.rader ? <span className="text-center text-xs font-semibold text-ink-1">{d.antal}</span> : null}
                {Array.from({ length: r.rader }, (_, rad) => (
                  <span
                    key={rad}
                    className={`block rounded-[5px] ${r.rader > 3 ? 'h-7' : 'h-12'} ${r.rader - rad <= d.antal ? 'bg-rum' : ''}`}
                    style={r.rader - rad <= d.antal ? undefined : { background: 'color-mix(in srgb, var(--ton) 45%, var(--papper))' }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="mt-3 flex justify-between text-[13px] text-ink-2">
            <span className="hidden sm:inline">{datum(r.dagar[0].dag)}</span>
            <span className="hidden sm:inline">{datum(r.dagar[8].dag)}</span>
            <span className="sm:hidden">{datum(r.dagar[dolda].dag)}</span>
            <span className="hidden sm:inline">{datum(r.dagar[15].dag)}</span>
            <span>{datum(r.dagar[RUTNAT_DAGAR - 1].dag)}</span>
          </div>
        </>
      )}
    </Kort>
  )
}
