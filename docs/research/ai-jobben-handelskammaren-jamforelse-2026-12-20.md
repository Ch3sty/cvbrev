# Handelskammarens AI-rapport mot vår AI-data, 2026-12-20

Uppdrag från ägaren 2026-12-20: "Den kan även jämföras med våra artiklar så att inte vi visar data som är helt off."

## Källan

- **Nyhet:** "Ny rapport: en halv miljon jobb i Stockholm kan förändras av AI", Stockholms Handelskammare, 9 december 2026.
  https://stockholmshandelskammare.se/nyheter/ny-rapport-en-halv-miljon-jobb-i-stockholm-kan-forandras-av-ai/
- **Rapport:** *Vår intelligenta huvudstad*, rapportsida daterad 8 december 2026. Ingen PDF, rapporten ligger som webbsida.
  https://stockholmshandelskammare.se/rapporter/var-intelligenta-huvudstad/
- **Författare:** inga namngivna. Kontaktperson är chefekonom Joakim Wirén.
- **Exponeringsmått:** DAIOE (Dynamic AI Occupational Exposure), AI-Econ Lab vid Örebro universitet, version 1.1.0,
  Vintage-2025, percentilrankingen `pctl_rank_g2gen` (generativ AI), doi 10.5281/zenodo.22551410. Bygger på
  Felten, Raj och Seamans (2021), alltså ett förmågebaserat mått: hur väl AI:s förmågor överlappar de förmågor yrket
  kräver. IMF:s komplementaritet (Pizzinelli m.fl. 2023) prövades men användes inte. ILO och Eloundou/OpenAI nämns inte.
  Samma indexfamilj som Lodefalk m.fl. (Örebrostudien) och LO använder.
- **Yrkesdata:** SCB:s yrkesregister, SSYK 2012 fyrsiffrigt, anställda efter arbetsställets län (dagbefolkning), år 2024.
  423 yrken matchade; sju saknar ranking (militärer, politiker, pastorer, skorstensfejare, okänt), under 1 % av de anställda.
- **Geografi:** Stockholms län mot "riket exklusive Stockholms län", plus länssnitt.
- **"Kan förändras":** att yrket ligger i den mest exponerade fjärdedelen av yrkena (percentil 75 till 100). Ingen
  absolut tröskel; det är en rangordning där varje yrke räknas en gång. Rapporten skriver själv att det "inte går att
  utifrån exponeringen avgöra hur många jobb som kommer att försvinna eller uppstå".
- **Huvudtal:** Stockholm 39 % av de anställda i högsta kvartilen (drygt 500 000), resten av landet 25 %. Högsta
  tiondelen 19 % mot 10 %. Anställningsviktat snitt: Stockholm 59, riket 52, Kalmar lägst 44. Företagens AI-användning
  (SCB 2026, minst tio anställda): Stockholm 57 %, riket 49 %.

## Vår data

`public/ai-jobben/yrken.json` (byggd 2026-12-10): 429 SSYK-yrken, SCB TAB4428 år 2024 summerat över län, ILO Working
Paper 140 (2025) översatt från ISCO-08 med SCB:s nyckel. ILO ger en andel av uppgifterna (0 till 1) och en absolut
gradient. Vi kallar ett yrke högt exponerat om alla dess ISCO-koder ligger i gradient 2 till 4.

För jämförelsen har vi gjort om ILO-värdet till en percentil på samma sätt som Handelskammaren (mittpunkten av spannet
för yrken med flera ISCO-koder, rangordnat över de 423 yrkena med värde, varje yrke en gång) och hämtat Stockholms
läns anställda 2024 ur Jobbkartans länsdata (`public/jobbkartan/data/yrke/*.json`). Skript i scratchpad, inte i repot;
beräkningen går att göra om på några rader.

Antalet anställda är samma SCB-tal: mjukvaruutvecklare i Stockholm 50 329 hos oss mot 50 330 hos dem, lednings- och
organisationsutvecklare 23 132 mot 23 130, grundskollärare 26 514 mot 26 510.

## Aggregaten

| Mått | Handelskammaren (DAIOE) | Vi (ILO som percentil) | Överensstämmer |
|---|---|---|---|
| Andel anställda i högsta kvartilen, Stockholms län | 39 % | 41,2 % | ja |
| Samma, resten av landet | 25 % | 26,1 % | ja |
| Högsta tiondelen, Stockholm / resten | 19 % / 10 % | 20,1 % / 10,9 % | ja |
| Lägsta kvartilen, Stockholm / resten | 15 % / 23 % | 17,9 % / 23,3 % | ja |
| Anställningsviktat snitt, Stockholm | 59 | 58,5 | ja |
| Anställningsviktat snitt, riket | 52 (inkl. Stockholm) | 51,1 (inkl.) / 48,5 (exkl.) | ja |
| Andel anställda i "högt exponerade" yrken, riket | ingen sådan klass | 20,8 % (76 yrken, gradient 2 till 4) | ej jämförbart |

Vår egen klass "högt exponerad" (20,8 % av de anställda i riket, 30,7 % i Stockholm, 17,5 % i resten) är snävare än
Handelskammarens kvartil, eftersom den bygger på ILO:s absoluta gradient och inte på en rangordning. Det är en tröskel-
skillnad, inget fel.

## Yrkena rapporten pekar ut

Percentil 0 till 100, högst = mest exponerad. "Vår klass" är exponeringsklassen i sakra-yrken-ai-tabellen.

| Yrke (SSYK) | Handelskammaren | Vår percentil (ILO-värde, klass) | Överens | Trolig förklaring |
|---|---|---|---|---|
| Mjukvaru- och systemutvecklare (2512) | 99 | 95 (0,49–0,60, hög) | ja | |
| Statistiker (2122) | 100 | 96 (0,56, hög) | ja | |
| Matematiker och aktuarier (2121) | 99 | 96 (0,56, hög) | ja | |
| Nationalekonomer och makroanalytiker (2415) | 99 | 95 (0,55, hög) | ja | |
| Traders och fondförvaltare (2414) | 98 | 97 (0,57, hög) | ja | |
| Finansanalytiker och investeringsrådgivare (2413) | 93 | 98 (0,57–0,62, hög) | ja | |
| Mäklare inom finans (3311) | 91 | 98 (0,57–0,63, hög) | ja | |
| Lednings- och organisationsutvecklare (2421) | 98 | 86 (0,46, hög) | ja | |
| Planerare och utredare (2422) | 94 | 83 (0,42–0,46, blandad) | delvis | ILO spannar över gradient 1 till 3 beroende på ISCO-kod |
| Chefer bank, finans, försäkring nivå 1 (1611) | 66 | 87 (0,47, hög) | delvis | ILO räknar chefsuppgifter som mer textnära än förmågemåttet |
| Företagssäljare (3322) | 72 | 91 (0,49–0,51, hög) | delvis | ILO ser säljadministration och offerter; Felten väger in social förmåga |
| Affärs- och företagsjurister (2614) | 82 | 70 (0,37, låg, gradient 1) | delvis | Rangen är nära, men ILO:s absoluta värde ligger under vår gräns för hög |
| Regissörer och producenter (2654) | 77 | 70 (0,37, låg) | delvis | Samma som jurister: hög rang, låg absolut nivå |
| Grundskollärare (2341) | 78 | 43 (0,26, låg) | nej | Förmågemått (Felten) ger lärare högt för språk- och resonemangsförmågor; ILO bedömer uppgifterna i klassrummet som svåra för AI |
| Barnskötare (5311) | 46 | 24 (0,19, låg) | delvis | Samma mönster som lärare, mindre utslag |
| Butikssäljare, fackhandel (5223) | 45 | 43 (0,14–0,38, låg) | ja | |
| Butikssäljare, dagligvaror (5222) | 43 | 74 (0,38, låg, gradient 2) | nej | ILO ger kassa- och beställningsuppgifter höga värden; rangen blir hög trots låg absolut nivå |
| Kabinpersonal (5111) | 29 | 31 (0,22, låg) | ja | |
| Städare (9111) | 13 | 5 (0,12–0,14, låg) | ja | |
| Restaurang- och köksbiträden (9412) | 6 | 5 (0,13, låg) | ja | |

Rangkorrelation (Spearman) över de 20 yrkena: 0,77.

## Bedömning

**(a) Faktiska fel hos oss:** inga. Antalen anställda är samma SCB-tal, och ingen siffra i de fem artiklarna motsägs av
rapporten. Rapporten säger, liksom vi, att exponering inte är jobbförlust.

**(b) Skillnader som beror på mått och som bör förklaras:**
1. Lärare och jurister (och i mindre grad barnskötare, regissörer) ligger klart högre i DAIOE än i ILO. Läsare som sett
   Handelskammarens siffror och sedan ser "låg" för grundskollärare i vår tabell kan tro att något är fel. Förklarat nu i
   sakra-yrken-ai.
2. Vår klass "högt exponerad" är en absolut tröskel (ILO-gradient), Handelskammarens "mest exponerade fjärdedel" en
   relativ. Därför 21 % mot cirka 28 % för riket. Förklarat nu i ai-och-jobben-forskningen, avsnitt 5.
3. kommer-ai-ta-mitt-jobb säger att "jurister och domare är högt exponerade" med IMF:s mått (Feltenbaserat), medan vår
   tabell ger affärsjurister låg exponering. Inget sakfel, båda stämmer för sitt mått, men det är samma motsättning som
   punkt 1. Inte ändrat; se förslag.
4. Rapporten gäller Stockholms län, vår data riket. Med Stockholmsdelen uträknad ur Jobbkartans länsdata stämmer
   andelarna på 1 till 2 procentenheter.

**(c) Överensstämmelse:** andelarna per kvartil och tiondel, det viktade snittet och toppen (utvecklare, statistiker,
finans, nationalekonomer) och botten (städ, restaurang). Att två index med olika metod ger nästan samma andelar talar
för att vår ILO-översättning håller.

## Ändrat i artiklarna (2026-12-20)

- `content/artiklar/ai-och-jobben-forskningen.mdx`, avsnitt 5 "Är 10 eller 58 procent av Sverige exponerat?": två
  meningar om Handelskammarens 39/25 % och våra 41/26 %, och en förklaring av rangordning mot andel uppgifter.
- `content/artiklar/sakra-yrken-ai.mdx`, avsnittet "Vad betyder det att ett yrke är exponerat för AI?": ett stycke om
  DAIOE, att lärare och jurister hamnar högre där, och att toppen är densamma.
- Rubriker, title, description och källtabell orörda. Handelskammaren ligger inte i källtabellen, så "36 källor" stämmer
  fortfarande; rapporten nämns i löptext som jämförelse.
- `updated` var redan "2026-12-20" i båda.

## Förslag som kräver ägarens beslut

1. **Visa percentil bredvid ILO-värdet i tabellen** (sakra-yrken-ai och Jobbkartan). Då kan läsaren jämföra rakt mot
   Handelskammaren, LO och Örebro, som alla använder rangordning. Kräver ändring i `yrken.json`/byggskriptet och metoden.
2. **Lägga till DAIOE som andra kolumn** i datasetet (CC-licens på Zenodo ska kontrolleras). Ger ett andra mått per yrke
   och gör lärarfallet synligt i stället för förklarat. Större ändring, påverkar METOD.md.
3. **En mening i kommer-ai-ta-mitt-jobb** om att jurister är högt exponerade i IMF:s och Feltens mått men lågt i ILO:s.
4. **Länsfilter** i tabellen: Stockholmsandelen går redan att räkna ur Jobbkartans data, och rapporten visar att
   Stockholm-vinkeln får press.

## Beslut om förslagen (SEO-agenten, 2026-12-20, på ägarens mandat)

1. **Meningen i kommer-ai-ta-mitt-jobb: ja.** Ett stycke efter IMF-exemplet förklarar att IMF:s mått är
   förmågebaserat och att ILO ger affärsjurister 0,37, och länkar till tabellen. Inget togs bort.
2. **DAIOE som kolumn: ja.** Licensen är CC BY 4.0 för datan (LICENSE-DATA i Zenodo-arkivet, kod MIT),
   och datan finns öppet per SSYK 2012. Kolumnen visar `pctl_rank_g2gen` för 2025, samma tal som
   Handelskammaren. Rader där percentilerna skiljer 30 enheter eller mer (43 yrken) markeras. Två nya
   sorteringar: högst enligt DAIOE, störst skillnad.
3. **ILO som percentil: ja, ihop med 2.** Utan den går DAIOE-kolumnen inte att jämföra med ILO.
   Receptet står i METOD.md. Klassen hög/låg/blandad och fälten är oförändrade.
4. **Länsfilter: nej.** Exponeringen är densamma i alla län; filtret skulle bara byta antalet
   anställda. Sökvolymen på länsvinkeln är försumbar, och Stockholmssiffrorna står redan i löptext i
   ai-och-jobben-forskningen. Jobbkartan är rätt ställe för län. Kan prövas igen om serien klarar
   stoppregeln (cirka 10 mars 2027).

Rangkorrelationen ILO mot DAIOE över alla 420 yrken med båda är 0,82 (0,77 över de 20 yrkena ovan).
