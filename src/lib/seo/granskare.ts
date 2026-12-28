/**
 * Avsändaren på sajtens texter: redaktionen på jobbcoach.ai
 * (docs/design/redaktionen-2026-12/plan-redaktion-utan-personer.md, avsnitt 2).
 *
 * En källa för artiklarna, yrkessidorna och rekryterarinsikterna: raden på
 * sidorna, bylinen och schemats author och publisher läser härifrån. Ingen
 * Person, inga påhittade namn. Om en verklig, namngiven granskare tas in
 * senare (planens frivilliga steg) är det ägarens beslut och läggs till här.
 *
 * Datumet på yrkessidornas rad är sidans riktiga ändringsdatum och ska vara
 * samma som dateModified i Article-schemat och lastModified i sajtkartan.
 */

import { SOCIALA_KONTON } from '@/lib/sociala-konton'

export const GRANSKARE_RAD = 'Granskad av redaktionen på jobbcoach.ai'

export const SAJT_URL = 'https://www.jobbcoach.ai'

/** Organisationens @id, samma i author, publisher och startsidans Organization. */
export const ORGANISATION_ID = `${SAJT_URL}/#organization`

/** Bylinen, avsändarkortet och policysidan. */
export const REDAKTIONEN = {
  namn: 'Redaktionen på jobbcoach.ai',
  href: '/redaktionen',
  lank: 'Så arbetar redaktionen',
  /** Meningen ur policyn i avsändarkortet. */
  mening: 'Varje artikel läses mening för mening och kontrolleras mot källorna innan den publiceras.',
} as const

/**
 * Logotypen i schemat: /icon.png (192 × 192, svarar 200). /logo.png finns inte
 * och gav 404 (teknisk SEO 2026-12-28, punkt 2). Google kräver minst 112 × 112.
 */
export const LOGO_URL = `${SAJT_URL}/icon.png`

/** Policysidan som publishingPrinciples pekar på. */
export const PUBLICERINGSPRINCIPER_URL = `${SAJT_URL}${REDAKTIONEN.href}`

/**
 * Organisationen som author i Article- och BlogPosting-schemat. Ingen Person.
 * En ren referens till samma nod som utgivaren (teknisk SEO 2026-12-28,
 * punkt 2): samma @id ska inte ha två url.
 */
export const GRANSKARE_ORGANISATION = {
  '@type': 'Organization',
  '@id': ORGANISATION_ID,
  name: 'Jobbcoach.ai',
} as const

/** Den enda Organization-noden med url, logotyp, publiceringsprinciper och sociala konton. */
export const UTGIVARE_ORGANISATION = {
  '@type': 'Organization',
  '@id': ORGANISATION_ID,
  name: 'Jobbcoach.ai',
  url: SAJT_URL,
  logo: { '@type': 'ImageObject', url: LOGO_URL },
  publishingPrinciples: PUBLICERINGSPRINCIPER_URL,
  sameAs: SOCIALA_KONTON,
} as const

const MANADER = [
  'januari', 'februari', 'mars', 'april', 'maj', 'juni',
  'juli', 'augusti', 'september', 'oktober', 'november', 'december',
]

/** "2026-12-14" blir "14 december 2026". Läses som datum, inte tid, så ingen tidszon flyttar dagen. */
export function datumILopptext(iso: string): string {
  const [ar, manad, dag] = iso.split('-').map(Number)
  return `${dag} ${MANADER[manad - 1]} ${ar}`
}
