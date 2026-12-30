/**
 * Artiklarnas egna deduktiva uppgifter på brädet. De visas med facit och finns
 * därför inte i banken (scripts/deduktiv6/gen.cjs gör dem efter banken, så att
 * samma form aldrig förekommer två gånger).
 */
import data from './deduktiv6.json'
import { facit6, visad6 } from '@/lib/deduktivV1/d6/till'
import type { Facit6, Fraga6, Visad6 } from '@/lib/deduktivV1/d6/typer'

const ALLA = new Map((data as unknown as Fraga6[]).map((q) => [q.id, q]))
export const artikelDeduktivIdn = (): string[] => [...ALLA.keys()]

export interface ArtikelDeduktiv {
  /** Det läsaren ser före svaret, utan facit. */
  u: { nyckel: string; intro: string; villkor: string[]; fraga: string; options: string[]; v6: Visad6 }
  /** Lösningen i ord, för serverns HTML. */
  steg: { nr: number[]; text: string }[]
}

export function artikelDeduktiv(id: string): ArtikelDeduktiv | null {
  const q = ALLA.get(id)
  if (!q) return null
  return {
    u: { nyckel: q.id, intro: q.intro, villkor: q.villkor, fraga: q.fraga, options: q.alternativ ?? [], v6: visad6(q) },
    steg: q.steg.map(({ nr, text }) => ({ nr, text })),
  }
}

export function artikelDeduktivFacit(id: string): Facit6 | null {
  const q = ALLA.get(id)
  return q ? facit6(q, (q.alternativ ?? []).map((_, i) => i)) : null
}
