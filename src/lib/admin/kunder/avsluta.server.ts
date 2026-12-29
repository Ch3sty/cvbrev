import 'server-only'
import { avslutaDagspass, avslutaPrenumeration } from './stripe.server'
import type { Admin } from './rutt.server'

/**
 * Avslutar Premium direkt: prenumerationen i Stripe och ett dagspass som
 * gäller. Går att köra om; det som redan är avslutat hoppas över.
 */
export async function avslutaDirekt(
  admin: Admin,
  kund: { id: string; stripeKund: string | null },
  nyckel: string
): Promise<{ slut: string | null; fanns: boolean }> {
  const pren = kund.stripeKund ? await avslutaPrenumeration(kund.stripeKund, true, nyckel) : null
  const dagspass = await avslutaDagspass(admin, kund.id)
  return { slut: pren?.slut ?? new Date().toISOString(), fanns: Boolean(pren) || dagspass }
}
