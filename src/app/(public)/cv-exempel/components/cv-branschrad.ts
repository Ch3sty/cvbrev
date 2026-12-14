/**
 * Rådet per bransch ur artikeln cv-exempel-yrken (SEO-svepet december 2026,
 * avstämningen 5.2: "Rådet per bransch flyttar till kategorisidorna och till
 * hubbens bransch-H2"). Texten ordagrant: svaret först, nyckelorden,
 * profiltexten att fylla i och prestationerna. Spår C raderar artikeln och
 * lägger 301 hit.
 */
import type { KategoriSlug } from '@/app/(public)/exempel/components/exempel-data'

export interface BranschRad {
  kategori: KategoriSlug
  /** Artikelns rubrik, utan numret. */
  rubrik: string
  svar: string
  nyckelord: string
  profilRubrik: string
  /** Profiltexten med hakparenteser där dina uppgifter ska in. */
  profil: string
  prestationer: string[]
  /** Yrkessidorna rådet gäller. */
  lankar: { namn: string; slug: string }[]
}

export const CV_BRANSCHRAD: BranschRad[] = [
  {
    kategori: "vard",
    rubrik: "CV-exempel undersköterska och vårdbiträde",
    svar: "Lyft personcentrerad omvårdnad, dokumentationssystem och eventuell delegering högst upp, och balansera den tekniska kompetensen med empati och samarbete.",
    nyckelord: "Omvårdnad, personlig hygien, ADL-stöd, dokumentation (Cosmic, Procapita, Lifecare), medicindelegering, provtagning, såromläggning, förflyttningsteknik, bemötande, anhörigkontakt, hygienrutiner, HLR",
    profilRubrik: "undersköterska",
    profil: "Engagerad och empatisk undersköterska med [antal] års erfarenhet inom [typ av vård, t.ex. äldreomsorg, hemsjukvård]. Van vid att arbeta personcentrerat med fokus på den enskildes behov och integritet. Goda kunskaper i [dokumentationssystem] och erfarenhet av [specifik uppgift, t.ex. medicindelegering]. Söker nu en tjänst på [arbetsplats] där jag kan bidra med ett lugnt och tryggt bemötande.",
    prestationer: [
      "Ansvarade för daglig omvårdnad och personlig hygien för [antal] boende, med individanpassade insatser enligt genomförandeplan.",
      "Dokumenterade löpande i [systemnamn] och rapporterade avvikelser till sjuksköterska.",
      "Utförde [medicinteknisk uppgift, t.ex. blodsockerkontroller] enligt delegering.",
      "Bidrog till ett gott teamarbete genom tydlig kommunikation och flexibilitet vid schemaläggning."
    ],
    lankar: [
      {
        namn: "undersköterska",
        slug: "underskoterska"
      }
    ]
  },
  {
    kategori: "service",
    rubrik: "CV-exempel butik och butikssäljare",
    svar: "Sätt kundbemötande, försäljningsresultat och kassaerfarenhet i fokus, och visa med en siffra att du levererar mot säljmål.",
    nyckelord: "Kundbemötande, försäljningsteknik, merförsäljning, kassasystem, varuplock, lagerhantering, exponering, visual merchandising, problemlösning, teamarbete, flexibilitet, stresstålighet",
    profilRubrik: "butikssäljare",
    profil: "Serviceinriktad och driven butikssäljare med [antal] års erfarenhet inom [typ av butik, t.ex. mode, elektronik]. Skapar positiva kundupplevelser och överträffar gärna försäljningsmål. Van vid kassaarbete i [kassasystem], varuexponering och att arbeta i team. Söker nu en roll på [butik] där jag kan utveckla min försäljningskompetens vidare.",
    prestationer: [
      "Ansvarade för aktiv försäljning och rådgivning, vilket överträffade individuella säljmål med i snitt 10 % per månad.",
      "Hanterade kassaavslut och daglig rapportering med hög noggrannhet.",
      "Skapade säljande exponeringar enligt kampanjplaner och skötte varupåfyllnad.",
      "Samarbetade effektivt under intensiva perioder som reor och julhandel."
    ],
    lankar: [
      {
        namn: "butikssäljare",
        slug: "butikssaljare"
      }
    ]
  },
  {
    kategori: "logistik",
    rubrik: "CV-exempel lager och lagerarbetare",
    svar: "Visa effektivitet och noggrannhet med konkreta tal, ange dina truckbehörigheter exakt och nämn lagersystemet du arbetat i.",
    nyckelord: "Plock och pack, truckkort (ange behörighet, t.ex. A1-A4, B1-B6), in- och utleverans, lagerhanteringssystem (WMS), inventering, godsmottagning, lastning, lossning, säkerhetstänk, tempo, teamarbete",
    profilRubrik: "lagerarbetare",
    profil: "Effektiv och noggrann lagerarbetare med [antal] års erfarenhet av [typ av lagerarbete, t.ex. plock, pack, truckkörning]. Innehar truckkort [behörighet] och är van vid högt tempo med fokus på både kvalitet och säkerhet. Erfarenhet av [lagersystem]. Söker en stabil roll hos [företag] där jag bidrar med effektivitet och ordningssinne.",
    prestationer: [
      "Utförde dagligt plock och pack enligt plocklistor med hög precision (under 0,5 % felfrekvens).",
      "Körde [trucktyp, t.ex. motviktstruck och skjutstativtruck] för lastning, lossning och interntransport.",
      "Registrerade in- och utleveranser i lagerhanteringssystemet [systemnamn].",
      "Deltog i regelbunden inventering och upprätthöll god ordning och säkerhet på lagret."
    ],
    lankar: [
      {
        namn: "lagerarbetare",
        slug: "lagerarbetare"
      }
    ]
  },
  {
    kategori: "offentlig-sektor",
    rubrik: "CV-exempel administratör och kontor",
    svar: "Betona struktur, service och systemvana, och konkretisera bredden med antal chefer eller team du stöttat.",
    nyckelord: "Administration, dokumenthantering, kalenderhantering, mötesbokning, resebokning, fakturahantering, kundkontakt, Office-paketet, ärendehanteringssystem, arkivering, organisationsförmåga, serviceinriktad",
    profilRubrik: "administratör",
    profil: "Strukturerad och serviceinriktad administratör med [antal] års erfarenhet av att stötta chefer och team med varierande administrativa uppgifter. Mycket goda kunskaper i Office-paketet och van vid [specifikt system, t.ex. fakturor, ärenden]. Trivs med att skapa ordning och underlätta för andra. Söker en roll som [jobbtitel] hos [företag] där jag kan använda min organisationsförmåga.",
    prestationer: [
      "Ansvarade för kalenderhantering och mötesbokningar för [antal] chefer.",
      "Hanterade in- och utgående post, e-postkorrespondens och telefonsamtal.",
      "Skötte fakturahantering och kontering i [systemnamn].",
      "Utvecklade rutiner för dokumenthantering och arkivering."
    ],
    lankar: [
      {
        namn: "administratör",
        slug: "administrator"
      }
    ]
  },
  {
    kategori: "utbildning",
    rubrik: "CV-exempel lärare",
    svar: "Lyft legitimation, behörighet och årskurser direkt, och visa pedagogisk effekt med ett konkret resultat på elevernas måluppfyllelse.",
    nyckelord: "Undervisning (ange ämnen och årskurser), lektionsplanering, differentierad undervisning, bedömning, betygssättning, IKT, klassrumsledning, elevkontakt, vårdnadshavarkontakt, utvecklingssamtal, Lgr22, Gy11",
    profilRubrik: "grundskollärare",
    profil: "Legitimerad och engagerad grundskollärare med [antal] års erfarenhet av undervisning i [årskurser] och behörighet i [ämnen]. Skapar en trygg och stimulerande lärmiljö där varje elev får möjlighet att utvecklas. Van vid att arbeta enligt Lgr22 och använda [digital plattform, t.ex. Google Classroom] som pedagogiskt verktyg. Söker en tjänst på [skola] för att bidra till er vision om [något ur skolans profil].",
    prestationer: [
      "Planerade, genomförde och utvärderade undervisning i [ämnen] för [antal] elever i årskurs [årskurs].",
      "Använde differentierade metoder för att möta elevers olika behov, vilket ökade måluppfyllelsen i [ämne].",
      "Ansvarade för bedömning och betygssättning enligt gällande styrdokument.",
      "Höll god kontakt med elever och vårdnadshavare genom utvecklingssamtal."
    ],
    lankar: [
      {
        namn: "lärare",
        slug: "larare"
      }
    ]
  },
  {
    kategori: "ekonomi",
    rubrik: "CV-exempel ekonom och redovisningsekonom",
    svar: "Sätt redovisningsflödet, bokslut och affärssystem i centrum, och visa att du höjt kvalitet eller kortat handläggningstid.",
    nyckelord: "Redovisning, bokföring, bokslut, momsredovisning, kund- och leverantörsreskontra, budgetering, prognoser, analys, rapportering, Excel (avancerad), affärssystem (SAP, Visma, Fortnox), K3, IFRS, intern kontroll",
    profilRubrik: "redovisningsekonom",
    profil: "Noggrann och analytisk redovisningsekonom med [antal] års erfarenhet av [område, t.ex. löpande redovisning, bokslut]. Goda kunskaper i [affärssystem] och avancerad användare av Excel. Van vid att självständigt hantera hela redovisningsflödet med hög kvalitet och regelefterlevnad. Söker en utvecklande roll inom [bransch] hos [företag].",
    prestationer: [
      "Ansvarade för löpande bokföring, avstämningar samt kund- och leverantörsreskontra.",
      "Upprättade månads- och årsbokslut enligt [regelverk, t.ex. K3].",
      "Hanterade moms- och skattedeklarationer.",
      "Förbättrade rutinen för [område, t.ex. fakturahantering], vilket kortade handläggningstiden med [X %]."
    ],
    lankar: [
      {
        namn: "ekonom",
        slug: "ekonom"
      }
    ]
  },
  {
    kategori: "industri",
    rubrik: "CV-exempel ingenjör",
    svar: "Anpassa innehållet hårt efter inriktning och lyft de specifika verktygen, CAD-programmen och resultaten dina projekt gav.",
    nyckelord: "CAD (ange program), programmeringsspråk, simulering, beräkning, projektledning, produktutveckling, testning, kvalitetssäkring, Lean, Six Sigma, teknisk dokumentation, branschstandarder, analytisk förmåga",
    profilRubrik: "maskiningenjör",
    profil: "Resultatorienterad och analytisk maskiningenjör (civilingenjör) med [antal] års erfarenhet inom [område, t.ex. produktutveckling, konstruktion]. Expertis inom [teknikområde] och avancerad användare av [CAD-program] och [simuleringsverktyg]. Van vid tvärfunktionella projekt från koncept till färdig produkt. Söker en roll hos [företag] där jag kan driva innovation inom [område].",
    prestationer: [
      "Konstruerade [produkt eller komponent] i [CAD-program], vilket gav [resultat, t.ex. 15 % lägre produktionskostnad].",
      "Genomförde hållfasthetsberäkningar och simuleringar i [simuleringsverktyg] för att verifiera design.",
      "Ansvarade för teknisk kravställning och dokumentation i tvärfunktionella projekt.",
      "Implementerade förbättringar i designprocessen som ökade effektiviteten."
    ],
    lankar: [
      {
        namn: "ingenjör",
        slug: "ingenjor"
      }
    ]
  },
  {
    kategori: "offentlig-sektor",
    rubrik: "CV-exempel chef och ledare",
    svar: "Kvantifiera ditt ledarskap med teamstorlek, budget- och resultatansvar, och visa minst ett mätbart utfall du drev fram.",
    nyckelord: "Ledarskap, personalansvar, budgetansvar, resultatansvar, strategisk planering, verksamhetsutveckling, förändringsledning, coachning, målstyrning, rekrytering, teamutveckling, förhandling, beslutsfattande",
    profilRubrik: "teamledare och chef",
    profil: "Engagerad och resultatdriven ledare med [antal] års erfarenhet av att bygga och utveckla högpresterande team inom [bransch eller funktion]. Dokumenterad förmåga att överträffa mål genom tydligt ledarskap, coachning och fokus på [strategiskt område, t.ex. kundnöjdhet, effektivitet]. Erfarenhet av [t.ex. budgetansvar, förändringsledning]. Söker en roll som [chefstitel] på [företag].",
    prestationer: [
      "Ledde och coachade ett team på [antal] medarbetare med fullt personal- och budgetansvar.",
      "Överträffade uppsatta mål med [X %] under [period] genom [strategi eller förändring].",
      "Ansvarade för rekrytering, introduktion och kompetensutveckling i teamet.",
      "Drev ett förändringsprojekt som resulterade i [mätbart utfall]."
    ],
    lankar: [
      {
        namn: "chef",
        slug: "chef"
      },
      {
        namn: "enhetschef",
        slug: "enhetschef"
      }
    ]
  }
]

export function branschRad(kategori: string): BranschRad[] {
  return CV_BRANSCHRAD.filter((r) => r.kategori === kategori)
}
