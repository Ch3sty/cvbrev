# Faktakontroll av B:s skisser b1 till b8 (2026-12-28)

Kontrollerat med WebFetch och WebSearch den 28 december 2026. Skisserna i docs/design/skiss-omtag-tester-v3-2026-12-28/ är uppdaterade. De länkar nu a-stil.css och använder A:s gråa ruta och klasserna .gul och .rod. B:s egna klasser för uppgiftskort och resultat, som saknas i a-stil.css, ligger i ett kort inbäddat stilblock. Inget är ändrat på sajten.

## Verifierat och inskrivet med källa

| Sida | Påstående | Källa |
|---|---|---|
| b1 | Raven gav ut progressiva matriser 1938 | Lancaster University, Psychology glossary: https://www.lancaster.ac.uk/fas/psych/glossary/raven-s_progressive_matrices/ |
| b1 | SPM och SPM Plus från 6 år och uppåt, säljs av Pearson. APM och CPM finns i Pearsons sortiment | Pearson: https://www.pearsonassessments.com/store/usassessments/en/p/raven-s-standard-progressive-matrices-spm-and-raven-s-standard-progressive-matrices-plus/100000504 |
| b3 | Uttal m.fl., metaanalys av 217 studier: träning ger effekt som består och förs över | Psychological Bulletin 139(2), https://pubmed.ncbi.nlm.nih.gov/22663761/ ; Temple University via EurekAlert 25 juli 2012, https://www.eurekalert.org/news-releases/564016 |
| b3 | Shepard och Metzler 1971: svarstiden växer linjärt med vinkeln | Science 171, s. 701 till 703, https://www.science.org/doi/10.1126/science.171.3972.701 |
| b3 | Vårdkälla för rumsuppfattning och nedsatt förmåga: "hjälper oss med rumsuppfattningen", svårigheter att hitta i nya miljöer och att orientera kroppen | Regionernas kunskapsstöd, Bilaga A Kognitiva förmågor (reviderad 2023-04-18): https://vardpersonal.1177.se/globalassets/nkk/nationell/media/dokument/kunskapsstod/vardforlopp/bilagor-vardforlopp/bilaga-a---kognitiva-formagor.pdf |
| b6 | 78 % av kvinnorna och 82 % av männen klarade begåvningstestet (UNIQ) 2020 till 2024 | Riksrevisionen RiR 2025:13, avsnitt 3.4, tabell 3, s. 33: https://data.riksdagen.se/dokument/HDB513.html |
| b6 | Niogradig skala. Krav 3 för värnplikt, 4 för polisutbildningen och tullens aspirantutbildning, 6 för officersprogrammet. UNIQ 2.0 hade "drygt 20 år på nacken". I-prov 2025 togs fram av Försvarshögskolan med Plikt- och prövningsverket | Polistidningen april 2025: https://polistidningen.se/2025/04/nytt-intelligenstest-i-polisprovningen/ |
| b6 | Övningen består av "två frågor inom sex olika kategorier" | Plikt- och prövningsverket: https://www.pliktverket.se/gemensam/testa-i-provet |
| b6 | Ny normeringsgrupp samtidigt med det nya provet | Plikt- och prövningsverket: https://www.pliktverket.se/om-myndigheten/nytt-i-prov |
| b6 | Begåvningstest: spärr 12 månader, giltighet 24 månader | polisen.se: https://polisen.se/jobb-och-utbildning/bli-polis/antagningskrav/giltighets--och-sparrtider/ |
| b6 | Från 1 januari 2027 gäller ett godkänt prövningsresultat i 18 månader, och prövningar före dess behåller 24 | polisen.se: https://polisen.se/jobb-och-utbildning/bli-polis/nyheter-om-polisutbildningen/nya-antagningskrav-till-polisutbildningen/ |
| b6 | Det teoretiska testet är det första momentet i prövningen | polisen.se: https://polisen.se/jobb-och-utbildning/bli-polis/provning-och-tester/sa-gar-provningen-till/ |

## Struket eller omskrivet

| Sida | Påstående | Varför |
|---|---|---|
| b1 | Målgrupperna för APM ("hög förmåga") och CPM ("barn och äldre") | Står inte på någon primärkälla vi kunnat läsa |
| b3 | Psykologilexikonet på psykologi.se som källa för definitionen | Sekundärkälla. Definitionen stöds nu av regionernas kunskapsstöd |
| b6 | "Cirka 70 minuter" (svar först, faktatabellen och FAQ) | Står varken hos Plikt- och prövningsverket eller i Polistidningen. Har bara taktisk.se som källa. I stället står att myndigheten inte anger någon provtid |
| b6 | Från tio deltester till sex (Nyheter24), teknisk förståelse borttagen (uppsats vid Örebro universitet), adaptivt eller linjärt (taktisk.se, Kvalitetsmagasinet) | Ingen primärkälla hittades. Avsnittet om UNIQ bygger nu bara på Polistidningen och Plikt- och prövningsverket |
| b6 | Datumet "14 december 2026" för Polisens meddelande | Det kunde inte bekräftas. Länken till polisen.se:s sida om nya antagningskrav ersätter det |

## Kvar som rött

- **b6, deltestens namn och ordning** (synonymer, pappersvikning, talserier, motsatsord, tärningar, pappersvikning med klipp). Plikt- och prövningsverket bekräftar sex kategorier, men namnen laddas med skript i övningen och gick inte att läsa automatiskt. Ägaren eller testansvarig läser av dem i övningen. Den gamla källan är Försvarshögskolans manual som taktisk.se refererar.
- **b1, testansvarig:** ligger provets uppgifter ur grundpoolen och de tre lösta matriserna (matrislogik-u1 till u3) utanför de rättade bankerna?
- **b2, b4 och b5:** inga fält med "C kontrollerar" kvar. Se tillägget nedan.

## Tillägg: C:s faktakontroll införd (28 dec)

Alla fält som var märkta "C kontrollerar" är ersatta med C:s belagda värden ur docs/rapporter/omtag-v3-c-faktakontroll-2026-12-28.md, med källa och URL:
- **SHL.** Verify deduktivt: 20 minuter, högst 18 frågor, flerval och adaptivt. Verify Interactive induktivt: 18 minuter, högst 15 frågor. Verify Interactive numeriskt: högst 10 frågor på 18 minuter. Verify verbalt: högst 30 frågor på 19 minuter, sant, falskt eller kan inte avgöra. Källa: SHL:s faktablad.
- **Aon.** scales numerical: 37 uppgifter på 12 minuter. scales verbal: 49 uppgifter på 12 minuter. switchChallenge och gapChallenge är deduktiva moduler, scales ix, clx och cls induktiva. Källa: Aon, Prepare for your online assessment.
- **Talogy.** Logiks Intermediate och Advanced, med frågor och tider för den numeriska och den verbala delen. Källa: Talogys övningssidor.

Struket i linje med C, eller för att C inte kunde belägga påståendet:
- scales lst (b2), eftersom namnet inte finns i Aons material.
- Citatet om Verify G+ och att G+ blandar deduktivt, induktivt och numeriskt (b2).
- "Sant, falskt eller kan inte avgöras" och "kortare version 6 minuter" för scales numerical (b4).

## b8, Visa lösning

Alla tjugo uppgifter och de åtta exemplen har redan "Visa lösning" i dag (21 knappar i MDX-filen, mätt). Ingen ändring behövs och brödtexten rörs inte. Skissens anteckning är rättad.
