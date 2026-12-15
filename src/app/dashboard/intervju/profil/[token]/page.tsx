/**
 * Den gamla tolkningssidan för personlighetsprovet. Sedan P2
 * (docs/plan-personlighet-resultat-2026-12.md 4.3 punkt 1) gör den bara
 * anspråket och skickar vidare till startskärmen för personlighetstestet
 * (skissen B3): färgen och djuret "troligen", sedan Fortsätt på påstående
 * 21. Adressen står kvar för gamla länkar och Google-registreringen, som
 * landar direkt här.
 *
 * Raden läses med admin-klienten efter egen kontroll av claimed_by, och en
 * ohämtad rad kopplas till kontot här. Annan användares prov, utgånget
 * eller okänt ger 404 (proxyn svarar med rätt status innan renderingen
 * börjar).
 */

import { notFound, redirect } from 'next/navigation'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { hamtaEllerGorAnsprak } from '@/lib/personlighet/smakprov-rad'
import { fortsattHref } from '@/lib/intervju/lankar'

export const dynamic = 'force-dynamic'

export default async function ProfilTolkningPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const user = await hamtaVerifieradAnvandare()
  if (!user) redirect('/login')

  const admin = getSupabaseAdmin() as unknown as SupabaseClient<any>
  const rad = await hamtaEllerGorAnsprak(admin, token, user.id)
  if (!rad) notFound()

  redirect(fortsattHref(rad.token))
}
