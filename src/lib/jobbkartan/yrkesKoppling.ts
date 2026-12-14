/**
 * Kopplingen mellan yrkessidornas slug (/cv-exempel/[yrke] och /personligt-brev-exempel/[yrke])
 * och yrkeskoderna (SSYK 2012) i Jobbkartans data. Uttrycklig och handverifierad 2026-10-13:
 * varje rad har yrkets namn som det står i SCB:s data, och vitest kontrollerar att koden finns
 * och att namnet stämmer (src/lib/jobbkartan/__tests__/yrkesKoppling.test.ts).
 *
 * Regeln är hellre färre sidor med rätt data än fel data. En sida som spänner över flera
 * yrken utan ett tydligt huvudyrke får ingen rad. Ej kopplade bland de 20 mest klickade
 * (GSC 14 sep till 11 okt 2026):
 *   handlaggare                  handläggare finns i minst fem SSYK-koder (socialsekreterare,
 *                                socialförsäkring, skatt, bistånd, övriga)
 *   servitris-restaurangbitrade  två yrken i ett (5131 servitörer och 9412 restaurangbiträden)
 *   hemtjanst                    hemtjänstpersonal är både undersköterskor (5321) och vårdbiträden (5330)
 *   ingenjor                     ett tjugotal ingenjörskoder, CV och brev har olika inriktning
 *   saljare                      sidan heter Säljare, exemplet är företagssäljare, åtta säljkoder
 *
 * Flera koder summeras bara när de tillsammans är exakt sidans yrke (butikssäljare =
 * dagligvaror + fackhandel). Då visas ingen lön, eftersom medellönen inte går att lägga ihop,
 * och länken går till /jobbkartan utan förvald vy, eftersom kartan bara visar en kod åt gången.
 *
 * Lärare: sidan heter Lärare men både CV- och brevexemplet är grundskollärare, så figuren visar
 * 2341 och säger grundskollärare i rubrik och text (ägarbeslut 2026-10-13).
 *
 * Utökad 2026-12-15 till 46 yrken. Ej kopplade, utöver listan ovan: yrken som delar kod med
 * ett annat yrke på sajten och skulle visa samma tal (butiksbiträde och butikssäljare, diskare
 * och köksbiträde, terminalarbetare och lagerarbetare), yrken som spänner över flera koder
 * utan att vara exakt deras summa (chef, enhetschef, lagerchef, ingenjörerna, IT-konsult,
 * projektledarna, administratörerna, receptionist, konditor, väktare, LSS-handläggare,
 * stödpedagog, kundrådgivare, ekonom) och utbildningar eller situationer (socionom,
 * student, sommarjobb, gymnasieelev).
 *
 * Yrkesfilerna importeras statiskt, så att de följer med serverbygget och läses utan fs.
 * Uppdateras när scripts/jobbkartan/hamta-data.mjs körs (filerna skrivs om på samma plats).
 */
import y2211 from '../../../public/jobbkartan/data/yrke/2211.json'
import y2212 from '../../../public/jobbkartan/data/yrke/2212.json'
import y2213 from '../../../public/jobbkartan/data/yrke/2213.json'
import y2219 from '../../../public/jobbkartan/data/yrke/2219.json'
import y2221 from '../../../public/jobbkartan/data/yrke/2221.json'
import y2222 from '../../../public/jobbkartan/data/yrke/2222.json'
import y2228 from '../../../public/jobbkartan/data/yrke/2228.json'
import y2241 from '../../../public/jobbkartan/data/yrke/2241.json'
import y2272 from '../../../public/jobbkartan/data/yrke/2272.json'
import y2341 from '../../../public/jobbkartan/data/yrke/2341.json'
import y2342 from '../../../public/jobbkartan/data/yrke/2342.json'
import y2343 from '../../../public/jobbkartan/data/yrke/2343.json'
import y2351 from '../../../public/jobbkartan/data/yrke/2351.json'
import y2412 from '../../../public/jobbkartan/data/yrke/2412.json'
import y2423 from '../../../public/jobbkartan/data/yrke/2423.json'
import y2512 from '../../../public/jobbkartan/data/yrke/2512.json'
import y2661 from '../../../public/jobbkartan/data/yrke/2661.json'
import y2662 from '../../../public/jobbkartan/data/yrke/2662.json'
import y3313 from '../../../public/jobbkartan/data/yrke/3313.json'
import y3423 from '../../../public/jobbkartan/data/yrke/3423.json'
import y3512 from '../../../public/jobbkartan/data/yrke/3512.json'
import y4111 from '../../../public/jobbkartan/data/yrke/4111.json'
import y4112 from '../../../public/jobbkartan/data/yrke/4112.json'
import y4117 from '../../../public/jobbkartan/data/yrke/4117.json'
import y4222 from '../../../public/jobbkartan/data/yrke/4222.json'
import y4224 from '../../../public/jobbkartan/data/yrke/4224.json'
import y4322 from '../../../public/jobbkartan/data/yrke/4322.json'
import y5120 from '../../../public/jobbkartan/data/yrke/5120.json'
import y5132 from '../../../public/jobbkartan/data/yrke/5132.json'
import y5152 from '../../../public/jobbkartan/data/yrke/5152.json'
import y5221 from '../../../public/jobbkartan/data/yrke/5221.json'
import y5222 from '../../../public/jobbkartan/data/yrke/5222.json'
import y5223 from '../../../public/jobbkartan/data/yrke/5223.json'
import y5230 from '../../../public/jobbkartan/data/yrke/5230.json'
import y5242 from '../../../public/jobbkartan/data/yrke/5242.json'
import y5311 from '../../../public/jobbkartan/data/yrke/5311.json'
import y5312 from '../../../public/jobbkartan/data/yrke/5312.json'
import y5321 from '../../../public/jobbkartan/data/yrke/5321.json'
import y5322 from '../../../public/jobbkartan/data/yrke/5322.json'
import y5323 from '../../../public/jobbkartan/data/yrke/5323.json'
import y5324 from '../../../public/jobbkartan/data/yrke/5324.json'
import y5330 from '../../../public/jobbkartan/data/yrke/5330.json'
import y5342 from '../../../public/jobbkartan/data/yrke/5342.json'
import y5343 from '../../../public/jobbkartan/data/yrke/5343.json'
import y7111 from '../../../public/jobbkartan/data/yrke/7111.json'
import y7411 from '../../../public/jobbkartan/data/yrke/7411.json'
import y8332 from '../../../public/jobbkartan/data/yrke/8332.json'
import y8344 from '../../../public/jobbkartan/data/yrke/8344.json'
import y9111 from '../../../public/jobbkartan/data/yrke/9111.json'
import y9412 from '../../../public/jobbkartan/data/yrke/9412.json'
import y9413 from '../../../public/jobbkartan/data/yrke/9413.json'
import y9622 from '../../../public/jobbkartan/data/yrke/9622.json'

export interface YrkeFil {
  kod: string
  namn: string
  /** Anställda per län (lanKoder) och år (ar), länen i följd. */
  lan: number[]
  kon: number[]
  /** Riksområde (lonRegioner) × lönår (lonAr), 0 = saknas. */
  lon: number[][] | null
}

export const YRKESFILER: Record<string, YrkeFil> = {
  '2211': y2211,
  '2212': y2212,
  '2213': y2213,
  '2219': y2219,
  '2221': y2221,
  '2222': y2222,
  '2228': y2228,
  '2241': y2241,
  '2272': y2272,
  '2341': y2341,
  '2342': y2342,
  '2343': y2343,
  '2351': y2351,
  '2412': y2412,
  '2423': y2423,
  '2512': y2512,
  '2661': y2661,
  '2662': y2662,
  '3313': y3313,
  '3423': y3423,
  '3512': y3512,
  '4111': y4111,
  '4112': y4112,
  '4117': y4117,
  '4222': y4222,
  '4224': y4224,
  '4322': y4322,
  '5120': y5120,
  '5132': y5132,
  '5152': y5152,
  '5221': y5221,
  '5222': y5222,
  '5223': y5223,
  '5230': y5230,
  '5242': y5242,
  '5311': y5311,
  '5312': y5312,
  '5321': y5321,
  '5322': y5322,
  '5323': y5323,
  '5324': y5324,
  '5330': y5330,
  '5342': y5342,
  '5343': y5343,
  '7111': y7111,
  '7411': y7411,
  '8332': y8332,
  '8344': y8344,
  '9111': y9111,
  '9412': y9412,
  '9413': y9413,
  '9622': y9622,
} as Record<string, YrkeFil>

export interface YrkesKoppling {
  /** SSYK 2012, fyra siffror. Med en kod öppnar länken den på /jobbkartan, med flera ingen förvald vy. */
  koder: string[]
  /** Namnen så som de står i SCB:s data, i samma ordning som koderna. Kontrolleras av vitest. */
  scbNamn: string[]
  /** Böjningen i rubriken: "Var jobben finns för {plural}". */
  plural: string
}

export const YRKES_KOPPLING: Record<string, YrkesKoppling> = {
  elevassistent: { koder: ['5312'], scbNamn: ['Elevassistenter m.fl.'], plural: 'elevassistenter' },
  psykolog: { koder: ['2241'], scbNamn: ['Psykologer'], plural: 'psykologer' },
  fastighetsskotare: { koder: ['5152'], scbNamn: ['Fastighetsskötare'], plural: 'fastighetsskötare' },
  loneadministrator: {
    koder: ['4112'],
    scbNamn: ['Löne- och personaladministratörer'],
    plural: 'löneadministratörer',
  },
  vardbitrade: { koder: ['5330'], scbNamn: ['Vårdbiträden'], plural: 'vårdbiträden' },
  vardadministrator: {
    koder: ['4117'],
    scbNamn: ['Medicinska sekreterare, vårdadministratörer m.fl.'],
    plural: 'vårdadministratörer',
  },
  barnmorska: { koder: ['2222'], scbNamn: ['Barnmorskor'], plural: 'barnmorskor' },
  koksbitrade: { koder: ['9412'], scbNamn: ['Restaurang- och köksbiträden m.fl.'], plural: 'köksbiträden' },
  redovisningsekonom: { koder: ['3313'], scbNamn: ['Redovisningsekonomer'], plural: 'redovisningsekonomer' },
  vaktmastare: { koder: ['9622'], scbNamn: ['Vaktmästare m.fl.'], plural: 'vaktmästare' },
  fritidspedagog: { koder: ['2342'], scbNamn: ['Fritidspedagoger'], plural: 'fritidspedagoger' },
  // Exemplen är grundskollärare F-6 (CV) och F-3 (brev), ägarbeslut 2026-10-13.
  larare: { koder: ['2341'], scbNamn: ['Grundskollärare'], plural: 'grundskollärare' },
  barnskotare: { koder: ['5311'], scbNamn: ['Barnskötare'], plural: 'barnskötare' },
  // Barista klassas i SSYK 2012 under 9413 Kafé- och konditoribiträden.
  barista: { koder: ['9413'], scbNamn: ['Kafé- och konditoribiträden'], plural: 'baristor' },
  butikssaljare: {
    koder: ['5223', '5222'],
    scbNamn: ['Butikssäljare, fackhandel', 'Butikssäljare, dagligvaror'],
    plural: 'butikssäljare',
  },
  // Utökad i SEO-svepet 2026-12-15 (docs/seo-avstamning-2026-12-14.md, 5.3) med samma regel:
  // en kod som är yrket, eller koder som tillsammans är exakt yrket.
  // Undersköterska är fyra koder i SSYK 2012 (hemtjänst och äldreboende, habilitering, vård- och specialavdelning, mottagning). Tillsammans är de exakt yrket.
  underskoterska: { koder: ['5321','5322','5323','5324'], scbNamn: ['Undersköterskor, hemtjänst, hemsjukvård och äldreboende','Undersköterskor, habilitering','Undersköterskor, vård- och specialavdelning','Undersköterskor, mottagning'], plural: 'undersköterskor' },
  // Specialistsjuksköterskorna har egna koder; sidan visar grundutbildade.
  sjukskoterska: { koder: ['2221'], scbNamn: ['Grundutbildade sjuksköterskor'], plural: 'grundutbildade sjuksköterskor' },
  // Exemplen gäller intensivvård, så figuren visar den koden och säger det i texten.
  specialistsjukskoterska: { koder: ['2228'], scbNamn: ['Intensivvårdssjuksköterskor'], plural: 'intensivvårdssjuksköterskor' },
  forskollarare: { koder: ['2343'], scbNamn: ['Förskollärare'], plural: 'förskollärare' },
  grundskollarare: { koder: ['2341'], scbNamn: ['Grundskollärare'], plural: 'grundskollärare' },
  specialpedagog: { koder: ['2351'], scbNamn: ['Speciallärare och specialpedagoger m.fl.'], plural: 'speciallärare och specialpedagoger' },
  'personlig-assistent': { koder: ['5343'], scbNamn: ['Personliga assistenter'], plural: 'personliga assistenter' },
  boendestod: { koder: ['5342'], scbNamn: ['Vårdare, boendestödjare'], plural: 'vårdare och boendestödjare' },
  // Specialistläkare, ST-läkare, AT-läkare och övriga läkare är tillsammans exakt yrket.
  lakare: { koder: ['2211','2212','2213','2219'], scbNamn: ['Specialistläkare','ST-läkare','AT-läkare','Övriga läkare'], plural: 'läkare' },
  // SSYK 2012 heter fortfarande Sjukgymnaster; yrkestiteln blev fysioterapeut 2014.
  fysioterapeut: { koder: ['2272'], scbNamn: ['Sjukgymnaster'], plural: 'fysioterapeuter' },
  kurator: { koder: ['2662'], scbNamn: ['Kuratorer'], plural: 'kuratorer' },
  socialsekreterare: { koder: ['2661'], scbNamn: ['Socialsekreterare'], plural: 'socialsekreterare' },
  fritidsledare: { koder: ['3423'], scbNamn: ['Fritidsledare m.fl.'], plural: 'fritidsledare' },
  kassorska: { koder: ['5230'], scbNamn: ['Kassapersonal m.fl.'], plural: 'kassapersonal' },
  butikschef: { koder: ['5221'], scbNamn: ['Säljande butikschefer och avdelningschefer i butik'], plural: 'säljande butikschefer' },
  telefonforsaljare: { koder: ['5242'], scbNamn: ['Telefonförsäljare m.fl.'], plural: 'telefonförsäljare' },
  kundtjanstmedarbetare: { koder: ['4222'], scbNamn: ['Kundtjänstpersonal'], plural: 'kundtjänstmedarbetare' },
  kock: { koder: ['5120'], scbNamn: ['Kockar och kallskänkor'], plural: 'kockar och kallskänkor' },
  bartender: { koder: ['5132'], scbNamn: ['Bartendrar'], plural: 'bartendrar' },
  hotellvard: { koder: ['4224'], scbNamn: ['Hotellreceptionister m.fl.'], plural: 'hotellreceptionister' },
  lokalvardare: { koder: ['9111'], scbNamn: ['Städare'], plural: 'städare och lokalvårdare' },
  lagerarbetare: { koder: ['4322'], scbNamn: ['Lager- och terminalpersonal'], plural: 'lager- och terminalpersonal' },
  truckforare: { koder: ['8344'], scbNamn: ['Truckförare'], plural: 'truckförare' },
  chauffor: { koder: ['8332'], scbNamn: ['Lastbilsförare m.fl.'], plural: 'lastbilsförare' },
  ekonomiassistent: { koder: ['4111'], scbNamn: ['Ekonomiassistenter m.fl.'], plural: 'ekonomiassistenter' },
  controller: { koder: ['2412'], scbNamn: ['Controller'], plural: 'controllers' },
  'hr-specialist': { koder: ['2423'], scbNamn: ['Personal- och HR-specialister'], plural: 'personal- och HR-specialister' },
  systemutvecklare: { koder: ['2512'], scbNamn: ['Mjukvaru- och systemutvecklare m.fl.'], plural: 'mjukvaru- och systemutvecklare' },
  'it-tekniker': { koder: ['3512'], scbNamn: ['Supporttekniker, IT'], plural: 'supporttekniker inom IT' },
  elektriker: { koder: ['7411'], scbNamn: ['Installations- och serviceelektriker'], plural: 'installations- och serviceelektriker' },
  snickare: { koder: ['7111'], scbNamn: ['Träarbetare, snickare m.fl.'], plural: 'träarbetare och snickare' },
}
