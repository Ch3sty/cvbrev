/** Källorna bakom siffrorna, en ruta var. Server component. */

import type { Statusruta } from '@/app/admin/drift/period'

function Tecken({ lage }: { lage: Statusruta['lage'] }) {
  return (
    <svg viewBox="0 0 32 32" width={32} height={32} fill="none" aria-hidden="true" className="shrink-0">
      {lage === 'ok' ? (
        <>
          <circle cx="16" cy="16" r="16" style={{ fill: 'var(--positiv)' }} />
          <path
            d="M9.5 16.5l4.5 4.5 8.5-9"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: 'var(--papper)' }}
          />
        </>
      ) : lage === 'fel' ? (
        <>
          <circle cx="16" cy="16" r="16" style={{ fill: 'var(--fel)' }} />
          <path d="M11 11l10 10M21 11L11 21" strokeWidth="3" strokeLinecap="round" style={{ stroke: 'var(--papper)' }} />
        </>
      ) : (
        <circle cx="16" cy="16" r="14" strokeWidth="3" strokeDasharray="6 5" style={{ stroke: 'var(--koppar-ink)' }} />
      )}
    </svg>
  )
}

const YTA: Record<Statusruta['lage'], string> = {
  ok: 'bg-positiv-mjuk',
  fel: 'bg-fel-mjuk',
  saknas: 'bg-koppar-mjuk',
}

export default function Statusrutor({ rutor }: { rutor: Statusruta[] }) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rutor.map((r) => (
        <li key={r.namn} className={`flex items-center gap-3.5 rounded-[14px] p-4 ${YTA[r.lage]}`}>
          <Tecken lage={r.lage} />
          <div className="min-w-0">
            <p className="font-display text-[17px] font-bold leading-6 text-ink-1">{r.namn}</p>
            <p className="text-sm leading-5 text-ink-2">{r.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
