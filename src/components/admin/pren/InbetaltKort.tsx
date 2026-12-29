/**
 * Månadens inbetalningar ur köpen i Stripe. Läser Stripe, så den ligger
 * alltid bakom Suspense med InbetaltPlats som håller samma höjd.
 */

import type { ReactNode } from 'react'
import Kort from '@/components/rum/Kort'
import { hamtaStripeSnapshot } from '@/app/admin/intakter/data'
import { senasteAv } from '@/app/admin/intakter/kopFormat'
import { lasKopLiggare } from '@/app/admin/intakter/kopKalla'
import { datumKort, kronor } from '@/lib/admin/tomt'
import { dagSthlm } from '@/lib/traning/datum'
import { forraManaden, inbetaltManad } from './inbetalt'
import { manadNamn } from './kalender'

function Ram({ manad, children }: { manad: string; children: ReactNode }) {
  return (
    <Kort label="Inbetalt" className="min-h-[360px] lg:p-6">
      <h2 className="text-kort-t text-ink-1">Inbetalt i {manadNamn(`${manad}-01`)}</h2>
      {children}
    </Kort>
  )
}

export function InbetaltPlats({ nuMs }: { nuMs: number }) {
  return (
    <Ram manad={dagSthlm(nuMs).slice(0, 7)}>
      <p className="mt-3 text-[15px] text-ink-2" role="status">
        Hämtar betalningarna från Stripe
      </p>
    </Ram>
  )
}

export default async function InbetaltKort({ nuMs }: { nuMs: number }) {
  const manad = dagSthlm(nuMs).slice(0, 7)
  const forra = forraManaden(manad)
  const [liggare, snapshot] = await Promise.all([lasKopLiggare(), hamtaStripeSnapshot()])
  if (liggare.fel) {
    return (
      <Ram manad={manad}>
        <p className="mt-3 text-[15px] leading-[22px] text-ink-2">Betalningarna gick inte att läsa. {liggare.fel}</p>
      </Ram>
    )
  }
  const nu = inbetaltManad(liggare.rader, manad)
  const fore = inbetaltManad(liggare.rader, forra)
  const misslyckade = snapshot.misslyckade.filter((m) => dagSthlm(m.skapad).startsWith(manad))
  const engangs = senasteAv(liggare.rader, 'engangs')
  const rader: [string, string][] = [
    ['Månadsbetalningar', kronor(nu.manadOre)],
    ['Engångsköp', kronor(nu.engangsOre)],
    ['Misslyckade', snapshot.tillganglig ? `${misslyckade.length} st` : 'Gick inte att läsa'],
    ['Återbetalt', kronor(nu.aterbetaltOre)],
  ]
  return (
    <Ram manad={manad}>
      <p className="mt-2 font-display text-[44px] font-extrabold leading-[50px] tracking-[-.03em] text-ink-1 lg:text-[52px] lg:leading-[58px]">{kronor(nu.totaltOre)}</p>
      <p className="mb-3 text-[15px] text-ink-2">
        {kronor(fore.totaltOre)} i {manadNamn(`${forra}-01`)}
      </p>
      <dl>
        {rader.map(([a, b]) => (
          <div key={a} className="flex justify-between gap-3 border-t border-kant py-2.5 text-[15px]">
            <dt className="text-ink-2">{a}</dt>
            <dd className="font-semibold text-ink-1">{b}</dd>
          </div>
        ))}
      </dl>
      <p className="text-meta text-ink-3">
        {engangs
          ? `Senaste engångsköpet var ${engangs.paketNamn} den ${datumKort(engangs.tid)}.`
          : `Inga engångsköp på ${liggare.fonsterDagar} dagar.`}
        {nu.aterbetaltOre > 0 ? ' Återbetalt är avdraget från summan.' : ''}
      </p>
    </Ram>
  )
}
