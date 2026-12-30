/**
 * FAQ-data for /verktyg/rekryteringstester landningssidan.
 * 8 fragor optimerade for long-tail-keywords kring "rekryteringstester",
 * "matrislogik", "verbalt resonemang" och "numeriskt resonemang".
 */

import { SALD_PLAN, paketKort, prisPeriod } from '@/lib/plans/plans'
import { TESTTAL } from '@/components/publikt/testtal'
import { GRUNDNIVAN_ALLA_DAG } from '@/lib/plans/gratis-copy'

// Talen läses ur testConfig (spec-publikt-v2 del A avsnitt 6, ägarens beslut 1
// 2026-10-12): träningspassens antal, övningsprovet nämnt separat.
const T = TESTTAL

/** Minuterna per testtyp och nivå, ur testConfig. Samma tal på båda nivåerna skrivs en gång. */
function niva(grund: number, avancerad: number): string {
  return grund === avancerad
    ? `runt ${grund} minuter på både grund- och avancerad nivå`
    : `runt ${grund} minuter på grundnivå och ${avancerad} på avancerad nivå`
}

/** Svaret på "Hur lång tid tar varje test?" (SEO-granskningen 2026-10-12, punkt 4). */
function tidSvar(): string {
  return (
    `Matrislogik tar ${niva(T.matrisGrund.minuter, T.matrisAvancerad.minuter)}, verbalt resonemang ${niva(T.verbalGrund.minuter, T.verbalAvancerad.minuter)} och numeriskt resonemang ${niva(T.numeriskGrund.minuter, T.numeriskAvancerad.minuter)}. ` +
    `Övningsproven går mot klockan: ${T.matrisProv.provMinuter} minuter i matrislogik, ${T.verbalProv.provMinuter} i verbalt och ${T.numeriskProv.provMinuter} i numeriskt. ` +
    'Klockan visar provets tid men stoppar dig inte: går du över syns tiden i resultatet.'
  )
}

export interface FaqItem {
  q: string
  a: string
  /** Länk efter svaret (Faq.tsx). Schemat läser bara a. */
  lank?: { text: string; href: string }
}

/**
 * Frågan om myndigheterna (SEO-planen U15, förslaget K5, 2026-11-14). Står i
 * listan bara när myndighetssidan finns i bygget (page.tsx), så att schemat
 * aldrig svarar med en sida som saknas. Varje påstående finns i
 * myndighetssidans tabell, med myndigheternas egna sidor som källa.
 */
export const MYNDIGHETER_SLUG = 'tester-hos-myndigheter'
export const MYNDIGHETER_FAQ: FaqItem = {
  q: 'Vilka tester använder myndigheterna?',
  a: 'Det skiljer sig mellan myndigheterna, och ingen av dem skriver vilket test du får i en viss rekrytering. Skatteverket, Kronofogden, Försäkringskassan och Arbetsförmedlingen skriver att de ofta använder webbaserade tester av personliga egenskaper och problemlösningsförmåga i urvalet, oftast före intervjun. Säkerhetspolisen har begåvningstest, personlighetstester och en psykologbedömning. Tullaspiranter gör ett databaserat begåvningstest hos Plikt- och prövningsverket. Kriminalvården beskriver inget teststeg. Vilket test det blir står i inbjudan.',
  lank: { text: 'Tester hos myndigheter', href: `/artiklar/${MYNDIGHETER_SLUG}` },
}

/** Listan med myndighetsfrågan efter frågorna om I-provet, spatial förmåga och deduktiv slutledning (textdäcket 2026-11-19). */
export function faqMedMyndigheter(finns: boolean): FaqItem[] {
  if (!finns) return REKRYTERINGSTESTER_FAQ_ITEMS
  const i = REKRYTERINGSTESTER_FAQ_ITEMS.findIndex((f) => f.q === 'Vilka uppgifter finns i testet i deduktiv slutledning?')
  const ut = [...REKRYTERINGSTESTER_FAQ_ITEMS]
  ut.splice(i < 0 ? ut.length : i + 1, 0, MYNDIGHETER_FAQ)
  return ut
}

export const REKRYTERINGSTESTER_FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Vad är rekryteringstester och varför används de?',
    a: 'Rekryteringstester är standardiserade prov som mäter logiskt tänkande, språkförståelse och sifferanalys. Arbetsgivare använder dem för att jämföra kandidater på samma villkor och för att förutsäga hur du kommer prestera i rollen. Vanliga leverantörer i Sverige är SHL, Cut-e och Assessio och tester förekommer både hos myndigheter, konsultbolag och i tjänstemannaroller.',
  },
  {
    q: 'Hur fungerar ett matrislogik-test?',
    a: 'Du får en 3×3-matris där åtta av nio rutor innehåller en form. Formerna följer ett mönster, till exempel att antalet prickar ökar för varje rad eller att en figur roterar steg för steg. Din uppgift är att räkna ut vilken form som ska stå i den tomma rutan. Hos oss tränar du på ' + T.matrisGrund.fragor + ' uppgifter per test i samma format som SHL och Cut-e använder.',
  },
  {
    q: 'Vad är verbalt resonemang och hur tränar man på det?',
    a: 'Verbalt resonemang testar din förmåga att läsa en kort text och avgöra om ett påstående är sant, falskt eller om informationen inte räcker för att avgöra. Det handlar inte om allmänbildning utan om vad texten faktiskt säger. I våra tester bedömer du ' + T.verbalGrund.fragor + ' påståenden per test, och övningsprovet har ' + T.verbalProv.fragor + '.',
  },
  {
    q: 'Vad är numeriskt resonemang?',
    a: 'I numeriskt resonemang får du en tabell eller ett diagram med ekonomiska siffror och ska räkna ut svaret på en fråga, oftast en procent eller skillnad. Det testar inte avancerad matematik utan din förmåga att läsa en tabell snabbt och göra rätt beräkning under tidspress. Du tränar på ' + T.numeriskGrund.fragor + ' uppgifter per test, och övningsprovet har ' + T.numeriskProv.fragor + '.',
  },
  {
    q: 'Hur tränar jag bäst inför ett rekryteringstest?',
    a: 'Träna i samma tidspress som det skarpa testet och gör flera omgångar per testtyp. Det viktigaste är att lära sig formatet, så att du inte slösar tid på att tolka frågan utan kan fokusera på själva lösningen. Efter varje test går vi igenom dina rätt och fel så du ser exakt vilka mönster du missade och kan jobba på dem.',
  },
  {
    q: 'Är det fusk att träna inför ett rekryteringstest?',
    a: 'Nej. Det är fusk att se de exakta frågorna i det skarpa testet i förväg, men att träna på samma typ av frågor är helt accepterat och även förväntat. Tester som SHL och Cut-e mäter en stabil förmåga som påverkas av träning, ungefär som körkortsteorin. Den som tränat på formatet hinner bättre.',
  },
  {
    q: 'Är rekryteringstester rättvisa?',
    a: 'Väl utformade tester är mer objektiva än magkänsla, eftersom alla kandidater bedöms på samma sätt. Etablerade leverantörer som Aon (tidigare cut-e) och Assessio låter dessutom oberoende granskare som DNV och Buros certifiera sina tester. Testet är ändå ett komplement till intervjun, inte en ersättning. En seriös arbetsgivare väger samman test, intervju och erfarenhet.',
  },
  {
    q: 'Vad betyder mitt resultat, och vilka rättigheter har jag?',
    a: 'Begåvningstester ger oftast ett normerat värde, alltså hur du presterar jämfört med en jämförelsegrupp, medan personlighetstester ger en profil utan rätt eller fel. Du kan be om återkoppling, och resultaten är personuppgifter som hanteras enligt GDPR. Vissa arbetsgivare, som Saab och Sweco enligt tidningen Ingenjören, sparar testresultat i upp till två år, så du kan slippa göra om testet om du söker en ny tjänst hos dem. Fråga gärna hur länge resultatet sparas och hur det vägs in.',
  },
  {
    q: 'Hur lång tid tar varje test?',
    a: tidSvar(),
  },
  {
    q: 'Kan jag öva på I-provet?',
    a: 'Ja. I-provet, som görs vid mönstringen och i polisens prövning, har sex deltester: synonymer, pappersvikning, talserier, motsatsord, tärningar och pappersvikning med klipp. Versionen som används sedan maj 2025 heter I-prov 2025. Hos oss övar du på ordförråd, talserier och spatial förmåga i tre nivåer, och grundnivån är gratis med konto. Övningsprovet för I-provet, halvt eller helt, med de sex deltesterna i provets ordning och tid per deltest, ingår i ' + paketKort() + ', ' + prisPeriod(SALD_PLAN) + '. Vi visar antal rätt per deltest men aldrig ett resultat på provets niogradiga skala, och vi har ingen koppling till Plikt- och prövningsverket, Polisen eller Försvarsmakten.',
  },
  {
    q: 'Vilka uppgifter finns i testet i spatial förmåga?',
    a: 'Spatial förmåga, eller rumsuppfattning, är att vrida, vika och sätta ihop former i huvudet. I vårt test möter du vridna figurer och figurer som ska läggas ihop av delar, pappersvikning med och utan klipp, tärningar som ska kännas igen fast de vridits, och kroppar av kuber som du ska vrida, se från olika håll, såga itu eller räkna klossarna i. Tre av I-provets sex deltester bygger på förmågan: pappersvikning, tärningar och pappersvikning med klipp. Grundnivån är gratis med konto, ett test om dagen, och efter varje uppgift ser du tekniken som löser den. Spatial förmåga går att träna upp, så övningen lönar sig.',
  },
  {
    q: 'Vilka uppgifter finns i testet i deduktiv slutledning?',
    a: 'Deduktiv slutledning är att dra den slutsats som måste följa av givna villkor, inte den som låter rimlig. Hos oss svarar du på två sätt. På brädet lägger du själv ut svaret: ordningsuppgifter, scheman för en dag, platser i ett rum, tabellpussel där personer ska paras med platser och saker, sortering efter regler och en gemensam tid i flera kalendrar. I de andra uppgifterna väljer du bland svar: villkorskedjor med om och så, syllogismer med alla, några och ingen, och sanningssägare och lögnare där var och en antingen alltid talar sanning eller alltid ljuger. Grundnivån har tolv uppgifter på arton minuter och är gratis med konto, ett test om dagen. Övningsprovet har sexton uppgifter på 24 minuter. Har du angett SHL som ditt test får det tolv uppgifter på arton minuter, som SHL:s interaktiva deduktiva test. Övningsprovet ingår i ' + paketKort() + ', ' + prisPeriod(SALD_PLAN) + '.',
  },
  {
    q: 'Är testerna gratis?',
    a: 'Att börja är gratis. Fem uppgifter provar du direkt här, utan konto, och ser resultatet och förklaringen till en av dem. Med ett gratiskonto gör du ' + GRUNDNIVAN_ALLA_DAG + ', med full genomgång och utan att lämna kortuppgifter. Resultatet är ditt. Att träna på din nivå så ofta du vill, avancerad nivå och expertnivå, övningsprov mot klockan och din utveckling över tid ingår i ' + paketKort() + ', ' + prisPeriod(SALD_PLAN) + '. Där ingår också det fördjupade personlighetstestet med ' + T.personlighetFordjupad.fragor + ' påståenden; grundtestet är gratis.',
  },
  {
    q: 'Vad är ett personlighetstest i rekrytering?',
    a: 'Många arbetsgivare, framför allt inom konsult, bank och offentlig sektor, låter kandidater göra ett personlighetstest som en del av urvalsprocessen. Testet mäter hur du fungerar i arbete, inte om du är en bra eller dålig person. Det finns inga rätta svar. Arbetsgivaren jämför din profil med vad rollen kräver och med andra kandidater.',
  },
  {
    q: 'Vad är Big Five-modellen?',
    a: 'Big Five är den psykologiska modell som ligger till grund för de flesta seriösa personlighetstester i rekrytering, bland annat de som SHL och Assessio använder. Modellen mäter fem dimensioner: Öppenhet (kreativitet och nyfikenhet), Noggrannhet (struktur och målmedvetenhet), Extraversion (social energi), Vänlighet (samarbete och empati) och Känslostabilitet (stresstålighet). Vår personlighetsprofil bygger på samma modell.',
  },
  {
    q: 'Går det att manipulera ett personlighetstest?',
    a: 'Delvis. Du kan svara på ett sätt som du tror att arbetsgivaren vill se, men moderna tester har inbyggda konsistenskontroller som fångar upp om du svarar orealistiskt positivt. Det vanligaste rådet från rekryterare är att svara ärligt. Det du faktiskt vill ta med dig från vår profil är förståelsen för vilka dimensioner du hamnar på, så att du kan prata om dem på ett genomtänkt sätt i intervjun.',
  },
]
