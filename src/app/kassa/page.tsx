/**
 * /kassa?plan=<planKey>
 *
 * Gammal ingång efter registrering och inloggning från prissidan. Ren
 * omdirigering till köpsteget (släpp 2, beslut-ordinarie-premium-v2 punkt
 * 11), så att köpet inte tappas bort på vägen och ingen mellanskärm visas.
 * Ångerrättssamtycket kräver en kryssruta på samma skärm som köpknappen,
 * och den finns bara i köpsteget. Bara Jobbcoach Premium säljs: ett osålt
 * paket i en gammal länk leder till Premium (kopstegHref normaliserar med
 * saljbarPlan). Utan giltigt paket går länken till prissidan.
 */

import { redirect } from 'next/navigation'
import { isPlanKey } from '@/lib/plans/plans'
import { kopstegHref } from '@/lib/onboarding/steps'

export default async function KassaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const plan = (await searchParams).plan
  redirect(typeof plan === 'string' && isPlanKey(plan) ? kopstegHref(plan, 'priser') : '/priser')
}
