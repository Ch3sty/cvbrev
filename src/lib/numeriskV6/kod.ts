/** Svarens koder i version 6. Rena funktioner för servern och klienten. */
import type { Facit6, Fel6 } from './typer'

export const kodTal = (v: number): number => Math.round(v * 100)
export const talUrKod = (k: number): number => k / 100
export const kodOrdning = (o: readonly number[]): number => Number('1' + o.join(''))
export const ordningUrKod = (k: number): number[] => [...String(k).slice(1)].map(Number)
/** De fria svarssätten har inga alternativ: koden är svaret. */
export const arKod = (s: unknown): s is string => typeof s === 'string' && /^\d{1,12}$/.test(s)

const NB = '\u00a0'
/** Vad det egna svaret beror på, null för rätt svar och för fel vi inte känner igen. */
export function fel6(f: Facit6, valt: number | null): Fel6 | null {
  if (valt === null) return null
  if (f.form === 'v' || f.form === 'w') return f.fel[valt] ?? null
  if (f.form !== 'r') return f.fel.find((x) => x && x.v !== undefined && kodTal(x.v) === valt) ?? null
  const mitt = ordningUrKod(valt)
  const k = mitt.findIndex((x, i) => x !== f.ordning?.[i])
  const a = f.lista?.[mitt[k]]
  const b = f.lista?.[f.ordning?.[k] ?? -1]
  if (k < 0 || !a || !b) return null
  const e = f.pc ? NB + '%' : ''
  return { typ: 'jamfor', text: `Du satte ${a.lit} på plats ${k + 1}. Där ska ${b.lit} stå: ${b.lit} har ${b.vt}${e} och ${a.lit} har ${a.vt}${e}.` }
}
