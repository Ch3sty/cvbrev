/**
 * "Senast granskad" i artikeln (docs/design/redaktionen-2026-12, planen avsnitt 4).
 *
 * Ordningen:
 *   1. frontmatter granskad, när fältet finns
 *   2. faktagranskningen 2026-11-15 för de artiklar som har underlag i
 *      docs/qa/faktagranskning-2026-11, men aldrig före publiceringsdagen
 *   3. annars publiceringsdagen
 *
 * Aldrig byggdagen. Datumen hanteras som text (åååå-mm-dd), så ingen
 * tidszon flyttar dagen.
 */

import { FAKTAGRANSKADE, FAKTAGRANSKNING_DATUM } from './faktagranskade'

export type Rattelse = { datum: string; text: string }

/** YAML utan citattecken blir ett Date-objekt i gray-matter; allt blir åååå-mm-dd. */
export function isoDag(v: unknown): string | undefined {
  if (v instanceof Date && !Number.isNaN(v.getTime())) return v.toISOString().slice(0, 10)
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10)
  return undefined
}

export function granskadDatum(
  post: { slug: string; date: string; granskad?: unknown },
  underlag: ReadonlySet<string> = FAKTAGRANSKADE
): string {
  const egen = isoDag(post.granskad)
  if (egen) return egen
  const publicerad = isoDag(post.date) ?? post.date
  if (underlag.has(post.slug)) return publicerad > FAKTAGRANSKNING_DATUM ? publicerad : FAKTAGRANSKNING_DATUM
  return publicerad
}

/** Rättelserna ur frontmatter, nyast först. Rader utan datum eller text faller bort. */
export function rattelser(v: unknown): Rattelse[] {
  if (!Array.isArray(v)) return []
  return v
    .map((r) => {
      const datum = isoDag((r as { datum?: unknown })?.datum)
      const text = typeof (r as { text?: unknown })?.text === 'string' ? (r as { text: string }).text.trim() : ''
      return datum && text ? { datum, text } : null
    })
    .filter((r): r is Rattelse => r !== null)
    .sort((a, b) => (a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : 0))
}
