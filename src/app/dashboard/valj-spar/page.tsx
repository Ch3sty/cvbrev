/**
 * Köpsteget (spec-rummen våg 5). Bara Jobbcoach Premium säljs, så sidan har
 * inget spårval och inget längdval: den visar Premium direkt.
 *
 * Serverkomponenten läser sessionen och ett eventuellt sparat spår, så att
 * steget kan renderas färdigt utan ett klientanrop först. Själva flödet är
 * ett läge, inte en sida, och bor därför i FlowShell på klienten.
 *
 * `?paket=` normaliseras med saljbarPlan: en gammal länk med
 * ?paket=cv_week eller ?paket=all_week landar på Premium, aldrig på ett
 * osålt paket. `?plats=` är betalväggen köpet startade i och följer med
 * till kassan som source. `?steg=kop` står kvar i länkarna och betyder
 * samma sak som utan.
 */
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { isTrack, type Track } from '@/lib/onboarding/program'
import { SALD_PLAN, paketNamn, saljbarPlan } from '@/lib/plans/plans'
import ValjSparClient from './ValjSparClient'
import { FRAGA_PARAM, HOPPAT_PARAM } from '@/components/registrering/intent'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { kampanjNu, visning } from '@/lib/kampanj/kampanj'
import { kampanjForVisning } from '@/lib/kampanj/kampanj.server'
import { arKopRetur } from '@/lib/stripe/kopRetur'
import { harRedanPlanen } from './redanKund'

export const metadata = { title: paketNamn(SALD_PLAN) }

/** Platsen ur adressen, bara gemener, siffror, understreck och bindestreck. */
function lasPlats(v: unknown): string | null {
  return typeof v === 'string' && /^[a-z0-9_-]{1,40}$/.test(v) ? v : null
}

/** Köpreturen: CV-mallarna eller brevrummet (kopRetur.ts), aldrig en annan adress. */
function lasRetur(v: unknown): string | null {
  return arKopRetur(v) ? v : null
}

export default async function ValjSparPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const cookieStore = await cookies()
  const supabase = createServerClient({ cookies: cookieStore })

  const user = await hamtaVerifieradAnvandare()

  if (!user) redirect('/login')

  let initialTrack: Track | null = null
  let redanKund = false

  try {
    const { data } = await supabase
      .from('profiles')
      .select('onboarding_track, subscription_status, price_id')
      .eq('id', user.id)
      .maybeSingle()
    const row = data as Record<string, unknown> | null
    if (isTrack(row?.onboarding_track)) initialTrack = row!.onboarding_track as Track
    redanKund = harRedanPlanen(row, saljbarPlan(params.paket))
  } catch {
    /* ett läsfel får aldrig stoppa köpet, steget fungerar utan tidigare svar */
  }

  // Den som redan prenumererar på det som säljs här ska inte få köpsteget en
  // gång till (testköpet 2026-11-23: mejllänken visade pris, samtycke och
  // "Till betalning" för en Premiumkund, och först kassan sa nej). Hon
  // hamnar på sin prenumeration i stället. redirect() kastar, så den står
  // utanför try.
  if (redanKund) redirect('/dashboard/installningar#prenumeration')

  // Kampanjpriset om en kampanj pågår och kontot aldrig betalat. Kassan
  // kontrollerar samma sak igen och är facit (create-plan-session).
  const plan = saljbarPlan(params.paket)
  const { kampanj, behorig } =
    plan === SALD_PLAN ? await kampanjForVisning(user.id, kampanjNu()) : { kampanj: null, behorig: null }

  const kampanjVisning = behorig ? visning(kampanj) : null

  return (
    <ValjSparClient
      // Ny kampanj efter router.refresh() (klockan når noll): steget startar
      // om med nytt pris och okryssad ruta.
      key={kampanjVisning?.nyckel ?? 'ordinarie'}
      kampanj={kampanjVisning}
      initialTrack={initialTrack}
      plan={plan}
      plats={lasPlats(params.plats)}
      mall={lasPlats(params.mall)}
      retur={lasRetur(params.retur)}
      // Frågan i steg 1 hoppades över: Börja gratis ställer den inte igen.
      utanGratisfraga={params[HOPPAT_PARAM] === '1'}
      // Nytt konto utan paket (landningsgren, släpp 3): frågan först, inga
      // priser. Med ?paket= eller ?plats= har hon bett om köp och får köpsteget.
      startMedFraga={params[FRAGA_PARAM] === '1' && !params.paket && !params.plats}
    />
  )
}
