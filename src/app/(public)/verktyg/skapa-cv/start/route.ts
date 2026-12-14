/**
 * Startbladets formulär på /verktyg/skapa-cv postar hit med GET (?yrke=,
 * ?start=ladda|skriv), så att det fungerar utan JavaScript. Vi skickar vidare
 * till registreringen med byggaren som mål (../startval.ts). Ingen sida,
 * inget sparas.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { CV_GALLERI } from '@/app/(public)/exempel/components/galleri-data'
import { lasStartval, startvalHref } from '../startval'

/**
 * Galleriets kort skickar yrkets slug (anvandHref i src/components/galleri/data.ts).
 * Är yrke en känd slug blir titeln yrkets namn, annars står texten som den är.
 */
function titelFor(yrke: string | null): string | null {
  if (!yrke || !/^[a-z0-9-]+$/.test(yrke)) return yrke
  return CV_GALLERI.find((y) => y.slug === yrke)?.namn ?? yrke
}

export function GET(req: NextRequest) {
  const sok = req.nextUrl.searchParams
  const mal = startvalHref(titelFor(sok.get('yrke')), lasStartval(sok.get('start')), sok.get('mall'))
  const res = NextResponse.redirect(new URL(mal, req.nextUrl.origin), 303)
  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  res.headers.set('Cache-Control', 'no-store')
  return res
}
