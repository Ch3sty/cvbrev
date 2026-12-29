/** Källorna som staplar, för mobilen. Server component. */

import type { Rad } from './kallor'

export const kontonText = (n: number) => `${n} ${n === 1 ? 'konto' : 'konton'}`
export const kunderText = (n: number) => `${n} ${n === 1 ? 'kund' : 'kunder'}`

export default function KallStaplar({ kallor }: { kallor: readonly Rad[] }) {
  const max = Math.max(1, ...kallor.map((k) => k.konton))
  return (
    <ul className="mt-3 flex flex-col gap-4">
      {kallor.map((k) => (
        <li key={k.nyckel}>
          <div className="flex justify-between gap-3 text-sm">
            <span className="font-semibold text-ink-1">{k.namn}</span>
            <span className="text-ink-2">
              {kontonText(k.konton)}, {kunderText(k.kunder)}
            </span>
          </div>
          <div aria-hidden="true" className="mt-1.5 flex h-3.5 overflow-hidden rounded" style={{ width: `${Math.max(3, (k.konton / max) * 100)}%` }}>
            <span className="shrink-0 bg-koppar" style={{ width: `${(k.kunder / k.konton) * 100}%`, minWidth: k.kunder ? 4 : 0 }} />
            <span className="flex-1 bg-rum opacity-40" />
          </div>
        </li>
      ))}
    </ul>
  )
}
