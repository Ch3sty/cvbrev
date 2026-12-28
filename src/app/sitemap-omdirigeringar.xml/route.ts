/**
 * /sitemap-omdirigeringar.xml: den tillfälliga sajtkartan med omdirigerade
 * adresser (teknisk SEO 2026-12-28, punkt 6). Listad i robots.ts, så ingen
 * inskickning i Search Console behövs. Tas bort senast 1 mars 2027.
 */
import { omdirigeringarXml } from '@/lib/seo/sajtkarta-omdirigeringar'

export const revalidate = false

export function GET() {
  return new Response(omdirigeringarXml('https://www.jobbcoach.ai'), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
