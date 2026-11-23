// src/app/api/stripe/create-plan-session/route.ts
// ================================================
// En checkout-rutt för alla sex paket (docs/plan-paket-och-onboarding.md
// avsnitt 5). Klienten skickar en PlanKey, aldrig ett price id. Dagspasset
// blir mode 'payment', de fem övriga mode 'subscription'. Ingen trial:
// reverse trial är borta enligt ägarens beslut 3. Svaret är { url } till
// Stripes hostade checkout.

import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@/lib/supabase/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { stripe } from '@/lib/stripe/server'
import {
  findLiveSubscription,
  alreadySubscribedResponse,
  blocksAsDuplicate,
} from '@/lib/stripe/guard-existing-subscription'
import { PLAN_BY_KEY, SALD_PLAN, isPlanKey } from '@/lib/plans/plans'
import { getStripePriceId } from '@/lib/stripe/planPrices'
import { VECKA_START_PATH } from '@/lib/onboarding/steps'
import { KOPSTEG, samtyckeVidKop } from '@/components/pricing/paket-copy'
import { kopKallaMetadata } from '@/lib/stripe/kopKalla.server'
import { isKampanjNyckel, kampanjNu, visning } from '@/lib/kampanj/kampanj'
import { kampanjForKop } from '@/lib/kampanj/kampanj.server'
import { arKopRetur } from '@/lib/stripe/kopRetur'
import { arTackFran, kallaUrSource } from '@/lib/onboarding/tack'

/** Köpreturen: CV-mallarna eller brevrummet, kort och utan konstiga tecken (kopRetur.ts). */
const arMallRetur = arKopRetur

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient({ cookies: cookieStore })

    const { data: { user }, error: userError } = await supabase.auth.getUser()
    if (userError || !user) {
      return NextResponse.json({ error: 'Du måste vara inloggad' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const { plan, source, consent, kampanj: visadKampanj, retur, fran } = body as {
      plan?: unknown
      source?: unknown
      /** Mallflödet: galleriet med CV och mall, dit köpet går tillbaka. */
      retur?: unknown
      /** Sidan köparen stod på före köpsteget (tacksidan, spec 2.2). Valfri: en gammal klient skickar den inte. */
      fran?: unknown
      consent?: unknown
      /** Kampanjen köpsteget visade, eller null för ordinarie pris. */
      kampanj?: unknown
    }

    if (!isPlanKey(plan)) {
      return NextResponse.json({ error: 'Okänt produktval' }, { status: 400 })
    }
    const selected = PLAN_BY_KEY[plan]

    // Bara Jobbcoach Premium säljs (spec-rummen 17.3). De osålda paketen
    // står kvar i PLANS för befintliga prenumeranter, men nya köp avvisas.
    if (!selected.saljs) {
      return NextResponse.json(
        {
          error: `${PLAN_BY_KEY[SALD_PLAN].name} är det vi säljer i dag. Välj det i stället.`,
          saljs: false,
          plan: SALD_PLAN,
        },
        { status: 400 }
      )
    }

    // Ångerrättssamtycket, docs/plan-paket-och-onboarding.md avsnitt 8.
    // Undantaget från ångerrätten på fjorton dagar gäller bara om samtycket
    // är dokumenterat, alltså får ett köp utan kryssruta inte gå igenom.
    // Kravet gäller varje paket: Dagspasset påbörjas lika direkt som de fem
    // löpande, och avsnitt 8 säger uttryckligen att samtycket krävs likväl.
    if (consent !== true) {
      return NextResponse.json(
        { error: 'Du måste godkänna att tjänsten påbörjas direkt för att kunna köpa.' },
        { status: 400 }
      )
    }

    let priceId: string
    try {
      priceId = getStripePriceId(plan)
    } catch (error) {
      console.error('[CREATE PLAN SESSION]', error)
      return NextResponse.json(
        { error: 'Produkten är inte tillgänglig just nu. Försök igen senare.' },
        { status: 503 }
      )
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('stripe_customer_id, email')
      .eq('id', user.id)
      .single()

    let customerId = (profile as { stripe_customer_id?: string | null } | null)?.stripe_customer_id ?? null

    if (customerId) {
      try {
        await stripe.customers.retrieve(customerId)
      } catch {
        customerId = null
      }
    }

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email || (profile as { email?: string } | null)?.email || undefined,
        name: user.user_metadata?.full_name || undefined,
        metadata: { supabaseUUID: user.id },
      })
      customerId = customer.id
      // Kolumnen är spärrad för användarens session: admin-klienten skriver.
      await (getSupabaseAdmin() as any).from('profiles').update({ stripe_customer_id: customerId }).eq('id', user.id)
    }

    // Spärren blockerar bara dubbletter av samma scope. En spårkund som
    // köper Allt är en uppgradering och går via create-upgrade-session.
    // Engångsköp får alltid passera, de skapar ingen prenumeration.
    if (selected.mode === 'subscription') {
      const existing = await findLiveSubscription(customerId)
      if (existing && blocksAsDuplicate(existing, selected.scope)) {
        return NextResponse.json(alreadySubscribedResponse(existing), { status: 409 })
      }
      // Uppgradering från ett spår till Jobbcoach Premium byter pris på den befintliga
      // prenumerationen. En andra checkout skulle ge kunden två abonnemang.
      // Texten namnger det hon faktiskt har, inte Premium: hon har ett spår.
      if (existing) {
        const harNamn = existing.planKey ? PLAN_BY_KEY[existing.planKey].name : 'en prenumeration'
        return NextResponse.json(
          {
            error: KOPSTEG.harSpar(harNamn),
            upgradeAvailable: true,
            upgradeUrl: '/api/stripe/create-upgrade-session',
            bytUrl: KOPSTEG.prenumerationHref,
            currentScope: existing.scope,
          },
          { status: 409 }
        )
      }
    }

    // Kampanjpriset (lib/kampanj). Servern är facit: pågår en kampanj och har
    // kontot aldrig betalat läggs kupongen på. Visade köpsteget ett annat pris
    // än det som gäller nu (kampanjen hann börja eller sluta medan sidan var
    // öppen) öppnas ingen kassa. Kunden får se det nya priset och kryssa i
    // samtycket igen, eftersom samtyckestexten nämner beloppet.
    const nu = kampanjNu()
    const kampanj =
      selected.key === SALD_PLAN && selected.mode === 'subscription'
        ? await kampanjForKop(user.id, customerId, nu)
        : null
    const visad = isKampanjNyckel(visadKampanj) ? visadKampanj : null
    if ((kampanj?.nyckel ?? null) !== visad) {
      return NextResponse.json(
        { error: KOPSTEG.prisAndrat(kampanj), prisAndrat: true, kampanj: visning(kampanj) },
        { status: 409 }
      )
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.jobbcoach.ai'
    // scope och planKey följer med hela vägen till webhooken, som skriver
    // premium_scope ur dem. Saknas de faller webhooken tillbaka på
    // priceIdToPlanKey, vilket bara håller så länge env-raderna stämmer.
    const metadata: Record<string, string> = {
      supabaseUUID: user.id,
      userId: user.id,
      plan: selected.key,
      planKey: selected.key,
      scope: selected.scope,
      grantDays: String(selected.grantDays ?? 0),
      productKind: selected.mode === 'payment' ? 'onetime' : 'subscription',
      source: typeof source === 'string' ? source.slice(0, 80) : 'unknown',
      // Beviset. Tidsstämpeln sätts på servern, aldrig av klienten, och
      // texten byggs av samma funktion som köpstegets kryssruta renderar,
      // med belopp och nästa dragning, så att metadata och det kunden
      // faktiskt läste inte kan glida isär. Förut stod en äldre, kortare
      // text här (PAKETSKARM.samtycke) som kunden aldrig såg.
      angerratt_samtycke_at: new Date().toISOString(),
      angerratt_samtycke_text: samtyckeVidKop(selected.key, nu, kampanj),
      ...(kampanj ? { kampanj: kampanj.nyckel } : {}),
      // Källan, valet och dagarna till provet vid köpet (saas-leads beslut 6).
      ...(await kopKallaMetadata(user.id)),
    }

    // Tacksidan följer köpets källa (beslutet 2026-11-23, K1): platsen och
    // sidan före köpet läggs till på den vanliga returadressen, bara
    // additivt. Saknas de eller klarar de inte prövningen (arTackFran,
    // kallaUrSource) byggs exakt samma adress som förut, och ett fel här
    // får aldrig stoppa kassan.
    let tackFraga = ''
    try {
      const kalla = kallaUrSource(source)
      if (kalla) tackFraga += `&kalla=${encodeURIComponent(kalla)}`
      if (arTackFran(fran)) tackFraga += `&fran=${encodeURIComponent(fran)}`
    } catch {
      tackFraga = ''
    }

    const session = await stripe.checkout.sessions.create({
      // Ingen trial_period: reverse trial är borta (ägarens beslut 3).
      mode: selected.mode,
      customer: customerId,
      locale: 'sv',
      line_items: [{ price: priceId, quantity: 1 }],
      // Kupongen har samma id som kampanjnyckeln (scripts/stripe-kampanj-
      // kuponger.ts). Kampanjkassan stänger efter drygt 30 minuter, Stripes
      // minsta tid, så ett pris som setts före midnatt inte kan betalas
      // dagar senare.
      ...(kampanj
        ? {
            discounts: [{ coupon: kampanj.nyckel }],
            expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
          }
        : {}),
      // Köpreturen går till veckans start, inte till hemskärmen. Det är där
      // det första steget i paketet ligger.
      // Köpet ur mallflödet går tillbaka till filen (affärsgranskningen B2):
      // galleriet med CV och mall valda, ?ladda=1 startar nedladdningen.
      // Bara CV-mallarna och brevrummets Mallar och Brevet godtas (kopRetur.ts);
      // allt annat ger den vanliga returen.
      success_url: arMallRetur(retur)
        ? `${baseUrl}${retur}&ladda=1&premium_activated=true`
        : `${baseUrl}${VECKA_START_PATH}?premium_activated=true&plan=${selected.key}${tackFraga}`,
      cancel_url: arMallRetur(retur) ? `${baseUrl}${retur}` : `${baseUrl}/priser`,
      metadata,
      ...(selected.mode === 'payment'
        ? { payment_intent_data: { metadata } }
        : { subscription_data: { metadata } }),
    })

    if (!session.url) {
      return NextResponse.json({ error: 'Kunde inte starta betalningen.' }, { status: 500 })
    }

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('[CREATE PLAN SESSION] Error:', error)
    return NextResponse.json(
      { error: 'Kunde inte starta betalningen. Försök igen.' },
      { status: 500 }
    )
  }
}
