/**
 * Artiklarnas egna talserier, med samma förklaring i tre steg som testerna.
 * Uppgifterna är artiklarnas egna och finns inte i banken (vaktas av
 * scripts/talserier6/artiklar.cjs). Används av övningskortet på servern:
 * regeln och motorn lämnar aldrig servern, bara bågarna och stegen.
 */
import data from './talserier.json'
import { genomga6, type Bank6 } from '@/lib/talserierV1/m6/motor'
import { FORM_FRAGA, m, misstag6, kodaSvar, type Facit6, type Form6 } from '@/lib/talserierV1/m6/rita'

export interface ArtikelTalserie {
  id: string
  form: Form6
  sort: string
  rad: (number | null)[]
  facit: number[]
  regel: { t: string; [k: string]: unknown }
  /** Färdiga svar: ett tal eller ett talpar. */
  alternativ?: number[][]
  ratt?: number
  /** Varför varje svar är fel, i svarens ordning. */
  fel?: string[]
  /** Fem enskilda tal att välja två ur, som i I-provet. */
  val?: number[]
}

const ALLA = new Map((data as unknown as (ArtikelTalserie & { tabell?: boolean })[]).filter((q) => !q.tabell).map((q) => [q.id, q]))

export const artikelTalserie = (id: string): ArtikelTalserie | undefined => ALLA.get(id)
export const artikelTalserier = (): ArtikelTalserie[] => [...ALLA.values()]

/** Gånger och plus i samma steg finns inte som egen regel i testerna, där räknas de som steg som dubblas. */
function affin(q: ArtikelTalserie): Facit6 {
  const { k, c } = q.regel as unknown as { k: number; c: number }
  const tecken = c < 0 ? '−' : '+'
  let i = 0
  const x = q.rad.map((v) => v ?? q.facit[i++])
  const tom = (n: number) => q.rad[n] === null
  const utr = (n: number) => `${m(x[n - 1])} × ${k} ${tecken} ${Math.abs(c)} = ${m(x[n])}`
  const L = q.rad.flatMap((v, n) => (v === null ? [n] : []))
  return {
    form: q.form, rad: q.rad, val: [], sort: 'affin', facit: q.facit, regel: { t: 'affin' }, andra: null, fel: [], utr: L.map(utr),
    bagar: x.slice(1).map((_, n) => ({ f: [n], t: n + 1, x: `×${k} ${tecken}${Math.abs(c)}`, u: tom(n) || tom(n + 1) })),
    steg: [
      ['Prova gånger', `${m(x[0])} × ${k} = ${m(x[0] * k)}, men nästa tal är ${m(x[1])}. Och ${m(x[1])} × ${k} = ${m(x[1] * k)}, men nästa tal är ${m(x[2])}. Det skiljer ${Math.abs(c)} båda gångerna.`],
      ['Hitta regeln', `Varje tal är talet före gånger ${k}, ${c < 0 ? 'minus' : 'plus'} ${Math.abs(c)}.`],
      ['Räkna ut båda talen', `Ruta 1: ${utr(L[0])}. Ruta 2: ${utr(L[1])}.`],
    ],
  } as Facit6
}

/** Förklaringen till uppgiften: bågarna och de tre stegen. */
export function artikelFacit(id: string): Facit6 | null {
  const q = ALLA.get(id)
  if (!q) return null
  if (q.regel.t === 'affin') return affin(q)
  let i = 0
  const g = genomga6({ ...q, val: q.val ?? [], start: q.rad.map((v) => v ?? q.facit[i++]).slice(0, 2), niva: 'grund', p_prior: 0.5, fran: 6 } as unknown as Bank6)
  // Feltexterna följer med svaren, inte med spelaren.
  return { ...g, regel: { t: g.regel.t, ...(g.regel.ops ? { ops: g.regel.ops } : {}) }, fel: [], utr: [] } as Facit6
}

/** Två av fem tal: domen för varje ordnat par som är fel, med svarens platser som nyckel ("0,3"). */
export function tvaAvFem(q: ArtikelTalserie): Record<string, string> {
  const g = { ...genomga6({ ...q, start: q.rad.slice(0, 2), niva: 'grund', p_prior: 0.5, fran: 6 } as unknown as Bank6) }
  const ut: Record<string, string> = {}
  q.val!.forEach((a, i) =>
    q.val!.forEach((b, j) => {
      if (i === j || (a === q.facit[0] && b === q.facit[1])) return
      const fel = misstag6(g, kodaSvar(g, [a, b]))
      ut[`${i},${j}`] = fel.map((f) => (fel.length > 1 ? `${f.dom} ${f.varfor}` : f.varfor)).join(' ')
    })
  )
  return ut
}

/** Uppgiften som text, för skärmläsare. */
export function talserieText(q: ArtikelTalserie): string {
  const n = q.facit.length
  return `Talserie: ${q.rad.filter((v) => v !== null).map((v) => m(v!)).join(', ')}. ${n === 2 ? 'Två tal saknas sist.' : 'Ett tal saknas sist.'}`
}

export const talserieFraga = (q: ArtikelTalserie): string => (q.val ? FORM_FRAGA.par : q.facit.length === 2 ? 'Vilka två tal kommer härnäst, i ordning?' : 'Vilket tal kommer härnäst?')
