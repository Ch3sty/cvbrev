/**
 * Den tillfälliga sajtkartan med omdirigerade adresser (teknisk SEO
 * 2026-12-28, punkt 6): Google beskriver sajtkartor med gamla adresser som
 * ett sätt att få omdirigeringar upptäckta. Källorna ur svepet 15 dec
 * (redirects-svep-a/b/c), omtagets sex 301:or och de permanenta
 * omdirigeringarna i next.config.ts som pekar på innehåll (utan parametrar,
 * utan flöden och dashboard). Listan är inte filtrerad på visningar.
 *
 * Tas bort senast 1 mars 2027, tillsammans med raden i robots.ts.
 */
import { OMDIRIGERINGAR_SVEP_A } from './redirects-svep-a'
import { OMDIRIGERINGAR_SVEP_B } from './redirects-svep-b'
import { OMDIRIGERINGAR_SVEP_C } from './redirects-svep-c'
import { OMDIRIGERINGAR_OMTAG_V3 } from './redirects-omtag-v3'

/** Permanenta källor i next.config.ts (utan parametrar), uppräknade 2026-12-28. */
const NEXT_CONFIG_KALLOR: readonly string[] = [
  '/verktyg/cv-mallar',
  '/artiklar/cv-mall-gratis-guide',
  '/artiklar/cv-mall-word-gratis',
  '/artiklar/cv-mall-pdf-gratis',
  '/cv-mall-gratis-guide',
  '/cv-mall-word-gratis',
  '/cv-mallar/saljare',
  '/cv-mallar/butikssaljare',
  '/cv-mallar/barnskotare',
  '/cv-mallar/ingenjor',
  '/cv-mallar/larare',
  '/artiklar/hur-skriver-man-ett-personligt-brev',
  '/artiklar/tips-pa-personligt-brev',
  '/artiklar/bra-personligt-brev',
  '/artiklar/olika-kompetenser-typer',
  '/artiklar/kompetenser-cv-guide',
  '/artiklar/fardigheter-cv-exempel',
  '/rekryteringstester',
  '/authors',
  '/karriar',
  '/hur-skriver-man-personligt-brev',
  '/personligt-brev-saljare',
  '/skapa-brev',
  '/skapa-cv',
  '/analysera-cv',
  '/artiklar/personligt-brev-underskoterska',
  '/artiklar/personligt-brev-sjukskoterska',
  '/artiklar/personligt-brev-larare',
  '/artiklar/personligt-brev-student',
  '/artiklar/personligt-brev-sommarjobb',
  '/artiklar/personligt-brev-administrator',
  '/artiklar/personligt-brev-forskollarare',
  '/artiklar/personligt-brev-handlaggare',
  '/artiklar/personligt-brev-ingenjor',
  '/artiklar/personligt-brev-it',
  '/artiklar/personligt-brev-kurator',
  '/artiklar/personligt-brev-lagerarbetare',
  '/artiklar/personligt-brev-lakare',
  '/artiklar/personligt-brev-receptionist',
  '/artiklar/personligt-brev-stadare',
  '/artiklar/personligt-brev-lokalvardare',
  '/personligt-brev-exempel/stadare',
  '/artiklar/personligt-brev-barnskotare',
  '/artiklar/personligt-brev-butikssaljare',
  '/artiklar/personligt-brev-saljare',
  '/artiklar/personligt-brev-ekonomiassistent',
  '/artiklar/personligt-brev-personlig-assistent',
  '/artiklar/personligt-brev-butiksbitrade',
  '/artiklar/personligt-brev-butiksmedarbetare',
  '/artiklar/personligt-brev-servitris',
  '/artiklar/personligt-brev-restaurangbitrade',
  '/artiklar/personligt-brev-chef',
  '/artiklar/personligt-brev-projektledare',
  '/artiklar/personligt-brev-stadare-ny',
  '/artiklar/rekryteringstester-guide',
  '/artiklar/hur-avslutar-man-personligt-brev',
  '/artiklar/personligt-brev-exempel-roller',
  '/artiklar/personligt-brev-exempel-unga',
  '/artiklar/personligt-brev-chefsroll',
  '/artiklar/personligt-brev-forsta-jobb',
  '/artiklar/personligt-brev-vard-omsorg',
]

export const OMDIRIGERADE_KALLOR: readonly string[] = [
  ...new Set([
    ...[...OMDIRIGERINGAR_SVEP_A, ...OMDIRIGERINGAR_SVEP_B, ...OMDIRIGERINGAR_SVEP_C, ...OMDIRIGERINGAR_OMTAG_V3]
      .map((r) => r.source)
      .filter((s) => !/[:*(]/.test(s)),
    ...NEXT_CONFIG_KALLOR,
  ]),
]

export function omdirigeringarXml(baseUrl: string): string {
  const rader = OMDIRIGERADE_KALLOR.map((s) => `  <url><loc>${baseUrl}${s}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rader}\n</urlset>\n`
}
