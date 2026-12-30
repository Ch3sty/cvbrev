// src/lib/artikelfigurer/matriser8.server.ts
// =============================================================================
// Artiklarnas egna matriser i samma ritning och med samma regelsteg som testens
// bankversion 8. Byggda med bankens generator och prövade av samma oberoende
// lösare (exakt ett rätt svar), men de står inte i någon bank: facit visas
// öppet i artiklarna. matriser8.test.ts stoppar en uppgift som också finns i
// en bank. Bara server: filen har facit.
// =============================================================================

import type { LayeredCell, MatrisRegler } from '@/lib/logicTestV7/layered.v7'
import type { M8Varden } from '@/lib/logicTestV7/m8/ritare'
import { beskrivRuta8, likaRad, steg8, type M8Rad } from '@/lib/logicTestV7/m8/regler.server'
import rader from './matriser8.json'

export interface Artikelmatris {
  id: string
  /** Åtta figurer och null i luckan. */
  celler: (LayeredCell | null)[]
  options: LayeredCell[]
  correctAnswer: number
  beskrivning: string
  regler: MatrisRegler
  /** Varför varje fel svar är fel. Tomt när artikelns egen text redan säger det. */
  fel: string[]
}

export const ARTIKELMATRISER = rader as unknown as M8Rad[]

const BOKSTAV = (i: number) => String.fromCharCode(65 + i)

function bygg(q: M8Rad): Artikelmatris {
  const cell = (c: M8Varden): LayeredCell => ({ kind: 'm8', v: q.v, c })
  const b = (c: M8Varden) => beskrivRuta8(q, c)
  const rad = (i: number) => q.c.slice(i * 3, i * 3 + 3).map(b)
  return {
    id: q.id,
    celler: [...q.c.map(cell), null],
    options: q.alt.map(cell),
    correctAnswer: q.svar,
    beskrivning:
      `Matris med tre rader och tre kolumner, den nedre högra rutan är tom. Rad ett: ${rad(0).join('; ')}. Rad två: ${rad(1).join('; ')}. ` +
      `Rad tre: ${rad(2).join('; ')}; den tomma rutan. ${q.alt.map((c, i) => `${i ? '' : 'Alternativ '}${BOKSTAV(i)}: ${b(c)}.`).join(' ')}`,
    regler: { steg: steg8(q), lika: likaRad(q) },
    fel: q.fel,
  }
}

export const MATRISER8: ReadonlyMap<string, Artikelmatris> = new Map(ARTIKELMATRISER.map((q) => [q.id, bygg(q)]))
