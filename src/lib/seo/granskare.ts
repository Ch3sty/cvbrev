/**
 * Förtroenderaden på yrkessidorna (docs/seo-avstamning-2026-12-14.md, 5.6).
 *
 * Ägaren har inte bestämt vem som står som granskare. Tills dess står
 * redaktionen här, på ett enda ställe, och ingen av de fiktiva personerna i
 * src/lib/authors.ts. Byts texten mot en verklig person ändras bara den här
 * filen: raden på sidorna och schemats author läser härifrån.
 *
 * Datumet på raden är sidans riktiga ändringsdatum och ska vara samma som
 * dateModified i Article-schemat och lastModified i sajtkartan.
 */

export const GRANSKARE_RAD = 'Granskad av redaktionen på jobbcoach.ai'

export const SAJT_URL = 'https://www.jobbcoach.ai'

/** Organisationen som author i Article-schemat. Ingen Person. */
export const GRANSKARE_ORGANISATION = {
  '@type': 'Organization',
  name: 'jobbcoach.ai',
  url: SAJT_URL,
} as const

export const UTGIVARE_ORGANISATION = {
  '@type': 'Organization',
  name: 'jobbcoach.ai',
  url: SAJT_URL,
  logo: { '@type': 'ImageObject', url: `${SAJT_URL}/logo.png` },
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
