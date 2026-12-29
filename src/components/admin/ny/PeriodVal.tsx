/**
 * Periodväljaren på väggen: länkar, så att vald period ligger i adressen och
 * går att spara och backa till. Server component.
 */

import Link from 'next/link'

export interface PeriodAlternativ {
  etikett: string
  href: string
  vald: boolean
}

export default function PeriodVal({ val, label = 'Period' }: { val: readonly PeriodAlternativ[]; label?: string }) {
  return (
    <nav aria-label={label} className="inline-flex self-start rounded-[15px] border border-vagg-kant bg-white/[.06] p-1">
      {val.map((v) => (
        <Link
          key={v.href}
          href={v.href}
          scroll={false}
          aria-current={v.vald ? 'true' : undefined}
          className={`inline-flex h-11 items-center rounded-[11px] px-4 text-sm font-semibold ${
            v.vald ? 'bg-papper text-ink-1' : 'text-vagg-ink hover:bg-white/[.06]'
          }`}
        >
          {v.etikett}
        </Link>
      ))}
    </nav>
  )
}
