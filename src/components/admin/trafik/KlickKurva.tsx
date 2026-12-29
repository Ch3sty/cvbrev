/**
 * Klick från Google per dag: snittet över sju dagar som linje, varje dag som
 * en svag stapel. Dagar Google inte har levererat ritas inte. Server component.
 */

import { kortDag } from '../pren/kalender'
import { skalTak, type KlickPunkt } from './kallor'

const H = 160

export default function KlickKurva({ punkter }: { punkter: readonly KlickPunkt[] }) {
  if (punkter.length < 2) return <p className="mt-3 text-[15px] text-ink-2">Google har inte levererat nog med dagar för att rita en kurva.</p>
  const tak = skalTak(Math.max(...punkter.map((p) => Math.max(p.klick, p.snitt))))
  const n = punkter.length
  const x = (i: number) => ((i + 0.5) / n) * 100
  const y = (v: number) => H - (v / tak) * H
  const linje = punkter.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)} ${y(p.snitt).toFixed(1)}`).join(' ')
  const hogst = punkter.reduce((b, p, i) => (p.snitt > punkter[b].snitt ? i : b), 0)
  const sist = n - 1
  const under = [0, Math.floor(sist / 3), Math.floor((sist * 2) / 3), sist]
  const etikett = 'absolute whitespace-nowrap font-display text-[15px] font-bold leading-5 text-ink-1'
  return (
    <figure className="mt-5">
      <figcaption className="sr-only">
        Klick från Google per dag från {kortDag(punkter[0].dag)} till {kortDag(punkter[sist].dag)}. Snittet var som högst{' '}
        {Math.round(punkter[hogst].snitt)} per dag och är nu {Math.round(punkter[sist].snitt)}.
      </figcaption>
      <div aria-hidden="true" className="grid grid-cols-[32px_minmax(0,1fr)] pt-5">
        <div className="relative" style={{ height: H }}>
          {[0, 1, 2, 3, 4].map((s) => (
            <span key={s} className="absolute left-0 text-xs leading-4 text-ink-3" style={{ top: y((tak / 4) * s) - 8 }}>
              {(tak / 4) * s}
            </span>
          ))}
        </div>
        <div className="relative" style={{ height: H }}>
          <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            {[0, 1, 2, 3, 4].map((s) => (
              <line key={s} x1="0" x2="100" y1={y((tak / 4) * s)} y2={y((tak / 4) * s)} style={{ stroke: 'var(--kant)' }} vectorEffect="non-scaling-stroke" />
            ))}
            {punkter.map((p, i) => (
              <rect key={p.dag} x={x(i) - 32 / n} width={64 / n} y={y(p.klick)} height={H - y(p.klick)} style={{ fill: 'var(--koppar)' }} fillOpacity=".2" />
            ))}
            <path d={linje} fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ stroke: 'var(--koppar)' }} />
          </svg>
          {hogst < sist - n / 6 ? (
            <span className={etikett} style={{ left: `${Math.max(10, x(hogst))}%`, top: y(punkter[hogst].snitt) - 26, transform: 'translateX(-50%)' }}>
              {Math.round(punkter[hogst].snitt)} per dag
            </span>
          ) : null}
          <span className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-1" style={{ left: `${x(sist)}%`, top: y(punkter[sist].snitt) }} />
          <span className={`${etikett} right-0`} style={{ top: y(punkter[sist].snitt) - 30 }}>
            {Math.round(punkter[sist].snitt)} per dag
          </span>
        </div>
      </div>
      <div aria-hidden="true" className="ml-8 mt-2 flex justify-between text-[13px] text-ink-2">
        {[...new Set(under)].map((i) => (
          <span key={i}>{kortDag(punkter[i].dag)}</span>
        ))}
      </div>
    </figure>
  )
}
