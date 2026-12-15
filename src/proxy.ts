// src/proxy.ts
// ==================
// Appens ENDA proxy-ingång (Next 16 ersätter middleware med proxy).
//
// Tidigare låg proxy.ts i projektroten. Projektet har en src-katalog, och då
// letar Next efter src/proxy.ts. Rotfilen plockades aldrig upp. Kvar som
// ingång blev gamla src/middleware.ts, som bara körde updateSession. Två
// saker föll alltså bort tyst i produktion:
//
//  1. jc_attr-cookien sattes aldrig, så profiles.acquisition_source blev null
//     på varje konto sedan reverse trial gick live.
//  2. /admin gick utan adminAuthMiddleware.
//
// Hela kedjan bor här nu. Både rotens proxy.ts och src/middleware.ts är borta,
// så det finns exakt en ingång och inget som kan skugga den igen.

import { NextResponse, type NextRequest } from 'next/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { updateSession, type EfterInloggning } from '@/lib/supabase/middleware'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { intervjuSvarFinns } from '@/lib/intervju/rad'
import { smakprovFinns } from '@/lib/personlighet/smakprov-rad'
import { delningStatus } from '@/lib/personlighet/delning-rad'
import { provFinns } from '@/lib/tests/prov-rad'
import { adminAuthMiddleware } from '@/middleware/admin-auth'
import {
  ATTRIBUTION_COOKIE,
  ATTRIBUTION_MAX_AGE,
  buildAttribution,
  serializeAttribution,
} from '@/lib/analytics/attribution'
import { PATHNAME_HEADER, SOK_HEADER } from '@/lib/rum/pathname-header'
import { appVag, arAppen, arAppSida, arStripeKassa } from '@/lib/mobilapp/appvag'

/**
 * First touch-attribution (docs/plan-konvertering.md, C1).
 * Sätts bara när cookien saknas, så den första landningssidan vinner även om
 * besökaren surfar vidare. Inte httpOnly: registreringsformuläret läser den.
 * SameSite=Lax krävs för att den ska överleva Googles OAuth-redirect.
 */
function setAttributionCookie(request: NextRequest, response: NextResponse): void {
  if (request.cookies.has(ATTRIBUTION_COOKIE)) return

  // Bara riktiga sidvisningar. API-anrop och interna RSC-hämtningar
  // ska inte kunna sätta landningssidan.
  const pathname = request.nextUrl.pathname
  if (pathname.startsWith('/api/') || pathname.startsWith('/_next/')) return
  if (request.headers.get('sec-fetch-dest') === 'empty') return

  // Bara HTML-dokument. Ett Set-Cookie gör svaret privat, så CDN:et slutar
  // dela det mellan besökare: varje träff blev en ISR-läsning och en full
  // origin-överföring i stället för en CDN-träff. Sitemap, robots.txt och
  // OG-bilderna fick cookien tidigare helt i onödan, och en artikel på
  // 670 kB betalades om från origin varje gång.
  if (request.headers.get('sec-fetch-dest') !== 'document') return

  // Attributionen är intressant först när någon kommer utifrån. En intern
  // klickning bär redan cookien, och en direktträff utan referrer ger ingen
  // källa att spara. Att hoppa över dem håller resten av sajten CDN-cachad.
  const referrer = request.headers.get('referer')
  const hasCampaign = ['utm_source', 'utm_medium', 'utm_campaign', 'gclid'].some((key) =>
    request.nextUrl.searchParams.has(key),
  )
  if (!hasCampaign) {
    if (!referrer) return
    try {
      if (new URL(referrer).host === request.nextUrl.host) return
    } catch {
      return
    }
  }

  const attribution = buildAttribution({
    pathname,
    searchParams: request.nextUrl.searchParams,
    referrer: request.headers.get('referer'),
  })

  response.cookies.set({
    name: ATTRIBUTION_COOKIE,
    value: serializeAttribution(attribution),
    maxAge: ATTRIBUTION_MAX_AGE,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    httpOnly: false,
  })
}

export async function proxy(request: NextRequest) {
  // Admin har egen auth och ingen attribution att spara.
  if (request.nextUrl.pathname.startsWith('/admin')) {
    return adminAuthMiddleware(request)
  }

  // Rummen (spec-rummen avsnitt 5): dashboard-layouten räknar rummet ur
  // sökvägen redan på servern, så data-rum och statusfältets färg står rätt
  // i första HTML. Headern sätts på requesten (updateSession för vidare
  // request-headers) och skrivs alltid över, så den kan inte komma utifrån.
  // 404-omskrivningarna nedan påverkas inte: de byter sida, inte rum.
  request.headers.delete(PATHNAME_HEADER)
  request.headers.delete(SOK_HEADER)
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    request.headers.set(PATHNAME_HEADER, request.nextUrl.pathname)
    // Dashboard-layouten läser ?visa=hem för Hems ingång.
    request.headers.set(SOK_HEADER, request.nextUrl.search)
  }

  // Delade personlighetsresultat (P6): ingen session att förnya och ingen
  // attributionscookie, så svaret bär aldrig Set-Cookie.
  if (DELAT_SIDA.test(request.nextUrl.pathname)) return delatSvar(request)

  // Appens sidor (docs/plan-app.md) nås bara från appskalet.
  const appen = arAppen(request.headers.get('user-agent'))
  if (!appen && arAppSida(request.nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/dashboard/tester', request.url))
  }
  // Stripes kassor öppnas aldrig i appen (Google Plays regler). Betalväggarna
  // i passen får appens köpvy som adress i stället, /priser blir /app/premium.
  if (appen && arStripeKassa(request.nextUrl.pathname)) {
    return NextResponse.json({ url: '/priser', appKop: true })
  }

  const response = await updateSession(request, intervjuKontroll(request))
  if (appen) return tillAppen(request, response)
  setAttributionCookie(request, response)
  return response
}

/**
 * Appskalets förfrågningar renderas i appens egen ram under /app. Adressen i
 * appen står kvar, så testflödenas länkar fungerar som på webben.
 * Omdirigeringar (inloggning) och proxyns egna omskrivningar går igenom
 * orörda, och förnyade sessionscookies följer med både till sidan och till
 * appen.
 */
function tillAppen(request: NextRequest, response: NextResponse): NextResponse {
  if (response.headers.has('location') || response.headers.has('x-middleware-rewrite')) return response
  const mal = appVag(request.nextUrl.pathname)
  if (!mal) return response
  const url = new URL(mal, request.url)
  url.search = request.nextUrl.search
  const omskriven = NextResponse.rewrite(url, { request: { headers: request.headers } })
  for (const cookie of response.cookies.getAll()) omskriven.cookies.set(cookie)
  return omskriven
}

/**
 * /personlighet/delat/[token] (P6, G4 och G7). Sidan visar samma vy för en
 * borttagen och en okänd länk; statusen sätts här: 410 för borttagen, 404
 * för okänd. RSC-hämtningar får ingen HTML-status och går rakt igenom.
 * Alltid noindex och ingen cache, så att borttagningen slår igenom direkt.
 */
const DELAT_SIDA = /^\/personlighet\/delat\/([^/]+)\/?$/

async function delatSvar(request: NextRequest): Promise<NextResponse> {
  const markera = (res: NextResponse) => {
    res.headers.set('X-Robots-Tag', 'noindex')
    res.headers.set('Cache-Control', 'private, no-store, max-age=0')
    return res
  }
  if (request.headers.get('sec-fetch-dest') === 'empty' || request.headers.has('rsc')) return markera(NextResponse.next())
  const traff = DELAT_SIDA.exec(request.nextUrl.pathname)
  let token = ''
  try {
    token = decodeURIComponent(traff?.[1] ?? '')
  } catch {
    token = ''
  }
  let status: 'aktiv' | 'borttagen' | 'saknas' = 'aktiv'
  try {
    status = await delningStatus(getSupabaseAdmin() as unknown as SupabaseClient<any>, token)
  } catch {
    status = 'aktiv'
  }
  if (status === 'aktiv') return markera(NextResponse.next())
  return markera(NextResponse.rewrite(request.nextUrl, { status: status === 'borttagen' ? 410 : 404 }))
}

/**
 * /dashboard/intervju/[token]: 404 med rätt status för ett svar som inte
 * finns, gått ut eller tillhör någon annan (docs/qa/qa-intervjuprov-2026-09-23.md,
 * fynd 2). dashboard/loading.tsx gör att sidan strömmar, så notFound() i
 * sidan kommer först när status 200 redan skickats. Rewriten går till
 * /dashboard/intervju/saknas, som ritar 404-vyn i dashboardens skal med status 404.
 */
const INTERVJU_SIDA = /^\/dashboard\/intervju\/([^/]+)\/?$/

/** Tolkningssidan för personlighetsprovet, samma 404-regel (rod-trad-prov-spec). */
const PROFIL_SIDA = /^\/dashboard\/intervju\/profil\/([^/]+)\/?$/
/** Logiktestprovets resultatsida, samma 404-regel (QA 2026-09-24, K1). */
const LOGIKPROV_SIDA = /^\/dashboard\/tester\/prov\/([^/]+)\/?$/
/** Egna undersidor under /dashboard/intervju som inte är en token. */
const EGNA_SIDOR = new Set(['ny', 'profil', 'saknas'])

function intervjuKontroll(request: NextRequest): EfterInloggning | undefined {
  const pathname = request.nextUrl.pathname
  const logikprov = LOGIKPROV_SIDA.exec(pathname)
  if (logikprov && logikprov[1] !== 'saknas') {
    if (request.headers.get('sec-fetch-dest') === 'empty' || request.headers.has('rsc')) return undefined
    const token = decodeURIComponent(logikprov[1])
    return async (userId) => {
      const admin = getSupabaseAdmin() as unknown as SupabaseClient<any>
      if (await provFinns(admin, token, userId)) return null
      return NextResponse.rewrite(new URL('/dashboard/tester/prov/saknas', request.url), { status: 404 })
    }
  }
  const profil = PROFIL_SIDA.exec(pathname)
  const traff = profil ? null : INTERVJU_SIDA.exec(pathname)
  if (!profil && !traff) return undefined
  if (traff && EGNA_SIDOR.has(traff[1])) return undefined
  // RSC-hämtningar vid klientnavigering får ingen HTML-status; bara dokument.
  if (request.headers.get('sec-fetch-dest') === 'empty' || request.headers.has('rsc')) return undefined
  const token = decodeURIComponent((profil ?? traff)![1])
  return async (userId) => {
    const admin = getSupabaseAdmin() as unknown as SupabaseClient<any>
    const finns = profil
      ? await smakprovFinns(admin, token, userId)
      : await intervjuSvarFinns(admin, token, userId)
    if (finns) return null
    return NextResponse.rewrite(new URL('/dashboard/intervju/saknas', request.url), { status: 404 })
  }
}

export const config = {
  matcher: [
    /*
     * Proxyn kostar en Edge-invokering per träff och gör en sessionsläsning
     * mot Supabase. Den ska därför bara röra det som faktiskt behöver session
     * eller attribution. Utöver byggda assets och mediefiler är nu undantagna:
     *
     * - sitemap.xml, robots.txt, manifest.webmanifest och llms.txt
     *   Rena maskinfiler. De har ingen session och ska ligga kvar i CDN:et.
     * - opengraph-image / twitter-image
     *   Genereras en gång och cachas. Cookien gjorde dem ocacheade.
     * - api/og (Räkna ut-resultatens delningsbilder)
     *   Samma skäl som opengraph-image: bilden är densamma för samma
     *   parametrar och ska ligga kvar i CDN:et utan session.
     * - api/cron
     *   Vercels schemaläggare autentiserar med egen hemlighet, inte session.
     * - _next i sin helhet, inte bara static och image
     *   RSC-hämtningar och prefetch gick tidigare genom proxyn.
     *
     * Övriga API-routes går kvar genom proxyn: de har egen auth där det
     * behövs, och updateSession blockerar bara PROTECTED_ROUTES.
     */
    '/((?!_next/|api/cron/|api/og/|favicon\\.ico|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|llms\\.txt|.*opengraph-image|.*twitter-image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff|woff2|ttf|otf|mp4|webm|txt|xml|json|pdf|css|js|map)$).*)',
  ],
}
