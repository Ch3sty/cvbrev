/**
 * Prövningen av sidan före köpet (`fran`), skild från tack.ts så att skalet
 * (flodeshistorik.ts, laddas på varje inloggad sida) kan pröva sökvägen utan
 * att dra in tacksidans texter. Ren och klientsäker, inga importer.
 *
 * `fran` kommer utifrån (kassans returadress) och blir en länk på tacksidan.
 * Därför godkänns bara en intern sökväg under /dashboard: aldrig en extern
 * adress, ett schema, två snedstreck i rad, omvänt snedstreck, punkter i
 * sökvägen, mellanslag eller citattecken (öppen omdirigering).
 */

const FRAN_MAX = 200
/**
 * Sökvägen: /dashboard följt av segment med bokstäver, siffror, _ och -.
 * Frågesträngen: bokstäver, siffror, _, -, =, &, % och punkt.
 */
const FRAN_FORMAT = /^\/dashboard(\/[A-Za-z0-9_\-/]*)?(\?[A-Za-z0-9_\-=&%.]*)?$/
const FRAN_UTESLUTEN = [
  '/dashboard/valj-spar',
  '/dashboard/vecka',
  '/dashboard/valkommen',
  '/dashboard/installningar',
  '/dashboard/profil/prenumeration',
  '/dashboard/kontakt',
  '/dashboard/bugg-feedback',
]

/** Sökvägen utan frågesträng och avslutande snedstreck. */
export function sokvagUtanFraga(fran: string): string {
  const p = fran.split('?')[0].replace(/\/+$/, '')
  return p || '/dashboard'
}

/** Sant om sökvägen är prefixet eller ligger under det. */
export function under(p: string, prefix: string): boolean {
  return p === prefix || p.startsWith(prefix + '/')
}

/**
 * Sidan köparen stod på, prövad hårt (spec 2.2): en intern sökväg under
 * /dashboard, högst 200 tecken, utan två snedstreck i rad, och inte
 * köpsteget, tacksidan, välkomsten, inställningarna, prenumerationen,
 * kontakten eller felrapporten. Prövas i skalet, i kassan och på tacksidan.
 */
export function arTackFran(v: unknown): v is string {
  if (typeof v !== 'string' || v.length === 0 || v.length > FRAN_MAX) return false
  if (!FRAN_FORMAT.test(v)) return false
  if (v.includes('//')) return false
  const p = sokvagUtanFraga(v)
  return !FRAN_UTESLUTEN.some((x) => under(p, x))
}
