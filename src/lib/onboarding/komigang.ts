// src/lib/onboarding/komigang.ts
//
// Hjälpredan "Kom igång" (docs/design/spec-onboarding-2026-09-22.html,
// sektion 2, 4, 5 och 6). En lista per paket, i logisk ordning: profilen
// och CV:t först, sedan det som bygger på dem. Klar bricka blir insjunken
// med bock, nästa oprovade får ringen, och raden försvinner när allt är
// provat.
//
// Klientsäker: ren data och rena funktioner. Kvitteringen sker på servern
// (komigang-server.ts) när handlingen faktiskt sker, aldrig via en knapp.

import type { Scope } from '@/lib/access/features'
import { FREE_TEMPLATE_COUNT, TEMPLATE_COUNT } from '@/lib/cv/template-antal'
import { SALD_PLAN, paketKort, paketNamn, paketNamnForScope } from '@/lib/plans/plans'
import { TRANING_RUTT } from '@/lib/traning/rutter'
import { soktaHref } from '@/lib/jobbsok/adress'

/**
 * Namnet i appen (copy-premium avsnitt 1): scope allt heter Premium, också
 * för en befintlig Dagspass-kund (Dagspasset visas aldrig). CV-paketet och
 * Träningspaketet står kvar för befintliga kunder tills de löpt ut.
 */
function namnI(paket: Exclude<Paket, null>): string {
  return paket === 'allt' ? paketKort() : paketNamnForScope(paket)
}
import type { SignupIntent } from '@/components/registrering/intent'

/**
 * Nivåkollens bricka utan paket (brief-nivakoll-saljkort-2026-12-04 avsnitt
 * 5, ärliga lås): gratis är Nivåkollen och ett pass samma dag, sedan är
 * träningen Premium. Förut lovade texten "sedan träning på din nivå".
 */
const MATRIS_GRUND_GRATIS = () => `Gratis, cirka åtta minuter och ett pass samma dag. Sedan ingår träningen i ${paketKort()}.`

/** Brickornas nycklar. Speglar nycklarna i profiles.onboarding_steps. */
export type BrickaKey =
  | 'profil'
  | 'cv_upp'
  | 'analys'
  | 'analys_gratis'
  | 'uppdatera_cv'
  | 'jobbmatchning'
  | 'mall'
  | 'brev'
  | 'linkedin'
  | 'bli_upptackt'
  | 'coach'
  | 'matris_grund'
  | 'matris_avancerad'
  | 'verbalt_numeriskt_grund'
  | 'provlage'
  | 'personlighet'
  | 'intervjuprov'
  | 'kurva'
  /** Logga en sökt tjänst (Jobbsöket omgång 2). Bara i gratislistorna. */
  | 'sokt_tjanst'

/** Hjälpredans fyra listor. Null är gratisnivån. */
export type Paket = Scope | null

export const KOM_IGANG_LISTA: Record<'cv' | 'tester' | 'allt' | 'gratis', readonly BrickaKey[]> = {
  cv: ['profil', 'cv_upp', 'analys', 'uppdatera_cv', 'mall', 'brev', 'linkedin', 'matris_grund'],
  tester: [
    'profil',
    'matris_grund',
    'matris_avancerad',
    'verbalt_numeriskt_grund',
    'provlage',
    'personlighet',
    'intervjuprov',
    'kurva',
    'cv_upp',
  ],
  allt: [
    'profil',
    'cv_upp',
    'analys',
    'uppdatera_cv',
    'jobbmatchning',
    'mall',
    'brev',
    'linkedin',
    'bli_upptackt',
    'coach',
    'matris_grund',
    // Inför intervjun (docs/design/rod-trad-prov-spec-2026-09-24.md). Listan
    // saknar personlighetsbrickan, så intervjuprovet står sist.
    'intervjuprov',
  ],
  // Loggningen direkt efter profilen (Jobbsöket omgång 2, byggspecen 1.3):
  // den kräver ingen fil och tar en minut på telefon.
  gratis: ['profil', 'sokt_tjanst', 'cv_upp', 'analys_gratis', 'mall', 'matris_grund'],
}

/**
 * Gratislistorna per val i registreringen (docs/design/profil-registrering-spec-2026-09-24.md,
 * Del B, bredden punkt 1). Det hon kom för först, sedan en gratis bricka ur
 * varje annat område. Brickorna är funktioner man får något av, aldrig
 * steg: cv_upp och profil står aldrig här. Uppladdningen är första steget
 * inne i analysen, brevet, mallen och matchningen, och brickan räknas som
 * provad först när funktionen gett sitt resultat.
 *
 * Valet ändrar bara ordningen här. Det läses av Kom igång och hemskärmens
 * ordning, aldrig av menyn eller behörigheterna (saas-leads villkor 1).
 */
export const KOM_IGANG_LISTA_GRATIS: Record<SignupIntent, readonly BrickaKey[]> = {
  // Loggningen står först i "Gratis i de andra delarna", på plats fyra. För
  // valet jobb står den i "Det du valde", direkt efter matchningen
  // (Jobbsöket omgång 2, byggspecen 1.3).
  tester: ['matris_grund', 'personlighet', 'intervjuprov', 'sokt_tjanst', 'analys_gratis', 'brev', 'jobbmatchning'],
  intervju: ['intervjuprov', 'personlighet', 'matris_grund', 'sokt_tjanst', 'analys_gratis', 'brev', 'jobbmatchning'],
  cv: ['analys_gratis', 'mall', 'brev', 'sokt_tjanst', 'jobbmatchning', 'matris_grund', 'intervjuprov'],
  brev: ['brev', 'analys_gratis', 'mall', 'sokt_tjanst', 'jobbmatchning', 'matris_grund', 'intervjuprov'],
  jobb: ['jobbmatchning', 'sokt_tjanst', 'analys_gratis', 'brev', 'mall', 'matris_grund', 'intervjuprov'],
}

/** Område per bricka i gratislistorna: skriva, jobb eller träna. */
export type Omrade = 'skriv' | 'jobb' | 'trana'

export const OMRADE_FOR_BRICKA: Partial<Record<BrickaKey, Omrade>> = {
  analys_gratis: 'skriv',
  analys: 'skriv',
  mall: 'skriv',
  brev: 'skriv',
  jobbmatchning: 'jobb',
  sokt_tjanst: 'jobb',
  matris_grund: 'trana',
  personlighet: 'trana',
  intervjuprov: 'trana',
}

export const OMRADE_FOR_INTENT: Record<SignupIntent, Omrade> = {
  cv: 'skriv',
  brev: 'skriv',
  tester: 'trana',
  intervju: 'trana',
  jobb: 'jobb',
}

/** Ligger brickan utanför det område hon valde? Mäts som outside_intent. */
export function utanforIntent(key: BrickaKey, intent: SignupIntent | null): boolean {
  if (!intent) return false
  const omrade = OMRADE_FOR_BRICKA[key]
  return omrade !== undefined && omrade !== OMRADE_FOR_INTENT[intent]
}

/**
 * Listan för ett paket. Gratisnivån med ett val får listan per val; utan
 * val dagens lista. Betalande får paketets lista oavsett val.
 */
export function listaFor(paket: Paket, intent: SignupIntent | null = null): readonly BrickaKey[] {
  if (!paket && intent) return KOM_IGANG_LISTA_GRATIS[intent]
  return KOM_IGANG_LISTA[paket ?? 'gratis']
}

/**
 * Den flytande radens rubrik: "Du har Premium. Kom igång." Gratis får bara
 * "Kom igång". En befintlig Dagspass-kund har scopet allt och får samma
 * rubrik; Dagspasset visas inte (ägarens beslut 2026-10-11). Arket har fast
 * "Kom igång" (beslutet om första dagen som Premiumkund, 2026-11-23).
 * Parametern står kvar för anroparna.
 */
export function komIgangRubrik(paket: Paket, _dagspass = false): string {
  if (paket) return `Du har ${namnI(paket)}. Kom igång.`
  return 'Kom igång'
}

/** Arkets rubrik, samma namn som i profilmenyn, sidomenyn och på prissidan. */
export const KOM_IGANG_ARK_RUBRIK = 'Kom igång'

/**
 * Raden under arkets rubrik. Dygnet styr för en Dagspass-kund, betalande
 * får paketets namn, gratis med val får gratisraden och gratis utan val
 * ingen rad.
 */
export function komIgangArkRad(lage: Pick<KomIgangLage, 'paket' | 'dagspass' | 'gratisMedVal'>): string | null {
  if (lage.dagspass) return KOM_IGANG.dygnRad
  if (lage.paket) return `Du har ${namnI(lage.paket)}. Allt här är öppet.`
  if (lage.gratisMedVal) return KOM_IGANG.gratisUnder
  return null
}

/** Radens tillgängliga namn: rubriken slutar redan på punkt för betalande. */
export function komIgangAriaEtikett(rubrik: string, rad: string): string {
  return /[.!?]$/.test(rubrik) ? `${rubrik} ${rad}` : `${rubrik}. ${rad}`
}

/**
 * Uppgifter ur kontot som brickornas undertexter kan berätta med.
 * Allt är valfritt: saknas det står den allmänna texten.
 */
export interface BrickaFakta {
  cvNamn?: string | null
  /** Senaste analysens poäng och antal fynd. */
  poang?: number | null
  fynd?: number | null
  /** Bästa resultatet på matrislogik grund, "14 av 20". */
  matrisRatt?: number | null
  matrisAv?: number | null
}

export interface BrickaText {
  key: BrickaKey
  titel: string
  /** Undertexten när brickan inte är provad. */
  text: string
  /** Undertexten när brickan är klar. Utelämnad = samma som text. */
  klarText?: string
  /** Kortform i radens "Nästa: uppdatera CV:t." */
  kort: string
  href: string
  /** Etiketten på nästa föreslagna brickas knapp i arket. */
  knapp: string
}

/**
 * Brickornas texter, ordagrant ur specen där den skriver dem. Undertexten
 * varierar med paketet på två ställen: matrislogiken i CV-listan säger
 * "Ingår gratis", och mallen i gratislistan säger "2 mallar, en nedladdning" (talet ur katalogen).
 */
export function brickaText(
  key: BrickaKey,
  paket: Paket,
  fakta: BrickaFakta = {},
  /** Gratislistan per val: titlarna är funktioner och undertexten säger vad som ingår gratis. */
  gratisMedVal = false
): BrickaText {
  if (gratisMedVal && !paket) {
    const g = GRATIS_TEXT[key]
    if (g) return { ...brickaText(key, paket, fakta, false), ...g }
  }
  switch (key) {
    case 'profil':
      return {
        key,
        titel: 'Profilen ifylld',
        text: 'Önskad roll och ort',
        kort: 'fyll i profilen',
        href: '/dashboard/profil#jobbsok',
        knapp: 'Fyll i profilen',
      }
    case 'cv_upp':
      return {
        key,
        titel: paket === 'tester' ? 'Ladda upp CV:t' : 'CV uppladdat',
        text: paket === 'tester' ? 'Ingår gratis, poängen och genomgången' : 'PDF eller Word. En minut.',
        klarText: fakta.cvNamn ?? 'Uppladdat',
        kort: 'ladda upp CV:t',
        href: '/dashboard/profil/cv',
        knapp: 'Ladda upp CV:t',
      }
    case 'analys':
      return {
        key,
        titel: 'CV-analysen körd',
        text: 'Läsbarhetspoängen i sju delar',
        klarText: typeof fakta.poang === 'number' ? `Poäng ${fakta.poang}` : undefined,
        kort: 'kör CV-analysen',
        href: '/dashboard/cv-analys',
        knapp: 'Kör CV-analysen',
      }
    case 'analys_gratis':
      return {
        key,
        titel: 'CV-analysen, gratisnivån',
        text: 'Poängen och vad som saknas, del för del',
        klarText: typeof fakta.poang === 'number' ? `Poäng ${fakta.poang}` : undefined,
        kort: 'kör CV-analysen',
        href: '/dashboard/cv-analys',
        knapp: 'Kör CV-analysen',
      }
    case 'uppdatera_cv':
      return {
        key,
        titel: 'Uppdatera CV:t efter genomgången',
        // Poängen följer CV:t direkt sedan 2026-11-21: ingen omkörning.
        text: 'Ändra där poängen tappar och spara',
        klarText: 'Uppdaterat',
        kort: 'uppdatera CV:t',
        href: '/dashboard/cv-analys',
        knapp: 'Öppna genomgången',
      }
    case 'jobbmatchning':
      return {
        key,
        titel: 'Kör jobbmatchningen',
        text: 'Jobb du inte hittat själv, med skälen',
        klarText: 'Körd på ditt CV',
        kort: 'kör jobbmatchningen',
        href: '/dashboard/jobbmatchning',
        knapp: 'Se matchade jobb',
      }
    case 'mall':
      return {
        key,
        titel: 'Välj mall och ladda ner',
        text:
          paket === 'cv' || paket === 'allt'
            ? `${TEMPLATE_COUNT} mallar som rekryteringssystem läser`
            : `${FREE_TEMPLATE_COUNT} mallar, en nedladdning`,
        klarText: 'Nedladdad som PDF',
        kort: 'välj mall',
        href: '/dashboard/cv-mallar',
        knapp: 'Välj mall',
      }
    case 'brev':
      return {
        key,
        titel: 'Personligt brev på en annons',
        text: 'Klistra in annonsen, vi skriver',
        klarText: 'Skrivet, finns under Dina brev',
        kort: 'skriv brevet',
        href: '/dashboard/skapa-brev',
        knapp: 'Skriv brevet',
      }
    case 'linkedin':
      return {
        key,
        titel: 'LinkedIn-profilen',
        text: 'Så rekryterare hittar dig',
        klarText: 'Förslagen finns under LinkedIn',
        kort: 'LinkedIn-profilen',
        href: '/dashboard/linkedin-optimizer',
        knapp: 'Optimera profilen',
      }
    case 'bli_upptackt':
      return {
        key,
        titel: 'Bli upptäckt',
        text: 'Synlig för rekryterare, anonym tills du svarar',
        klarText: 'Synlig i poolen',
        kort: 'bli upptäckt',
        href: '/dashboard/bli-upptackt',
        knapp: 'Gör dig synlig',
      }
    case 'coach':
      return {
        key,
        titel: 'Fråga Jobbcoachen',
        text: 'Lön, intervju, avtal',
        klarText: 'Första frågan ställd',
        kort: 'fråga coachen',
        href: '/dashboard/jobbcoachen',
        knapp: 'Ställ en fråga',
      }
    case 'matris_grund':
      return {
        key,
        // Brickan leder till Nivåkollen och träningen, inte till det gamla
        // grundtestet (analysen 2026-11-08, punkt 1). Båda räknas som gjorda
        // (brickorForTestType).
        titel: 'Nivåkollen',
        // Alla betalande får texten utan "Gratis" (beslutet 2026-11-23).
        text: paket
            ? 'Cirka åtta minuter, sedan träning på din nivå'
            : MATRIS_GRUND_GRATIS(),
        klarText:
          typeof fakta.matrisRatt === 'number' && typeof fakta.matrisAv === 'number'
            ? `${fakta.matrisRatt} av ${fakta.matrisAv} rätt`
            : 'Gjord',
        kort: 'Nivåkollen',
        href: TRANING_RUTT.matning,
        knapp: 'Kolla min nivå',
      }
    case 'matris_avancerad':
      return {
        key,
        titel: 'Matrislogik, avancerad nivå',
        text: 'Svårare mönster, förklaring efter varje fråga',
        klarText: 'Gjord',
        kort: 'matrislogik, avancerad nivå',
        href: '/dashboard/tester/matrislogik-avancerad',
        knapp: 'Starta avancerad nivå',
      }
    case 'verbalt_numeriskt_grund':
      return {
        key,
        titel: 'Verbalt och numeriskt, grundnivå',
        text: 'Två typer till att känna igen',
        klarText: 'Båda gjorda',
        kort: 'verbalt och numeriskt',
        href: '/dashboard/tester',
        knapp: 'Öppna testerna',
      }
    case 'provlage':
      return {
        key,
        titel: 'Övningsprov mot klockan',
        text: 'Samma format och tid som provet, lämnas in när tiden är ute',
        klarText: 'Ett övningsprov gjort',
        kort: 'övningsprovet',
        // Generalrepetitionen i planens format (spec-rummen 19.6).
        href: TRANING_RUTT.general,
        knapp: 'Starta övningsprovet',
      }
    case 'personlighet':
      return {
        key,
        titel: 'Personlighetstestet, och vad det säger',
        text: 'Se hur rekryteraren tolkar dig',
        klarText: 'Profilen finns under Tester',
        kort: 'personlighetstestet',
        href: '/dashboard/tester/personlighet-grund',
        knapp: 'Gör personlighetstestet',
      }
    case 'intervjuprov':
      return {
        key,
        titel: 'Intervjuprovet, utan tak',
        text: 'Svara som i rummet, få nivå och omskrivning',
        klarText: 'Provet finns under Inför intervjun',
        kort: 'intervjuprovet',
        href: '/dashboard/intervju/ny',
        knapp: 'Gör ett intervjuprov',
      }
    case 'kurva':
      return {
        key,
        titel: 'Din kurva',
        text: 'Alla sessioner per typ',
        klarText: 'Sedd',
        kort: 'din kurva',
        href: '/dashboard/tester?flik=utveckling',
        knapp: 'Se din kurva',
      }
    case 'sokt_tjanst':
      return {
        key,
        titel: 'Logga en tjänst du har sökt',
        text: 'Företag, tjänst och datum. En minut.',
        klarText: 'Finns under Sökta tjänster',
        kort: 'logga en sökt tjänst',
        href: soktaHref({ logga: 'sokt', fran: 'komigang' }),
        knapp: 'Logga tjänsten',
      }
  }
}

/** Gratisvarianterna ur designfilens slutcopy ("Kom igång, gratis"). */
const GRATIS_TEXT: Partial<Record<BrickaKey, Pick<BrickaText, 'titel' | 'text'>>> = {
  matris_grund: { titel: 'Nivåkollen', text: MATRIS_GRUND_GRATIS() },
  personlighet: { titel: 'Personlighetstestet', text: '50 påståenden, se vad rekryteraren läser ut' },
  intervjuprov: { titel: 'Intervjuprovet', text: 'En fråga, återkoppling på svaret' },
  analys_gratis: { titel: 'Analysera ditt CV', text: 'Poängen och vad som saknas, del för del' },
  brev: { titel: 'Skriv ett personligt brev', text: 'Ett ingår gratis att läsa och ändra' },
  jobbmatchning: { titel: 'Se tre matchade jobb', text: 'Jobb du inte hittat själv, med skälen' },
  mall: { titel: 'Välj en CV-mall', text: `${FREE_TEMPLATE_COUNT} mallar och en nedladdning ingår gratis` },
  sokt_tjanst: { titel: 'Logga en tjänst du har sökt', text: 'Vi säger till när det är dags att följa upp' },
}

/* --------------------------------------------------------------- läget */

export interface KomIgangLage {
  paket: Paket
  lista: readonly BrickaKey[]
  provade: readonly BrickaKey[]
  /** Nästa oprovade i listans ordning, null när allt är provat. */
  nasta: BrickaKey | null
  antalProvade: number
  antalTotalt: number
  klar: boolean
  /** Befintlig Dagspass-kund: samma lista som Premium, i ett dygn. Namnet visas inte. */
  dagspass: boolean
  /** Valet i registreringen. Styr bara ordningen, och bara på gratisnivån. */
  intent: SignupIntent | null
  /** Gratislistan per val används: arket får områdesetiketterna. */
  gratisMedVal: boolean
}

export function komIgangLage(
  paket: Paket,
  provade: readonly string[],
  dagspass = false,
  intent: SignupIntent | null = null
): KomIgangLage {
  const lista = listaFor(paket, intent)
  const provadeSet = new Set(provade)
  const provadeILista = lista.filter((k) => provadeSet.has(k))
  const nasta = lista.find((k) => !provadeSet.has(k)) ?? null
  return {
    paket,
    lista,
    provade: provadeILista,
    nasta,
    antalProvade: provadeILista.length,
    antalTotalt: lista.length,
    klar: nasta === null,
    dagspass: paket === 'allt' && dagspass,
    intent: paket ? null : intent,
    gratisMedVal: !paket && intent !== null,
  }
}

/** Radens undertext: "3 av 8 provade. Nästa: uppdatera CV:t." */
export function komIgangRadText(lage: KomIgangLage, fakta: BrickaFakta = {}): string {
  if (lage.gratisMedVal) return KOM_IGANG.radGratis(lage.antalProvade, lage.antalTotalt)
  const bas = `${lage.antalProvade} av ${lage.antalTotalt} provade.`
  if (!lage.nasta) return bas
  return `${bas} Nästa: ${brickaText(lage.nasta, lage.paket, fakta).kort}.`
}

export const KOM_IGANG = {
  dolj: 'Dölj hjälpredan',
  /** Gratislistan per val (profil-registrering 2026-09-24). */
  gratisUnder: 'Allt här ingår gratis.',
  omradeValt: 'Det du valde',
  omradeAndra: 'Gratis i de andra delarna',
  radGratis: (n: number, totalt: number) => `${n} av ${totalt} provade, allt ingår gratis`,
  visaAllt: 'Visa allt som ingår',
  nastaEtikett: 'Föreslaget nästa',
  /** Raden under arkets rubrik för Dagspasset: dygnet är det som styr. */
  dygnRad: 'Hela jobbsöket är öppet i ett dygn. Ta CV:t först, så har resten ett uppdaterat CV att arbeta med.',
} as const

/* -------------------------------------------- välkomstskärmen, sektion 1 */

export interface Valkommen {
  topp: string
  rubrik: string
  ingress: string
  steg: readonly [string, string, string]
  primar: string
  primarHref: string
  sekundar: string
}

/**
 * En befintlig Dagspass-kund har scopet allt i ett dygn: skärmen säger att
 * det gäller ett dygn (köptestet 2026-09-24, bugg 9) men aldrig namnet
 * Dagspasset, som inte säljs. Toppraden bär fulla namnet en gång, rubriken
 * kortformen (copy-premium avsnitt 1).
 */
export function valkommen(paket: Exclude<Paket, null>, dagspass = false): Valkommen {
  if (paket === 'allt' && dagspass) {
    return {
      topp: paketNamn(SALD_PLAN),
      rubrik: `Du har ${paketKort()}. Hela jobbsöket är öppet i ett dygn.`,
      ingress:
        'CV, personliga brev, alla tester, jobbmatchning och Jobbcoachen, i 24 timmar. Vi föreslår att du börjar med CV:t och analysen, så hinner du använda resten på ett uppdaterat CV.',
      steg: [
        'Ladda upp CV:t och se läsbarhetspoängen. Uppdatera efter det som saknas.',
        'Kör jobbmatchningen på det uppdaterade CV:t och skriv personliga brev från träffarna.',
        'Träna tester eller fråga Jobbcoachen med tiden som är kvar.',
      ],
      primar: 'Ladda upp CV:t',
      primarHref: '/dashboard/profil/cv',
      sekundar: KOM_IGANG.visaAllt,
    }
  }
  if (paket === 'tester') {
    return {
      topp: paketNamnForScope('tester'),
      rubrik: `Du har ${paketNamnForScope('tester')}. Alla nivåer är öppna.`,
      ingress:
        'Matrislogik, verbalt, numeriskt och personlighet, övningsprov mot klockan och förklaring på varje fråga. Vi föreslår att du börjar med grundnivån i matrislogik, den vanligaste typen i urvalstest.',
      steg: [
        'Matrislogik, grundnivå. Cirka 20 minuter, förklaring efter varje fråga.',
        'Gå vidare till avancerad nivå, eller prova verbalt och numeriskt.',
        'När du är varm: övningsprov mot klockan, och det fördjupade personlighetstestet.',
      ],
      primar: 'Börja med matrislogik',
      primarHref: '/dashboard/tester/matrislogik-grund',
      sekundar: KOM_IGANG.visaAllt,
    }
  }
  if (paket === 'allt') {
    return {
      topp: paketNamn(SALD_PLAN),
      rubrik: `Du har ${paketKort()}. Hela jobbsöket är öppet.`,
      ingress:
        'CV, personliga brev, alla tester, jobbmatchning och Jobbcoachen. Vi föreslår att du börjar med CV:t och analysen: ett uppdaterat CV ger bättre matchningar och en bättre profil för rekryterarna.',
      steg: [
        'Ladda upp CV:t och se läsbarhetspoängen. Uppdatera efter det som saknas.',
        'Kör jobbmatchningen på det uppdaterade CV:t och se jobb du inte hittat själv.',
        'Gör dig synlig för rekryterare, skriv personliga brev från träffarna, träna tester, fråga Jobbcoachen.',
      ],
      primar: 'Ladda upp CV:t',
      primarHref: '/dashboard/profil/cv',
      sekundar: KOM_IGANG.visaAllt,
    }
  }
  return {
    topp: paketNamnForScope('cv'),
    rubrik: `Du har ${paketNamnForScope('cv')}. Allt är öppet nu.`,
    ingress: `Hela CV-analysen, ${TEMPLATE_COUNT} mallar, personliga brev och LinkedIn-profilen, i vilken ordning du vill. Vi föreslår att du börjar med CV:t, för allt annat bygger på det.`,
    steg: [
      'Ladda upp CV:t, PDF eller Word. En minut.',
      'Se läsbarhetspoängen för det och vad som saknas, del för del.',
      'Uppdatera CV:t efter det som saknas. Sedan mall, personligt brev och LinkedIn, när du vill.',
    ],
    primar: 'Ladda upp CV:t',
    primarHref: '/dashboard/profil/cv',
    sekundar: KOM_IGANG.visaAllt,
  }
}

/** Varianten för köparen som redan har ett CV (sektion 4, mitten). */
export function valkommenMedCv(
  paket: 'cv' | 'allt',
  cvNamn: string,
  uppladdat: string | null,
  poang: number | null,
  dagspass = false
): Pick<Valkommen, 'rubrik' | 'ingress' | 'primar' | 'primarHref' | 'sekundar'> & {
  cvRad: string
} {
  void dagspass
  const namn = namnI(paket)
  // Poängen räknas likadant för alla (senasteAnalysPoang), så raden säger
  // inget om nivån (beslutet om första dagen som Premiumkund, 2026-11-23).
  const delar = [
    uppladdat ? `Uppladdat ${uppladdat}.` : null,
    typeof poang === 'number' ? `Poäng ${poang} av 100.` : null,
  ]
  return {
    rubrik: `Du har ${namn}. Och ett CV redan.`,
    ingress: `${cvNamn} ligger här sedan tidigare. Vi föreslår att du börjar i CV-analysen. Nu är alla åtgärder öppna där, med färdiga formuleringar, och Jobbcoachens förslag hämtar du så ofta du vill.`,
    cvRad: delar.filter(Boolean).join(' '),
    primar: 'Öppna CV-analysen',
    primarHref: '/dashboard/cv-analys',
    sekundar: 'Ladda upp ett annat CV',
  }
}

/** "Så här går det till" */
export const VALKOMMEN_STEG_ETIKETT = 'Så här går det till'
