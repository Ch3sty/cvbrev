// src/lib/admin/kunder/dagar.server.ts
//
// Ge fler dagar. Vad som faktiskt ger dagar beror på kontot:
//
//   Löpande prenumeration  Nästa dragning flyttas i Stripe (trial_end), utan
//                          delfaktura. premium_until används inte för den som
//                          har en prenumeration och nollas av webhooken.
//   Uppsagd                Samma sak, och uppsägningen följer med till den
//                          nya sista dagen.
//   Kortet nekat           Bonusdagar vid sidan av prenumerationen. En
//                          flyttad dragning skulle dölja skulden.
//   Ingen prenumeration    Bonusdagar, räknat från slutet av den tid kontot
//                          redan har.
//
// Bonusdagar skrivs med källan reward_extension, inte admin. Webhooken rör
// inte källan admin, så ett gammalt slutdatum blev då kvar på den som senare
// köpte, och gränssnittet visade kunden som gratis.

import 'server-only'
import type Stripe from 'stripe'
import { grantPremiumDays } from '@/lib/stripe/grantPremiumDays'
import { ADMIN_DAGAR_META, subscriptionPeriodEnd } from '@/lib/stripe/invoiceFields'
import { levandePrenumeration, uppsagd } from './stripe.server'
import type { Admin } from './rutt.server'

export const DAGAR_VAL = [7, 14, 30] as const
const DYGN = 86_400

export interface DagarKund {
  id: string
  stripeKund: string | null
  profil: Record<string, unknown>
}

/** Ger dagarna och svarar med den nya slutdagen. Kastar med ett skäl. */
export async function geDagar(admin: Admin, kund: DagarKund, dagar: number, nyckel: string): Promise<{ till: string }> {
  const sub = kund.stripeKund ? await levandePrenumeration(kund.stripeKund) : null
  if (sub && (sub.status === 'active' || sub.status === 'trialing')) return flyttaDragningen(sub, dagar, nyckel)

  const status = String(kund.profil.subscription_status ?? '')
  if (!sub && (status === 'active' || status === 'trialing')) {
    throw new Error('Kontot står som betalande men har ingen prenumeration i Stripe')
  }
  // Tomt slutdatum med Premium betyder utan slutdatum. Dagar skulle korta det.
  if (!sub && kund.profil.subscription_tier === 'premium' && !kund.profil.premium_until) {
    throw new Error('Kontot har redan Premium utan slutdatum')
  }
  const r = await grantPremiumDays(admin, {
    userId: kund.id,
    days: dagar,
    stripeEventId: `admin_${nyckel}`,
    source: 'reward_extension',
  })
  if (!r.granted || !r.premiumUntil) throw new Error(r.reason === 'no_profile' ? 'Kontot finns inte' : 'Dagarna är redan givna')
  return { till: r.premiumUntil }
}

async function flyttaDragningen(sub: Stripe.Subscription, dagar: number, nyckel: string): Promise<{ till: string }> {
  if (sub.pause_collection) throw new Error('Prenumerationen är pausad. Starta den i Stripe först')
  const slut = subscriptionPeriodEnd(sub)
  if (!slut) throw new Error('Stripe säger inte när perioden slutar')
  const nu = Math.floor(Date.now() / 1000)
  const saUpp = uppsagd(sub)
  // En uppsagd kan ha en egen sista dag (cancel_at) före periodens slut.
  const sista = !sub.cancel_at_period_end && typeof sub.cancel_at === 'number' ? sub.cancel_at : slut
  const nySista = Math.max(sista, nu) + dagar * DYGN
  const nyDragning = Math.max(slut, nySista)

  const { stripe } = await import('@/lib/stripe/server')
  const s = await stripe.subscriptions.update(
    sub.id,
    {
      trial_end: nyDragning,
      // Webhooken ska känna igen nollfakturan som följer (arAdminDagar).
      metadata: { [ADMIN_DAGAR_META]: String(nyDragning) },
      proration_behavior: 'none',
      ...(sub.cancel_at_period_end ? { cancel_at_period_end: true } : saUpp ? { cancel_at: nySista } : {}),
    },
    { idempotencyKey: nyckel }
  )

  // Stripe ska ha flyttat slutet framåt och behållit en uppsägning.
  const efter = subscriptionPeriodEnd(s) ?? 0
  if (efter < nyDragning - 60) throw new Error('Stripe flyttade inte dragningen. Kontrollera prenumerationen i Stripe')
  if (saUpp && !uppsagd(s)) throw new Error('Dagarna gick in men uppsägningen försvann. Säg upp igen med Avsluta åt användaren')
  if (typeof s.cancel_at === 'number' && s.cancel_at < nySista - 60) {
    throw new Error('Dragningen flyttades men sista dagen är kvar. Kontrollera prenumerationen i Stripe')
  }
  return { till: new Date((saUpp ? nySista : efter) * 1000).toISOString() }
}
