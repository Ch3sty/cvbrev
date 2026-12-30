// src/lib/admin/kunder/urval.ts
//
// Vilka konton som hör till vilken ruta, och filtren i kundlistan.
//
// En enda regel för rutornas tal, listan, exporten och "Visa N kunder":
// allt räknas ur samma rader med funktionerna här. Då kan en ruta aldrig
// säga 5 medan listan visar 4.
//
// Ren modul, används av både server och klient.

import { PLAN_BY_KEY, type PlanKey } from '@/lib/plans/plans'
import { datumKort, klockslag } from '@/lib/admin/tomt'
import { periodUr, type Period } from './utveckling'
import { paketEtikett } from '@/app/admin/anvandare/format'

const DYGN = 86_400_000

/** En kund räknas som tyst efter så här många dagar utan aktivitet. */
export const TYST_DAGAR = 14
/** Ett konto räknas som nytt så här länge. */
export const NY_DAGAR = 7
/** Filtret "Prov inom 14 dagar". */
export const PROV_DAGAR = 14
export const SIDSTORLEK = 25
export const ANTAL_VECKOR = 8

/** Prenumerationer som lever i Stripe. trialing ges när adminen lagt till dagar. */
export const LEVANDE_STATUS: readonly string[] = ['active', 'trialing', 'past_due']

export interface KundRad {
  id: string
  epost: string | null
  namn: string | null
  skapad: string | null
  /** Senaste besöket eller aktiviteten, null när inget är loggat. */
  senast: string | null
  status: string | null
  /** Uppsagd men löper till periodens slut (cancel_at_period_end). */
  uppsagd: boolean
  periodSlut: string | null
  premiumTill: string | null
  premiumKalla: string | null
  scope: string | null
  planKey: PlanKey | null
  /** När paketet började (paket_started_at). */
  kundSedan: string | null
  undantag: 'admin' | 'test' | null
  /** Vad som ledde till kontot, till exempel smakprov:matrigma-test. */
  kalla: string | null
  referrer: string | null
  /** Har tackat nej till mejl från oss. */
  avbojt: boolean
  /** Nästa provdatum, YYYY-MM-DD. */
  provdatum: string | null
  brev: number
  cv: number
}

export interface ListRad extends KundRad {
  /** Klara tester per vecka i åtta veckor, äldst först. */
  veckor: number[]
  antalTester: number
  senasteTest: { typ: string; tid: string } | null
  /** Skälet i uppsägningsflödet. */
  skal: string | null
}

/** Så många kan markeras och mejlas på en gång. */
export const MAX_MARKERADE = 50
/** Så många kan få fler dagar på en gång. */
export const MAX_DAGAR_KONTON = 20
export type Mottagare = Pick<KundRad, 'id' | 'namn' | 'epost' | 'avbojt'>

export const GRUPPER = [
  { nyckel: 'alla', etikett: 'Alla användare' },
  { nyckel: 'betalar', etikett: 'Betalande användare' },
  { nyckel: 'slutar', etikett: 'Slutar snart' },
  { nyckel: 'tysta', etikett: 'Tysta betalande' },
  { nyckel: 'tidigare', etikett: 'Har betalat tidigare' },
  { nyckel: 'nya', etikett: 'Nya på sju dagar' },
] as const

export type Grupp = (typeof GRUPPER)[number]['nyckel']

export const PAKET = [
  { nyckel: 'premium', etikett: 'Premium' },
  { nyckel: 'dagspass', etikett: 'Dagspasset' },
  { nyckel: 'gratis', etikett: 'Gratis' },
  { nyckel: 'interna', etikett: 'Admin och test' },
] as const
export type Paket = (typeof PAKET)[number]['nyckel']

export const INNE = [
  { nyckel: '7', etikett: '7 dagar' },
  { nyckel: '30', etikett: '30 dagar' },
  { nyckel: 'tyst', etikett: `Mer än ${TYST_DAGAR} dagar sedan` },
] as const
export type Inne = (typeof INNE)[number]['nyckel']

export const FRAN = [
  { nyckel: 'google', etikett: 'Google' },
  { nyckel: 'bing', etikett: 'Bing' },
  { nyckel: 'direkt', etikett: 'Direkt' },
] as const
export type Fran = (typeof FRAN)[number]['nyckel']

export const SORTERINGAR = [
  { nyckel: 'senast', etikett: 'Senast inne' },
  { nyckel: 'nasta', etikett: 'Förnyas eller slutar först' },
  { nyckel: 'skapad', etikett: 'Nyaste kontot' },
  { nyckel: 'namn', etikett: 'Namn' },
] as const
export type Sortering = (typeof SORTERINGAR)[number]['nyckel']

export interface KundFilter {
  grupp: Grupp
  paket: Paket | ''
  inne: Inne | ''
  fran: Fran | ''
  /** acquisition_source.kalla, exakt. */
  kalla: string
  prov: boolean
  /** Kontot skapat från och med, till och med. YYYY-MM-DD i svensk tid. */
  skapatFran: string
  skapatTill: string
  /** Diagrammens period. Påverkar inte listan. */
  period: Period
  sok: string
  sortering: Sortering
  sida: number
}

export const STANDARDFILTER: KundFilter = {
  grupp: 'alla',
  paket: '',
  inne: '',
  fran: '',
  kalla: '',
  prov: false,
  skapatFran: '',
  skapatTill: '',
  period: '30',
  sok: '',
  sortering: 'senast',
  sida: 1,
}

type SokParametrar = Record<string, string | string[] | undefined>

function ur<T extends string>(lista: readonly { nyckel: T }[], v: string): T | '' {
  return lista.find((x) => x.nyckel === v)?.nyckel ?? ''
}

const dagUr = (v: string): string => (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : '')

/** Läser filtret ur adressen. Okända värden faller till standard. */
export function filterFranSok(sp: SokParametrar): KundFilter {
  const en = (n: string): string => {
    const v = sp[n]
    return ((Array.isArray(v) ? v[0] : v) ?? '').toString()
  }
  const sida = Number.parseInt(en('sida'), 10)
  // Äldre länkar skrev grupp=betalande.
  const grupp = en('grupp') === 'betalande' ? 'betalar' : en('grupp')
  return {
    grupp: ur(GRUPPER, grupp) || 'alla',
    paket: ur(PAKET, en('paket')),
    inne: ur(INNE, en('inne')),
    fran: ur(FRAN, en('fran')),
    kalla: en('kalla').slice(0, 120),
    prov: en('prov') === '1',
    skapatFran: dagUr(en('skapat')),
    skapatTill: dagUr(en('till')),
    period: periodUr(en('period')),
    sok: en('sok').trim().slice(0, 80),
    sortering: ur(SORTERINGAR, en('sortering')) || 'senast',
    sida: Number.isFinite(sida) && sida > 0 ? Math.min(sida, 10_000) : 1,
  }
}

/** Tillbaka till adressen, så att varje länk behåller filtret. */
export function sokFranFilter(f: KundFilter): string {
  const p = new URLSearchParams()
  if (f.grupp !== 'alla') p.set('grupp', f.grupp)
  if (f.paket) p.set('paket', f.paket)
  if (f.inne) p.set('inne', f.inne)
  if (f.fran) p.set('fran', f.fran)
  if (f.kalla) p.set('kalla', f.kalla)
  if (f.prov) p.set('prov', '1')
  if (f.skapatFran) p.set('skapat', f.skapatFran)
  if (f.skapatTill) p.set('till', f.skapatTill)
  if (f.period !== '30') p.set('period', f.period)
  if (f.sok) p.set('sok', f.sok)
  if (f.sortering !== 'senast') p.set('sortering', f.sortering)
  if (f.sida > 1) p.set('sida', String(f.sida))
  const s = p.toString()
  return s ? `?${s}` : ''
}

/** Antalet val i filterarket, för knappens siffra. */
export function antalFilter(f: KundFilter): number {
  return [f.paket, f.inne, f.fran, f.kalla, f.prov, f.skapatFran || f.skapatTill].filter(Boolean).length
}

/** Den senare av två tidpunkter. */
export const senaste = (a: string | null, b: string | null): string | null =>
  a && b ? (Date.parse(a) >= Date.parse(b) ? a : b) : (a ?? b)

const tidpunkt = (iso: string | null | undefined): number => (iso ? Date.parse(iso) : Number.NaN)
const framtid = (iso: string | null, nu: number): boolean => tidpunkt(iso) > nu

export const levande = (r: Pick<KundRad, 'status'>): boolean => LEVANDE_STATUS.includes(r.status ?? '')

export function harDagspass(r: KundRad, nu: number): boolean {
  return !levande(r) && Boolean(r.premiumKalla?.startsWith('onetime_')) && framtid(r.premiumTill, nu)
}

export function betalar(r: KundRad, nu: number): boolean {
  return levande(r) || harDagspass(r, nu)
}

export function arUppsagd(r: KundRad): boolean {
  return levande(r) && r.uppsagd
}

/** Betalar, men har inte varit inne på minst fjorton dagar. */
export function arTyst(r: KundRad, nu: number): boolean {
  if (!betalar(r, nu)) return false
  const senast = Math.max(
    ...[r.senast, r.kundSedan, r.senast ? null : r.skapad].map((v) => tidpunkt(v)).filter((v) => !Number.isNaN(v)),
    0
  )
  return senast < nu - TYST_DAGAR * DYGN
}

/** Har betalat tidigare men inte nu. */
export function arTidigare(r: KundRad, nu: number): boolean {
  if (betalar(r, nu)) return false
  return ['canceled', 'unpaid'].includes(r.status ?? '') || Boolean(r.premiumKalla?.startsWith('onetime_'))
}

export function iGrupp(r: KundRad, grupp: Grupp, nu: number): boolean {
  switch (grupp) {
    case 'betalar':
      return betalar(r, nu)
    case 'slutar':
      return arUppsagd(r)
    case 'tysta':
      return arTyst(r, nu)
    case 'tidigare':
      return arTidigare(r, nu)
    case 'nya':
      return tidpunkt(r.skapad) >= nu - NY_DAGAR * DYGN
    default:
      return true
  }
}

/** Rutornas tal. Adminkontot och testkontona räknas aldrig. */
export function raknaGrupper(rader: readonly KundRad[], nu: number): Record<Grupp, number> {
  const ut = Object.fromEntries(GRUPPER.map((g) => [g.nyckel, 0])) as Record<Grupp, number>
  for (const r of rader) {
    if (r.undantag) continue
    for (const g of GRUPPER) if (iGrupp(r, g.nyckel, nu)) ut[g.nyckel] += 1
  }
  return ut
}

function varifran(r: KundRad): Fran | null {
  const ref = (r.referrer ?? '').toLowerCase()
  if (/(^|\/\/|\.)google\.[a-z]/.test(ref) && !/gemini\.google|accounts\.google/.test(ref)) return 'google'
  if (/(^|\/\/|\.)bing\.com/.test(ref)) return 'bing'
  if (!ref && r.kalla) return 'direkt'
  return null
}

export function matchar(r: KundRad, f: KundFilter, nu: number): boolean {
  if (f.paket === 'interna' ? !r.undantag : r.undantag) return false
  if (!iGrupp(r, f.grupp, nu)) return false
  if (f.paket === 'premium' && !levande(r)) return false
  if (f.paket === 'dagspass' && !harDagspass(r, nu)) return false
  if (f.paket === 'gratis' && (betalar(r, nu) || framtid(r.premiumTill, nu))) return false

  if (f.inne) {
    const t = tidpunkt(r.senast)
    if (f.inne === 'tyst') {
      if (t >= nu - TYST_DAGAR * DYGN) return false
    } else if (!(t >= nu - Number(f.inne) * DYGN)) return false
  }
  if (f.skapatFran || f.skapatTill) {
    const dag = r.skapad ? dagISverige(r.skapad) : ''
    if (!dag || (f.skapatFran && dag < f.skapatFran) || (f.skapatTill && dag > f.skapatTill)) return false
  }
  if (f.fran && varifran(r) !== f.fran) return false
  if (f.kalla && r.kalla !== f.kalla) return false
  if (f.prov) {
    if (!r.provdatum) return false
    const n = dagarTill(r.provdatum, nu)
    if (n < 0 || n > PROV_DAGAR) return false
  }
  if (f.sok) {
    const s = f.sok.toLowerCase()
    if (!(r.epost ?? '').toLowerCase().includes(s) && !(r.namn ?? '').toLowerCase().includes(s)) return false
  }
  return true
}

export function sortera(rader: readonly KundRad[], sortering: Sortering, nu: number): KundRad[] {
  const fall = (iso: string | null) => (Number.isNaN(tidpunkt(iso)) ? 0 : tidpunkt(iso))
  const nasta = (r: KundRad) => {
    const t = tidpunkt(slutdatum(r, nu))
    return Number.isNaN(t) || t < nu ? Number.MAX_SAFE_INTEGER : t
  }
  const jamfor: Record<Sortering, (a: KundRad, b: KundRad) => number> = {
    senast: (a, b) => fall(b.senast) - fall(a.senast),
    skapad: (a, b) => fall(b.skapad) - fall(a.skapad),
    nasta: (a, b) => nasta(a) - nasta(b),
    namn: (a, b) => (a.namn || a.epost || '').localeCompare(b.namn || b.epost || '', 'sv'),
  }
  return [...rader].sort((a, b) => jamfor[sortering](a, b) || a.id.localeCompare(b.id))
}

/** Nästa dragning, sista dagen eller dagspassets slut. Null för gratis. */
export function slutdatum(r: KundRad, nu: number): string | null {
  if (levande(r)) return r.periodSlut
  return framtid(r.premiumTill, nu) ? r.premiumTill : null
}

/** Dagen i svensk tid, YYYY-MM-DD. */
export function dagISverige(t: string | number | Date): string {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Stockholm',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(t))
}

/** Hela dagar från i dag till dagen, i svensk tid. Negativt om den passerat. */
export function dagarTill(iso: string, nu: number): number {
  const dag = iso.length === 10 ? iso : dagISverige(iso)
  return Math.round((Date.parse(`${dag}T12:00:00Z`) - Date.parse(`${dagISverige(nu)}T12:00:00Z`)) / DYGN)
}

/** "i dag", "i morgon" eller "14 jan". */
export function narDag(iso: string, nu: number): string {
  const n = dagarTill(iso, nu)
  return n === 0 ? 'i dag' : n === 1 ? 'i morgon' : datumKort(iso)
}

/** "I dag", "I går", "27 dec" eller "12 nov 2025". */
export function narVar(iso: string, nu: number): string {
  const n = dagarTill(iso, nu)
  if (n === 0) return 'I dag'
  if (n === -1) return 'I går'
  const ar = dagISverige(iso).slice(0, 4)
  return ar === dagISverige(nu).slice(0, 4) ? datumKort(iso) : `${datumKort(iso)} ${ar}`
}

/** Samma dag, med klockslag när det är nära: "I dag 14.12". */
export function narMedTid(iso: string, nu: number): string {
  const n = dagarTill(iso, nu)
  return n > -7 ? `${narVar(iso, nu)} ${klockslag(iso)}` : narVar(iso, nu)
}

/** Rubriken över de konton som skapades under dagarna i filtret. */
export function skapadeRubrik(f: Pick<KundFilter, 'skapatFran' | 'skapatTill'>): string {
  const d = (x: string) => datumKort(`${x}T12:00:00Z`)
  if (f.skapatFran && f.skapatFran === f.skapatTill) return `Skapade ${d(f.skapatFran)}`
  if (f.skapatFran && f.skapatTill) return `Skapade ${d(f.skapatFran)} till ${d(f.skapatTill)}`
  return f.skapatFran ? `Skapade från ${d(f.skapatFran)}` : `Skapade till och med ${d(f.skapatTill)}`
}

export interface Etikett {
  text: string
  /** Kortare på mobil. */
  kort: string
  ton: 'ton' | 'rod' | 'orange' | 'neutral'
}

/** Etiketten längst till höger på raden. */
export function radEtikett(r: KundRad, nu: number): Etikett {
  const alltid = (text: string, ton: Etikett['ton']): Etikett => ({ text, kort: text, ton })
  if (r.undantag) return alltid(r.undantag === 'admin' ? 'Admin' : 'Testkonto', 'neutral')
  const slut = slutdatum(r, nu)
  if (levande(r)) {
    if (r.status === 'past_due') return alltid('Obetalt', 'rod')
    if (!slut) return alltid('Premium', 'ton')
    if (r.uppsagd) return alltid(`Slutar ${narDag(slut, nu)}`, 'rod')
    const nar = narDag(slut, nu)
    return {
      text: `Förnyas ${nar}`,
      kort: nar.charAt(0).toUpperCase() + nar.slice(1),
      ton: arTyst(r, nu) ? 'orange' : 'ton',
    }
  }
  if (slut) return alltid(`Till ${narDag(slut, nu)}`, 'ton')
  if (arTidigare(r, nu)) {
    const nar = r.periodSlut ?? r.premiumTill
    return alltid(nar && tidpunkt(nar) <= nu ? `Slutade ${datumKort(nar)}` : 'Slutade', 'neutral')
  }
  return alltid('Gratis', 'neutral')
}

/** Paketets namn. En prenumeration som fått extra dagar är fortfarande betald. */
export function paketNamnForKund(r: KundRad, nu: number): string {
  return paketEtikett(
    {
      undantag: null,
      subscription_status: levande(r) ? 'active' : r.status,
      premium_source: r.premiumKalla,
      premium_scope: r.scope,
      premium_until: r.premiumTill,
      planKey: r.planKey,
    },
    nu
  ).namn
}

/** Priset kunden betalar, i kronor. Null utan betalt paket. */
export function prisKronor(r: KundRad, nu: number): number | null {
  if (levande(r)) return r.planKey ? PLAN_BY_KEY[r.planKey].amount : null
  return harDagspass(r, nu) ? PLAN_BY_KEY.all_day.amount : null
}

const SLAG: Record<string, string> = { smakprov: 'Smakprovet', artikel: 'Artikeln' }

/** "smakprov:matrigma-test" blir "Smakprovet Matrigma test". */
export function kallaText(kalla: string | null): string | null {
  if (!kalla) return null
  if (kalla === 'direkt') return 'Direkt till registreringen'
  if (kalla === 'hubb') return 'Testernas startsida'
  const [slag, slug] = kalla.split(':')
  if (!slug) return kalla
  const namn = slug.replace(/-/g, ' ')
  return `${SLAG[slag] ?? slag} ${namn.charAt(0).toUpperCase()}${namn.slice(1)}`
}

/** "Google", "Bing" eller domänen kontot kom från. */
export function franText(r: Pick<KundRad, 'referrer' | 'kalla'>): string | null {
  const v = varifran(r as KundRad)
  if (v) return FRAN.find((f) => f.nyckel === v)?.etikett ?? null
  if (!r.referrer) return null
  return r.referrer.replace(/^[a-z-]+:\/\//i, '').split('/')[0].replace(/^www\./, '') || null
}

/** Skälen i uppsägningsflödet (cancel_intents.reason). */
export const SKAL: Record<string, string> = {
  fick_jobb: 'Fick jobb',
  for_dyrt: 'För dyrt',
  anvander_inte: 'Använder inte',
  saknar_funktion: 'Saknar en funktion',
}

/** Testaktivitet per vecka, äldst först. Den sista är de senaste sju dagarna. */
export function perVecka(tider: readonly string[], nu: number): number[] {
  const ut = Array.from({ length: ANTAL_VECKOR }, () => 0)
  for (const t of tider) {
    const v = Math.floor((nu - Date.parse(t)) / (7 * DYGN))
    if (v >= 0 && v < ANTAL_VECKOR) ut[ANTAL_VECKOR - 1 - v] += 1
  }
  return ut
}
