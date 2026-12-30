/**
 * Artiklarnas egna figurserier, ritade och förklarade som i testerna. De visas
 * med facit och finns därför inte i banken (vaktas av scripts/figurserier6/artiklar.cjs).
 * Reglerna lämnar aldrig servern, bara figurerna och de färdiga stegen.
 */
import data from './figurer6.json'
import { cell, facit6, figurer, varforFel, visad6, type Fraga6 } from '@/lib/figurserierV1/f6/genomgang'
import { FORMNAMN } from '@/lib/figurserierV1/f6/ritare'
import type { Facit6 } from '@/lib/figurserierV1/f6/rita'
import type { Fs6Cell } from '@/lib/logicTestV7/types.v7'

const ALLA = new Map((data as unknown as Fraga6[]).map((q) => [q.id, q]))
export const artikelFigurIdn = (): string[] => [...ALLA.keys()]

/* ------------------------------------------------ Figurerna som text (V14) */

const HALL = ['uppåt', 'snett uppåt höger', 'åt höger', 'snett nedåt höger', 'nedåt', 'snett nedåt vänster', 'åt vänster', 'snett uppåt vänster']
const RUTNAMN = ['övre vänstra', 'övre mitten', 'övre högra', 'mitten vänster', 'mitten', 'mitten höger', 'nedre vänstra', 'nedre mitten', 'nedre högra']
const FYLL = ['svart', 'vit', 'randig']
const VRIDFORM: Record<string, string> = { pil: 'pil', flagga: 'flagga' }
const namn = (f: string) => (FORMNAMN as Record<string, string>)[f]
const PERM3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]

/** En figur i ord, för skärmläsare. */
function iOrd(q: Fraga6, s: number[]): string {
  const v = (k: string) => s[q.delar.findIndex((d) => d.k === k)]
  const mitt = (k: string, form = 'cirkel') => (v(k) === undefined ? '' : `, ${FYLL[v(k)]} ${form} i mitten`)
  if (q.varld === 'vrid') return `${FYLL[v('f') ?? 0]} ${VRIDFORM[q.val.form]} vriden ${HALL[v('g')]}`
  if (q.varld === 'sol') return `${v('n')} ${v('l') ? 'långa' : 'korta'} strålar${mitt('f', namn(q.val.former[0]))}`
  if (q.varld === 'brade') return `cirkeln på kantruta ${v('p0') + 1}${mitt('m', namn(q.val.mitt))}`
  if (q.varld === 'tarta') return (v('n') === undefined ? `fält ${v('a') + 1} svart` : `${v('n')} svarta fält från klockan tolv`) + mitt('m')
  if (q.varld === 'trio') return PERM3[v('o')].map((i, plats) => `${plats === v('x') ? 'svart ' : ''}${namn(q.val.former[i])}`).join(', ')
  if (q.varld === 'antal') return `${v('b')} svarta och ${v('n') - v('b')} vita ${{ cirkel: 'cirklar', kvadrat: 'kvadrater', triangel: 'trianglar' }[q.val.former[v('o')] as 'cirkel']}`
  if (q.varld === 'sicksack') return `sicksacklinje med ${v('n')} streck, ${namn(q.val.af[v('a')])} till vänster och ${namn(q.val.bf[v('b')])} till höger`
  if (q.varld === 'rutor') return `svart i ${RUTNAMN.filter((_, i) => (s[0] >> i) & 1).join(', ')}`
  throw new Error(`figurer6: ${q.varld} saknar beskrivning`)
}

const INLEDNING: Record<string, string> = {
  brade: ' Figurerna är rutnät om fyra gånger fyra rutor. Kantrutorna räknas medurs från övre vänstra hörnet, ett till tolv.',
  tarta: ' Figurerna är cirklar delade i åtta fält, räknade medurs från klockan tolv, ett till åtta.',
  rutor: ' Figurerna är rutnät om tre gånger tre rutor. Figur 1 och 2 ger figur 3, och figur 4 och 5 ger figur 6.',
}

function beskrivning(q: Fraga6, rad: number[][]): string {
  const figur = (s: number[], i: number) => (i === q.lucka ? `${i + 1}: tom ruta` : `${i + 1}: ${iOrd(q, s)}`)
  if (q.rad) return `Nio figurer i valfri ordning. ${rad.map(figur).join('. ')}.`
  return `Rad med ${rad.length} rutor där ruta ${q.lucka! + 1} är tom.${INLEDNING[q.varld] ?? ''} ${rad.map(figur).join('. ')}. ${q.alt!.map((s, i) => `Alternativ ${'ABCDEF'[i]}: ${iOrd(q, s)}`).join('. ')}.`
}

/* -------------------------------------------------------------- Uppgiften */

export interface ArtikelFigur {
  /** Raden med null i luckan. Tom när figurerna själva är svaren. */
  celler: (Fs6Cell | null)[]
  alternativ: Fs6Cell[]
  ratt: number
  fraga: string
  /** Står under frågan när uppgiften inte är en vanlig rad. */
  hjalp: string | null
  beskrivning: string
  /** Varför varje svar är fel, i svarens ordning, tomt för det rätta. */
  fel: string[]
  facit: Facit6
  /** Bryter mönstret och Hör inte ihop: svaren har nummer i stället för bokstav. */
  udda: boolean
  ihop: boolean
}

export function artikelFigur(id: string): ArtikelFigur | null {
  const q = ALLA.get(id)
  if (!q) return null
  const rad = figurer(q)
  const v = visad6(q)
  const udda = q.lucka === undefined
  const ratt = q.svar!
  const alt = udda ? rad : q.alt!
  return {
    celler: udda ? [] : rad.map((s, i) => (i === q.lucka ? null : cell(q, s))),
    alternativ: alt.map((s) => cell(q, s)),
    ratt,
    fraga: v.rubrik,
    hjalp: udda || q.op ? v.hjalp : null,
    beskrivning: beskrivning(q, rad),
    fel: alt.map((s, i) => (i === ratt ? '' : udda ? 'Den figuren följer samma regel som de andra.' : varforFel(q, s))),
    facit: facit6(q, udda ? null : ratt),
    udda,
    ihop: q.format === 'ihop',
  }
}
