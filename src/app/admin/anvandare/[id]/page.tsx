/** Kundkortet. Databasen visas direkt, Stripe när det svarar. */

import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import KundVy from '@/components/admin/kunder/KundVy'
import { getSuperAdminUserId } from '@/lib/admin/requireSuperAdmin'
import { hamtaKundkort, type Kundkort } from '@/lib/admin/kunder/kundkort.server'
import { hamtaStripeKund } from '@/lib/admin/kunder/stripe.server'
import { filterFranSok, sokFranFilter } from '@/lib/admin/kunder/urval'
import KundFel from '../KundFel'

export const dynamic = 'force-dynamic'

export default async function KundkortSida({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const [{ id }, { lista }] = await Promise.all([params, searchParams])
  // Filtret går genom samma läsning som listan, så att länken aldrig leder någon annanstans.
  const filter = typeof lista === 'string' ? filterFranSok(Object.fromEntries(new URLSearchParams(lista))) : null
  const tillbaka = `/admin/anvandare${filter ? sokFranFilter(filter) : ''}`

  let k: Kundkort | null
  try {
    k = await hamtaKundkort(id, await getSuperAdminUserId())
  } catch (e) {
    console.error('[admin/kundkort]', e instanceof Error ? e.message : String(e))
    return <KundFel rubrik="Kundkortet gick inte att läsa" />
  }
  if (!k) notFound()

  const nu = Date.now()
  return (
    <Suspense fallback={<KundVy k={k} stripe={null} laddar tillbaka={tillbaka} nu={nu} />}>
      <MedStripe k={k} tillbaka={tillbaka} nu={nu} />
    </Suspense>
  )
}

async function MedStripe({ k, tillbaka, nu }: { k: Kundkort; tillbaka: string; nu: number }) {
  return <KundVy k={k} stripe={await hamtaStripeKund(k.stripeKund)} tillbaka={tillbaka} nu={nu} />
}
