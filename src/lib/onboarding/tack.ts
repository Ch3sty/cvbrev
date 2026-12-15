/**
 * Tacksidan efter köpet följer det köparen kom för
 * (docs/design/spec-tacksida-efter-kalla-2026-11-23.md och saas-leads
 * slutbeslut samma dag, som vinner där de säger olika).
 *
 * Fem lägen: tester, cv, brev, jobb, intervju. Läget väljs av regeln i
 * tackLage, första träffen vinner: paketet (gamla kunder), platsen köpet
 * startade på (kalla), sidan köparen stod på (fran), rummet kontot senast
 * var i, valet vid registreringen, och sist standard (testerna, eller CV
 * när kontot har ett CV och aldrig gjort ett test).
 *
 * `fran` är en sökväg som kommer utifrån (kassans returadress), och blir
 * huvudknappens mål. arTackFran prövar den hårt: bara interna sökvägar
 * under /dashboard/, aldrig en extern adress, ett schema, två snedstreck,
 * omvänt snedstreck eller punkter i sökvägen. Allt annat ignoreras.
 *
 * Ren och klientsäker: inga anrop, ingen databas. Sidan
 * (src/app/dashboard/vecka/start/page.tsx) läser underlaget och skickar
 * färdiga texter och knappar till klienten.
 */

import type { BetalvaggPlats } from '@/lib/analytics/events'
import { rumForPath, type Rum } from '@/lib/rum/rum'
import { DORR_ETIKETT } from '@/lib/rum/copy'
import { paketKort, paketNamnForScope } from '@/lib/plans/plans'
import { TEMPLATE_COUNT, WORD_TEMPLATE_COUNT } from '@/lib/cv/template-antal'
import { BREV_MALL_ANTAL, BREV_WORD_ANTAL } from '@/components/publikt/brevmallar'
import { JOB_MATCHES_PER_RUN } from '@/lib/jobmatching/freeLimit'
import { TON_AUTO } from '@/components/brev3/arbete/texter'
import { ANALYS } from '@/app/dashboard/cv-analys/analysTexter'
import { TESTTYPER_ORD } from '@/lib/plans/gratis-copy'
import { SPARR_KORT } from '@/components/paywall/sparr-kort'
import type { SignupIntent } from '@/components/registrering/intent'
import { arTackFran, sokvagUtanFraga, under } from './tack-fran'

export type TackLage = 'tester' | 'cv' | 'brev' | 'jobb' | 'intervju'
export type TackSkal = 'paket' | 'kalla' | 'sida' | 'rum' | 'val' | 'standard'
export type TackPaket = 'cv' | 'tester' | 'allt'

export const TACK_LAGEN: readonly TackLage[] = ['tester', 'cv', 'brev', 'jobb', 'intervju']

/* ------------------------------------------------------------- platserna */

/**
 * Varje betalväggsplats i unionen, med läget den väljer eller varför den
 * inte väljer något. Typen kräver att varje värde i BetalvaggPlats står här,
 * så att en ny betalvägg inte hamnar utanför av misstag (spec 2.1).
 */
const BETALVAGG_KLASS: Record<BetalvaggPlats, TackLage | 'tvetydig' | 'utan'> = {
  matning: 'tester',
  dag2: 'tester',
  riktat: 'tester',
  provlage: 'tester',
  ommatning: 'tester',
  kurva: 'tester',
  infor_prov: 'tester',
  generalrepetition: 'tester',
  testniva: 'tester',
  testresultat: 'tester',
  test_tak: 'tester',
  historik: 'tester',
  // Bara mätning sedan 2026-12-04 (texten efter gratispasset har ingen knapp än).
  efter_pass: 'tester',
  // Personlighetstest Fördjupat (docs/plan-personlighet-resultat-2026-12.md 6.7).
  personlighet_resultat_fragor: 'tester',
  personlighet_resultat_jobb: 'tester',
  personlighet_resultat_kort: 'tester',
  personlighet_dashboard: 'tester',
  personlighet_start: 'tester',
  analys: 'cv',
  cv_export: 'cv',
  cv_export_word: 'cv',
  cv_antal: 'cv',
  linkedin: 'cv',
  nedladdning: 'brev',
  smart_ton: 'brev',
  jobbtraffar: 'jobb',
  chatt: 'jobb',
  af_rapport: 'jobb',
  uppfoljning: 'jobb',
  bli_upptackt: 'jobb',
  intervjuprov: 'intervju',
  kvot: 'tvetydig',
  mall: 'tvetydig',
  sidomeny: 'tvetydig',
  nedgraderad: 'tvetydig',
  prenumeration: 'utan',
}

/** Platser som skickas men inte står i unionen (spec 2.1, genomsökningen av src/). */
const OVRIGA_LAGE: Record<string, TackLage> = {
  kurvan: 'tester',
  mejl_dagen_fore_provet: 'tester',
  // Köpknappen på /verktyg/personlighetstest (personlighetsklustrets plan 4.6).
  personlighetstest: 'tester',
}

/** Platser och källor som inte väljer något läge: regeln går vidare. */
export const PLATS_TVETYDIG: readonly string[] = Object.entries(BETALVAGG_KLASS)
  .filter(([, v]) => v === 'tvetydig')
  .map(([k]) => k)
export const PLATS_UTAN_RUM: readonly string[] = [
  ...Object.entries(BETALVAGG_KLASS)
    .filter(([, v]) => v === 'utan')
    .map(([k]) => k),
  'priser',
  'funktioner',
  'registrering',
  'kampanjmejl',
  'kampanjrad',
  'onboarding_paket',
]

/** Platsen till läget. Bara platser som hör till ett rum står här. */
export const PLATS_LAGE: Readonly<Record<string, TackLage>> = {
  ...Object.fromEntries(
    Object.entries(BETALVAGG_KLASS).filter((e): e is [string, TackLage] => (TACK_LAGEN as readonly string[]).includes(e[1])),
  ),
  ...OVRIGA_LAGE,
}

const KALLA_FORMAT = /^[a-z0-9_-]{1,40}$/

/** Sant om värdet ser ut som en plats: gemener, siffror, _ och -, högst 40 tecken. */
export function arKalla(v: unknown): v is string {
  return typeof v === 'string' && KALLA_FORMAT.test(v)
}

/**
 * Platsen ur kassans source, utan mallen: "betalvagg:mall:kalksten" ger
 * "mall", "betalvagg:provlage" ger "provlage", "priser" ger "priser".
 * Null när värdet inte ser ut som en plats.
 */
export function kallaUrSource(source: unknown): string | null {
  if (typeof source !== 'string' || !source) return null
  if (!source.startsWith('betalvagg:') && source.includes(':')) return null
  const utan = source.startsWith('betalvagg:') ? source.slice('betalvagg:'.length) : source
  const plats = utan.split(':')[0]
  return arKalla(plats) ? plats : null
}

/* ------------------------------------------------------- sidan före köpet */

// Prövningen av fran bor i tack-fran.ts (inga importer), så att skalet kan använda den.
export { arTackFran }

const RUM_LAGE: Partial<Record<Rum, TackLage>> = { tran: 'tester', cv: 'cv', brev: 'brev', jobb: 'jobb' }

/** Läget ur sidan: hemskärmen säger ingenting, intervjun är sitt eget läge, resten följer rummet. */
export function lageUrSida(fran: string | null | undefined): TackLage | null {
  if (!arTackFran(fran)) return null
  const p = sokvagUtanFraga(fran)
  if (p === '/dashboard') return null
  if (under(p, '/dashboard/intervju')) return 'intervju'
  return RUM_LAGE[rumForPath(p)] ?? null
}

/* ----------------------------------------------------------------- regeln */

const INTENT_LAGE: Record<SignupIntent, TackLage> = {
  tester: 'tester',
  intervju: 'intervju',
  cv: 'cv',
  brev: 'brev',
  jobb: 'jobb',
}

export interface TackLageIn {
  paket: TackPaket
  kalla?: string | null
  fran?: string | null
  /** profiles.senaste_rum */
  senasteRum?: string | null
  /** profiles.onboarding_intent */
  intent?: string | null
  harCv: boolean
  harTestat: boolean
}

/** Regeln, första träffen vinner (spec 3.2). */
export function tackLage(inn: TackLageIn): { lage: TackLage; skal: TackSkal } {
  if (inn.paket === 'tester') return { lage: 'tester', skal: 'paket' }
  if (inn.paket === 'cv') return { lage: 'cv', skal: 'paket' }
  const kalla = arKalla(inn.kalla) ? inn.kalla : null
  if (kalla && Object.prototype.hasOwnProperty.call(PLATS_LAGE, kalla)) return { lage: PLATS_LAGE[kalla], skal: 'kalla' }
  const sida = lageUrSida(inn.fran)
  if (sida) return { lage: sida, skal: 'sida' }
  if (inn.senasteRum === 'tran') return { lage: 'tester', skal: 'rum' }
  if (inn.senasteRum === 'cv') return { lage: 'cv', skal: 'rum' }
  if (inn.senasteRum === 'brev') return { lage: 'brev', skal: 'rum' }
  if (inn.intent && Object.prototype.hasOwnProperty.call(INTENT_LAGE, inn.intent)) {
    return { lage: INTENT_LAGE[inn.intent as SignupIntent], skal: 'val' }
  }
  return { lage: inn.harCv && !inn.harTestat ? 'cv' : 'tester', skal: 'standard' }
}

/* ---------------------------------------------------------------- knappar */

/** Etiketten när huvudknappen leder tillbaka till sidan (beslutet (b), första träffen vinner). */
export function tillbakaEtikett(fran: string): string {
  const p = sokvagUtanFraga(fran)
  const fraga = fran.includes('?') ? fran.slice(fran.indexOf('?') + 1) : ''
  const typ = new URLSearchParams(fraga).get('typ')
  if (under(p, '/dashboard/tester/ovningsprov')) return 'Till övningsprovet'
  if (/^\/dashboard\/tester\/pass\/[^/]+/.test(p)) return 'Fortsätt där du var'
  if (p === '/dashboard/tester/pass' && (typ === 'nivakoll' || typ === 'matning')) return 'Till Nivåkollen'
  if (p === '/dashboard/tester/pass' || /^\/dashboard\/tester\/[^/]+\/test(\/|$)/.test(p)) return 'Fortsätt träna'
  if (under(p, '/dashboard/cv-mallar')) return 'Tillbaka till mallarna'
  if (under(p, '/dashboard/skapa-cv')) return 'Tillbaka till ditt CV'
  if (/^\/dashboard\/mina-brev\/[^/]+$/.test(p) && p !== '/dashboard/mina-brev/mallar') return 'Tillbaka till brevet'
  if (under(p, '/dashboard/jobbmatchning')) return 'Tillbaka till jobben'
  if (under(p, '/dashboard/jobbcoachen')) return 'Tillbaka till Jobbcoachen'
  return 'Fortsätt där du var'
}

export interface TackKnapp {
  text: string
  href: string
  /** Mätningens mål: 'tillbaka' eller förvalets sökväg, aldrig en sökväg med id. */
  mal: string
}

export interface TackKnappar {
  primar: TackKnapp
  sekundar: TackKnapp
  kryss: { href: string; namn: string }
  /** Huvudknappen leder till sidan köparen stod på. */
  tillbaka: boolean
  /** Huvudknappen bär en etikett för att gå tillbaka (inte förvalets). */
  tillbakaEtikett: boolean
}

function knapp(text: string, href: string): TackKnapp {
  return { text, href, mal: href }
}

/** Förval per läge (spec 4.1 med beslutet för Jobbsöket utan CV). */
export function forval(lage: TackLage, harCv: boolean): { primar: TackKnapp; sekundar: TackKnapp } {
  switch (lage) {
    case 'tester':
      return { primar: knapp('Öppna testerna', '/dashboard/tester'), sekundar: knapp('Se alla tester', '/dashboard/tester/alla') }
    case 'cv':
      return harCv
        ? { primar: knapp('Öppna CV-analysen', '/dashboard/cv-analys'), sekundar: knapp('Ladda upp ett annat CV', '/dashboard/profil/cv') }
        : { primar: knapp('Ladda upp CV:t', '/dashboard/profil/cv'), sekundar: knapp('Bygg ett CV här', '/dashboard/skapa-cv') }
    case 'brev':
      return { primar: knapp('Skriv brev', '/dashboard/skapa-brev'), sekundar: knapp('Dina brev', '/dashboard/mina-brev') }
    case 'jobb':
      return harCv
        ? { primar: knapp('Se matchade jobb', '/dashboard/jobbmatchning'), sekundar: knapp('Fråga Jobbcoachen', '/dashboard/jobbcoachen') }
        : { primar: knapp('Ladda upp CV:t', '/dashboard/profil/cv'), sekundar: knapp('Se matchade jobb', '/dashboard/jobbmatchning') }
    case 'intervju':
      return { primar: knapp('Gör ett intervjuprov', '/dashboard/intervju/ny'), sekundar: knapp('Inför intervjun', '/dashboard/intervju') }
  }
}

const KRYSS_HREF: Record<TackLage, string> = {
  tester: '/dashboard/tester',
  cv: '/dashboard/profil/cv',
  brev: '/dashboard/mina-brev',
  jobb: '/dashboard',
  intervju: '/dashboard/intervju',
}

const LAGE_NAMN: Record<TackLage, string> = {
  tester: DORR_ETIKETT.mobil.tran,
  cv: DORR_ETIKETT.mobil.cv,
  brev: DORR_ETIKETT.mobil.brev,
  jobb: DORR_ETIKETT.mobil.jobb,
  intervju: 'Inför intervjun',
}

/**
 * Knapparna (spec 4.1 och 4.2). Leder sidan köparen stod på till samma läge
 * och är varken förvalets mål eller rummets dörr blir den huvudknappens mål
 * med en egen etikett, och andra knappen blir förvalets huvudknapp. Är den
 * förvalets mål följer frågesträngen med under förvalets etikett.
 */
const PERSONLIGHET_SIDA = /^\/dashboard\/tester\/personlighet-(grund|avancerad)(\/|$)/
const FORDJUPAT_START = '/dashboard/tester/personlighet-avancerad'

export function tackKnappar(lage: TackLage, opts: { harCv: boolean; fran?: string | null }): TackKnappar {
  const f = forval(lage, opts.harCv)
  const kryss = { href: KRYSS_HREF[lage], namn: `Till ${LAGE_NAMN[lage]}` }
  const ut: TackKnappar = { ...f, kryss, tillbaka: false, tillbakaEtikett: false }
  const fran = opts.fran
  if (!arTackFran(fran) || lageUrSida(fran) !== lage) return ut
  const p = sokvagUtanFraga(fran)
  // Jobbsöket utan CV: jobbmatchningen ber om ett CV, så förvalet står kvar.
  if (lage === 'jobb' && !opts.harCv && under(p, '/dashboard/jobbmatchning')) return ut
  // Köpt från personlighetens resultat eller startskärm: huvudknappen går till
  // det fördjupade testet, som köpet gällde (QA personlighet 2026-12-15).
  if (lage === 'tester' && PERSONLIGHET_SIDA.test(p)) {
    return {
      ...ut,
      primar: { text: 'Gör det fördjupade testet', href: FORDJUPAT_START, mal: FORDJUPAT_START },
      sekundar: f.primar,
      tillbaka: true,
      tillbakaEtikett: true,
    }
  }
  if (p === sokvagUtanFraga(f.primar.href)) {
    return { ...ut, primar: { ...f.primar, href: fran }, tillbaka: true }
  }
  if (p === KRYSS_HREF[lage]) return ut
  return {
    ...ut,
    primar: { text: tillbakaEtikett(fran), href: fran, mal: 'tillbaka' },
    sekundar: f.primar,
    tillbaka: true,
    tillbakaEtikett: true,
  }
}

/* ------------------------------------------------------------- lydelserna */

export type TackBild = 'trappa' | 'cv-panel' | 'scen-cv' | 'scen-brev' | 'scen-match' | 'scen-intervju'

export interface TackUnderlag {
  paket: TackPaket
  dagspass?: boolean
  harCv: boolean
  cvNamn?: string | null
  /** "14 november" */
  cvUppladdat?: string | null
  poang?: number | null
  /** Dagar kvar till provet när provdatum räknas (minst 0), annars null. */
  dagarKvar?: number | null
  /** Provdagen i kort form ("29 nov") när provdatum räknas. */
  provDag?: string | null
  /** mitt_test är personlighet: inget om provets nivå. */
  personlighet?: boolean
  /** Huvudknappen bär en tillbaka-etikett (tackKnappar). */
  tillbakaEtikett?: boolean
  /** Sidan huvudknappen leder till. */
  fran?: string | null
}

export interface TackTrappa {
  /** Underraden under Avancerad, null för personlighet. */
  underrad: string | null
  /** Flaggan över Avancerad, null utan provdatum. */
  flagga: string | null
  /** Bildens namn för skärmläsare. */
  namn: string
}

export interface TackCvPanel {
  filnamn: string
  /** "Uppladdat 14 november." eller null. Poängen står aldrig här. */
  uppladdat: string | null
  ring: { poang: number; rubrik: string; rad: string | null } | null
}

export interface TackText {
  ey: string
  rubrik: [string, string]
  rad: string
  lista: Array<[string, string]>
  bild: TackBild
  trappa: TackTrappa | null
  cvPanel: TackCvPanel | null
  kortEtikett: string
  dorrEtikett: string
  /** Rummen som visas som dörrar, i dörrnavets ordning, utan lägets eget. */
  dorrar: Array<Exclude<Rum, 'neutral'>>
  kvitto: { fore: string; lank: string; efter: string; href: string }
}

/** Väggens färg: rummet läget hör till. Intervjun står i Jobbsöket. */
export const LAGE_RUM: Record<TackLage, Exclude<Rum, 'neutral'>> = {
  tester: 'tran',
  cv: 'cv',
  brev: 'brev',
  jobb: 'jobb',
  intervju: 'jobb',
}

const DORR_ORDNING: Array<Exclude<Rum, 'neutral'>> = ['tran', 'cv', 'brev', 'jobb']

function namnFor(paket: TackPaket): string {
  return paket === 'allt' ? paketKort() : paketNamnForScope(paket)
}

const PROVETS_NIVA_RAD = 'Det ligger på avancerad nivå, och den är öppen nu.'

/** Testlägets rad (beslutet (b), Tester). */
export function testRad(u: Pick<TackUnderlag, 'dagarKvar' | 'personlighet'>): string {
  const bas = `Tre nivåer i alla ${TESTTYPER_ORD} testtyper.`
  if (u.personlighet) return bas
  const n = u.dagarKvar
  if (typeof n === 'number' && n >= 0) {
    if (n === 0) return `Provet är i dag. ${PROVETS_NIVA_RAD}`
    if (n === 1) return `En dag kvar till provet. ${PROVETS_NIVA_RAD}`
    return `${n} dagar kvar till provet. ${PROVETS_NIVA_RAD}`
  }
  return `${bas} Provet ligger på avancerad nivå, och den är öppen nu.`
}

const CV_LISTA: Array<[string, string]> = [
  ['CV-analysens alla förslag', ', med färdiga formuleringar'],
  ['Nya förslag', ' när du har ändrat i CV:t'],
  [`Alla ${TEMPLATE_COUNT} CV-mallar`, `, ${WORD_TEMPLATE_COUNT} av dem också som Word`],
  ['LinkedIn-profilen', ', så rekryterare hittar dig'],
]

const JOBB_LISTA: Array<[string, string]> = [
  [`De ${JOB_MATCHES_PER_RUN} bästa träffarna`, ', med skälen'],
  ['Uppföljningsmejl', ' till dina sökta tjänster'],
  ['Rapporten till Arbetsförmedlingen', ', att skriva ut eller kopiera'],
  ['Jobbcoachen', ', fråga så mycket du vill'],
]

function cvPanel(u: TackUnderlag): TackCvPanel | null {
  if (!u.harCv || !u.cvNamn) return null
  const p = typeof u.poang === 'number' && Number.isFinite(u.poang) ? Math.max(0, Math.min(100, Math.round(u.poang))) : null
  return {
    filnamn: u.cvNamn,
    uppladdat: u.cvUppladdat ? `Uppladdat ${u.cvUppladdat}.` : null,
    ring:
      p === null
        ? null
        : { poang: p, rubrik: ANALYS.rubrik(100 - p), rad: p >= 100 ? null : 'Analysen visar var de sitter, del för del.' },
  }
}

/** Texterna för läget (beslutet (b), ord för ord). */
export function tackText(lage: TackLage, u: TackUnderlag): TackText {
  const namn = namnFor(u.paket)
  const gemensamt = {
    ey: u.dagspass ? 'Köpet är klart. Gäller i ett dygn.' : 'Köpet är klart',
    kortEtikett: 'Det här är öppet nu',
    dorrEtikett: 'Också öppet nu',
    dorrar: DORR_ORDNING.filter((r) => (lage === 'intervju' ? r !== 'jobb' : r !== LAGE_RUM[lage])),
    kvitto: {
      fore: 'Kvittot kommer på mejl. ',
      lank: 'Prenumerationen',
      efter: ' hittar du under Inställningar.',
      href: '/dashboard/installningar#prenumeration',
    },
    trappa: null,
    cvPanel: null,
  }
  const du = `Du har ${namn}.`

  switch (lage) {
    case 'tester': {
      const medDatum = !u.personlighet && typeof u.dagarKvar === 'number' && u.dagarKvar >= 0 && u.provDag ? u.provDag : null
      const forsta = 'Grundnivån, avancerad nivå och expertnivån är öppna.'
      const trappaNamn = u.personlighet
        ? forsta
        : `${forsta} Provet ligger på avancerad nivå.${medDatum ? ` Provet är ${medDatum}.` : ''}`
      return {
        ...gemensamt,
        rubrik: [du, 'Alla nivåer är öppna.'],
        rad: testRad({ dagarKvar: medDatum ? u.dagarKvar : null, personlighet: u.personlighet }),
        lista: [
          [...SPARR_KORT.trana],
          [...SPARR_KORT.riktad],
          [...SPARR_KORT.prov],
          [...SPARR_KORT.nivakoll],
        ],
        bild: 'trappa',
        trappa: {
          underrad: u.personlighet ? null : 'provets nivå',
          flagga: medDatum ? `provet ${medDatum}` : null,
          namn: trappaNamn,
        },
      }
    }
    case 'cv': {
      const panel = cvPanel(u)
      const fran = u.fran ? sokvagUtanFraga(u.fran) : null
      const annanCvSida = Boolean(u.tillbakaEtikett && fran && !under(fran, '/dashboard/cv-analys'))
      if (annanCvSida) {
        return {
          ...gemensamt,
          rubrik: [du, 'Hela CV-analysen och alla mallar är öppna.'],
          rad: 'Fortsätt där du var. Nu är allt där öppet.',
          lista: CV_LISTA,
          bild: panel ? 'cv-panel' : 'scen-cv',
          cvPanel: panel,
        }
      }
      if (panel) {
        return {
          ...gemensamt,
          rubrik: [du, 'Och ett CV redan.'],
          rad: 'Ditt CV ligger här sedan tidigare. Börja i CV-analysen, där alla förslag nu är öppna.',
          lista: CV_LISTA,
          bild: 'cv-panel',
          cvPanel: panel,
        }
      }
      return {
        ...gemensamt,
        rubrik: [du, 'Hela CV-analysen och alla mallar är öppna.'],
        rad: 'Ladda upp CV:t, PDF eller Word. En minut. Sedan ser du läsbarhetspoängen och vad som saknas, del för del.',
        lista: CV_LISTA,
        bild: 'scen-cv',
      }
    }
    case 'brev':
      return {
        ...gemensamt,
        rubrik: [du, 'Nu går breven att ladda ner.'],
        rad: 'Klistra in annonsen, så skriver vi brevet utifrån ditt CV. Ladda ner det som PDF eller Word när du är nöjd.',
        lista: [
          ['Personliga brev utan tak', ''],
          ['Nedladdning', ` som PDF, och som Word i ${BREV_WORD_ANTAL} av mallarna`],
          [`Alla ${BREV_MALL_ANTAL} brevmallar`, ', samma som till ditt CV'],
          [TON_AUTO.namn, ', efter annonsens ton'],
        ],
        bild: 'scen-brev',
      }
    case 'jobb':
      return {
        ...gemensamt,
        rubrik: [du, 'Hela Jobbsöket är öppet.'],
        rad: u.harCv
          ? `Se de ${JOB_MATCHES_PER_RUN} bästa träffarna mot ditt CV, med skälen till varje. Uppföljningsmejl och Jobbcoachen ingår.`
          : `Jobbmatchningen läser ditt CV, så det ska in först. Det tar ungefär en minut, sedan ser du de ${JOB_MATCHES_PER_RUN} bästa träffarna med skälen.`,
        lista: JOBB_LISTA,
        bild: 'scen-match',
      }
    case 'intervju':
      return {
        ...gemensamt,
        rubrik: [du, 'Intervjuprovet är utan tak.'],
        rad: 'Öva på frågorna du kommer att få. Vi säger vad rekryteraren hör och vad som saknas.',
        lista: [
          ['Intervjuprovet', ' utan dagsgräns'],
          ['Jobbcoachen', ', fråga så mycket du vill'],
          ['Det fördjupade personlighetstestet', ', se hur rekryteraren tolkar dig'],
        ],
        bild: 'scen-intervju',
      }
  }
}

/** Brickorna i profiles.onboarding_steps som betyder att kontot har gjort ett test (spec 2.3). */
export const TEST_BRICKOR: readonly string[] = [
  'matris_grund',
  'matris_avancerad',
  'verbalt_numeriskt_grund',
  'provlage',
  'personlighet',
]
