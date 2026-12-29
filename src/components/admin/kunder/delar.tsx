/**
 * Små delar som kundlistan, kundkortet och dialogerna delar.
 * Fungerar både på servern och i webbläsaren.
 */

import type { ReactNode } from 'react'
import { KNAPP_SEKUNDAR_LAG } from '@/components/shell/knappar'
import type { Etikett } from '@/lib/admin/kunder/urval'

/** Sekundärknappen på 44 px, så att den går att träffa på mobil. */
export const KNAPP = `${KNAPP_SEKUNDAR_LAG.replace(' h-10', ' h-11').replace(' px-[18px]', ' px-4')} transition-colors hover:bg-papper-2 disabled:opacity-50`
export const KNAPP_ROD =
  'inline-flex h-12 items-center justify-center rounded-xl bg-fel px-[18px] text-[15px] font-semibold text-papper transition-colors hover:bg-fel-morker disabled:opacity-50'

export const FALT =
  'w-full rounded-xl border border-kant-stark bg-papper px-3.5 text-[15px] text-ink-1 placeholder:text-ink-3 focus:border-rum focus:outline-none focus:ring-1 focus:ring-[color:var(--rum)]'

/** Kortets rubrik i display. */
export function KortRubrik({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="font-display text-kort-t text-ink-1">
      {children}
    </h2>
  )
}

const TON: Record<Etikett['ton'], string> = {
  ton: 'bg-ton text-ton-ink',
  rod: 'bg-fel-mjuk text-fel',
  orange: 'bg-koppar-mjuk text-koppar-ink',
  neutral: 'bg-papper-2 text-ink-2',
}

export function Pill({ e }: { e: Etikett }) {
  return (
    <span className={`inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-lg px-2.5 text-[13px] font-semibold ${TON[e.ton]}`}>
      <span className="sm:hidden">{e.kort}</span>
      <span className="hidden sm:inline">{e.text}</span>
    </span>
  )
}

/** Ett tal med sitt ord under. */
export function Tal({ tal, ord }: { tal: ReactNode; ord: string }) {
  return (
    <div className="min-w-0">
      <p className="font-display text-tal-tre text-ink-1">{tal}</p>
      <p className="mt-0.5 text-[13px] leading-[18px] text-ink-2">{ord}</p>
    </div>
  )
}

/** Rutan som säger att något gick fel eller behöver kontrolleras. */
export function Notis({ children, ton = 'orange' }: { children: ReactNode; ton?: 'orange' | 'rod' }) {
  return (
    <div
      role={ton === 'rod' ? 'alert' : 'status'}
      className={`rounded-xl px-4 py-3 text-sm leading-[21px] ${ton === 'rod' ? 'bg-fel-mjuk text-fel' : 'bg-koppar-mjuk text-ink-1'}`}
    >
      {children}
    </div>
  )
}

/** Tester per vecka i åtta veckor. */
export function VeckoStaplar({ veckor, className }: { veckor: readonly number[]; className?: string }) {
  const tak = Math.max(4, ...veckor)
  const summa = veckor.reduce((a, b) => a + b, 0)
  return (
    <svg
      viewBox="0 0 131 40"
      width={131}
      height={40}
      role="img"
      aria-label={summa === 0 ? 'Inga tester på åtta veckor' : `${summa} tester på åtta veckor`}
      className={`shrink-0 ${className ?? ''}`}
    >
      {veckor.map((n, i) => {
        const h = n === 0 ? 4 : Math.max(8, Math.round((n / tak) * 36))
        return (
          <rect
            key={i}
            x={i * 17}
            y={40 - h}
            width={12}
            height={h}
            rx={n === 0 ? 2 : 3}
            fill={n === 0 ? 'var(--kant-stark)' : 'var(--rum)'}
          />
        )
      })}
    </svg>
  )
}
