/** Hur alla har svarat på en fråga, med facit och användarens val märkta. Server component. */

import type { ValRad } from './berakning'

export default function SvarsBild({ rader }: { rader: readonly ValRad[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {rader.map((r) => (
        <li key={r.etikett}>
          <div className="flex items-baseline justify-between gap-3 text-[15px] leading-[22px]">
            <span className="min-w-0 break-words text-ink-1">
              <span className="font-semibold">{r.etikett}</span>
              {r.ratt ? <span className="ml-2 text-sm font-semibold text-koppar-ink">Facit</span> : null}
              {r.valt ? <span className="ml-2 text-sm font-semibold text-ton-ink">Användarens svar</span> : null}
            </span>
            <span className="shrink-0 text-sm text-ink-2">
              {r.antal} svar
            </span>
          </div>
          <div aria-hidden="true" className="mt-1 h-3 rounded bg-papper-2">
            <div className={`h-3 rounded ${r.ratt ? 'bg-koppar' : 'bg-rum'}`} style={{ width: `${r.andel * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
