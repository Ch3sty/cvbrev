/** När kontot skapades, inloggningarna och vilka dagar användaren varit inne. */

import Kort from '@/components/rum/Kort'
import { dagISverige, narVar } from '@/lib/admin/kunder/urval'
import { klockslag } from '@/lib/admin/tomt'
import type { Kundkort } from '@/lib/admin/kunder/kundkort.server'
import { luckor } from '@/lib/admin/kunder/utveckling'
import { KortRubrik, Tal } from './delar'

export default function Inne({ k, nu }: { k: Pick<Kundkort, 'rad' | 'besok' | 'inloggningar'>; nu: number }) {
  const { rad } = k
  const dagar = new Set(k.besok.map((t) => dagISverige(t)))
  if (rad.senast) dagar.add(dagISverige(rad.senast))
  const l = luckor('30', dagISverige(nu))
  const antal = l.filter((d) => dagar.has(d.fran)).length
  return (
    <Kort className="lg:p-6">
      <KortRubrik>Konto och inloggningar</KortRubrik>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
        <Tal tal={rad.skapad ? narVar(rad.skapad, nu) : 'Okänt'} ord={rad.skapad ? `skapade kontot, kl. ${klockslag(rad.skapad)}` : 'skapade kontot'} />
        <Tal tal={rad.senast ? narVar(rad.senast, nu) : 'Aldrig'} ord={rad.senast ? `senast inne, kl. ${klockslag(rad.senast)}` : 'inne'} />
        <Tal tal={k.inloggningar} ord={k.inloggningar === 1 ? 'inloggning' : 'inloggningar'} />
        <Tal tal={antal} ord={antal === 1 ? 'dag inne av 30' : 'dagar inne av 30'} />
      </div>
      <div role="img" aria-label={`Inne ${antal} av de senaste 30 dagarna`} className="mt-5 flex gap-[3px] lg:gap-1.5">
        {l.map((d) => (
          <span
            key={d.fran}
            title={`${d.namn}: ${dagar.has(d.fran) ? 'inne' : 'inte inne'}`}
            className={`h-9 min-w-0 flex-1 rounded-[5px] ${dagar.has(d.fran) ? 'bg-rum' : ''}`}
            style={dagar.has(d.fran) ? undefined : { background: 'color-mix(in srgb, var(--ton) 45%, var(--papper))' }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 flex justify-between text-[13px] leading-[18px] text-ink-2">
        <span>{l[0].namn}</span>
        <span>I dag</span>
      </div>
    </Kort>
  )
}
