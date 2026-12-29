/**
 * En stapel per dag. Dagar med fel är högre och i koppar, och den senaste
 * har sin förklaring i text. Server component.
 */

import { datumSmal } from '@/app/api/admin/oversikt/vy'
import { felDagText, type FelDag } from '@/app/admin/drift/period'

export default function Felremsa({ dagar }: { dagar: FelDag[] }) {
  const n = dagar.length
  const sist = dagar.reduce((s, d, i) => (d.antal > 0 ? i : s), -1)
  const medFel = dagar.filter((d) => d.antal > 0)
  const tillVanster = sist < n / 2
  const lage = tillVanster ? { left: `${(sist / n) * 100}%` } : { right: `${((n - 1 - sist) / n) * 100}%` }
  const luft = n > 60 ? 'gap-px sm:gap-[3px]' : n > 10 ? 'gap-[3px] sm:gap-2' : 'gap-2'

  return (
    <div>
      <div className="relative h-7 text-[15px] font-semibold leading-6 text-koppar-ljus">
        {sist >= 0 ? (
          <p className="truncate lg:absolute lg:whitespace-nowrap" style={lage}>
            {medFel.length > 1 ? 'Senast ' : ''}
            {felDagText(dagar[sist])}
          </p>
        ) : null}
      </div>
      <div
        role="img"
        aria-label={`${n} dagar: ${medFel.length ? medFel.map(felDagText).join(', ') : 'inga fel'}`}
        className={`flex h-[72px] items-end ${luft}`}
      >
        {dagar.map((d) => (
          <span
            key={d.dag}
            title={felDagText(d)}
            className={`min-w-0 flex-1 ${n > 60 ? 'rounded-[3px]' : 'rounded-md'} ${
              d.antal > 0 ? 'h-full bg-koppar' : 'h-[50px] bg-white/[.16]'
            }`}
          />
        ))}
      </div>
      <div className="mt-2.5 flex justify-between text-[13px]">
        <span className="text-vagg-mjuk">{datumSmal(dagar[0].dag)}</span>
        <span className="text-vagg-ink">I dag</span>
      </div>
    </div>
  )
}
