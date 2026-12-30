/**
 * Från källa till konto till kund. Rena funktioner över profilernas
 * acquisition_source.
 *
 * Kakan sparar varifrån besökaren kom i referrer (bara domänen) och
 * utm_source. Fältet kalla säger var på sajten kontot skapades och är alltså
 * ingen trafikkälla, utom värdena direkt och app_*.
 */

export const KALLOR = [
  { nyckel: 'google', namn: 'Google', fran: 'från Google' },
  { nyckel: 'direkt', namn: 'Direkt', fran: 'direkt till sajten' },
  { nyckel: 'okand', namn: 'Okänd', fran: 'från okänt håll' },
  { nyckel: 'andra', namn: 'Andra sajter', fran: 'från andra sajter' },
  { nyckel: 'bing', namn: 'Bing', fran: 'från Bing' },
  { nyckel: 'ai', namn: 'AI-tjänster', fran: 'från AI-tjänster' },
  { nyckel: 'app', namn: 'Appen', fran: 'från appen' },
] as const
export type KallNyckel = (typeof KALLOR)[number]['nyckel']

const AI = /(gemini\.google|bard\.google|chatgpt|openai|perplexity|copilot|claude\.ai|anthropic|deepseek|mistral\.ai|grok|you\.com)/
const GOOGLE = /^(google|(www\.)?google\.[a-z]{2,3}(\.[a-z]{2})?|com\.google\.android\.googlequicksearchbox)$/
const EGEN = /(^|\.)jobbcoach\.ai$/

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim().toLowerCase() : ''
}

function vard(v: string): string {
  return v.replace(/^[a-z-]+:\/\//, '').split(/[/?#:]/)[0]
}

export function klassaKalla(acq: unknown): KallNyckel {
  if (!acq || typeof acq !== 'object' || Array.isArray(acq)) return 'okand'
  const o = acq as Record<string, unknown>
  if (!Object.keys(o).length) return 'okand'
  if (str(o.kalla).startsWith('app_')) return 'app'
  let ref = vard(str(o.referrer))
  // Vår egen adress och Googles inloggning säger inget om var besöket började.
  if (EGEN.test(ref) || ref === 'accounts.google.com') ref = ''
  const v = ref || vard(str(o.utm_source))
  if (!v) return 'direkt'
  if (AI.test(v)) return 'ai'
  if (GOOGLE.test(v)) return 'google'
  if (/(^|\.)bing(\.com)?$/.test(v)) return 'bing'
  return 'andra'
}

/** Sökvägen utan frågesträng och avslutande snedstreck, null när den saknas. */
export function forstaSidan(acq: unknown): string | null {
  const p = acq && typeof acq === 'object' ? (acq as Record<string, unknown>).landing_path : null
  if (typeof p !== 'string' || !p.trim()) return null
  const ren = p.trim().split(/[?#]/)[0].replace(/\/+$/, '')
  return ren || '/'
}

const NAMN: Record<string, string> = {
  '/': 'Startsidan',
  '/app': 'Appen',
  '/artiklar/matrigma-test': 'Matrigma-test',
  '/artiklar/alva-labs-logiktest': 'Alva Labs logiktest',
  '/artiklar/logiska-tester': 'Logiska tester',
  '/artiklar/map-test-personlighetstest': 'MAP-test',
  '/artiklar/i-prov': 'I-prov',
  '/artiklar/ats-vanligt-cv': 'ATS-vänligt CV',
  '/artiklar/aon-cut-e-test': 'Aon cut-e-test',
  '/artiklar/soka-sommarjobb': 'Söka sommarjobb',
  '/verktyg/skapa-cv': 'Skapa CV',
  '/verktyg/cv-analys': 'CV-analys',
  '/verktyg/rekryteringstester/prova': 'Prova ett test',
}

/** Ett läsbart namn. Okända sidor får sin adress i klartext, utan gissade å, ä och ö. */
export function sidNamn(path: string): string {
  if (NAMN[path]) return NAMN[path]
  const [mapp, ...rest] = path.replace(/^\//, '').split('/')
  const slug = rest[rest.length - 1]
  if (!slug) return path
  const ord = slug.split('-').map((o) => (o === 'cv' ? 'CV' : o === 'ai' ? 'AI' : o)).join(' ')
  const text = ord.charAt(0).toUpperCase() + ord.slice(1)
  if (mapp === 'cv-exempel') return `CV-exempel, ${ord}`
  if (mapp === 'cv-mallar') return `CV-mallar, ${ord}`
  if (mapp === 'personligt-brev-exempel') return `Brevexempel, ${ord}`
  return text
}

export interface NyttKonto {
  kalla: KallNyckel
  sida: string | null
  /** Har köpt någon gång. */
  kund: boolean
  /** Betalar i dag. */
  betalar: boolean
}

export interface Rad {
  nyckel: string
  namn: string
  konton: number
  kunder: number
}

export interface KallData {
  konton: number
  kunder: number
  betalar: number
  kallor: Rad[]
  sidor: Rad[]
  utanSida: number
}

export function sammanstallKallor(nya: readonly NyttKonto[]): KallData {
  const kallor = new Map<string, Rad>()
  const sidor = new Map<string, Rad>()
  const rakna = (m: Map<string, Rad>, nyckel: string, namn: string, kund: boolean) => {
    const r = m.get(nyckel) ?? { nyckel, namn, konton: 0, kunder: 0 }
    r.konton += 1
    if (kund) r.kunder += 1
    m.set(nyckel, r)
  }
  for (const k of nya) {
    rakna(kallor, k.kalla, KALLOR.find((x) => x.nyckel === k.kalla)!.namn, k.kund)
    if (k.sida) rakna(sidor, k.sida, sidNamn(k.sida), k.kund)
  }
  return {
    konton: nya.length,
    kunder: nya.filter((k) => k.kund).length,
    betalar: nya.filter((k) => k.betalar).length,
    kallor: [...kallor.values()].sort((a, b) => b.konton - a.konton || b.kunder - a.kunder),
    // Sidorna som ger kunder först, sedan de som ger flest konton.
    sidor: [...sidor.values()].sort((a, b) => b.kunder - a.kunder || b.konton - a.konton || a.namn.localeCompare(b.namn, 'sv')),
    utanSida: nya.filter((k) => !k.sida).length,
  }
}

/** Rubriken: källan som gav flest kunder. */
export function kallRubrik(d: KallData, dagar: number): string {
  if (!d.konton) return `Inga nya konton på ${dagar} dagar`
  if (!d.kunder) return `Ingen av de nya har köpt än`
  const kanda = d.kallor.filter((k) => k.nyckel !== 'okand' && k.kunder > 0).sort((a, b) => b.kunder - a.kunder)
  const kund = d.kunder === 1 ? 'ny betalande användare' : 'nya betalande användare'
  if (!kanda.length || (kanda[1] && kanda[1].kunder === kanda[0].kunder)) return `${d.kunder} ${kund} på ${dagar} dagar`
  const fran = KALLOR.find((k) => k.nyckel === kanda[0].nyckel)!.fran
  if (d.kunder === 1) return `Den nya betalande användaren kom ${fran}`
  return `${kanda[0].kunder} av ${d.kunder} betalande användare kom ${fran}`
}

/* ------------------------------------------------------------- flödesbilden */

export interface Band {
  nyckel: string
  /** Vänster och höger över- och underkant. */
  v0: number
  v1: number
  h0: number
  h1: number
}

export interface Flode {
  hojd: number
  vanster: (Rad & { y: number; h: number })[]
  gratis: Band[]
  kunder: Band[]
  kundBlock: { y: number; h: number }
  gratisBlock: { y: number; h: number }
}

/** Kundernas sida ritas tre gånger så hög, annars syns de inte. Antalen står bredvid. */
const KUND_SKALA = 3
const YTA = 210

export function byggFlode(kallor: readonly Rad[]): Flode {
  const konton = kallor.reduce((s, k) => s + k.konton, 0)
  const kunder = kallor.reduce((s, k) => s + k.kunder, 0)
  const f = konton ? YTA / konton : 0
  const kundH = Math.min(110, kunder * f * KUND_SKALA)
  const kf = kunder ? kundH / kunder : 0
  let y = 8
  let ky = 28
  let gy = ky + Math.max(kundH, 36) + 28
  const kundBlock = { y: ky, h: kundH }
  const gratisBlock = { y: gy, h: (konton - kunder) * f }
  const ut: Flode = { hojd: 0, vanster: [], gratis: [], kunder: [], kundBlock, gratisBlock }
  for (const k of kallor) {
    const h = k.konton * f
    const kh = k.kunder * f
    ut.vanster.push({ ...k, y, h: Math.max(h, 4) })
    if (k.kunder) {
      ut.kunder.push({ nyckel: k.nyckel, v0: y, v1: y + Math.max(kh, 2), h0: ky, h1: ky + k.kunder * kf })
      ky += k.kunder * kf
    }
    if (k.konton > k.kunder) {
      const gh = h - kh
      ut.gratis.push({ nyckel: k.nyckel, v0: y + kh, v1: y + h, h0: gy, h1: gy + gh })
      gy += gh
    }
    // Minst 24 px per rad, så att etiketterna aldrig krockar.
    y += Math.max(h, 4) + Math.max(9, 24 - h)
  }
  ut.hojd = Math.ceil(Math.max(y, gratisBlock.y + Math.max(gratisBlock.h, 40)) + 8)
  return ut
}

/* ------------------------------------------------------------ klick per dag */

export interface KlickPunkt {
  dag: string
  klick: number
  snitt: number
}

/** Dagarna med data, med snittet över de sju senaste kalenderdagarna. */
export function klickSnitt(serie: readonly { dag: string; klick: number | null }[], visa = 60): KlickPunkt[] {
  const ut: KlickPunkt[] = []
  serie.forEach((r, i) => {
    if (r.klick === null) return
    const fonster = serie.slice(Math.max(0, i - 6), i + 1).filter((x) => x.klick !== null)
    ut.push({ dag: r.dag, klick: r.klick, snitt: fonster.reduce((s, x) => s + (x.klick as number), 0) / fonster.length })
  })
  return ut.slice(-visa)
}

/** Ett jämnt tak för skalan med fyra steg. */
export function skalTak(max: number): number {
  for (const t of [4, 8, 20, 40, 60, 80, 100, 200, 400, 600, 800, 1000, 2000, 4000, 10000]) if (max <= t) return t
  return Math.ceil(max / 10000) * 10000
}
