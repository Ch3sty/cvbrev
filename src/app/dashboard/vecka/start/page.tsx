/**
 * Tacksidan direkt efter köpet (docs/design/spec-tacksida-efter-kalla-2026-11-23.md
 * och saas-leads slutbeslut samma dag).
 *
 * Stripes success_url landar här (VECKA_START_PATH), aldrig på hemskärmen.
 * Sidan tar färg, rubrik, bild och huvudknapp efter rummet köparen kom för:
 * platsen köpet startade på (?kalla=), sidan köparen stod på (?fran=), rummet
 * kontot senast var i, valet vid registreringen och sist standard. Regeln
 * och texterna står i src/lib/onboarding/tack.ts.
 *
 * Serverrenderad: allt läses här före första bilden, inget klientanrop
 * avgör vad som står. Det är kravet i LCP-budgeten och det som håller CLS på
 * noll. Ett läsfel ger tomma signaler och därmed standardläget, aldrig en
 * vit sida efter ett lyckat köp.
 *
 * Servern säger också om kontots behörighet syns ännu (webhooken kan ligga
 * några sekunder efter). Gör den inte det väntar klienten in köpet innan
 * knapparna släpps (beslutet, fråga 2 och K2).
 */
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserScope } from '@/lib/supabase/premiumAccess'
import { isPlanKey, PLAN_BY_KEY } from '@/lib/plans/plans'
import type { Scope } from '@/lib/access/features'
import ValkommenClient from './VeckaStartClient'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { senasteAnalysPoang } from '@/lib/cv/poang/server'
import { valkommen } from '@/lib/onboarding/komigang'
import { sparadeNycklar } from '@/lib/onboarding/komigang-server'
import { arKalla, arTackFran, LAGE_RUM, tackKnappar, tackLage, tackText, TEST_BRICKOR } from '@/lib/onboarding/tack'
import { testSkrivKlient } from '@/lib/tests/skrivKlient'
import { arGiltigDag, dagarMellan, dagSthlm } from '@/lib/traning/datum'
import { kortDatumV } from '@/lib/tester/v4/vagen'
import { mittTestUrPlan, type LagradPlan } from '@/lib/traning/mittTest'

export const metadata = { title: 'Välkommen' }

/** Datum i svensk tid, "14 september". */
function svensktDatum(iso: string | null | undefined): string | null {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  return new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', timeZone: 'Europe/Stockholm' }).format(d)
}

function forsta(v: string | string[] | undefined): string | null {
  return typeof v === 'string' ? v : null
}

type Planrad = LagradPlan & { provdatum?: unknown; mitt_test?: unknown }

export default async function ValkommenPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const cookieStore = await cookies()
  const supabase = createServerClient({ cookies: cookieStore })

  const user = await hamtaVerifieradAnvandare()

  if (!user) redirect('/login')

  let scope: Scope | null = null
  let harCv = false
  let cvNamn: string | null = null
  let cvUppladdat: string | null = null
  let poang: number | null = null
  let senasteRum: string | null = null
  let intent: string | null = null
  let steg: unknown = null
  let plan: Planrad | null = null

  try {
    const [scopeRes, cvRes, poangRes, profilRes, planRes] = await Promise.all([
      getUserScope(supabase as any, user.id),
      supabase
        .from('cv_texts')
        .select('file_name, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle(),
      // Läsbarhetspoängen ur senaste analysens CV-rad, med poängmodellen
      // (docs/poangmodell-cv-analys.md), aldrig talet som sparades i analysen.
      senasteAnalysPoang(supabase, user.id).catch(() => null),
      // Signalerna ur kontot (spec 2.3). Ett fel här ger standardläget.
      Promise.resolve(
        (supabase as any)
          .from('profiles')
          .select('senaste_rum, onboarding_intent, onboarding_steps')
          .eq('id', user.id)
          .maybeSingle(),
      ).catch(() => ({ data: null })),
      // Provet och provdatumet, läst som övningsprovets sida läser det.
      Promise.resolve(testSkrivKlient().from('test_planer').select('*').eq('user_id', user.id).maybeSingle()).catch(
        () => ({ data: null, error: true }),
      ),
    ])
    scope = scopeRes
    const cv = cvRes.data as { file_name?: string | null; created_at?: string | null } | null
    harCv = Boolean(cv)
    cvNamn = cv ? cv.file_name || 'Ditt CV' : null
    cvUppladdat = svensktDatum(cv?.created_at)
    poang = poangRes
    const profil = (profilRes as { data: Record<string, unknown> | null }).data
    senasteRum = typeof profil?.senaste_rum === 'string' ? profil.senaste_rum : null
    intent = typeof profil?.onboarding_intent === 'string' ? profil.onboarding_intent : null
    steg = profil?.onboarding_steps ?? null
    const pr = planRes as { data: unknown; error?: unknown }
    plan = pr.error ? null : ((pr.data as Planrad | null) ?? null)
  } catch {
    /* en saknad rad ska inte ge en vit sida efter ett lyckat köp */
  }

  // Paketet ur Stripes returadress. Webhooken kan ligga några sekunder efter
  // att köparen landar, så planen i adressen är sanningen om scopet ännu
  // inte hunnit skrivas. Utan båda: hemskärmen, aldrig en tom skärm.
  const planParam = forsta(params.plan)
  const planScope: Scope | null = isPlanKey(planParam) ? PLAN_BY_KEY[planParam].scope : null
  // Behörigheten syns när kontots scope täcker det köpta (allt täcker allt).
  const behorighetSyns = scope !== null && (planScope === null || scope === planScope || scope === 'allt')
  const paket: Scope | null = behorighetSyns ? scope : (planScope ?? scope)
  if (!paket) redirect('/dashboard')

  // Engångsköpet (en befintlig Dagspass-kund): scopet allt i ett dygn.
  const dagspass = isPlanKey(planParam) && PLAN_BY_KEY[planParam].mode === 'payment' && paket === 'allt'

  // Källan och sidan ur adressen, prövade igen (kassan har redan prövat dem).
  const kallaParam = forsta(params.kalla)
  const kalla = arKalla(kallaParam) ? kallaParam : null
  const franParam = forsta(params.fran)
  const fran = arTackFran(franParam) ? franParam : null

  let mitt: string | null = null
  try {
    mitt = mittTestUrPlan(plan)
  } catch {
    mitt = null
  }
  // Köp ur personlighetens ytor (kalla personlighet_*) räknas som personlighet: inget om provets nivå.
  const personlighet = mitt === 'personlighet' || Boolean(kalla?.startsWith('personlighet_'))
  const brickor = new Set(sparadeNycklar(steg))
  const harTestat = TEST_BRICKOR.some((b) => brickor.has(b)) || Boolean(plan?.mitt_test)

  // Provdatum räknas när det är en giltig dag minst noll dagar bort och
  // provet inte är personlighet (spec 5.1).
  const provdatum = plan && arGiltigDag(plan.provdatum) ? plan.provdatum : null
  const dagarKvar = provdatum ? dagarMellan(dagSthlm(), provdatum) : null
  const provRaknas = !personlighet && provdatum !== null && dagarKvar !== null && dagarKvar >= 0

  const { lage, skal } = tackLage({ paket, kalla, fran, senasteRum, intent, harCv, harTestat })
  const knappar = tackKnappar(lage, { harCv, fran })
  const text = tackText(lage, {
    paket,
    dagspass,
    harCv,
    cvNamn,
    cvUppladdat,
    poang,
    dagarKvar: provRaknas ? dagarKvar : null,
    provDag: provRaknas && provdatum ? kortDatumV(provdatum) : null,
    personlighet,
    tillbakaEtikett: knappar.tillbakaEtikett,
    fran,
  })

  return (
    <ValkommenClient
      paket={paket}
      harCv={harCv}
      lage={lage}
      skal={skal}
      kalla={kalla}
      rum={LAGE_RUM[lage]}
      topp={valkommen(paket, dagspass).topp}
      text={text}
      knappar={knappar}
      behorighetSyns={behorighetSyns}
    />
  )
}
