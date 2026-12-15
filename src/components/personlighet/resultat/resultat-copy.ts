/**
 * All text i personlighetstestets resultat efter 50 och 120 påståenden,
 * ordagrant ur den godkända skissen
 * (docs/design/skiss-personlighet-resultat-2026-12-15.html, A4, A5, C, D, E)
 * och textfacit (copy-personlighet-2026-12-15.md), där skissen gäller när de
 * skiljer sig. Ägarens ord "personlighetsdrag" gäller överallt där facit
 * säger "drag".
 *
 * Mallarna för rekryterarraderna (C2), chippet "Varför" (C3) och skälraden
 * (yrkesområden, Premium) är byggda här ur innehållsfilernas mönster
 * (innehall-niva-texter.md avsnitt 3, innehall-fragebank.md avsnitt 1,
 * innehall-yrkesomraden.md avsnitt 3.3 och 3.4). Texterna per personlighets-
 * drag, läge, färg och del ligger i src/lib/personlighet/innehall.
 *
 * Inga tal om personen, inga procent, inget "av 100", inga talstreck. Big
 * Five nämns bara i Om testet.
 */

import { DELAR, NIVAER } from '@/lib/personlighet/innehall'
import type { Faktor, Niva5 } from '@/lib/personlighet/typer'

export const TESTER_HREF = '/dashboard/tester'
export const GRUND_HREF = '/dashboard/tester/personlighet-grund'
export const FORDJUPAT_HREF = '/dashboard/tester/personlighet-avancerad'
/** Exempelrapporten (P5): visningen av Saras rapport. */
export { EXEMPEL_RAPPORT_HREF, EXEMPEL_RAPPORT_PREMIUMKORT_HREF } from '@/components/personlighet/kort/lankar'
/** Ankaret för Premiumkortet, dit C3b, C4b och nära gräns-raderna leder. */
export const PREMIUMKORT_ID = 'fordjupat'
export const FARG_ID = 'din-farg'

const MANADER = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']

/** "14 dec", ur svensk tid. */
export function kortDag(iso: string | null): string | null {
  if (!iso) return null
  try {
    const delar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm', day: 'numeric', month: 'numeric' }).formatToParts(new Date(iso))
    const dag = delar.find((d) => d.type === 'day')?.value
    const man = Number(delar.find((d) => d.type === 'month')?.value)
    if (!dag || !man) return null
    return `${dag} ${MANADER[man - 1]}`
  } catch {
    return null
  }
}

function gemen(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

function versal(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** "a, b och c". */
export function uppraknad(ord: readonly string[]): string {
  if (ord.length <= 1) return ord[0] ?? ''
  return `${ord.slice(0, -1).join(', ')} och ${ord[ord.length - 1]}`
}

/** Sidan personen ligger åt i ett personlighetsdrag. */
export function sidaAv(niva: Niva5): 'mindre' | 'mer' | 'somDeFlesta' {
  if (niva === 'somDeFlesta') return 'somDeFlesta'
  return niva === 'nagotMer' || niva === 'tydligtMer' ? 'mer' : 'mindre'
}

function styrkeord(niva: Niva5): 'tydligt' | 'något' {
  return niva === 'tydligtMer' || niva === 'tydligtMindre' ? 'tydligt' : 'något'
}

/** Polordet åt det håll personen ligger, med versal ("Omtänksam"). */
export function polordFor(faktor: Faktor, niva: Niva5): string {
  const s = sidaAv(niva)
  return NIVAER[faktor].polord[s === 'mindre' ? 'mindre' : 'mer']
}

export const COPY = {
  stang: 'Stäng resultatet',
  titel: { 50: 'Personlighetstest', 120: 'Personlighetstest Fördjupat' } as Record<50 | 120, string>,
  under: (antal: 50 | 120, dag: string | null) => `${antal} påståenden${dag ? ` · ${dag}` : ''}`,

  /** A4, A5, C1: toppen. */
  topp: {
    eyebrow: 'Det här utmärker dig',
    text: 'Så beskrev du dig, jämfört med hur jobbsökare brukar svara.',
    fargEy: 'Din färg',
    delaAria: 'Dela din färg och ditt djur',
    mittemellanRad: 'mittemellan',
    mittemellanMer: 'Läs mer längre ned',
    /** B3: färgen bytte mellan snabbtestet och 50 svar. */
    fargBytt: (farg: string | null) => (farg ? `Med alla 50 svar blev det ${farg}.` : 'Med alla 50 svar hamnade du mittemellan.'),
  },
  /** Rubriken: polorden för de som sticker ut, åt det håll de ligger. */
  rubrik: (ord: readonly string[]) => (ord.length === 0 ? 'En jämn profil' : versal(uppraknad(ord.map(gemen)))),

  tre: {
    ey: 'Där du skiljer dig mest',
    liten: 'De tre personlighetsdrag där dina svar skiljer sig mest från hur jobbsökare brukar svara.',
    /** Färre än tre: samma rad i rätt antal. */
    litenFarre: (n: number) =>
      n === 1
        ? 'Det personlighetsdrag där dina svar skiljer sig mest från hur jobbsökare brukar svara.'
        : 'De två personlighetsdrag där dina svar skiljer sig mest från hur jobbsökare brukar svara.',
    ingen: 'Inget av dina personlighetsdrag skiljer sig tydligt från hur jobbsökare brukar svara. Du ligger nära mitten i alla fem.',
    kort: (niva: Niva5) => `${versal(styrkeord(niva))} mer än de flesta`,
  },

  drag: {
    ey: 'Dina fem personlighetsdrag',
    liten: 'Tryck på ett personlighetsdrag för att se vad det betyder i jobbet.',
    stickerUt: 'Sticker ut',
    nara: 'Nära gränsen mellan två lägen. Det fördjupade testet visar vilken sida du hamnar på.',
    /** 120: där det senaste personlighetstestet låg nära en gräns. */
    avgjort: (nivaOrd: string) => `Förra gången låg du nära en gräns här. Med 120 påståenden blev det: ${gemen(nivaOrd)}.`,
    tecken: { orange: 'Orange: där du troligen ligger', gratt: 'Grått: där de flesta jobbsökare hamnar' },
    iJobbet: 'I jobbet',
    styrkan: 'Styrkan',
    baksidan: 'Baksidan',
    matare: (namn: string) => `${namn}: ditt läge jämfört med hur jobbsökare brukar svara`,
  },
  /** "Något mer omtänksam än de flesta", "Som de flesta". */
  nivaOrd: (faktor: Faktor, niva: Niva5) => {
    const r = NIVAER[faktor].nivaer[niva].rubrik
    return niva === 'somDeFlesta' ? r : `${r} än de flesta`
  },

  /** C2, andra kortet. */
  rekryterare: {
    ey: 'Det här säger din personlighet i ett rekryteringstest',
    rubrik: 'Testet jämför dig med andra, inte med ett facit',
    bildAria: 'Ditt svar läggs mot andras svar',
    du: 'du',
    jobbsokare: 'jobbsökare',
    text: 'Ett riktigt rekryteringstest lägger dina svar bredvid svaren från en stor grupp som gjort samma test. Rekryteraren ser alltså var du skiljer dig från de flesta. Svarar du det du tror att arbetsgivaren vill höra hamnar allt högt. Det syns, och då ber rekryteraren om exempel.',
    rad: (faktor: Faktor, niva: Niva5) => {
      const t = NIVAER[faktor].nivaer[niva]
      return t.fragaOm ? `Kan läsas som ${t.kanLasasSom}. Var beredd på en fråga om ${t.fragaOm}.` : `Kan läsas som ${t.kanLasasSom}.`
    },
    somDeFlesta: (namn: readonly string[]) =>
      namn.length === 5
        ? 'Alla fem personlighetsdrag ligger som hos de flesta. En jämn profil väcker sällan följdfrågor om ett enskilt personlighetsdrag. Var i stället beredd på en fråga om vad du väljer när du får välja.'
        : `${uppraknad(namn)} ligger som hos de flesta och väcker sällan följdfrågor.`,
    inforEy: 'Inför ett riktigt test',
    infor: 'Svara som du är en vanlig tisdag på jobbet. Svar som hänger ihop och är ärliga ger en bättre bild än svar där allt är positivt.',
  },

  /** C3, C3b. */
  fragor: {
    ey: 'Frågor du sannolikt får på intervjun',
    rubrik: { 50: 'Tre frågor din profil väcker', 120: 'Frågorna din profil väcker' } as Record<50 | 120, string>,
    text: 'Rekryterare frågar ofta om det som skiljer en profil från andras. Här är frågorna, varför de kommer och vad rekryteraren lyssnar efter.',
    lyssnar: 'Rekryteraren lyssnar efter',
    exempel: 'Ha det här exemplet redo',
    skiljer: 'Det som skiljer dig',
    varfor: (faktor: Faktor, niva: Niva5) =>
      niva === 'somDeFlesta'
        ? `Varför: du ligger som de flesta i ${gemen(NIVAER[faktor].undertext)}`
        : `Varför: du är ${styrkeord(niva)} mer ${gemen(polordFor(faktor, niva))}`,
    varforSkiljer: (rubrik: string) => `Varför: ${gemen(rubrik)}`,
    merEy: 'Fler frågor ur din profil',
    merRubrik: 'Din profil väcker fler frågor än de här tre',
    merAria: 'Två av frågorna, dolda tills du gjort det fördjupade testet',
    merText: 'Med det fördjupade testet ser du alla, tio till tretton, och till varje fråga vilket exempel du bör ha redo.',
    merKnapp: 'Se vad det fördjupade testet ger',
    merFot: 'Räknade ur din profil som den ser ut nu.',
  },

  /** C3: Så svarade du. */
  svarsstil: {
    ey: 'Så svarade du',
    rubrik: 'Går resultatet att lita på?',
    text: 'Det här säger inget om dig som person. Det visar hur du använde svarsalternativen, och därmed hur mycket du kan lita på resultatet.',
    holl: 'Hur ofta du höll med',
    ytter: 'De starkaste svaren',
    konsekvens: 'Svaren hänger ihop',
    hollText: {
      somDeFlesta: 'Du höll med ungefär lika ofta som du inte gjorde det.',
      nagotOftare: 'Du höll med lite oftare än andra. Då kan fler personlighetsdrag se höga ut än de är.',
      mycketOftare: 'Du höll med mycket oftare än andra. Då ser många personlighetsdrag höga ut, och resultatet blir svårare att lita på.',
      nagotMerSallan: 'Du höll med lite mer sällan än andra. Då kan fler personlighetsdrag se låga ut än de är.',
      mycketMerSallan: 'Du höll med mycket mer sällan än andra. Då ser många personlighetsdrag låga ut, och resultatet blir svårare att lita på.',
    },
    ytterText: {
      somDeFlesta: 'Du valde "Stämmer inte alls" och "Stämmer helt" ungefär lika ofta som andra.',
      nagotOftare: 'Du valde "Stämmer inte alls" och "Stämmer helt" lite oftare än andra. Då kan skillnaderna mellan personlighetsdragen se något större ut än de är.',
      mycketOftare: 'Du valde "Stämmer inte alls" och "Stämmer helt" mycket oftare än andra. Då kan skillnaderna mellan personlighetsdragen se större ut än de är.',
      nagotMerSallan: 'Du valde "Stämmer inte alls" och "Stämmer helt" lite mer sällan än andra. Då kan skillnaderna mellan personlighetsdragen se något mindre ut än de är.',
      mycketMerSallan: 'Du valde "Stämmer inte alls" och "Stämmer helt" mycket mer sällan än andra. Då kan skillnaderna mellan personlighetsdragen se mindre ut än de är.',
    },
    chip: {
      somDeFlesta: 'Som de flesta',
      nagotOftare: 'Något oftare',
      mycketOftare: 'Mycket oftare',
      nagotMerSallan: 'Något mer sällan',
      mycketMerSallan: 'Mycket mer sällan',
    },
    konsekvensChip: { ja: 'Ja', delvis: 'Delvis', nej: 'Nej' },
    konsekvensText: {
      ja: 'Påståenden som frågade samma sak åt olika håll fick svar som stämmer med varandra.',
      delvis: 'Påståenden som frågade samma sak åt olika håll fick svar som delvis stämmer med varandra.',
      nej: 'Påståenden som frågade samma sak åt olika håll fick svar som drar åt olika håll. Resultatet blir då svårare att lita på.',
    },
    nyOmgang: 'Svaren ser ut att ha gått fort eller åt samma håll. Gör testet igen när du har några lugna minuter, så blir bilden säkrare.',
    nyOmgangKnapp: 'Gör testet igen',
  },

  /** C4, C4b. */
  jobb: {
    ey: 'Jobb',
    rubrik: 'Jobb där din profil är en styrka',
    gront: 'Grönt: jobbet brukar kräva det du redan har.',
    orange: 'Orange: här brukar rekryteraren fråga, så ha ett svar redo.',
    styrka: 'En styrka här',
    svarRedo: (fras: string) => `Ha ett svar redo om hur du ${fras}`,
    bruka: (bruka: string) => `Brukar kräva ${bruka}`,
    visaAlla: (n: number) => (n === 6 ? 'Visa alla sex yrkesområden' : `Visa alla ${n} yrkesområden`),
    fot: 'Ett personlighetstest avgör inte vilket jobb du ska ha. Det visar var du står stark och vad du kan förbereda.',
    fotPremium: 'Ett personlighetstest avgör inte vilket jobb du ska ha. Bara yrkesområden där det finns forskning att luta sig mot är med.',
    sudd: (n: number) => `Din profil går att läsa mot alla ${n} yrkesområden hos Arbetsförmedlingen. Det fördjupade testet sorterar dem efter dig och säger varför, ett personlighetsdrag i taget.`,
    suddKnapp: 'Se alla yrkesområden',
    suddAria: 'Tre yrkesområden till, bedömningen dold tills du gjort det fördjupade testet',
  },

  /** Skälraden (Premium efter 120), innehall-yrkesomraden.md 3.3 och 3.4. */
  skal: {
    /** Kravet möts: "du är något mer omtänksam än de flesta". */
    uppfyllt: (faktor: Faktor, niva: Niva5) =>
      niva === 'somDeFlesta'
        ? `du ligger som de flesta i ${gemen(NIVAER[faktor].undertext)}`
        : `du är ${styrkeord(niva)} mer ${gemen(NIVAER[faktor].polord.mer)} än de flesta`,
    styrka: (fraser: readonly string[]) => `Därför: ${uppraknad(fraser)}.`,
    svarRedo: (faktor: Faktor, niva: Niva5) =>
      niva === 'somDeFlesta'
        ? `Därför: du ligger som de flesta i ${gemen(NIVAER[faktor].undertext)}, och här brukar rekryteraren fråga efter mer.`
        : `Därför: du är ${styrkeord(niva)} mer ${gemen(polordFor(faktor, niva))} än de flesta, och här brukar rekryteraren fråga efter mer.`,
    del: (delNamn: string) => `Därför: ${gemen(delNamn)} drar åt andra hållet hos dig, och här brukar rekryteraren fråga efter mer.`,
  },

  /** C4, C5. Big Five bara här. */
  omTestet: {
    ey: 'Om testet',
    rad: 'Bygger på femfaktormodellen, den modell riktiga rekryteringstest använder.',
    modellen:
      'Forskare kallar modellen Big Five. Den är den mest utforskade modellen för personlighet. Tre av fem påståenden kommer från IPIP, en fri samling påståenden som forskare tagit fram för modellen. Resten har vi skrivit för arbetslivet, och de mäter samma fem personlighetsdrag.',
    egen: 'Det är din egen beskrivning av dig själv. Inget certifierat urvalstest, ingen diagnos, ett underlag av flera.',
    haller: 'Personlighet ändras långsamt. Resultatet håller ungefär ett till två år.',
    lasMer: 'Läs mer',
    visaMindre: 'Visa mindre',
  },

  /** C6, C7. */
  premium: {
    chip: 'Premium',
    rubrik: 'Gå förberedd till intervjun',
    text: 'Personlighetstest Fördjupat har 120 påståenden och tar ungefär tolv minuter. Det ingår i Premium, och dina svar ger ett säkrare och mer personligt resultat än de 50 du gjort.',
    textPremium: 'Personlighetstest Fördjupat har 120 påståenden och tar ungefär tolv minuter. Det ingår i ditt Premium, och dina svar ger ett säkrare och mer personligt resultat än de 50 du gjort.',
    villkor: 'Med det fördjupade testet ser du också',
    lofte1: {
      rubrik: 'Vilka frågor du kan få, och vad rekryteraren vill höra',
      text: 'Tio till tretton frågor för just din profil. Till varje: varför den kommer, vad rekryteraren lyssnar efter och vilket exempel du bör ha redo.',
      etikett: 'Två av dina frågor',
    },
    lofte2: {
      rubrik: (n: number) => `Var din profil är en styrka, i alla ${n} yrkesområden`,
      text: 'Arbetsförmedlingens yrkesområden, sorterade efter din profil, med skälen för varje personlighetsdrag.',
    },
    lofte3: {
      rubrik: 'Det som skiljer dig från andra med samma resultat',
      text: 'Två personer kan få samma resultat och ändå vara olika. Du ser var du drar åt ett annat håll, och där brukar rekryterare ställa följdfrågor.',
      exempel: 'Exempel ur Saras resultat',
      kortRubrik: 'Hon levererar, men inte genom pärmar',
      kortText: 'Hon gör det hon lovat och håller tiden. Ordning för ordningens skull lockar henne mindre än de flesta.',
      dragNamn: 'Håller det hon lovar',
      delNamn: 'Behov av ordning',
    },
    lofte4: {
      rubrik: 'Ett säkert svar där du ligger på gränsen',
      drag: (namn: readonly string[]) => `På ${uppraknad(namn)} ligger du nära gränsen mellan två lägen. Med fler påståenden ser du vilken sida du hamnar på.`,
      fargOcksa: (egen: string, granne: string) => `Du ligger också nära gränsen mellan ${egen} och ${granne}, och får veta vilken färg som väger tyngst.`,
      fargEnsam: (egen: string, granne: string) => `Du ligger nära gränsen mellan ${egen} och ${granne}. Med fler påståenden får du veta vilken färg som väger tyngst.`,
      nu: 'Nu',
      fordjupat: 'Fördjupat',
    },
    lofte5: {
      rubrik: 'En detaljerad rapport om dig',
      text: 'Allt från det fördjupade testet samlat på ett ställe, att spara och läsa igen när du vill. Det här kan du läsa ut av den:',
      visar: [
        'Hur du jobbar bäst, med ord du kan använda om dig själv',
        'I vilka jobb din profil är stark, och varför',
        'Frågorna du kan få, med exemplen att ha redo',
        'Vad som ger och tar energi för dig i vardagen',
      ],
      miniRapport: 'Personlighetsrapport',
      miniSammanfattning: 'Sammanfattning',
      exempel: 'Se ett exempel på rapporten',
    },
    knapp: 'Gör det fördjupade testet',
    pris: (paketMedPris: string) => `Ingår i ${paketMedPris}`,
    fot: '120 påståenden. Varje personlighetsdrag delat i sex mindre egenskaper, din arbetsstil och rapporten ingår.',
  },

  /** P5: rapporten som PDF, bara Premium efter 120. */
  rapport: {
    ey: 'Din rapport',
    text: 'Allt från det fördjupade testet samlat i en rapport, att spara och läsa igen inför intervjun.',
    knapp: 'Spara rapporten som PDF',
  },

  dela: {
    ey: 'Dela ditt resultat',
    text: 'Välj några ord ur profilen, eller din färg och ditt djur. Inget namn syns.',
    knapp: 'Dela ditt resultat',
  },
  vidare: {
    ey: 'Vidare',
    lank: 'Personlighet ändras långsamt. Gör om testet om ungefär ett år.',
    tillbaka: 'Tillbaka till testerna',
  },

  /** E1 till E4. */
  farg: {
    lagre: 'Efter de fem personlighetsdragen',
    avsnitt: 'Din färg',
    ey: 'Din färg och ditt djur',
    dittDjur: 'Ditt djur',
    medInslag: (farg: string) => `med inslag av ${farg}`,
    iJobbet: 'I jobbet',
    baksidan: 'Baksidan',
    planAria: 'Var du ligger på utåtriktning och omtanke',
    planAxlar: { upp: 'Omtänksam', ner: 'Rak', vanster: 'Eftertänksam', hoger: 'Utåtriktad' },
    planDu: 'du',
    naraGrans: (egen: string, granne: string) =>
      `Du ligger nära gränsen mellan ${egen} och ${granne}. Gör du testet en annan dag kan det bli ${granne} med inslag av ${egen}. Du är fortfarande samma person.`,
    naraFordjupat: 'Det fördjupade testet visar vilken färg som väger tyngst.',
    arlig:
      'Färgen är en förenklad bild av två av dina fem personlighetsdrag: hur utåtriktad du är och hur rak eller omtänksam du är mot andra. Djuret är en bild av samma två, inget mer. Ingen av dem är prövad av forskare som en egen modell, och de ska inte användas för att välja mellan sökande.',
    visarInte: 'Det här visar inte färgen och djuret',
    harnast: 'Härnäst: vad en rekryterare ser, och frågorna du kan få',
    alla: {
      ey: 'Så fungerar färgerna och djuren',
      rubrik: 'Fyra färger ur två av dina personlighetsdrag',
      text: 'Hur utåtriktad du är och hur rak eller omtänksam du är mot andra. Varje färg har ett djur som visar samma sak.',
      axlar: 'Uppe omtänksam, nere rak. Vänster eftertänksam, höger utåtriktad.',
      braEy: 'Bra att veta',
      bra: [
        'Färgerna glider in i varandra, de är inga fyra lådor. Ligger du nära en gräns kan du hamna i grannfärgen nästa gång.',
        'Djuret är en bild av samma två personlighetsdrag som färgen. Det säger inget mer om dig än färgen gör.',
        'Färgen och djuret säger inget om hur bra du är på ett jobb. Se dem som ett sätt att prata om hur du samarbetar.',
        'Du kanske känner igen färgerna från DISC eller Omgiven av idioter, och djuren från andra djurtest. Det här är vår egen indelning av två av dina fem personlighetsdrag och inget DISC-test.',
      ],
    },
    /** Färgnamnen i löptext. */
    gemenNamn: { rod: 'röd', gul: 'gul', gron: 'grön', bla: 'blå' } as const,
  },

  /** D1. */
  skiljer: {
    ey: 'Det som gör profilen din',
    rubrik: (n: number) =>
      n === 1 ? 'En sak som skiljer dig från andra med samma resultat' : `${n === 2 ? 'Två' : 'Tre'} saker som skiljer dig från andra med samma resultat`,
    text: 'Varje personlighetsdrag består av sex mindre egenskaper. Ibland drar en av dem åt andra hållet än resten. Där skiljer sig två personer med samma resultat, och där brukar rekryterare ställa följdfrågor.',
    prelim: 'Jämförelsen gäller jobbsökare och är preliminär tills fler gjort testet.',
    ingen: 'Inga av dina delar drar åt andra hållet än sitt personlighetsdrag. Delarna följer personlighetsdragen, och det är också ett svar: din profil är lätt att läsa.',
    dragEtikett: 'Personlighetsdraget',
    delEtikett: 'En av de sex delarna',
    skala: ['Mindre än de flesta', 'Som de flesta', 'Mer än de flesta'] as const,
    aria: (drag: string, del: string, dragOver: boolean, delOver: boolean) =>
      `${drag} ligger ${dragOver ? 'över' : 'under'} de flesta, ${del} ${delOver ? 'över' : 'under'} de flesta`,
    /** Mallen för delar utan egen text (innehall-farg-och-delar.md 4.2). */
    mallRubrik: (polord: string, delFras: string) => `${versal(polord)}, men ${delFras}`,
    mallText: (styrka: 'något' | 'tydligt', polord: string, delNamn: string, delFras: string) =>
      `I det stora hela är du ${styrka} mer ${gemen(polord)} än de flesta. Just ${gemen(delNamn)} drar åt andra hållet: ${delFras}. Där skiljer du dig från andra med samma resultat, och där brukar rekryterare ställa följdfrågor.`,
  },

  /** D1, D2. */
  delar: {
    ey: 'Personlighetsdraget i sex delar',
    liten: 'Sex mindre egenskaper som tillsammans blir personlighetsdraget.',
    stabilitet: 'Till höger är alltid den lugna sidan, precis som i personlighetsdragen ovanför.',
    lagen: ['Mindre än de flesta', 'Som de flesta', 'Mer än de flesta'] as const,
    andra: 'Delarna i de andra personlighetsdragen',
    seDelarna: 'Se de sex delarna',
  },

  /** D3. */
  arbetsstil: {
    ey: 'Din arbetsstil',
    saJobbar: 'Så jobbar du',
    energiEy: 'Det här ger och tar energi',
  },
} as const

/** Namnet på en del, ur innehållet. */
export function delNamn(del: keyof typeof DELAR): string {
  return DELAR[del].namn
}
