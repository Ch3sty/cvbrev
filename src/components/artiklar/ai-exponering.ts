/**
 * Gemensamt för tabellen i /artiklar/sakra-yrken-ai: typen för den bantade datan
 * (public/ai-jobben/yrken.json, byggd av scripts/ai-jobben/bygg-tabelldata.mjs) och
 * texterna som både servern och webbläsaren ritar. Ingen klientkod här.
 */

/** Fältkoderna, se nycklarna i bygg-tabelldata.mjs. */
export type Falt = 'hv' | 'hk' | 'lv' | 'lk' | 'b' | 's' | 'x'

export interface AiYrke {
  k: string
  n: string
  a: number
  f: number
  t: Falt
  e?: 'h' | 'l' | 'b'
  lo?: number
  hi?: number
  /** ILO som percentil 0 till 100 bland yrkena med ILO-värde (METOD.md). */
  ip?: number
  /** DAIOE 2025, generativ AI, DAIOE:s egen percentil 0 till 100. */
  dp?: number
  gl?: number
  gh?: number
  u?: 1
  af?: 'l' | 'm' | 'h'
  jm?: string
  p?: string
  d?: 1
  o?: 1 | 2
  cv?: string
}

export interface AiData {
  byggd: string
  ar: string
  barometer: string
  antal: number
  falt: Partial<Record<Falt, number>>
  yrken: AiYrke[]
}

/** Den statiska filen som webbläsaren hämtar. */
export const DATA_URL = '/ai-jobben/yrken.json'

/** Rader per steg i tabellen; servern ritar lika många, så att inget flyttar sig när datan kommit. */
export const STEG = 20

export const FALT_ORDNING: Falt[] = ['hv', 'hk', 'lv', 'lk', 'b', 's', 'x']

export const FALT_NAMN: Record<Falt, string> = {
  hv: 'Hög exponering, växande',
  hk: 'Hög exponering, krympande',
  lv: 'Låg exponering, växande',
  lk: 'Låg exponering, krympande',
  b: 'Blandad exponering',
  s: 'Stabilt antal anställda',
  x: 'Ingen ILO-data',
}

/** Kort etikett till filterknapparna. */
export const FALT_KORT: Record<Falt, string> = {
  hv: 'Hög, växande',
  hk: 'Hög, krympande',
  lv: 'Låg, växande',
  lk: 'Låg, krympande',
  b: 'Blandade',
  s: 'Stabila',
  x: 'Utan ILO-data',
}

/** ILO:s sex nivåer, 0 till 5. */
const NIVA = ['ej exponerat', 'minimal exponering', 'gradient 1, låg', 'gradient 2, måttlig', 'gradient 3, betydande', 'gradient 4, högst']

const AF_ORD = { l: 'Lägre grad', m: 'Måttlig grad', h: 'Högre grad' } as const

const tal = new Intl.NumberFormat('sv-SE')
const dec = (v: number) => (v / 100).toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const antalText = (n: number) => tal.format(n)

/** "+9 %", "−7,6 %", "0 %". Minustecknet är U+2212. */
export function forandringText(f: number): string {
  const v = Math.abs(f).toLocaleString('sv-SE', { maximumFractionDigits: 1 })
  return `${f > 0 ? '+' : f < 0 ? '−' : ''}${v} %`
}

/** "0,51" eller "0,14 till 0,25". */
export function iloVarde(y: AiYrke): string | null {
  if (y.lo == null || y.hi == null) return null
  return y.lo === y.hi ? dec(y.lo) : `${dec(y.lo)} till ${dec(y.hi)}`
}

/** "gradient 3, betydande" eller "ej exponerat till minimal exponering". */
export function iloNiva(y: AiYrke): string | null {
  if (y.gl == null || y.gh == null) return null
  return y.gl === y.gh ? NIVA[y.gl] : `${NIVA[y.gl]} till ${NIVA[y.gh]}`
}

export const afText = (y: AiYrke) => (y.af ? AF_ORD[y.af] : null)

/** "Stora möjligheter nu" och "efterfrågan väntas öka". */
export function barometerText(y: AiYrke): { nu: string; sikt: string | null } | null {
  if (!y.jm) return null
  const nu = `${y.jm.charAt(0).toUpperCase()}${y.jm.slice(1)} möjligheter nu`
  const sikt = y.p ? `efterfrågan väntas ${y.p}` : null
  return { nu, sikt }
}

/**
 * Jobbkartans vy för yrket: #vy-LÄN-SSYK-KOMMUN-KVARTAL (app.ts läser fragmentet).
 * Länet är kartans förval (01) och kommunen dess förval (1480), som på yrkessidorna.
 * Kvartalet läses som en siffra; går det inte blir länken /jobbkartan utan vy.
 */
export function jobbkartanHref(ssyk: string, kvartal: number): string {
  return kvartal >= 0 && kvartal <= 9 ? `/jobbkartan#vy-01-${ssyk}-1480-${kvartal}` : '/jobbkartan'
}

/** Mitten av ILO-spannet, bara för sorteringen. */
export const iloSortering = (y: AiYrke) => (y.lo == null || y.hi == null ? -1 : (y.lo + y.hi) / 2)

/** "Percentil 78", eller null när måttet saknar yrket. */
export const percentilText = (p: number | undefined) => (p == null ? null : `Percentil ${p}`)

/**
 * DAIOE-percentilen minus ILO-percentilen, null om något av måtten saknas. Positivt: DAIOE
 * rangordnar yrket högre än ILO (lärare, ingenjörer); negativt: ILO högre (butik, post).
 */
export const skillnadIloDaioe = (y: AiYrke) => (y.ip == null || y.dp == null ? null : y.dp - y.ip)

/** Från så många percentilenheter markeras raden som "stor skillnad mellan måtten". */
export const STOR_SKILLNAD = 30

export function skillnadText(y: AiYrke): string | null {
  const s = skillnadIloDaioe(y)
  if (s == null || Math.abs(s) < STOR_SKILLNAD) return null
  return s > 0 ? 'Stor skillnad: DAIOE rangordnar högre' : 'Stor skillnad: ILO rangordnar högre'
}

/** Sökningen ligger i src/lib/yrkesSok.ts, delad med Jobbkartan. */
export { matcharSok, sokStam } from '@/lib/yrkesSok'
