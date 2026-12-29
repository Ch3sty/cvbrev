/**
 * Vägen tillbaka till den vanliga vyn på telefonen. Ligger överst på varje
 * adminsida, eftersom sajten på hemskärmen saknar webbläsarens bakåtknapp.
 * På dator finns samma länk överst i sidomenyn.
 */

import Link from 'next/link'
import AdminIkonen from './Ikoner'

export default function LamnaAdmin() {
  return (
    <Link
      href="/dashboard"
      prefetch={false}
      className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-vagg-kant bg-white/[.08] px-3 text-sm font-semibold text-vagg-ink lg:hidden"
    >
      <AdminIkonen namn="ut" size={18} />
      Lämna admin
    </Link>
  )
}
