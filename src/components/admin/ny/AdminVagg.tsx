/**
 * Adminens vägg: sidans namn, sökfältet och sidans instrument.
 *
 * Bygger på Vagg, samma vägg som inloggat. Sökningen är ett vanligt formulär
 * mot kundlistan, så den fungerar utan skript. På mobil är den en länk till
 * listan, där fältet har full bredd.
 *
 * Server component.
 */

import Link from 'next/link'
import type { ReactNode } from 'react'
import Vagg from '@/components/rum/Vagg'
import AdminIkonen from './Ikoner'
import LamnaAdmin from './LamnaAdmin'

export interface AdminVaggProps {
  /** Sidans namn i toppraden. */
  namn: string
  children: ReactNode
  /** Kortare botten när inget lyft kort överlappar. */
  tat?: boolean
}

export default function AdminVagg({ namn, children, tat }: AdminVaggProps) {
  return (
    <Vagg tat={tat}>
      <div className="flex h-[60px] items-center justify-between gap-4 lg:h-[72px]">
        <p className="min-w-0 truncate font-display text-[15px] font-bold tracking-[-.01em] text-vagg-ink">{namn}</p>
        <form action="/admin/anvandare" method="get" role="search" className="hidden w-80 lg:block">
          <label className="flex h-11 items-center gap-2.5 rounded-xl border border-vagg-kant bg-white/[.08] px-3.5 text-vagg-mjuk focus-within:border-vagg-mjuk">
            <AdminIkonen namn="sok" size={18} />
            <span className="sr-only">Sök användare</span>
            <input
              type="search"
              name="sok"
              placeholder="Sök användare"
              className="w-full min-w-0 bg-transparent text-sm text-vagg-ink placeholder:text-vagg-mjuk focus:outline-none"
            />
          </label>
        </form>
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LamnaAdmin />
          <Link
            href="/admin/anvandare#sok"
            aria-label="Sök användare"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-vagg-kant bg-white/[.08] text-vagg-ink"
          >
            <AdminIkonen namn="sok" />
          </Link>
        </div>
      </div>
      {children}
    </Vagg>
  )
}
