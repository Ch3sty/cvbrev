/**
 * Övningarna i testartiklarnas övningsruta (<Ovningar uppgifter="...">), och
 * stegen och fällan i korten (<TypKort id="...">). Artiklarnas egna
 * uppgifter: de visas med facit och får därför aldrig finnas i bankerna
 * (vaktas av artiklar/ovningar/__tests__/ovningar.test.tsx).
 *
 * De deduktiva, numeriska, talserierna och orden i testernas egna format står
 * i ovningar.json. Vikningar, tärningar, kroppar och figurserien delas med de
 * äldre korten och hämtas ur sina egna filer.
 */
import json from './ovningar.json'
import { artikelDeduktiv, artikelDeduktivFacit } from './deduktiv6.server'
import { facit6, visad6 } from '@/lib/deduktivV1/d6/till'
import type { Facit6, Fraga6 } from '@/lib/deduktivV1/d6/typer'
import type { DeduktivU } from '@/components/session/typer/Deduktiv'
import type { OrdData5 } from '@/components/session/typer/Ord5'
import { lasBank6, type Question6 } from '@/lib/numeriskV6/bank'
import { genomga6, type Bank6 } from '@/lib/talserierV1/m6/motor'
import { kodaSvar, type Facit6 as TalFacit, type Visad6 as TalFraga } from '@/lib/talserierV1/m6/rita'
import type { VnU } from '@/components/session/typer/Vn'

interface Bas {
  id: string
  /** Övningens namn i rutan. Inte en rubrik. */
  namn: string
  /** "Så börjar du": första steget, utan att avslöja svaret. */
  tips: string
}

/** Text, tabell eller figur överst och svaren under. */
export interface EnkelOvning extends Bas {
  slag: 'enkel'
  /** Figuren, i ovningar/bilder.tsx. */
  bild?: string
  tabell?: { kol: string[]; rader: string[][] }
  text?: string
  pastaende?: string
  fraga: string
  alt: string[]
  /** Svaren ritas som figurer (bilder.tsx), och alt säger vad de visar. */
  altBild?: string
  ratt: number
  /** Varför varje svar är fel, tomt för det rätta. */
  fel: string[]
  steg: string[]
  /** Tärningen som vänds, i lösningen. */
  vand?: boolean
}

export type ArtikelOvning =
  | (Bas & { slag: 'ded'; u: DeduktivU; g: Facit6; steg: { nr: number[]; text: string }[] })
  | (Bas & { slag: 'num'; u: VnU; q: Question6; ratt: number })
  | (Bas & { slag: 'tal'; v: TalFraga; g: TalFacit; ratt: number; dom: string })
  | (Bas & { slag: 'ord'; d: OrdData5 })
  | (Bas & { slag: 'spatial'; dom: string; steg: string[] })
  | (Bas & { slag: 'tarningar'; dom: string; steg: string[]; fel: string })
  | (Bas & { slag: 'kropp' })
  | (Bas & { slag: 'figur' })
  | EnkelOvning

/* ------------------------------------------------ stegen i korten */

export interface TypKortData {
  /** Bilden i kortet, i ovningar/motiv.tsx. */
  bild: string
  steg: string[]
  falla: string
}

const ROTATION: Record<string, TypKortData> = {
  'sp-art-u1-vik': {
    bild: '2. Pappersvikning',
    steg: ['Öppna baklänges, den sista vikningen först.', 'Spegla varje hål över viklinjen.', 'Räkna hålen. Varje lager som hålet gick igenom har fått ett eget.'],
    falla: 'Att glömma lagret under. Ett hål genom två lager blir två hål när arket öppnas.',
  },
  'sp-art-u1-kub': {
    bild: '5. Tärningar',
    steg: ['Hitta två symboler som syns på båda tärningarna.', 'Kontrollera att de ligger på samma håll om varandra.', 'En symbol du inte ser kan sitta på en dold sida. Men två sidor som syns samtidigt sitter aldrig mitt emot varandra.'],
    falla: 'Att godta en spegelvänd tärning.',
  },
  spegling: {
    bild: 'Spegling',
    steg: ['Välj en detalj som bara finns på ena sidan av figuren.', 'Följ detaljen genom den första speglingen, sedan genom den andra.', 'Korsar linjerna varandra i rät vinkel kan du kontrollera svaret: det ska vara ett halvt varv från början.'],
    falla: 'Att ta en spegelbild för en vridning. En osymmetrisk figur går aldrig att vrida till sin spegelbild.',
  },
  'kropp-fran-framsidan': {
    bild: 'Kroppar av kuber',
    steg: ['Läs plattan som en tabell och tänk dig höjden i varje ruta.', 'Se efter från vilket håll du ska titta. Ta en rad i taget åt det hållet.', 'Ta den högsta stapeln i varje rad. Det är den du ser.'],
    falla: 'Att bara ta med den främsta raden. Högre staplar längre bak sticker upp och syns också.',
  },
  'rot-vader': {
    bild: 'Vridningen',
    steg: ['Börja med riktningen du har från start.', 'Lägg ihop varven. Ett kvarts och ett halvt blir tre kvarts.', 'Räkna fram den nya riktningen ett kvarts varv i taget.'],
    falla: 'Att stanna efter den första vridningen.',
  },
}

const VERBALT: Record<string, TypKortData> = {
  'verb-starka': {
    bild: 'Starka ord',
    steg: ['Leta upp det starkaste ordet i påståendet.', 'Hitta motsvarande ord i texten.', 'Är påståendets ord starkare än textens, och säger texten inget om resten, går det ej att avgöra.'],
    falla: 'Att svara falskt för att påståendet överdriver. Falskt kräver att texten säger emot.',
  },
  'verb-asikt': {
    bild: 'Åsikt och fakta',
    steg: ['Se efter vem som säger det: texten själv eller en person i texten.', 'Kontrollera om påståendet gör personens åsikt till fakta.', 'Leta efter det som påståendet bygger på, till exempel mätningar eller siffror.'],
    falla: 'Att läsa en persons bedömning som ett bevis.',
  },
  'verb-samband': {
    bild: 'Samband och orsak',
    steg: ['Dela upp påståendet: vad hände, och vad berodde det på?', 'Kontrollera att texten säger att det hände.', 'Leta efter orsaken i texten. Står den inte där går påståendet ej att avgöra.'],
    falla: 'Att tro att det som hände först orsakade det som kom sedan.',
  },
}

export const TYPKORT: Readonly<Record<string, TypKortData>> = { ...(json.kort as Record<string, TypKortData>), ...ROTATION, ...VERBALT }

/** Bara bilden: översikten i arbetspsykologiska-tester har stegen på typernas egna sidor. */
export const TYPBILD: Readonly<Record<string, string>> = {
  'arb-matris': 'Matriser',
  'arb-jonas': 'Villkorskedja',
  'arb-regioner': 'Procentuell förändring',
  'arb-atervinning': 'Starka ord',
  'arb-tal': '3. Talserier',
  'arb-l': 'Rotation',
  'arb-ord': '1. Synonymer',
  personlighet: 'Personlighet',
  sjt: 'Situationsbedömning',
}

/* ------------------------------------------------ uppgifter i testernas format */

const NAMN: Record<string, string> = {
  'dt-slutsats': 'Syllogism',
  'dt-kedja': 'Villkorskedja',
  'ded-ordna': 'Ordningsuppgift',
  'dt-ljug': 'Sanningssägare och lögnare',
  'ded-para': 'Tabellpussel',
  'dt-mote': 'Det som inte kan stämma',
  'ded-schema': 'Schema',
  'nt-1': 'Procentuell förändring',
  'nt-2': 'Andel av helhet',
  'nt-3': 'Medelvärde',
  'nt-4': 'Förhållande',
  'nt-5': 'Flera steg',
  'tt-serie': 'Talserier',
  'ot-syn': 'Synonymer',
  'ot-ant': 'Motsatsord',
  'arb-ord': 'Ordförståelse',
}
const TIPS: Record<string, string> = {
  'ded-schema': 'Börja med uppgiften som har minst att välja på: den som ska passa ihop med lunchen.',
  'dt-slutsats': 'Börja med ”alla”. Den regeln går bara att följa åt ett håll.',
  'dt-kedja': 'Börja med det enda som är säkert: inget mejl kom.',
  'nt-5': 'Dela försäljningen med antalet anställda, en butik i taget.',
  'tt-serie': 'Hoppar talen upp och ned? Titta på vartannat tal för sig.',
  'ot-ant': 'Säg med egna ord vad ordet betyder. Tänk sedan på motsatsen.',
  'arb-ord': 'Säg ordet med egna ord innan du läser svaren.',
}
const bas = (id: string): Bas => {
  const tips = TIPS[id] ?? TYPKORT[id]?.steg[0]
  if (!NAMN[id] || !tips) throw new Error(`ovningar: ${id} saknar namn eller tips`)
  return { id, namn: NAMN[id], tips }
}

function deduktiv(id: string): ArtikelOvning | null {
  const gammal = artikelDeduktiv(id)
  if (gammal) return { ...bas(id), slag: 'ded', u: gammal.u, g: artikelDeduktivFacit(id)!, steg: gammal.steg }
  const q = (json.ded as unknown as Fraga6[]).find((x) => x.id === id)
  if (!q) return null
  const alt = q.alternativ ?? []
  return {
    ...bas(id),
    slag: 'ded',
    u: { nyckel: q.id, intro: q.intro, villkor: q.villkor, fraga: q.fraga, options: alt, v6: visad6(q) },
    g: facit6(q, alt.map((_, i) => i)),
    steg: q.steg.map(({ nr, text }) => ({ nr, text })),
  }
}

const NUM = new Map(lasBank6(json.num, 1).map((p) => [p.id, p]))
function numerisk(id: string): ArtikelOvning | null {
  const p = NUM.get(id)
  if (!p) return null
  const q = p.questions[0]
  return {
    ...bas(id),
    slag: 'num',
    q,
    ratt: q.options.length ? q.options.findIndex((o) => o.isCorrect) : Number(q.correctAnswerId),
    u: {
      nyckel: q.id,
      del: p.id,
      punkt: q.id,
      kind: 'numerisk',
      underlag: { id: p.id, typ: 'siffror', titel: p.title, amne: null, kontext: p.contextText, num6: p.num6 },
      text: q.questionText,
      alternativ: q.options.map((o) => ({ id: o.id, text: o.text })),
      form: 'rader',
      iDel: 1,
      delAntal: 1,
      fraga6: q.fraga6,
    },
  }
}

function tal(id: string): ArtikelOvning | null {
  const q = (json.tal as unknown as Bank6[]).find((x) => x.id === id)
  if (!q) return null
  const g = genomga6({ ...q, start: q.rad.slice(0, 2) as number[], niva: 'grund', p_prior: 0.5 })
  const r = q.rad as number[]
  return {
    ...bas(id),
    slag: 'tal',
    v: { id: q.id, form: q.form, rad: q.rad, val: q.val } as TalFraga,
    g,
    ratt: kodaSvar(g, q.facit)!,
    dom: `Det är två serier i varandra. Den ena ökar med ${r[2] - r[0]}, den andra minskar med ${r[1] - r[3]}.`,
  }
}

const GRUNDLIG: OrdData5 = {
  typ: 'synonym',
  ord: 'grundlig',
  options: ['snabb', 'noggrann', 'ytlig', 'enkel', 'tålmodig'],
  rattVisat: 1,
  exempel: 'Vi gjorde en grundlig kontroll av bokslutet innan det skickades.',
  misstag: [
    'Snabb handlar om tempo. En grundlig kontroll tar ofta längre tid.',
    '',
    'Ytlig är motsatsen. Den ligger med som fälla.',
    'Enkel handlar om hur svårt något är, inte om hur noga det görs.',
    'Den som är grundlig är ofta tålmodig, men orden betyder olika saker.',
  ],
  v5: { ordBetyder: 'som görs noga och går på djupet', betyder: ['som går fort', 'som är mån om att allt blir rätt', 'som inte går på djupet', 'som är lätt att förstå eller göra', 'som kan vänta utan att tappa humöret'], minne: 'Den som är grundlig går till grunden med saken' },
}
function ord(id: string): ArtikelOvning | null {
  const d = id === 'arb-ord' ? GRUNDLIG : (json.ord as (OrdData5 & { id: string })[]).find((x) => x.id === id)
  if (!d) return null
  const { typ, ord: o, options, rattVisat, exempel, misstag, v5 } = d
  return { ...bas(id), slag: 'ord', d: { typ, ord: o, options, rattVisat, exempel, misstag, v5 } }
}

/* ------------------------------------------------ vikning, tärningar, kroppar, figurserie */

const RITADE: ArtikelOvning[] = [
  {
    id: 'sp-art-iprov-ihop',
    namn: 'Pappersvikning',
    slag: 'spatial',
    tips: 'Följ en vikning i taget.',
    dom: 'Ett hål syns bara där det går genom alla lager.',
    steg: [
      'Den övre halvan viks ned. De två vänstra hålen i översta raden hamnar på hålen i nedersta raden och går genom båda lagren.',
      'Övriga hål landar på helt papper och täcks.',
      'Sedan viks den högra remsan in och täcker det ena av de två hålen. Kvar blir ett hål, till höger om hacket.',
    ],
  },
  {
    id: 'sp-art-iprov-kub2',
    namn: 'Tärningar',
    slag: 'tarningar',
    tips: 'Hitta två symboler som syns på båda. Se sedan åt vilket håll pilen pekar.',
    dom: 'Pilen och pricken syns på båda tärningarna, så det är dem du jämför.',
    fel: 'Pricken ligger på var sin sida om pilen på de två tärningarna. Den sidan ändras aldrig, hur du än vrider.',
    steg: [
      'Pilen och pricken finns på båda, så det är dem du jämför.',
      'Tänk dig att du står på pilen och tittar åt spetsens håll. På den första tärningen ligger pricken till höger, på den andra till vänster. Hur du än vrider tärningen byter pricken aldrig sida, och då kan det inte vara samma tärning.',
      'Korset och fyran avslöjar ingenting. De syns bara på var sin tärning och kan sitta mitt emot varandra.',
    ],
  },
  {
    id: 'sp-art-iprov-klipp',
    namn: 'Pappersvikning med klipp',
    slag: 'spatial',
    tips: 'Öppna den sista vikningen först.',
    dom: 'Varje gång arket öppnas speglas hålen och klippet över viklinjen.',
    steg: [
      'Öppna baklänges. Efter sista vikningen är hålen två.',
      'Efter den näst sista är de tre, i en lodrät rad.',
      'När första vikningen öppnas speglas raden i sidled till sex hål i två rader om tre. Klippet speglas samtidigt till båda nedre hörnen.',
    ],
  },
  {
    id: 'sp-art-u1-vik',
    namn: 'Pappersvikning, vik upp',
    slag: 'spatial',
    tips: 'Hålet går genom alla lager. Fundera på var det får en tvilling när arket öppnas.',
    dom: 'Hålet speglas över viklinjen när arket öppnas.',
    steg: [
      'Arket viks en gång längs den lodräta mittlinjen, så att vänstra halvan läggs över den högra.',
      'Hålet stansas i övre högra hörnet och går genom båda lagren.',
      'När arket vecklas ut speglas hålet över viklinjen och får en tvilling i övre vänstra hörnet: två hål i översta raden, ett längst ut på varje sida.',
    ],
  },
  {
    id: 'sp-art-u1-ihop',
    namn: 'Pappersvikning, vik ihop',
    slag: 'spatial',
    tips: 'Ta ett hål i taget och se om det hamnar på ett annat hål.',
    dom: 'Ett hål syns bara där båda lagren har hål.',
    steg: [
      'Den högra halvan viks över den vänstra. Hålet i nedre högra hörnet landar på hålet i nedre vänstra hörnet, och eftersom båda lagren har hål där syns det.',
      'Det andra hålet till höger landar på helt papper bredvid och täcks.',
      'Kvar blir ett hål, nere till vänster i det vikta arket.',
    ],
  },
  {
    id: 'sp-art-u1-kub',
    namn: 'Tärningar',
    slag: 'spatial',
    tips: 'Hitta två symboler som syns på båda tärningarna, och se hur de ligger mot varandra.',
    dom: 'Ringen och kvadraten syns på båda tärningarna, så det är dem du följer.',
    steg: [
      'Börja med de två sidor som går igen, ringen och kvadraten. På den första tärningen möts de i en kant.',
      'En kant har två hörn: vid det ena sitter pricken, vid det andra den sida som ligger mitt emot pricken och som vi aldrig har sett.',
      'D visar det andra hörnet, med ringen ovanpå och kvadraten till höger, och där kan det mycket väl sitta en stjärna.',
    ],
  },
  { id: 'kropp-fran-framsidan', namn: 'Kroppen från framsidan', slag: 'kropp', tips: 'Titta från pilens håll. Ta en kolumn i taget, från vänster, och leta efter den högsta stapeln.' },
  { id: 'kropp-vriden', namn: 'Kroppen vriden', slag: 'kropp', tips: 'Välj en kloss som sticker ut och följ den.' },
  { id: 'aon-u1', namn: 'Scales ix', slag: 'figur', tips: 'Räkna de svarta och de vita formerna var för sig.' },
]

/* ------------------------------------------------ text, tabell och enkla figurer */

const ENKLA: EnkelOvning[] = [
  {
    id: 'arb-matris',
    namn: 'Matriser',
    slag: 'enkel',
    tips: 'Läs en rad i taget och se vad som ändras från ruta till ruta.',
    bild: 'prickmatris',
    text: 'Rad 1 har två, tre och fyra prickar. Rad 2 har tre, fyra och fem. Rad 3 har fyra, fem och ett frågetecken.',
    fraga: 'Hur många prickar ska stå där?',
    alt: ['5', '6', '7', '8'],
    ratt: 1,
    fel: ['Fem är lika många som i rutan till vänster. Raden ökar med en prick för varje ruta.', '', 'Då har antalet ökat med två. I varje rad och kolumn ökar det med en.', 'Då har antalet ökat med tre. I varje rad och kolumn ökar det med en.'],
    steg: ['Läs den översta raden: två, tre, fyra. Antalet ökar med en åt höger.', 'Läs den första kolumnen: två, tre, fyra. Antalet ökar med en nedåt.', 'Den tredje raden går fyra, fem, sex. Den tredje kolumnen går också fyra, fem, sex. Båda reglerna pekar på samma svar.'],
  },
  {
    id: 'arb-jonas',
    namn: 'Deduktiv slutledning',
    slag: 'enkel',
    tips: 'Börja med Jonas och följ reglerna framåt, en i taget.',
    text: 'Alla som jobbar natt har nyckelkort till entrén. Ingen med nyckelkort saknar säkerhetsutbildning. Jonas jobbar natt.',
    fraga: 'Vad följer med säkerhet?',
    alt: ['Jonas har säkerhetsutbildning.', 'Alla med nyckelkort jobbar natt.', 'Inget av de två påståendena följer.'],
    ratt: 0,
    fel: ['', 'Det vänder på den första regeln. Alla som jobbar natt har nyckelkort, men andra kan också ha det.', 'Det första påståendet följer. Jonas jobbar natt, har alltså nyckelkort och har därför säkerhetsutbildning.'],
    steg: ['Jonas jobbar natt, och alla som jobbar natt har nyckelkort. Alltså har Jonas nyckelkort.', 'Ingen med nyckelkort saknar säkerhetsutbildning. Alltså har Jonas säkerhetsutbildning.', 'Svar B vänder på första regeln, och det är inte tillåtet. Att alla nattarbetare har nyckelkort säger inget om när andra med nyckelkort jobbar.'],
  },
  {
    id: 'arb-regioner',
    namn: 'Numeriskt resonemang',
    slag: 'enkel',
    tips: 'Räkna ut skillnaden för varje region. Dela den sedan med talet för första kvartalet.',
    tabell: { kol: ['Region', 'Kvartal 1 (tkr)', 'Kvartal 2 (tkr)'], rader: [['Nord', '180', '234'], ['Syd', '500', '580']] },
    text: 'Region Nord sålde för 180 tkr första kvartalet och 234 tkr andra. Region Syd sålde för 500 och 580 tkr.',
    fraga: 'Vilken region ökade mest i procent?',
    alt: ['Nord', 'Syd', 'Båda ökade lika mycket'],
    ratt: 0,
    fel: ['', 'Syd ökade mest i kronor, 80 tkr mot 54. I procent är det 16 mot 30.', 'Nord ökade med 30 procent och Syd med 16.'],
    steg: ['Nord: 234 − 180 = 54, och 54 av 180 är 30 procent.', 'Syd: 580 − 500 = 80, och 80 av 500 är 16 procent.', 'Nord ökade alltså mest i procent. Syd ökade mest i kronor, och det är fällan.'],
  },
  {
    id: 'arb-atervinning',
    namn: 'Verbalt resonemang',
    slag: 'enkel',
    tips: 'Leta upp meningen i texten som påståendet handlar om.',
    text: 'Kommunen hämtar grovavfall kostnadsfritt två gånger per år hos villahushåll. Återvinningscentralen har öppet alla vardagar.',
    pastaende: 'Återvinningscentralen har stängt på helger.',
    fraga: 'Sant, falskt eller går ej att avgöra?',
    alt: ['Sant', 'Falskt', 'Går ej att avgöra'],
    ratt: 2,
    fel: ['Texten säger att det är öppet på vardagar. Om helgerna står ingenting.', 'Falskt kräver att texten säger emot, till exempel att det är öppet på lördagar. Det gör den inte.', ''],
    steg: ['Meningen som gäller är den sista: centralen har öppet alla vardagar.', 'Texten säger att centralen har öppet vardagar, inte att den har stängt helger.', 'Det känns rimligt, och just därför är det fällan. Svaret är går ej att avgöra.'],
  },
  {
    id: 'arb-tal',
    namn: 'Talserier',
    slag: 'enkel',
    tips: 'Skriv upp skillnaden mellan talen.',
    bild: 'serie:3|8|18|38|78|?',
    fraga: 'Vilket tal kommer härnäst?',
    alt: ['118', '156', '158', '160'],
    ratt: 2,
    fel: ['Då har skillnaden 40 använts en gång till. Skillnaderna fördubblas, så nästa är 80.', '78 gånger 2 är 156, men plus 2 har glömts.', '', 'Då har 2 lagts till före dubbleringen. Räkna gånger 2 först och plus 2 sedan.'],
    steg: ['Skillnaderna är 5, 10, 20 och 40. De fördubblas.', 'Nästa skillnad är 80, och 78 plus 80 är 158.', 'Samma regel på ett annat sätt: varje tal är det förra gånger 2, plus 2.'],
  },
  {
    id: 'arb-l',
    namn: 'Spatial förmåga',
    slag: 'enkel',
    tips: 'Följ bara foten. Medurs är samma håll som klockans visare.',
    bild: 'ell',
    text: 'Ett L med den långa delen uppåt och foten åt höger vrids ett kvarts varv medurs.',
    fraga: 'Åt vilket håll pekar foten nu?',
    alt: ['Uppåt', 'Nedåt', 'Åt vänster', 'Åt höger'],
    ratt: 1,
    fel: ['Så blir det efter ett kvarts varv moturs. Medurs är åt andra hållet.', '', 'Så blir det efter ett halvt varv.', 'Dit pekade foten från början.'],
    steg: ['Följ en asymmetrisk detalj, här foten. Den pekar åt höger, som visaren när den står på tre.', 'Ett kvarts varv medurs flyttar visaren från tre till sex.', 'Foten pekar alltså nedåt. Den långa delen går från uppåt till åt höger.'],
  },
  {
    id: 'rot-motstaende',
    namn: 'Motstående sidor',
    slag: 'enkel',
    tips: 'Underst ligger sidan mitt emot den du ser överst.',
    bild: 'tarning',
    text: 'På en vanlig tärning blir motstående sidor alltid sju tillsammans. Du ser ettan uppåt och tvåan mot dig.',
    fraga: 'Vilken siffra ligger underst?',
    alt: ['Fem', 'Sex', 'Fyra', 'Tre'],
    ratt: 1,
    fel: ['Femman ligger mitt emot tvåan, alltså på baksidan.', '', 'Fyran ligger mitt emot trean, på höger eller vänster sida.', 'Trean ligger mitt emot fyran, på höger eller vänster sida.'],
    steg: ['Underst är motsatsen till ettan.', '7 minus 1 är 6, så sexan ligger underst.', 'Du behöver inte se tärningen framför dig, bara hålla reda på paren: 1 och 6, 2 och 5, 3 och 4.'],
    vand: true,
  },
  {
    id: 'rot-vader',
    namn: 'Vridningen',
    slag: 'enkel',
    tips: 'Ta en vridning i taget. Vilket väderstreck ligger ett kvarts varv åt höger om norr?',
    bild: 'kompass',
    text: 'Du står vänd mot norr. Du vrider dig ett kvarts varv åt höger och sedan ett halvt varv.',
    fraga: 'Åt vilket väderstreck tittar du?',
    alt: ['Öster', 'Söder', 'Väster', 'Norr'],
    ratt: 2,
    fel: ['Dit tittar du efter den första vridningen. Ett halvt varv är kvar.', 'Då har den första vridningen glömts. Söder är ett halvt varv från norr.', '', 'Norr är där du började. Du har vridit dig tre kvarts varv, inte ett helt.'],
    steg: ['Ett kvarts varv åt höger från norr ger öster.', 'Ett halvt varv från öster ger väster, oavsett åt vilket håll du vrider.'],
  },
  {
    id: 'aon-butiker',
    namn: 'Scales numerical',
    slag: 'enkel',
    tips: 'Dela talet för 2026 med talet för 2025, en butik i taget.',
    tabell: { kol: ['Butik', 'Försäljning 2025, tkr', 'Försäljning 2026, tkr'], rader: [['Centrum', '400', '480'], ['Hamnen', '500', '550']] },
    pastaende: 'Butik Centrum ökade sin försäljning med en större andel än butik Hamnen.',
    fraga: 'Sant, falskt eller kan inte avgöra?',
    alt: ['Sant', 'Falskt', 'Kan inte avgöra'],
    ratt: 0,
    fel: ['', 'Centrum ökade med 20 procent och Hamnen med 10. Centrum ökade alltså med en större andel.', 'Tabellen visar båda åren för båda butikerna. Det räcker för att jämföra dem.'],
    steg: ['Centrum: 480 delat med 400 är 1,2, alltså 20 procent mer.', 'Hamnen: 550 delat med 500 är 1,1, alltså 10 procent mer.', '20 procent är en större andel än 10, så påståendet är sant. Räkna med kvoter i stället för procent, det är en knapptryckning.'],
  },
  {
    id: 'aon-kod',
    namn: 'switchChallenge',
    slag: 'enkel',
    tips: 'Börja med figuren längst till vänster i utdata. Vilket nummer hade den i indata?',
    bild: 'kod',
    text: 'Indata: cirkel, kvadrat, triangel, stjärna. Utdata: triangel, cirkel, stjärna, kvadrat. Koden säger vilken av de ursprungliga figurerna som hamnar på varje plats.',
    fraga: 'Vilken kod är rätt?',
    alt: ['2-4-1-3', '3-1-4-2', '3-4-1-2'],
    ratt: 1,
    fel: ['Den koden säger vart varje figur tar vägen. Koden ska säga vilken figur som hamnar på varje plats.', '', 'Stjärnan och cirkeln står i fel ordning. Koden 3-4-1-2 ger triangel, stjärna, cirkel, kvadrat.'],
    steg: ['Gå igenom utdata från vänster. Först står triangeln, som var nummer 3.', 'Sedan cirkeln, nummer 1. Sedan stjärnan, nummer 4. Sist kvadraten, nummer 2.', 'Koden är 3-1-4-2. Alternativet 2-4-1-3 är fällan. Det beskriver vart varje figur tar vägen i stället för vilken figur som hamnar på varje plats.'],
  },
  {
    id: 'aon-rutnat',
    namn: 'gapChallenge',
    slag: 'enkel',
    tips: 'Stryk formerna som redan finns i frågetecknets rad och kolumn.',
    bild: 'rutnat',
    text: 'Varje rad och varje kolumn ska ha en cirkel ●, en kvadrat ■, en triangel ▲ och en stjärna ★. Ingen form får upprepas i en rad eller kolumn.',
    fraga: 'Vilken form ska stå vid frågetecknet?',
    alt: ['● Cirkel', '■ Kvadrat', '▲ Triangel', '★ Stjärna'],
    ratt: 1,
    fel: ['Det finns redan en cirkel i samma rad, och en i samma kolumn.', '', 'Det finns redan en triangel i samma kolumn, längst ned.', 'Stjärnan måste stå längst till höger i den översta raden. Den rutan ligger i samma kolumn som frågetecknet.'],
    steg: [
      'Frågetecknet står i rad 2 och kolumn 4. Rad 2 har redan en cirkel, och kolumn 4 har en cirkel och en triangel. Kvar finns kvadrat och stjärna, och det går inte att välja direkt.',
      'Titta då på rad 1. Den saknar triangel och stjärna, som måste stå i de två tomma rutorna. Rutan längst till höger i rad 1 ligger i kolumn 4, där triangeln redan finns. Alltså står stjärnan där.',
      'Då har kolumn 4 en stjärna, och för frågetecknet återstår bara kvadraten. Fyll inte i resten av rutnätet: poängen ligger bara i frågeteckenrutan.',
    ],
  },
  {
    id: 'cub-elin',
    namn: 'Verbalt',
    slag: 'enkel',
    tips: 'Läs regeln åt rätt håll: vem är det som har behörigheten enligt den första meningen?',
    text: 'Alla som arbetar på redovisningsavdelningen har läsbehörighet till lönesystemet. Elin har läsbehörighet till lönesystemet.',
    pastaende: 'Elin arbetar på redovisningsavdelningen.',
    fraga: 'Stämmer, stämmer inte eller går inte att avgöra?',
    alt: ['Stämmer', 'Stämmer inte', 'Går inte att avgöra'],
    ratt: 2,
    fel: ['Det vänder på regeln. Alla på redovisningen har behörigheten, men andra kan också ha den.', 'Texten säger inte emot påståendet. Elin kan arbeta på redovisningen, men det går inte att veta.', ''],
    steg: ['Texten säger att alla på redovisningen har behörigheten, inte att alla med behörigheten arbetar där.', 'Elin kan sitta på HR. Texten säger varken ja eller nej.', 'Fällan är att läsa in det som verkar rimligt. Svaret är går inte att avgöra.'],
  },
  {
    id: 'cub-order',
    namn: 'Numeriskt',
    slag: 'enkel',
    tips: 'Räkna först ut hur många fler order det blev.',
    text: 'Ett lager tog emot 400 order i mars och 460 i april.',
    fraga: 'Med hur många procent ökade antalet order?',
    alt: ['13 %', '15 %', '60 %'],
    ratt: 1,
    fel: ['Då har ökningen delats med 460. Dela med det gamla värdet, 400.', '', '60 är hur många fler order det blev, inte hur många procent.'],
    steg: ['Ökningen är 460 − 400 = 60 order.', '60 delat med 400 är 0,15, alltså 15 procent.', 'Den som delar med 460 får ungefär 13 procent. Räkna alltid ökningen mot det gamla värdet.'],
  },
  {
    id: 'cub-prick',
    namn: 'Abstrakt',
    slag: 'enkel',
    tips: 'Följ pricken från figur till figur.',
    bild: 'prickrad',
    text: 'En rad visar en kvadrat med en prick i övre vänstra hörnet, sedan med pricken i övre högra, sedan i nedre högra.',
    fraga: 'Vilken figur kommer härnäst?',
    alt: ['pricken i övre vänstra hörnet', 'pricken i övre högra hörnet', 'pricken i nedre högra hörnet', 'pricken i nedre vänstra hörnet'],
    altBild: 'prickhorn',
    ratt: 3,
    fel: ['Dit kommer pricken först steget efter. Ett hörn är kvar på vägen runt.', 'Där var pricken i den andra figuren. Den går inte tillbaka.', 'Där är pricken redan i den tredje figuren. Den flyttar för varje steg.', ''],
    steg: ['Pricken flyttar ett hörn medurs för varje steg: övre vänstra, övre högra, nedre högra.', 'Nästa hörn medurs är det nedre vänstra.'],
  },
  {
    id: 'log-tal',
    namn: 'Talserie',
    slag: 'enkel',
    tips: 'Se hur mycket mindre varje tal är än det förra. Pröva att dela.',
    bild: 'serie:81|27|9|3|?',
    fraga: 'Vilket tal kommer härnäst?',
    alt: ['0', '1', '3', '9'],
    ratt: 1,
    fel: ['Då har du räknat 3 minus 3. Talen minskar inte lika mycket varje gång, de delas med 3.', '', 'Tre är det senaste talet i raden. Nästa är mindre.', 'Nio kommer före trean. Talen blir mindre för varje steg.'],
    steg: ['Varje tal är det förra delat med 3: 81, 27, 9, 3.', '3 delat med 3 är 1.'],
  },
  {
    id: 'log-omar',
    namn: 'Slutsats',
    slag: 'enkel',
    tips: 'Tänk dig att Omar gick kursen. Vad skulle Omar ha då?',
    text: 'Alla som gick kursen har fått ett intyg. Omar har inget intyg.',
    fraga: 'Vad följer med säkerhet?',
    alt: ['Omar gick inte kursen.', 'Omar gick kursen.', 'Det går inte att avgöra om Omar gick kursen.'],
    ratt: 0,
    fel: ['', 'Då skulle Omar ha ett intyg, för det har alla som gick kursen.', 'Det går att avgöra. Alla som gick kursen har intyg, så den som saknar intyg gick den inte.'],
    steg: ['Anta att Omar gick kursen. Då skulle Omar ha ett intyg.', 'Omar har inget intyg. Alltså gick Omar inte kursen.', 'Att alla som gick kursen har intyg säger däremot ingenting om vilka andra som har ett.'],
  },
  {
    id: 'log-tulpaner',
    namn: 'Några och alla',
    slag: 'enkel',
    tips: 'Läs en mening i taget. Vilka tulpaner handlar den andra meningen om?',
    text: 'Alla blommor i rabatten är tulpaner. Några tulpaner är röda.',
    pastaende: 'Några blommor i rabatten är röda.',
    fraga: 'Sant, falskt eller går inte att avgöra?',
    alt: ['Sant', 'Falskt', 'Går inte att avgöra'],
    ratt: 2,
    fel: ['De röda tulpanerna kan stå någon annanstans. Texten säger inte att de finns i rabatten.', 'Det kan finnas röda tulpaner i rabatten. Texten säger inte emot det.', ''],
    steg: ['Alla blommor i rabatten är tulpaner, men tulpaner kan också finnas på andra ställen.', 'De röda tulpanerna kan stå någon annanstans.', 'Det här är en vanlig fälla i deduktiva test: slutsatsen låter rimlig, men den följer inte av det som står.'],
  },
  {
    id: 'shl-serie',
    namn: 'Induktivt',
    slag: 'enkel',
    tips: 'Ta bokstäverna för sig och talen för sig.',
    bild: 'serie:B3|D6|G12|K24|?',
    fraga: 'Vad kommer härnäst?',
    alt: ['O48', 'P36', 'P48', 'Q48', 'O36', 'P30'],
    ratt: 2,
    fel: [
      'Talet är rätt, men O är bara fyra steg från K. Nästa hopp är fem steg, till P.',
      'Bokstaven är rätt, men talet ska fördubblas. 24 gånger 2 är 48.',
      '',
      'Talet är rätt, men Q är sex steg från K. Nästa hopp är fem steg, till P.',
      'Bokstaven ska gå fem steg från K, till P. Talet ska fördubblas, till 48.',
      'Bokstaven är rätt, men talet ska fördubblas. 24 gånger 2 är 48.',
    ],
    steg: ['Bokstaven hoppar fram ett steg längre varje gång: B till D är två steg, D till G tre, G till K fyra. Nästa är fem steg från K, alltså P.', 'Talet fördubblas: 3, 6, 12, 24, 48.', 'Svaret är P48. Kontrollera varje del av svaret mot sin egen regel.'],
  },
  {
    id: 'shl-kvinnor',
    namn: 'Numeriskt',
    slag: 'enkel',
    tips: 'Räkna först ut hur många som arbetar i IT 2026.',
    tabell: { kol: ['Avdelning', 'Anställda 2025', 'Andel kvinnor 2025', 'Förändring av antal anställda till 2026'], rader: [['Sälj', '80', '40 %', '+25 %'], ['IT', '120', '25 %', '−10 %']] },
    text: 'Andelen kvinnor i IT är densamma 2026 som 2025.',
    fraga: 'Hur många kvinnor arbetar i IT 2026?',
    alt: ['24', '27', '30', '33', '36'],
    ratt: 1,
    fel: ['24 är 20 procent av 120. Andelen kvinnor är 25 procent, och 2026 är de anställda 108.', '', '30 är antalet kvinnor 2025. Räkna med att antalet anställda minskar med 10 procent.', 'Då har antalet anställda ökat med 10 procent, till 132. Det ska minska, till 108.', '36 är en tredjedel av 108. Andelen är 25 procent, en fjärdedel.'],
    steg: ['Räkna först antalet anställda i IT 2026: 120 minskat med 10 procent är 108.', 'Andelen kvinnor är fortfarande 25 procent, och en fjärdedel av 108 är 27.', '30 är fällan: det är antalet kvinnor 2025, för den som glömmer förändringen.'],
  },
  {
    id: 'shl-farid',
    namn: 'Deduktivt',
    slag: 'enkel',
    tips: 'Börja med Farid och följ meningarna framåt, en i taget.',
    text: 'Alla projektledare på byrån har gått certifieringen i riskhantering. Ingen som har gått certifieringen får attestera sina egna fakturor. Farid är projektledare på byrån.',
    fraga: 'Vilket påstående följer med säkerhet?',
    alt: ['Farid attesterar andras fakturor.', 'Farid får inte attestera sina egna fakturor.', 'Alla som gått certifieringen är projektledare.', 'Inget av påståendena följer.'],
    ratt: 1,
    fel: ['Att Farid inte får attestera sina egna fakturor säger inget om andras.', '', 'Det vänder på den första meningen. Andra än projektledare kan också ha gått certifieringen.', 'Ett av dem följer: Farid har gått certifieringen och får därför inte attestera sina egna fakturor.'],
    steg: ['Farid är projektledare och har därför gått certifieringen.', 'Ingen som gått den får attestera egna fakturor. Alltså får inte Farid det.'],
  },
  {
    id: 'verb-starka',
    namn: 'Starka ord',
    slag: 'enkel',
    tips: 'Jämför två ord: ”många” i texten och ”alla” i påståendet.',
    text: 'Många av företagets anställda arbetar hemifrån två dagar i veckan.',
    pastaende: 'Alla anställda arbetar hemifrån minst en dag i veckan.',
    fraga: 'Sant, falskt eller går ej att avgöra?',
    alt: ['Sant', 'Falskt', 'Går ej att avgöra'],
    ratt: 2,
    fel: ['Texten säger många, inte alla. Om de andra anställda står ingenting.', 'Falskt kräver att texten säger emot. Den säger inte att någon arbetar på plats hela veckan.', ''],
    steg: ['Påståendet säger ”alla”. Texten säger ”många”.', '”Många” säger inget om resten. De kan arbeta hemifrån en dag i veckan, eller inte alls.', 'Texten motsäger inte påståendet, men stödjer det inte heller. Svaret är går ej att avgöra.'],
  },
  {
    id: 'verb-asikt',
    namn: 'Åsikt och fakta',
    slag: 'enkel',
    tips: 'Se efter vem som säger det i texten.',
    text: 'Enligt HR-chefen har den nya introduktionen gjort att nyanställda kommer in i arbetet snabbare. Introduktionen infördes i januari.',
    pastaende: 'Mätningar visar att nyanställda kommer in i arbetet snabbare sedan januari.',
    fraga: 'Sant, falskt eller går ej att avgöra?',
    alt: ['Sant', 'Falskt', 'Går ej att avgöra'],
    ratt: 2,
    fel: ['Det är HR-chefens bedömning. Texten nämner inga mätningar.', 'Texten säger inte att mätningar saknas. Den säger ingenting om mätningar.', ''],
    steg: ['Texten återger HR-chefens bedömning.', 'Den säger inget om några mätningar, så påståendet går utöver texten.', 'Det som är sant är att HR-chefen anser att introduktionen har gjort skillnad. Om mätningar går det ej att avgöra.'],
  },
  {
    id: 'verb-samband',
    namn: 'Samband och orsak',
    slag: 'enkel',
    tips: 'Leta efter orsaken i texten. Står det vad som gjorde väntetiden kortare?',
    text: 'Kundtjänsten fick en ny chef i mars. Under våren kortades väntetiden i telefon från åtta till fyra minuter.',
    pastaende: 'Väntetiden blev kortare tack vare den nya chefen.',
    fraga: 'Sant, falskt eller går ej att avgöra?',
    alt: ['Sant', 'Falskt', 'Går ej att avgöra'],
    ratt: 2,
    fel: ['Att det hände samma vår räcker inte. Texten säger inte vad som gjorde väntetiden kortare.', 'Texten säger inte heller att chefen saknade betydelse.', ''],
    steg: ['Väntetiden blev kortare. Det står i texten.', 'Påståendet säger också varför: tack vare den nya chefen. Någon orsak står inte i texten.', 'Texten säger att två saker hände samma vår, inte att den ena ledde till den andra. Svaret är går ej att avgöra.'],
  },
]

const FASTA = new Map<string, ArtikelOvning>([...RITADE, ...ENKLA].map((o) => [o.id, o]))

/** Okänt id stoppar bygget. */
export function artikelOvning(id: string): ArtikelOvning {
  const o = FASTA.get(id) ?? deduktiv(id) ?? numerisk(id) ?? tal(id) ?? ord(id)
  if (!o) throw new Error(`Ovningar: ${id} finns inte`)
  return o
}

/** Uppgifterna i rådata, för testet som jämför dem med bankerna. */
export const OVNINGSDATA = json
