// src/lib/admin/resan/resan.ts
//
// Köp och avhopp: vad som ledde till varje köp, och vad kunderna gjorde och
// inte gjorde innan de slutade. Rena funktioner, ingen databas.
//
// Köpdagen är profiles.paket_started_at. Webhooken skriver om den vid varje
// ny prenumeration och varje dagspass (skrivPaketStart), men inte vid en
// förnyelse. Den som köpt flera gånger räknas därför från sitt senaste köp.
//
// Texterna säger vad som hände, aldrig varför.

import { antalOrd, dagarMellan, datumSmal, datumUt } from '@/app/api/admin/oversikt/vy'
import { svenskDag } from '@/app/api/admin/oversikt/sedanIgar'
import { KALLOR, forstaSidan, klassaKalla, sidNamn } from '@/components/admin/trafik/kallor'

const MIN = 60_000
const TIM = 60 * MIN
const DYGN = 24 * TIM

/** Sidvisningar sparas från den här dagen. Köp före den går inte att följa. */
export const SIDVISNINGAR_FRAN = '2026-03-27'
/** Övningspassen och övningsproven kom i drift den här dagen. */
export const PASS_FRAN = '2026-10-11'
/** Så många dagar utan besök före uppsägningen räknas som tyst. */
export const TYST_DAGAR = 5
/** Remsan visar köp så här långt bakåt. */
export const REMSA_DAGAR = 60
/** Under så här många kunder i en grupp står det att jämförelsen är en ledtråd. */
export const FA_KUNDER = 20
export const MAX_STEG = 6

// ---------------------------------------------------------------------------
// Underlag
// ---------------------------------------------------------------------------

export interface Kund {
  id: string
  skapad: string
  kopt: string
  status: string | null
  uppsagd: boolean
  kalla: unknown
}

export interface Aktivitet {
  user_id: string
  activity_type: string
  created_at: string
  path: string | null
  score: string | null
  total: string | null
  anonym: string | null
}

export interface Pass {
  id: string
  user_id: string
  /** test_type, eller "personlighet". */
  typ: string
  started_at: string | null
  completed_at: string | null
  score: number | null
  antal: number | null
}

export interface Uppsagning {
  user_id: string
  reason: string | null
  completed_cancel: boolean | null
  created_at: string
}

export interface Underlag {
  kunder: Kund[]
  aktiviteter: Aktivitet[]
  pass: Pass[]
  uppsagningar: Uppsagning[]
}

const ms = (iso: string) => Date.parse(iso)
const gemen = (n: number) => antalOrd(n).toLowerCase()
const samtliga = (n: number) => (n === 2 ? 'Båda' : `Alla ${gemen(n)}`)

export function arKvar(k: Pick<Kund, 'status' | 'uppsagd'>): boolean {
  return (k.status === 'active' || k.status === 'trialing') && !k.uppsagd
}

function grupp<T extends { user_id: string }>(rader: readonly T[]): Map<string, T[]> {
  const m = new Map<string, T[]>()
  for (const r of rader) {
    const l = m.get(r.user_id)
    if (l) l.push(r)
    else m.set(r.user_id, [r])
  }
  return m
}

/** "31 min", "5 timmar", "8 dagar". */
export function tidsText(d: number): string {
  if (d < MIN) return 'under en minut'
  if (d < TIM) return `${Math.floor(d / MIN)} min`
  if (d < 2 * DYGN) {
    const t = Math.floor(d / TIM)
    return `${t} ${t === 1 ? 'timme' : 'timmar'}`
  }
  return `${Math.floor(d / DYGN)} dagar`
}

// ---------------------------------------------------------------------------
// Vad en sida är
// ---------------------------------------------------------------------------

const ren = (p: string) => p.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
const under = (p: string, bas: string) => p === bas || p.startsWith(`${bas}/`)

export const arCv = (p: string) =>
  ['/dashboard/cv-analys', '/dashboard/cv-mallar', '/dashboard/skapa-cv', '/dashboard/profil/cv'].some((b) => under(p, b))
export const arBrev = (p: string) => under(p, '/dashboard/skapa-brev') || under(p, '/dashboard/mina-brev')
export const arPass = (p: string) => under(p, '/dashboard/tester/pass')
/** Ett startat övningsprov har ett id efter typen. Bara typen är valsidan. */
export const arOvningsprov = (p: string) => /^\/dashboard\/tester\/ovningsprov\/[^/]+\/[^/]+/.test(p)
export const arResultat = (p: string) =>
  /^\/dashboard\/tester\/.+\/results$/.test(p) || /^\/dashboard\/tester\/prov\/(?!saknas)[^/]+/.test(p) || under(p, '/dashboard/tester/kvitto')

// ---------------------------------------------------------------------------
// Remsan: dagarna mellan köp och uppsägning
// ---------------------------------------------------------------------------

export const SKAL: Record<string, string> = {
  anvander_inte: 'Använder inte',
  fick_jobb: 'Fick jobb',
  for_dyrt: 'För dyrt',
  saknar_funktion: 'Saknar något',
}

export const skalText = (reason: string | null): string => (reason ? (SKAL[reason] ?? 'Annat skäl') : 'Inget skäl angivet')

export interface RemsRad {
  id: string
  /** Dagar efter köpet då kunden var inne, köpdagen är 0. */
  inne: number[]
  uppsagd: number
  /** Sista dagen inne före uppsägningen, när kunden varit tyst. */
  tystFran: number | null
  skal: string
  /** Dagar som har gått sedan köpet. */
  gatt: number
}

export interface Remsa {
  rader: RemsRad[]
  tysta: number
  fran: string
  /** Har slutat, men saknar uppsägningsdag. */
  utanDag: number
}

/** Uppsägningen som hör till köpet: den första slutförda efter köpdagen. */
export function uppsagningFor(k: Kund, alla: readonly Uppsagning[]): Uppsagning | null {
  return (
    alla
      .filter((u) => u.completed_cancel === true && ms(u.created_at) >= ms(k.kopt))
      .sort((a, b) => ms(a.created_at) - ms(b.created_at))[0] ?? null
  )
}

export function byggRemsa(u: Underlag, nu: number): Remsa {
  const akt = grupp(u.aktiviteter)
  const upp = grupp(u.uppsagningar)
  const idag = svenskDag(nu)
  const franMs = nu - REMSA_DAGAR * DYGN
  const rader: Array<RemsRad & { kopt: number }> = []
  let utanDag = 0
  for (const k of u.kunder) {
    if (ms(k.kopt) < franMs) continue
    const sagt = uppsagningFor(k, upp.get(k.id) ?? [])
    if (!sagt) {
      if (!arKvar(k)) utanDag += 1
      continue
    }
    const kop = svenskDag(k.kopt)
    const dag = dagarMellan(kop, svenskDag(sagt.created_at))
    // Den som köper är inne, även om ingen sidvisning hann sparas.
    const inne = [...new Set([0, ...(akt.get(k.id) ?? []).map((a) => dagarMellan(kop, svenskDag(a.created_at)))])]
      .filter((d) => d >= 0)
      .sort((a, b) => a - b)
    const sist = inne.filter((d) => d < dag).pop()
    rader.push({
      id: k.id,
      inne,
      uppsagd: dag,
      tystFran: sist !== undefined && dag - sist >= TYST_DAGAR ? sist : null,
      skal: skalText(sagt.reason),
      gatt: dagarMellan(kop, idag),
      kopt: ms(k.kopt),
    })
  }
  rader.sort((a, b) => Number(b.tystFran !== null) - Number(a.tystFran !== null) || b.kopt - a.kopt)
  return {
    rader: rader.map(({ kopt: _kopt, ...r }) => r),
    tysta: rader.filter((r) => r.tystFran !== null).length,
    fran: svenskDag(franMs),
    utanDag,
  }
}

/** Antal kolumner: en månad, eller längre när någon sagt upp senare. */
export function remsaBredd(rader: readonly RemsRad[]): number {
  return Math.max(30, ...rader.map((r) => r.uppsagd + 2))
}

export function remsaRubrik(tysta: number, totalt: number): string {
  if (totalt === 0) return 'Ingen ny betalande användare har sagt upp'
  if (totalt === 1) {
    return tysta ? 'Den enda som sa upp hade slutat komma innan' : 'Den enda som sa upp hade varit inne dagarna innan'
  }
  if (tysta === 0) return `Ingen av ${gemen(totalt)} hade slutat komma innan de sa upp`
  if (tysta === totalt) return `${samtliga(totalt)} hade slutat komma innan de sa upp`
  return `${antalOrd(tysta)} av ${gemen(totalt)} hade slutat komma innan de sa upp`
}

export function remsaText(r: Remsa): string {
  const fran = datumUt(r.fran)
  if (!r.rader.length) return `Gäller användare som har köpt sedan den ${fran} och sagt upp hos oss.`
  const vem = r.tysta === 1 ? 'Användaren' : 'De'
  const borta = r.tysta ? `${vem} hade varit borta i minst ${gemen(TYST_DAGAR)} dagar. ` : ''
  return `${borta}Bilden visar användare som har köpt sedan den ${fran} och sagt upp hos oss.`
}

export function utanDagText(n: number): string | null {
  if (n <= 0) return null
  return `${antalOrd(n)} till har slutat, men ${n === 1 ? 'saknar' : 'de saknar'} uppsägningsdag hos oss och är inte med i bilden.`
}

// ---------------------------------------------------------------------------
// Första veckan: kvar mot slutat
// ---------------------------------------------------------------------------

export interface Andel {
  antal: number
  av: number
}

export interface JamforRad {
  nyckel: string
  etikett: string
  kvar: Andel
  slutat: Andel
  /** Raden räknar färre kunder än kortet, eftersom den kräver längre tid. */
  not: string | null
}

export interface Slutade {
  id: string
  kopt: string
  /** Svensk dag, null när uppsägningen inte gjordes hos oss. */
  uppsagd: string | null
  skal: string | null
}

/** Raden rubriken handlar om, och de som slutat som den pekar ut. */
export interface Pekar {
  nyckel: string
  /** "kom inte tillbaka andra veckan" */
  vad: string
  /** Ingen av dem som slutat gjorde det. Då är vad det de inte gjorde. */
  ingen: boolean
  kunder: Slutade[]
  slutat: number
  kvar: Andel
}

export interface VeckaTester {
  vecka: number
  /** Medianen, null när ingens vecka har passerat. */
  kvar: { median: number | null; av: number; utan: number }
  slutat: { median: number | null; av: number; utan: number }
}

export interface Jamforelse {
  kvar: number
  slutat: number
  rader: JamforRad[]
  pekar: Pekar | null
  /** En rad skiljer lika mycket, men har för få kunder för rubriken. */
  osaker: string | null
  veckor: VeckaTester[]
  /** Köp från före övningspassen. De ingår inte. */
  aldre: number
}

/** Så stor skillnad och så många kunder krävs för att rubriken ska peka. */
export const MINST_PROCENT = 25
export const MINST_KUNDER = 5

/** Skillnaden i heltal, så att exakt 25 procentenheter alltid räknas med. */
function storSkillnad(a: Andel, b: Andel): boolean {
  return a.av > 0 && b.av > 0 && Math.abs(a.antal * b.av - b.antal * a.av) * 100 >= MINST_PROCENT * a.av * b.av
}

const skillnad = (r: Pick<JamforRad, 'kvar' | 'slutat'>) => Math.abs(r.kvar.antal / r.kvar.av - r.slutat.antal / r.slutat.av)

/** Raden med störst skillnad, om den är stor nog och båda grupperna räcker. */
export function valjRad<T extends Pick<JamforRad, 'kvar' | 'slutat'>>(rader: readonly T[]): T | null {
  return (
    rader
      .filter((r) => Math.min(r.kvar.av, r.slutat.av) >= MINST_KUNDER && storSkillnad(r.kvar, r.slutat))
      .sort((a, b) => skillnad(b) - skillnad(a))[0] ?? null
  )
}

export function median(tal: readonly number[]): number | null {
  if (!tal.length) return null
  const s = [...tal].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

/**
 * Jämför bara köp från att övningspassen kom, så att samma kunder ligger
 * bakom varje tal. Köpet ska vara minst sju dagar gammalt.
 */
export function byggJamforelse(u: Underlag, nu: number): Jamforelse {
  const akt = grupp(u.aktiviteter)
  const pass = grupp(u.pass)
  const upp = grupp(u.uppsagningar)
  const idag = svenskDag(nu)
  const aldre = u.kunder.filter((k) => svenskDag(k.kopt) < PASS_FRAN).length
  const mogna = u.kunder.filter((k) => svenskDag(k.kopt) >= PASS_FRAN && ms(k.kopt) <= nu - 7 * DYGN)

  const uppDag = (k: Kund) => {
    const sagt = uppsagningFor(k, upp.get(k.id) ?? [])
    return sagt ? svenskDag(sagt.created_at) : null
  }
  /** Dagar efter köpet med ett besök. Uppsägningsdagen är inget återbesök. */
  const dagar = (k: Kund, i: (a: Aktivitet) => boolean) => {
    const slut = uppDag(k)
    return (akt.get(k.id) ?? [])
      .filter((a) => i(a) && svenskDag(a.created_at) !== slut)
      .map((a) => dagarMellan(svenskDag(k.kopt), svenskDag(a.created_at)))
  }
  const veckan = (k: Kund, t: string) => ms(t) >= ms(k.kopt) && ms(t) < ms(k.kopt) + 7 * DYGN
  const sida = (k: Kund, test: (p: string) => boolean) =>
    (akt.get(k.id) ?? []).some((a) => a.path && veckan(k, a.created_at) && test(ren(a.path)))
  const testerVecka = (k: Kund, vecka: number) =>
    (pass.get(k.id) ?? []).filter((p) => {
      if (p.completed_at === null) return false
      const efter = ms(p.completed_at) - ms(k.kopt)
      return efter >= (vecka - 1) * 7 * DYGN && efter < vecka * 7 * DYGN
    }).length

  const VAD: Array<{
    nyckel: string
    etikett: string
    gjordeText: string
    inteText: string
    gjorde: (k: Kund) => boolean
    med?: (k: Kund) => boolean
    not?: string
  }> = [
    {
      nyckel: 'dag',
      etikett: 'Kom tillbaka en annan dag',
      gjordeText: 'kom tillbaka en annan dag första veckan',
      inteText: 'kom inte tillbaka en annan dag första veckan',
      gjorde: (k) => dagar(k, (a) => veckan(k, a.created_at)).some((d) => d > 0),
    },
    {
      nyckel: 'test',
      etikett: 'Gjorde klart minst ett test',
      gjordeText: 'gjorde klart ett test första veckan',
      inteText: 'gjorde inte klart något test första veckan',
      gjorde: (k) => testerVecka(k, 1) > 0,
    },
    {
      nyckel: 'pass',
      etikett: 'Öppnade ett övningspass',
      gjordeText: 'öppnade ett övningspass första veckan',
      inteText: 'öppnade inget övningspass första veckan',
      gjorde: (k) => sida(k, arPass),
    },
    {
      nyckel: 'prov',
      etikett: 'Startade ett övningsprov',
      gjordeText: 'startade ett övningsprov första veckan',
      inteText: 'startade inget övningsprov första veckan',
      gjorde: (k) => sida(k, arOvningsprov),
    },
    {
      nyckel: 'cv',
      etikett: 'Öppnade CV-verktygen',
      gjordeText: 'öppnade CV-verktygen första veckan',
      inteText: 'öppnade inte CV-verktygen första veckan',
      gjorde: (k) => sida(k, arCv),
    },
    {
      nyckel: 'brev',
      etikett: 'Öppnade personligt brev',
      gjordeText: 'öppnade personligt brev första veckan',
      inteText: 'öppnade inte personligt brev första veckan',
      gjorde: (k) => sida(k, arBrev),
    },
    {
      nyckel: 'vecka2',
      etikett: 'Kom tillbaka andra veckan',
      gjordeText: 'kom tillbaka andra veckan',
      inteText: 'kom inte tillbaka andra veckan',
      gjorde: (k) => dagar(k, () => true).some((d) => d >= 7 && d <= 13),
      // Dag 13 ska ha passerat.
      med: (k) => dagarMellan(svenskDag(k.kopt), idag) >= 14,
      not: 'Köp som är minst två veckor gamla',
    },
  ]

  const kvar = mogna.filter(arKvar)
  const slutat = mogna.filter((k) => !arKvar(k))
  const rader = VAD.map((v) => {
    const urval = (l: Kund[]) => (v.med ? l.filter(v.med) : l)
    const andel = (l: Kund[]): Andel => ({ antal: l.filter(v.gjorde).length, av: l.length })
    const k = andel(urval(kvar))
    const s = andel(urval(slutat))
    const farre = k.av !== kvar.length || s.av !== slutat.length
    return { v, slutade: urval(slutat), rad: { nyckel: v.nyckel, etikett: v.etikett, kvar: k, slutat: s, not: farre ? (v.not ?? null) : null } }
  })

  const vald = valjRad(rader.map((r) => r.rad))
  let pekar: Pekar | null = null
  if (vald) {
    const { v, slutade, rad } = rader.find((r) => r.rad === vald)!
    // Peka på det som är vanligare bland dem som slutat.
    const gjorde = rad.slutat.antal * rad.kvar.av > rad.kvar.antal * rad.slutat.av
    const ingen = rad.slutat.antal === 0
    pekar = {
      nyckel: v.nyckel,
      vad: gjorde || ingen ? v.gjordeText : v.inteText,
      ingen,
      kunder: slutade
        .filter((k) => v.gjorde(k) === gjorde)
        .sort((a, b) => ms(b.kopt) - ms(a.kopt))
        .map((k) => {
          const sagt = uppsagningFor(k, upp.get(k.id) ?? [])
          return { id: k.id, kopt: k.kopt, uppsagd: uppDag(k), skal: sagt ? skalText(sagt.reason) : null }
        }),
      slutat: rad.slutat.av,
      kvar: { antal: gjorde || ingen ? rad.kvar.antal : rad.kvar.av - rad.kvar.antal, av: rad.kvar.av },
    }
  }

  const veckor = [1, 2, 3, 4].map((vecka): VeckaTester => {
    const mat = (l: Kund[]) => {
      const tal = l.filter((k) => ms(k.kopt) + vecka * 7 * DYGN <= nu).map((k) => testerVecka(k, vecka))
      return { median: median(tal), av: tal.length, utan: tal.filter((n) => n === 0).length }
    }
    return { vecka, kvar: mat(kvar), slutat: mat(slutat) }
  })

  return {
    kvar: kvar.length,
    slutat: slutat.length,
    rader: rader.map((r) => r.rad),
    pekar,
    osaker: rader.find((r) => storSkillnad(r.rad.kvar, r.rad.slutat) && Math.min(r.rad.kvar.av, r.rad.slutat.av) < MINST_KUNDER)?.rad.etikett ?? null,
    veckor,
    aldre,
  }
}

/** Rubriken säger bara det siffrorna bär. */
export function jamforRubrik(j: Pick<Jamforelse, 'kvar' | 'slutat' | 'pekar'>): string {
  const p = j.pekar
  if (p) {
    const n = p.kunder.length
    if (p.ingen) return `Ingen av ${gemen(p.slutat)} som slutade ${p.vad}`
    return `${n === p.slutat ? samtliga(n) : `${antalOrd(n)} av ${gemen(p.slutat)}`} som slutade ${p.vad}`
  }
  if (Math.min(j.kvar, j.slutat) < MINST_KUNDER) return 'För få användare för att jämföra än'
  return 'Första veckan gjorde båda grupperna ungefär lika mycket'
}

export function jamforText(j: Pick<Jamforelse, 'pekar'>): string {
  const urval = `Köp sedan ${datumUt(PASS_FRAN)}, när övningspassen kom.`
  const p = j.pekar
  if (!p) return urval
  const antal = p.kvar.antal === 0 ? 'ingen' : p.kvar.antal === p.kvar.av ? 'alla' : gemen(p.kvar.antal)
  return `Bland dem som är kvar var det ${antal === 'alla' ? `alla ${gemen(p.kvar.av)}` : `${antal} av ${gemen(p.kvar.av)}`}. ${urval}`
}

export function seDemText(n: number): string {
  return n === 1 ? 'Se användaren' : `Se de ${gemen(n)}`
}

/** Förbehållen under jämförelsen. */
export function forbehall(j: Pick<Jamforelse, 'kvar' | 'slutat' | 'osaker' | 'aldre' | 'pekar'>): string[] {
  const ut: string[] = []
  const minst = Math.min(j.kvar, j.slutat)
  if (minst > 0 && minst < FA_KUNDER) {
    ut.push(
      minst === 1
        ? 'En enda användare säger inte mycket. Läs det som en ledtråd, inte som ett bevis.'
        : `${antalOrd(minst)} användare är få. Läs det som en ledtråd, inte som ett bevis.`
    )
  }
  if (j.osaker && !j.pekar) ut.push(`Raden "${j.osaker}" skiljer mer, men har för få användare för att lita på.`)
  if (j.aldre > 0) ut.push(`${antalOrd(j.aldre)} äldre köp är inte med.`)
  return ut
}

/** "15 av 16 gjorde inget test andra veckan", null innan någons vecka passerat. */
export function andraVeckanText(veckor: readonly VeckaTester[]): string | null {
  const v = veckor.find((x) => x.vecka === 2)
  const av = v ? v.kvar.av + v.slutat.av : 0
  if (!v || av === 0) return null
  const utan = v.kvar.utan + v.slutat.utan
  if (av === 1) return utan ? 'Den enda användaren gjorde inget test andra veckan.' : 'Den enda användaren testade även andra veckan.'
  if (utan === 0) return `${samtliga(av)} testade även andra veckan.`
  if (utan === av) return `Ingen av ${gemen(av)} testade andra veckan.`
  return `${antalOrd(utan)} av ${gemen(av)} gjorde inget test andra veckan.`
}

// ---------------------------------------------------------------------------
// Tiden till köpet, och dagarna före
// ---------------------------------------------------------------------------

export interface Koptid {
  totalt: number
  delar: Array<{ nyckel: 'timme' | 'dygn' | 'vecka' | 'senare'; etikett: string; antal: number }>
}

export function byggKoptid(kunder: readonly Kund[]): Koptid {
  const n = { timme: 0, dygn: 0, vecka: 0, senare: 0 }
  for (const k of kunder) {
    const d = ms(k.kopt) - ms(k.skapad)
    n[d <= TIM ? 'timme' : d <= DYGN ? 'dygn' : d <= 7 * DYGN ? 'vecka' : 'senare'] += 1
  }
  return {
    totalt: kunder.length,
    delar: [
      { nyckel: 'timme', etikett: 'inom en timme', antal: n.timme },
      { nyckel: 'dygn', etikett: 'samma dygn', antal: n.dygn },
      { nyckel: 'vecka', etikett: 'inom en vecka', antal: n.vecka },
      { nyckel: 'senare', etikett: 'senare', antal: n.senare },
    ],
  }
}

/** "23 av 31 köpte första dygnet", med rätt nollfall. Fallet med en enda sköter anroparen. */
function andelRubrik(antal: number, av: number, vad: string): string {
  if (av === 0) return 'Inga köp att visa än'
  if (antal === 0) return `Ingen av ${gemen(av)} ${vad}`
  if (antal === av) return `${samtliga(av)} ${vad}`
  return `${antalOrd(antal)} av ${gemen(av)} ${vad}`
}

export function koptidRubrik(k: Koptid): string {
  const forsta = k.delar[0].antal + k.delar[1].antal
  if (k.totalt === 1)
    return forsta ? 'Den enda användaren köpte första dygnet' : 'Den enda användaren köpte senare än första dygnet'
  return andelRubrik(forsta, k.totalt, 'köpte första dygnet')
}

export interface Fore {
  totalt: number
  rader: Array<{ nyckel: 'test' | 'resultat' | 'cv' | 'brev'; etikett: string; antal: number }>
}

/** Vad köparna gjorde de sista tre dygnen före köpet. */
export function byggFore(u: Underlag): Fore {
  const akt = grupp(u.aktiviteter)
  const pass = grupp(u.pass)
  const kunder = u.kunder.filter((k) => svenskDag(k.kopt) >= SIDVISNINGAR_FRAN)
  const n = { test: 0, resultat: 0, cv: 0, brev: 0 }
  for (const k of kunder) {
    const fore = (t: string) => ms(t) < ms(k.kopt) && ms(t) >= ms(k.kopt) - 3 * DYGN
    const mina = (akt.get(k.id) ?? []).filter((a) => fore(a.created_at))
    const sidor = mina.filter((a) => a.path).map((a) => ren(a.path!))
    if (
      (pass.get(k.id) ?? []).some((p) => p.completed_at !== null && fore(p.completed_at)) ||
      mina.some((a) => a.activity_type === 'test_completed')
    ) n.test += 1
    if (sidor.some(arResultat)) n.resultat += 1
    if (sidor.some(arCv)) n.cv += 1
    if (sidor.some(arBrev)) n.brev += 1
  }
  return {
    totalt: kunder.length,
    rader: [
      { nyckel: 'test', etikett: 'Gjorde klart ett test', antal: n.test },
      { nyckel: 'resultat', etikett: 'Öppnade ett testresultat', antal: n.resultat },
      { nyckel: 'cv', etikett: 'Öppnade CV-verktygen', antal: n.cv },
      { nyckel: 'brev', etikett: 'Öppnade personligt brev', antal: n.brev },
    ],
  }
}

export function foreRubrik(f: Fore): string {
  if (f.totalt === 0) return 'Inga köp att visa än'
  const topp = f.rader.reduce((a, b) => (b.antal > a.antal ? b : a))
  if (topp.antal === 0) return 'Inget av det här gjordes före köpet'
  const vad = topp.etikett.charAt(0).toLowerCase() + topp.etikett.slice(1)
  if (f.totalt === 1) return `Den enda köparen ${vad}`
  return andelRubrik(topp.antal, f.totalt, vad)
}

// ---------------------------------------------------------------------------
// Vägen till varje köp
// ---------------------------------------------------------------------------

export interface VagSteg {
  titel: string
  text: string
  /** Uppgiften finns inte. */
  saknas?: boolean
}

export interface Vag {
  id: string
  kopt: string
  /** Allt före köpet. Köpet självt läggs till av sidan. */
  steg: VagSteg[]
  efterKonto: string
}

const PROVNAMN: Array<[string, string]> = [
  ['matrislogik', 'Matriser'],
  ['figurserie', 'Figurserier'],
  ['deduktiv', 'Deduktivt'],
  ['verbal', 'Verbalt'],
  ['numeri', 'Numeriskt'],
  ['talserie', 'Talserier'],
  ['spatial', 'Spatialt'],
  ['ordforrad', 'Ordförråd'],
  ['iprov', 'I-prov'],
]

export function passNamn(typ: string): { titel: string; vad: string | null } {
  if (typ === 'personlighet') return { titel: 'Personlighet', vad: null }
  const vad = PROVNAMN.find(([p]) => typ.startsWith(p))?.[1] ?? null
  if (/-(nivakoll|matning)$/.test(typ)) return { titel: 'Nivåkoll', vad }
  if (/-(pass|riktat)$/.test(typ)) return { titel: 'Övningspass', vad }
  if (/-prov$/.test(typ)) return { titel: 'Övningsprov', vad }
  return { titel: 'Test', vad }
}

interface Handelse {
  nyckel: string
  titel: string
  text: string
  tid: number
  vikt: number
}

/** Sidor som är ett steg. Testerna kommer ur sessionerna i stället. */
const SIDSTEG: Array<{ bas: string; nyckel: string; titel: string; text: string; vikt: number }> = [
  { bas: '/dashboard/cv-analys', nyckel: 'analys', titel: 'CV-analys', text: 'Öppnade analysen', vikt: 4 },
  { bas: '/dashboard/cv-mallar', nyckel: 'mall', titel: 'CV-mallar', text: 'Tittade på mallar', vikt: 4 },
  { bas: '/dashboard/skapa-cv', nyckel: 'cv', titel: 'CV', text: 'Öppnade CV-byggaren', vikt: 3 },
  { bas: '/dashboard/profil/cv', nyckel: 'cv', titel: 'CV', text: 'Öppnade sitt CV', vikt: 3 },
  { bas: '/dashboard/skapa-brev', nyckel: 'brev', titel: 'Personligt brev', text: 'Öppnade brevet', vikt: 4 },
  { bas: '/dashboard/mina-brev', nyckel: 'brev', titel: 'Personligt brev', text: 'Öppnade sina brev', vikt: 4 },
  { bas: '/dashboard/linkedin-optimizer', nyckel: 'linkedin', titel: 'LinkedIn', text: 'Öppnade verktyget', vikt: 3 },
  { bas: '/dashboard/jobbmatchning', nyckel: 'jobb', titel: 'Jobb', text: 'Tittade på jobb', vikt: 3 },
  { bas: '/dashboard/intervju', nyckel: 'intervju', titel: 'Intervju', text: 'Öppnade övningen', vikt: 3 },
  { bas: '/dashboard/jobbcoachen', nyckel: 'coach', titel: 'Jobbcoachen', text: 'Öppnade chatten', vikt: 3 },
  { bas: '/dashboard/sokta-tjanster', nyckel: 'sokta', titel: 'Sökta tjänster', text: 'Öppnade listan', vikt: 2 },
  { bas: '/dashboard/tester', nyckel: 'tester', titel: 'Testerna', text: 'Tittade bland testerna', vikt: 1 },
]

function handelser(k: Kund, akt: readonly Aktivitet[], pass: readonly Pass[]): Handelse[] {
  const inom = (t: number) => t >= ms(k.skapad) && t < ms(k.kopt)
  const ut: Handelse[] = []
  // Resultatsidan har testets id i adressen.
  const resultat = new Set(
    akt
      .filter((a) => a.path && inom(ms(a.created_at)) && arResultat(ren(a.path)))
      .flatMap((a) => ren(a.path!).split('/'))
  )
  for (const p of pass) {
    const start = p.started_at ?? p.completed_at
    if (!start || !inom(ms(start))) continue
    const klart = p.completed_at !== null && ms(p.completed_at) < ms(k.kopt)
    const { titel, vad } = passNamn(p.typ)
    const utfall = !klart
      ? 'avslutades inte'
      : p.score !== null && p.antal
        ? `${p.score} av ${p.antal} rätt`
        : resultat.has(p.id)
          ? 'såg resultatet'
          : 'gjordes klart'
    const text = vad ? `${vad}, ${utfall}` : utfall.charAt(0).toUpperCase() + utfall.slice(1)
    ut.push({ nyckel: `${titel}|${vad ?? ''}`, titel, text, tid: ms(start), vikt: (titel === 'Nivåkoll' ? 6 : 5) - (klart ? 0 : 1) })
  }
  for (const a of akt) {
    const tid = ms(a.created_at)
    if (!inom(tid)) continue
    if (a.activity_type === 'letter_created') {
      ut.push({ nyckel: 'brev', titel: 'Personligt brev', text: 'Skrev ett brev', tid, vikt: 5 })
    } else if (a.activity_type === 'cv_analysis_completed') {
      ut.push({ nyckel: 'analys', titel: 'CV-analys', text: 'Fick en analys', tid, vikt: 5 })
    } else if (a.activity_type === 'page_viewed' && a.path) {
      const p = ren(a.path)
      const s = SIDSTEG.find((x) => under(p, x.bas))
      if (s) ut.push({ nyckel: s.nyckel, titel: s.titel, text: s.text, tid, vikt: s.vikt })
    }
  }
  return ut.sort((a, b) => a.tid - b.tid)
}

/**
 * Upprepningar blir ett steg, med det starkaste som hände. Steget står där
 * det senast inträffade, så att det sista före köpet verkligen är sist.
 * Ryms inte allt behålls det sista steget och de viktigaste före det.
 */
export function viktigaste(h: readonly Handelse[], plats: number): Handelse[] {
  const per = new Map<string, Handelse>()
  for (const x of h) {
    const f = per.get(x.nyckel)
    per.set(x.nyckel, f && f.vikt > x.vikt ? { ...f, tid: x.tid } : x)
  }
  let alla = [...per.values()].sort((a, b) => a.tid - b.tid)
  // Att bläddra bland testerna säger inget när ett test redan står i listan.
  if (alla.some((x) => x.vikt > 1)) alla = alla.filter((x) => x.vikt > 1)
  if (alla.length <= plats) return alla
  if (plats <= 0) return []
  const sist = alla[alla.length - 1]
  const ovriga = alla.slice(0, -1).sort((a, b) => b.vikt - a.vikt || b.tid - a.tid).slice(0, plats - 1)
  return [...ovriga, sist].sort((a, b) => a.tid - b.tid)
}

export function byggVag(k: Kund, akt: readonly Aktivitet[], pass: readonly Pass[]): Vag {
  const acq = k.kalla && typeof k.kalla === 'object' && !Array.isArray(k.kalla) ? (k.kalla as Record<string, unknown>) : {}
  const nyckel = klassaKalla(k.kalla)
  const sida = forstaSidan(k.kalla)
  const steg: VagSteg[] = [
    nyckel === 'okand'
      ? { titel: 'Källan saknas', text: 'Sparades inte för kontot', saknas: true }
      : {
          titel: KALLOR.find((x) => x.nyckel === nyckel)?.namn ?? nyckel,
          text: sida ? sidNamn(sida) : 'Första sidan saknas',
        },
  ]

  const prov = akt.find((a) => a.activity_type === 'test_completed' && a.anonym === 'true' && ms(a.created_at) < ms(k.kopt))
  if (prov || (typeof acq.kalla === 'string' && acq.kalla.startsWith('smakprov:'))) {
    steg.push({
      titel: 'Smakprov',
      text: prov?.score && prov.total ? `${prov.score} av ${prov.total} rätt` : 'Resultatet saknas',
    })
  }

  const sedd = typeof acq.first_seen === 'string' ? ms(acq.first_seen) : NaN
  const fran = ms(k.skapad) - sedd
  steg.push({
    titel: 'Konto',
    text: Number.isFinite(fran) && fran >= MIN ? `${tidsText(fran)} efter första besöket` : `Skapades ${datumSmal(svenskDag(k.skapad))}`,
  })

  const mitt = viktigaste(handelser(k, akt, pass), MAX_STEG - 1 - steg.length)
  if (mitt.length) steg.push(...mitt.map((m) => ({ titel: m.titel, text: m.text })))
  else if (svenskDag(k.kopt) < SIDVISNINGAR_FRAN) {
    steg.push({ titel: 'Stegen saknas', text: `Sparas sedan ${datumSmal(SIDVISNINGAR_FRAN)}`, saknas: true })
  } else steg.push({ titel: 'Inget steg emellan', text: 'Öppnade inget verktyg före köpet' })

  return { id: k.id, kopt: k.kopt, steg, efterKonto: `${tidsText(Math.max(0, ms(k.kopt) - ms(k.skapad)))} efter kontot` }
}

// ---------------------------------------------------------------------------
// Beloppet och platsen, ur Stripe
// ---------------------------------------------------------------------------

export interface PrenRad {
  kund: string
  /** ISO */
  skapad: string
  /** Platsen ur metadata.source. */
  plats: string | null
}

export interface BetalningRad {
  userId: string | null
  tid: string
  beloppOre: number
  aterbetalning: boolean
}

export interface KopUppgift {
  kr: number | null
  plats: string | null
  /** Kunden har betalat eller haft en prenumeration före det här köpet. */
  koptForut: boolean
}

const narmast = <T>(rader: T[], tid: (r: T) => number, mal: number): T | null =>
  rader.filter((r) => Math.abs(tid(r) - mal) <= DYGN).sort((a, b) => Math.abs(tid(a) - mal) - Math.abs(tid(b) - mal))[0] ?? null

/** Köpet hittas på tiden: betalningen och prenumerationen inom ett dygn. */
export function kopUppgift(
  k: { id: string; kopt: string; stripeKund: string },
  pren: readonly PrenRad[],
  betalningar: readonly BetalningRad[]
): KopUppgift {
  const mal = ms(k.kopt)
  const mina = pren.filter((p) => p.kund === k.stripeKund)
  const betalt = narmast(betalningar.filter((b) => b.userId === k.id && !b.aterbetalning), (b) => ms(b.tid), mal)
  const kop = narmast(mina, (p) => ms(p.skapad), mal)
  return {
    kr: betalt ? Math.round(betalt.beloppOre / 100) : null,
    plats: kop?.plats ?? null,
    koptForut:
      mina.some((p) => ms(p.skapad) < mal - DYGN) ||
      betalningar.some((b) => b.userId === k.id && !b.aterbetalning && ms(b.tid) < mal - DYGN),
  }
}

const PLATSNAMN: Record<string, string> = {
  matning: 'Nivåkollen',
  ommatning: 'ny Nivåkoll',
  dag2: 'träningen dag två',
  riktat: 'riktad träning',
  provlage: 'övningsprovet',
  generalrepetition: 'generalrepetitionen',
  infor_prov: 'inför provet',
  kurva: 'utvecklingskurvan',
  testniva: 'en låst testnivå',
  test_tak: 'dagens testgräns',
  testresultat: 'ett testresultat',
  efter_pass: 'efter övningspasset',
  historik: 'historiken',
  topprad: 'toppraden',
  sidomeny: 'sidomenyn',
  mall: 'en CV-mall',
  analys: 'CV-analysen',
  nedladdning: 'en nedladdning',
  cv_export: 'nedladdning av CV',
  cv_export_word: 'CV som Word',
  cv_antal: 'gränsen för antal CV',
  kvot: 'gratiskvoten',
  linkedin: 'LinkedIn',
  chatt: 'Jobbcoachen',
  jobbtraffar: 'jobbmatchningen',
  bli_upptackt: 'Bli upptäckt',
  prenumeration: 'prenumerationssidan',
  priser: 'prissidan',
  registrering: 'registreringen',
  onboarding_paket: 'köpsteget',
  kampanjmejl: 'ett kampanjmejl',
}

/** Raden under Köpte. Okända platser skrivs som de står i Stripe. */
export function platsText(plats: string | null): string {
  if (!plats) return 'Platsen saknas'
  const [bas, rest] = plats.split(':')
  if (bas === 'mall' && rest) return `Från mallen ${rest.charAt(0).toUpperCase()}${rest.slice(1)}`
  if (bas.startsWith('personlighet')) return 'Från personlighetstestet'
  const namn = PLATSNAMN[bas]
  return namn ? `${/^(inför|efter) /.test(namn) ? namn.charAt(0).toUpperCase() + namn.slice(1) : `Från ${namn}`}` : `Från ${plats}`
}

// ---------------------------------------------------------------------------
// Allt
// ---------------------------------------------------------------------------

export interface Resan {
  remsa: Remsa
  jamforelse: Jamforelse
  koptid: Koptid
  fore: Fore
  /** Senaste köpet först. */
  vagar: Vag[]
}

export function byggResan(u: Underlag, nu: number): Resan {
  const akt = grupp(u.aktiviteter)
  const pass = grupp(u.pass)
  return {
    remsa: byggRemsa(u, nu),
    jamforelse: byggJamforelse(u, nu),
    koptid: byggKoptid(u.kunder),
    fore: byggFore(u),
    vagar: [...u.kunder]
      .sort((a, b) => ms(b.kopt) - ms(a.kopt))
      .map((k) => byggVag(k, akt.get(k.id) ?? [], pass.get(k.id) ?? [])),
  }
}
