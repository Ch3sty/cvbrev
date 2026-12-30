# Plan: omtaget av testklustret, version 3 (2026-12-28)

**Version 3, godkänd av A, B och C 2026-12-28 och beslutad av ägaren 2026-12-28. Ersätter version 2 (docs/plan-omtag-tester-2026-12-28.md).** Skriven av C efter varv v3 med underlagen omtag-v3-c-sokordskarta-2026-12-28.md (C), omtag-v3-a-struktur-2026-12-28.md (A) och omtag-v3-b-innehall-2026-12-28.md (B) i docs/rapporter/. Ny sedan v2: Google Ads sökordsplanerare för Sverige, 1 dec 2025 till 30 nov 2026, i docs/rapporter/data/keyword-planner-2026-12/sokordskarta.csv.

Inget är ändrat på sajten. Inget går live före ägarens ja (avsnitt 9).

Märkning: **mätt** (planeraren, Search Console, koden eller databasen), **Google** (Googles dokumentation), **etablerat** (bred samsyn), **bedömning** (vårt omdöme). Volymer är svenska sökningar per månad efter att nära varianter rensats (C).

---

## 1. Ägarens prioritering

Ägarens ord i sak, 28 dec:

- **Prio 1:** använd sökdatan tillsammans med den tidigare analysen och gör de **befintliga** sidorna så bra som möjligt. Målet är att ta tillbaka rankingen. Sekundärt ska sidorna sälja och konvertera, eftersom rankingen finns för att vi ska kunna sälja. Sidorna får alltså inte frångå konverteringen helt.
- **Prio 2:** nya sidor, om datan visar att det finns skäl.
- **Prio 3:** nya tester med sidor till dem, om datan visar att det finns skäl.
- Version 2 görs om där volymdatan säger något annat. Ägaren ifrågasatte särskilt de hårda kortningarna och sammanslagningarna. De är prövade mot datan i avsnitt 3 och 4.

---

## 2. Sammanfattning

1. **Inga sidor ersätts av ett fåtal korta sidor.** Alla befintliga testsidor finns kvar på sina adresser utom sex satelliter som slås ihop med sin ägare (avsnitt 4). Det blir 29 testartiklar och två verktygssidor, som i v2.
2. **Ordtaken från v2 är borta.** Varje sida har i stället en täckningslista och ett spann för löptext. Uppgifter, lösningar och tabeller räknas inte. Varje H2 ska bära ett undertema med volym, en faktafråga om testet eller egen data. Annars stryks avsnittet, oavsett längd (A och B; Google: det finns inget rekommenderat antal ord).
3. **Mycket av det som saknas i sökningarna finns redan som text** (syllogismer, Ravens matriser, mönstring, polisens prövning, femfaktormodellen). Det som saknas är ordet i titel, H1 eller H2, eller avsnittet ligger för långt ned. Åtgärden där är rubriker och ordning, inte mer text (B, mätt i koden).
4. **Nytt i prio 1:** /verktyg/personlighetstest får "Big Five" i titel och H1 (ägarbeslut 4, ja). Där har vi noll visningar på big five test (480), femfaktormodellen (480) och big five personlighetstest (260), fast sidan är ett Big Five-test (mätt).
5. **Säsongen styr tidsplanen.** Januari ligger 33 % över december, januari till mars är 32 % av året och toppen är i mars (mätt). Försteget går 13 jan och släppet 19 jan.
6. **shl-test går live med resten i släppet 19 jan** (ägarbeslut 6). Volymen är liten, 360 svenska sökningar i månaden (mätt), men ämnet hör till klustret. B:s krav på egna uppgifter per Verify-del gäller (5.14).
7. **IQ och Mensa** (cirka 50 000 i månaden) är prio 3. Vi kan inte ge ett ärligt IQ-tal utan normgrupp.

---

## 3. Gemensamma regler (från v2 om inget annat anges)

### 3.1 Sidans form
- **Ordning på mallsidorna:**
  1. H1.
  2. Svar först, 40 till 70 ord utan rubrik.
  3. Faktatabell med källa per rad.
  4. Provet som första eller andra H2.
  5. Underteman i fallande volym.
  6. Vanliga frågor, källor och avslutande uppmaning.

  Undantag anges per sida.
- **Provet och de fasta exemplen står i serverns HTML.** Exemplens lösningar ligger bakom "Visa lösning" (Google: innehåll i hopfällda element indexeras). Provrutan visar aldrig facit, eftersom provets uppgift 1 dras ur den rättade banken (testansvarig).
- **Egen data visas i figur** med en hel mening under som går att citera fristående. Varje block står på en sida.
- **Allmänna råd står en gång på sajten**, på logiska-tester. På leverantörssidorna stryks veckoplaner, tidsstrategi i flera avsnitt, "om det gick dåligt", "vanliga misstag" och länklistor (B).
- **Rubriker är sakfrågor eller påståenden.** Inga sökordsrubriker som "Öva gratis hos oss".
- **Avsändare:** Redaktionen på jobbcoach.ai. `updated` ändras bara på sidor vars innehåll ändras.
- **Mallen styrs av frontmatter** med `mall: omtag` eller `mall: omtag-ram`, aldrig av `testtyp`. Kontrollsidorna får aldrig fältet. SEO-diffen körs mot alla artiklar, med Fel 0 och dokumenterade undantag.
- **Schema:** BlogPosting, BreadcrumbList och FAQPage behålls. Inga nya schematyper i släppet (A; Google: strukturerad data är ingen direkt rankingfaktor).

### 3.2 Konvertering (A och B)
- **Provet är både ranking och konvertering.** Det matchar intentionen "öva gratis" och är första steget mot konto.
- **Högst två uppmaningar per sida:**
  - **Uppmaning 1** står i provets resultat. På leverantörssidorna (Matrigma, Alva, Aon) är den "Spara resultatet och lägg in ditt provdatum". Det bygger på test_planer, där 43 av 89 planer gäller Matrigma (mätt). På nav- och typsidorna är den nivåkoll eller hela simuleringen med gratiskonto. **B vann** mot A:s enhetliga formulering på leverantörssidorna, eftersom provdatum är nästa handling för den som har en inbjudan.
  - **Uppmaning 2** står efter sista sakavsnittet: Premium eller Träningspaketet, med pris och kampanjmärkning enligt reglerna.
- **Inget pris, ingen Premium-rad och inget säljkort före första H2.** Premium nämns inte i löptext som svarar på en sakfråga (B).
- Menyns Premium-kort och StickyMobileCTA lämnas.

### 3.3 Dataregeln
- **Trösklar:** en fördelning visas från 80 prov eller planer (ägarbeslut 2026-12-28, sänkt från 100 eftersom funktionerna är nya) och ett snitt med n från 30. Under 30 visas ingenting.
- **n anges i den enhet datan har:**
  - Gratisproven (prov_utfall) sparar inget konto och ingen IP. Där anges n alltid i **prov, inte personer**, och metodraden säger "samma person kan ha gjort provet flera gånger" (B, mätt i tabellens kolumner).
  - Inloggade data anges i test och personer.
- **Femregeln** (inget block om hälften av testen kommer från fem personer eller färre) går bara att pröva på inloggade data.
- **Allt gäller våra uppgifter.** Vi skriver aldrig "Matrigma-resultat" eller annan leverantörsdata.
- **Metodraden** säger alltid att det är självvalda jobbsökande och inget normurval.

### 3.4 Ankarregeln (A, uppdaterad med kartan)

Exakt huvudord som ankartext används bara mot ägaren (bedömning, mekanism: ankartext anger målsidans ämne). Nytt mot v2 är märkt med *.

| Ankare | Ägare |
|---|---|
| logiktest, logiska tester, logiskt tänkande*, problemlösningstest* | logiska-tester |
| rekryteringstester, begåvningstest*, kognitiva tester* | /verktyg/rekryteringstester |
| matrigma, matrigma test, Adaptive Matrigma*, Assessio test* | matrigma-test |
| MAP-test | map-test-personlighetstest |
| Alva Labs logiktest / Alvas personlighetstest | alva-labs-logiktest / alva-labs-personlighetstest |
| Aon-testet, cut-e, ADEPT-15* | aon-cut-e-test |
| Cubiks, Logiks, Talogy | cubiks-logiks-test |
| I-provet, mönstringens test*, polisens begåvningstest* | i-prov |
| krav för att bli polis | krav-for-att-bli-polis (kontroll) |
| personlighetstest, personlighetstest gratis, Big Five-test*, femfaktormodellen* | /verktyg/personlighetstest |
| personlighetstest vid rekrytering | personlighetstest-jobb-guide |
| färgtest, DISC* | personlighet-farg (kontroll) |
| matristest*, Ravens matriser*, matrislogik | matrislogik-test-guide |
| syllogismer*, deduktiv slutledning, induktiv slutledning | deduktivt-induktivt-test |
| spatial förmåga | rotation-test-guide |
| talserier, talföljder* | talserier |
| ordförståelse, ordtest* | ordforstaelse-test |
| logiktest exempel | logiktest-exempel-med-losningar |
| stanine, C-skalan | stanine-testresultat (kontroll) |
| arbetspsykologiska tester, psykometriska test* | arbetspsykologiska-tester |
| SHL-test, SHL Verify* | shl-test (från släppet 19 jan) |

"matristest" flyttas från matrigma-test, och "problemlösningstest" ligger i dag på tre egna sidor (mätt, A).

---

## 4. Sammanslagningarna (301)

Alla sex behålls. Fyra av dem stöds direkt av mätt kannibalisering. Före 16 dec höll en enda sida "matrigma", "logiktest" och "assessio test gratis" på plats 5 till 8. Efter raset växlar Google mellan tre eller fyra egna sidor på samma ord (mätt, C och A).

**Villkor för alla sex (C, skärpt av A):**
- Den mottagande sidan har en H2 som bär den omdirigerade sidans huvudord.
- H2:n står i sidans övre halva och har ett stabilt id (mekanism: en 301 för över signaler, inte relevans).
- 301:an går direkt till slutadressen, utan kedjor.
- MDX-filen tas bort i samma commit.
- Sajtkartan, arkivet, filtren, de relaterade länkarna och länkar från andra artiklar uppdateras i samma steg.
- Sammanslagningar tappar ofta något i början (etablerat). Det är accepterat.

| 301 | Volym som följer med (mätt) | H2 på mottagaren | Steg |
|---|---|---|---|
| adaptive-matrigma → matrigma-test | cirka 1 030 | "Adaptive Matrigma: så fungerar testet på 12 minuter" | Försteg |
| matrigma-exempel-med-facit → matrigma-test | cirka 420 | "Tio Matrigma-exempel med facit" | Försteg |
| assessio-test → matrigma-test | cirka 1 250 (utan varumärket) | "Assessio test: Matrigma och MAP i samma inbjudan" | Försteg |
| logiktest-tips → logiska-tester | cirka 440 | "Logiskt tänkande: …" och "Inför logiktestet: …" | Försteg |
| logiktest-arbetsintervju → logiska-tester | cirka 230 plus GSC | "Logiktest vid rekrytering: …" | Försteg |
| aon-personlighetstest → aon-cut-e-test | cirka 240 (ADEPT-15) | "ADEPT-15: Aons personlighetstest" | Släppet |

**Kontrollsidornas länkar (A, mätt):** stanine-testresultat länkar till adaptive-matrigma och logiktest-tips, och alva-labs-personlighetstest länkar till adaptive-matrigma. Där byts bara länkens adress till slutadressen i försteget. Ankartext, text och `updated` rörs inte, och bytet noteras i kontrolloggen. Inga intervjuartiklar länkar till de sex adresserna (mätt).

### 4.1 Fullständig länklista till de sex 301-källorna (teknisk granskning, docs/rapporter/teknisk-seo-gemensam-2026-12-28.md avsnitt 4)

Varje länk byts till slutadressen med mottagarens stabila ankar-id, till exempel `/artiklar/matrigma-test#<id för Adaptive Matrigma-avsnittet>`. Radnumren gäller origin/main 56d419d5 och tas fram på nytt med grep i commit-steget.

| Fil (14 MDX-filer som står kvar) | Rad (källa) | Typ |
|---|---|---|
| alva-labs-logiktest.mdx | 120 (adaptive-matrigma), 136 (matrigma-exempel-med-facit), 274 (logiktest-tips) | testsida |
| alva-labs-personlighetstest.mdx | 62 (adaptive-matrigma) | kontrollsida |
| aon-cut-e-test.mdx | 461 (aon-personlighetstest) | mottagare i släppet, länken ersätts av det egna avsnittet |
| arbetspsykologiska-tester.mdx | 390 (assessio-test), 396 (aon-personlighetstest), 412 (logiktest-arbetsintervju) | testsida |
| cubiks-logiks-test.mdx | 115 och 130 (logiktest-tips) | testsida |
| logiktest-exempel-med-losningar.mdx | 307 (matrigma-exempel-med-facit), 724 (logiktest-arbetsintervju) | testsida |
| logiska-tester.mdx | 95 (logiktest-arbetsintervju), 206 (assessio-test) | mottagare. 95 blir en länk inom sidan, 206 går till matrigma-test |
| logiskt-test-figurer.mdx | 208 (logiktest-tips) | testsida |
| map-test-personlighetstest.mdx | 188 (assessio-test) | testsida |
| matrigma-test.mdx | 135 (adaptive-matrigma), 191 (matrigma-exempel-med-facit), 299 (assessio-test) | mottagare, länkarna blir avsnitt på sidan |
| matrislogik-test-guide.mdx | 220 (matrigma-exempel-med-facit) | testsida |
| personlighetstest-jobb-guide.mdx | 161 (assessio-test), 165 (aon-personlighetstest) | testsida, 165 byts i släppet |
| stanine-testresultat.mdx | 107 (adaptive-matrigma), 155 och 167 (logiktest-tips) | kontrollsida |
| tester-hos-myndigheter.mdx | 189 (logiktest-tips) | testsida |

**Utanför MDX:**
- `src/app/(public)/verktyg/rekryteringstester/page.tsx` rad 485, `INFOR_TESTET`: `slug: 'logiktest-tips'` byts till `'logiska-tester'` i försteget. Kortet visas bara när artikeln finns, så utan bytet försvinner det tyst från hubben (mätt, rad 478 och 479).
- **Kortets text** byts samtidigt till en text som beskriver det som står på logiska-tester (provet, testtyperna och råden inför testet). Det ingår i omtaget, som ägaren har godkänt, och ägaren har sagt att tilläggsregeln inte gäller omtaget. Inget separat beslut behövs. Texten skrivs i samma ton som hubbens övriga kort och tar inte upp hubbens eller navets huvudord som ankare.
- `src/lib/artiklar/faktagranskade.ts` rad 82, `'logiktest-tips'`, tas bort i samma commit (och någon av de andra fem slugarna om de har tillkommit).
- Kontroll i samma commit: ingen omdirigering i `next.config.ts` eller `src/lib/seo/redirects-svep-*.ts` har någon av de sex som mål, och det gäller YouTube-kortlänkarna också.

### 4.2 Gamla ankar-id:n på H2

- **Mätt:** Search Console har visningar på hopplänkar, till exempel matrigma-test#kan-man-ova-pa-matrigma-gratis med 1 614 visningar och sju ankare på alva-labs-logiktest med 271 till 541 visningar var.
- **Regel:** en H2 som byter text men behandlar samma sak behåller sitt gamla id. När en H2 tas bort och dess sak flyttas till en annan H2, får den nya H2:n det gamla id:t om inget annat id redan har det. Nya H2:or som tar emot en 301 får ett stabilt id som skrivs in i planen före bygget. Id:t sätts uttryckligen och räknas inte fram ur rubriktexten.
- **Kontroll:** lista ankarna med visningar i Search Console för de omskrivna sidorna före bygget, och jämför med den renderade sidans id:n efter bygget.

### 4.3 Undantag från tilläggsregeln för länkadresser

På testsidorna och kontrollsidorna (stanine-testresultat och alva-labs-personlighetstest) får en länks adress bytas till slutadressen för en 301 i omtaget, med ankar-id. Ankartexten, den omgivande texten och `updated` rörs inte. Varje byte noteras i kontrolloggen med fil och rad. Undantaget gäller bara länkadresser till de sex källorna. Det gäller också `slug` i hubbens kort `INFOR_TESTET`. Kortets text ingår i omtaget (4.1) och behöver inget undantag.

**Avläsning:** 2 feb kontrolleras att matrigma-test har tagit över "adaptive matrigma" och "matrigma test facit". Om inte, är H2-villkoret inte uppfyllt i praktiken, och avsnittet ses över efter nästa kärnuppdatering. Ingen återställning, eftersom vi inte backar.

---

## 5. Prio 1 per sida

Kolumnen "Volym" är kartans månadsvolym för undertemat. "Finns" betyder att innehållet redan står på sidan och bara byter rubrik eller plats. "Ny" betyder att det ska skrivas. Spannen gäller löptext.

### 5.1 /artiklar/matrigma-test (tar emot tre 301)
**Åtgärd:** omskriven, `mall: omtag`, i försteget. Svensk volym 7 800, huvudord "matrigma test" (1 900, plats 7,7 → 33,6).
**Längd:** 2 500 till 3 000 ord löptext. B vann över C:s 3 500, eftersom tre av C:s åtta teman bara bär en mening till ett kort stycke.

- **title (57):** Matrigma test: öva gratis med facit, adaptiv och klassisk
- **description (149):** Matrigma test från Assessio: fem uppgifter gratis utan konto, tio exempel med facit, adaptiv och klassisk version och vad C-skalan 0 till 10 betyder.
- **H1:** Matrigma test: öva gratis med tio exempel och facit, och så fungerar Assessios test

| # | Avsnitt | Undertema (volym) | Status |
|---|---|---|---|
| 0 | Svar först: vad Matrigma mäter, adaptiv 12 minuter, klassisk version, C-skala 0 till 10, att Assessio beskriver testet som ett mått på problemlösningsförmåga (belagt), källa Assessio | matrigma test 1 900, matrigma 1 000, problemlösningstest 100 | Omskriven |
| 1 | H2 Matrigma test i siffror (faktatabell, klassisk mot adaptiv, källa per rad) | tid och 12 minuter 130 | Finns, tabellen behålls |
| 2 | H2 Fem uppgifter i Matrigmas format, gratis och på tid. **Provet**, uppmaning 1 | gratis och öva 2 310 | Finns (ProvaFlow) |
| 3 | H2 Tio Matrigma-exempel med facit, från lätt till svår (H3 en regel, två regler, sammanslagning) | facit och exempel 420 | Nya egna exempel enligt skissen c1, kontrollerade mot bankregel 1 och 2. matrigma-f5 flyttas inte, eftersom den delar rader och facit med bankens v7a-v3-antal-03 (testansvarig) |
| 4 | H2 Adaptive Matrigma: så fungerar testet på 12 minuter (300 till 450 ord) | adaptive matrigma 590, adaptiv totalt 1 030 | Flyttas från adaptive-matrigma |
| 5 | H2 Assessio test: Matrigma och MAP i samma inbjudan (250 till 400 ord, namnen i mejlet, ordning, länk "MAP-test") | Assessio 2 250, varav 1 000 varumärke | Flyttas från assessio-test |
| 6 | H2 Uppgiften flest missar på våra matriser (D4), bara om D4 klarar villkoren i avsnitt 6. Annars stryks avsnittet, och sidan behåller bara D3-meningen med länk till matrislogik | egen data | Ny, villkorad |
| 7 | H2 Resultatet: C-skalan från 0 till 10 (manualens fördelning, länk "C-skalan") | resultat 70 | Finns, kortas |
| 8 | Vanliga frågor (högst fyra): går det att fuska (högst 120 ord), kan man göra om, hur många uppgifter, MAP samtidigt | fusk 90, med 434 GSC-visningar | Finns delvis |
| 9 | Källor, uppmaning 2 (hela simuleringen med konto) | | |

**Stryks:** veckoplanen och HowTo-dubbletten, "Tidsstrategi", "Om det gick dåligt", "Vanliga misstag", "Gå in i Matrigma förberedd", länklistan och blocket "Så gick det på provet".

**Egen data:**
- D3 som en avgränsad mening.
- D4 ritad med facit enligt ägarbeslut 1: uppgiften tas ur den rättade banken i samma commit som den publiceras, och siffran visas som historisk med n och slutdatum. D4 väljs av analysskriptet bland uppgifter med minst 30 avslutade test och femregeln uppfylld. Finns ingen sådan uppgift, eller har familjen färre än tio uppgifter kvar efter uttaget, stryks D4-avsnittet.
- Manualens omtestdata (97 studenter) är Assessios data och anges så.

**Fakta att verifiera mot Assessio** (kandidatsidan, hjälpcentret, tekniska manualen), B:
- Slutvillkoret för den adaptiva versionen: inte belagt. Assessio anger bara att testet tar 12 minuter, så det står så och inget mer (faktakontrollen).
- Språken: Assessio anger cirka 28 språk för instruktionerna (belagt).
- 1954: Assessio skriver att de arbetat med psykometriska test sedan 1954 (belagt). Psykologiförlaget och Psykologförbundet stryks, eftersom källan inte nämner dem.
- Assessios villkor för återanvändning av resultat och lagringstid. Det är deras villkor, och citatet ska vara ordagrant.
- Citaten ur Chefstidningen. De stryks om de inte kan beläggas.
- **Fel i dag:** "MAP-formatet kan du prova i vårt personlighetstest". Det blir "ett personlighetstest på samma modell", och bara om Assessio själva skriver att MAP bygger på femfaktormodellen.

### 5.2 /artiklar/logiska-tester (tar emot två 301)
**Åtgärd:** omskriven, `mall: omtag`, i försteget. Huvudordet är "logiktest" (880), mot "logiska tester" (260). Båda ska stå i titeln, "Logiktest" först (C och A).
**Längd:** 1 800 till 2 500.

- **title (55):** Logiktest: öva gratis på logiska tester vid rekrytering
- **description (157):** Logiktest vid rekrytering: gör fem uppgifter gratis utan konto, se testtyperna och leverantörerna, skillnaden mot IQ-test och hur du tränar logiskt tänkande.
- **H1:** Logiktest: så fungerar logiska tester vid rekrytering, och så övar du gratis

| # | Avsnitt | Undertema (volym) |
|---|---|---|
| 0 | Svar först | logiktest 880, logiska tester 260, logik test 260 |
| 1 | H2 Gör ett logiktest gratis: fem uppgifter utan konto. **Provet**, uppmaning 1 (nivåkoll med konto) | öva och gratis cirka 930 |
| 2 | H2 Så gick det på provet: fördelningen av rätt svar (**D1**, den enda platsen) | egen data |
| 3 | H2 Typerna av logiska tester och vem som använder dem (tabell typ × leverantör × tid × skala, typankare) | logiskt test 90 |
| 4 | H2 Logiktest, begåvningstest och IQ-test: vad skiljer dem? ("begåvningstest" länkas till hubben) | sakfråga |
| 5 | H2 Logiskt tänkande: vad testet mäter och om det går att träna (definition och tre korta egna uppgifter med lösning; inga hjärnträningsråd utan källa) | logiskt tänkande cirka 400 |
| 6 | H2 Logiktest vid rekrytering: när det kommer och hur det går till | rekrytering cirka 230 plus 816 GSC-visningar |
| 7 | H2 Inför logiktestet: veckan före och testdagen (de allmänna råden, en gång på sajten) | tips cirka 40 |
| 8 | Vanliga frågor (3 till 4, bland annat problemlösningstest), källor, uppmaning 2 | problemlösningstest 50 |

**Stryks:** "Öva gratis hos oss", "Gratis logiktest: här kan du öva", länklistan "Övningsguider per testtyp" och ProvUtfall-blocket (ersätts av D1).

**Egen data, D1:** 1 140 gratisprov i bankversion v3, 14 okt till 28 dec 2026. Fördelning 0 till 5 rätt: 42, 49, 172, 232, 357, 288. Snitt 3,47 och 25,3 % alla fem rätt (mätt, B). v1 har 8 prov och utgår. Citerbar mening: "Av 1 140 gratisprov i matrislogik på jobbcoach.ai fick 25,3 procent alla fem rätt (14 oktober till 28 december 2026)." Metodraden säger prov, inte personer. Siffrorna räknas om med skriptet före publicering.

**Verifiera:**
- Varje rad i leverantörstabellen mot leverantörens egen sida.
- Schmidt och Hunter (1998) mot originalet. Siffror som inte står där stryks.

### 5.3 /verktyg/personlighetstest (tillägg, ingen rad tas bort)
**Åtgärd:** tilläggsregeln för testsidor gäller. Målet är Big Five-orden, cirka 1 100 till 3 200 i månaden. Där matchar sidan intentionen exakt. "personlighetstest" (3 600) är ett långsiktigt mål, eftersom vi i praktiken inte syns där (mätt: 1 och 3 visningar i perioderna, A vann över C).

- **title (60), ägarbeslut 4 ja:** Big Five personlighetstest gratis: så läser rekryteraren dig. I dag: "Personlighetstest gratis: vad rekryteraren läser ut av dig".
- **H1, ägarbeslut 4 ja:** Personlighetstest enligt Big Five, gratis och utan konto. Ändringen är att ord läggs till. "läser" i stället för "ser", eftersom sidans FAQ säger att rekryteraren inte ser resultatet (saas-lead, alla fyra eniga).
- **description:** orörd. Den har redan "femfaktormodellen (Big Five)".

**Tillägg** (B vann om att avsnittet finns och bara behöver rubrik; A:s små tillägg med volym gäller):
1. Den befintliga H2:n "Bygger på femfaktormodellen (Big Five)" behålls. En H3 "Femfaktormodellen: de fem faktorerna" läggs till ovanför den lista som redan finns (femfaktormodellen 480, ocean big five 110).
2. En H3 "Big Five-test på svenska: därför IPIP" med två till tre meningar (big five test 480, big five personlighetstest 260). Källan finns redan.
3. Två frågor i FAQ: "Vad står OCEAN för?" och "Är Big Five samma sak som femfaktormodellen?"
4. HEXACO och NEO-PI (90 var): en mening var, med källa. Saknas källa utgår de.

**Står orört:** provet, resultatet, säljytorna, uppmaningarna, sparandetexterna och avsnittet om vad som sparas (datalagring rörs inte).

**Verifiera:** "samma modell som MAP" mot Assessio, och att Alvas personlighetstest bygger på femfaktormodellen mot Alva. Exempelpersonen Sara ska vara tydligt märkt som påhittat exempel i den renderade vyn (B kontrollerar).

**Samtidigt:** "Big Five" tas ur personlighetstest-jobb-guides seoTitle (5.10). "big five test svenska" landar i dag på guiden, på plats 61 och 70 (mätt).

**Steg:** försteget 13 jan om ägaren säger ja. Det är en annan sidtyp med egna kontroller (färgsidorna) och stör inte avläsningen av mallen (A).

### 5.4 /artiklar/alva-labs-logiktest
**Åtgärd:** omskriven, `mall: omtag`. Ritade uppgifter ersätter textexemplen.
**Längd:** 1 800 till 2 200. B vann över C:s 2 500, eftersom Alvas egna källor tar slut före det.

- **title, oförändrad:** Alva logiktest: öva gratis och förstå resultatet 1 till 10. Den höll 9,3 före raset (mätt).
- **description (154):** Alva Labs logiktest: 20 matrisuppgifter med två minuter var. Gör fem gratis utan konto, se lösta exempel, vad 6, 7 eller 8 betyder och när du får göra om. Siffrorna verifieras först, se nedan.
- **H1, oförändrad.**

| # | Avsnitt | Undertema (volym) |
|---|---|---|
| 0 | Svar först, med "Alva Labs test" i första meningen | alva labs logiktest 320, alva logiktest 260, alva labs test 480, alva test 320 |
| 1 | H2 Alva Labs logiktest i siffror (Alvas regler i tabell, källa per rad) | |
| 2 | H2 Fem uppgifter i Alvas format, gratis och på tid. **Provet**, uppmaning 1 (provdatum, mitt_test=alva) | öva och gratis cirka 400 |
| 3 | H2 Tre ritade exempel med lösning (rader och kolumner, aldrig diagonalt) | exempel 50, facit 20 |
| 4 | H2 Varför testet ska kännas svårt | testspecifikt |
| 5 | H2 Resultatet: skalan 1 till 10 | resultat 30 |
| 6 | H2 Göra om testet: 24 månader och inga diagonaler | testspecifikt |
| 7 | H2 Personlighetstestet i samma utskick, länk "Alvas personlighetstest" | alva labs personlighetstest 140 |
| 8 | Vanliga frågor, källor, uppmaning 2 | |

**Stryks:** "Tips inför", "Vanliga misstag" och "Testet är en del av helheten".

**Egen data:** en avgränsad D3-mening.

**Verifiera mot Alvas hjälpcenter:** antal uppgifter, tid per uppgift och om antalet är fast (description och brödtext säger i dag olika). Skala, giltighet och omtest ska stå ordagrant.

### 5.5 /artiklar/aon-cut-e-test (tar emot aon-personlighetstest)
**Åtgärd:** omskriven, `mall: omtag`.
**Längd:** 2 500 till 3 000 (C, A och B eniga). Modulerna är olika test och sidan har redan ett exempel per modul. Det som stryks är förberedelseplanen, "Vanliga misstag" och "Testet är en del av helheten".

- **title (58):** Aon test (cut-e): moduler, ADEPT-15 och exempel att öva på
- **description (155):** Aon-testet, tidigare cut-e: korta moduler på 5 till 12 minuter med minuspoäng för fel. Modulerna, lösta exempel, ADEPT-15 och fem uppgifter att öva gratis.
- **H1:** Aon-testet (tidigare cut-e): modulerna, tiderna, lösta exempel och ADEPT-15

| # | Avsnitt | Undertema (volym) |
|---|---|---|
| 0 | Svar först | aon test 590 |
| 1 | H2 Aon-testet i siffror: modulerna och tiderna | |
| 2 | H2 Fem uppgifter i Aons format, gratis. **Provet** (typ väljs av testansvarig), uppmaning 1 (provdatum, mitt_test=aon) | gratis och öva 260 |
| 3 | H2 Scales numerical (löst uppgift) | 170 |
| 4 | H2 Deduktiv slutledning i Aon: switchChallenge och gapChallenge (löst switchChallenge och gapChallenge 4x4). "scales lst" finns inte i Aons material för kandidater och nämns inte (faktakontrollen 28 dec) | 150 plus GSC |
| 5 | H2 Scales verbal | 100 |
| 6 | H2 De induktiva modulerna: scales ix, clx och cls | 40 |
| 8 | H2 ADEPT-15: Aons personlighetstest (300 till 400 ord, ur aon-personlighetstest). Tiden enligt Aons sida för kandidater: cirka 30 minuter för 100 påståenden. MapTQ stryks, eftersom det inte finns i Aons material | ADEPT-15 240 |
| 9 | H2 Testet för lokförare | 120 |
| 10 | H2 Resultatet, kort, länk till stanine | |
| 11 | Vanliga frågor, källor, uppmaning 2 | |

**MapTQ:** C klassade MapTQ som ett Aon-test utan att belägga det. Faktakontrollen 28 dec hittade det inte på Aons sida för kandidater, så det stryks (A och B vann). Se docs/rapporter/omtag-v3-c-faktakontroll-2026-12-28.md.

**Verifiera:**
- Lokförarvinkeln bygger i dag på Järnvägar.nu. Den byts mot Transportstyrelsen eller utbildarens egen sida, eller skrivs som "enligt branschsajten".
- Att lokförartestet är Aons får bara stå om en primärkälla säger det.
- Premium nämns inte i lokföraravsnittet.

### 5.6 /artiklar/i-prov
**Åtgärd:** omskriven, `mall: omtag`. i-prov äger mönstrings- och polisprovorden (C och A). Mönstring står för 1 120 av sidans 1 540 sökningar, och "mönstring test" (320) har noll visningar (mätt).
**Längd:** 2 500 till 3 000. Avsnitten finns redan, så det rör sig mest om omdisponering (B).

- **title (60):** I-prov och mönstring: de sex deltesterna och lösta uppgifter
- **description (152):** I-provet är begåvningstestet vid mönstringen och i polisens antagning. Gör sex uppgifter gratis, se deltesterna, skalan 1 till 9 och vad polisen kräver.
- **H1:** I-provet: mönstringens begåvningstest, de sex deltesterna och polisens krav

| # | Avsnitt | Undertema (volym) | Status |
|---|---|---|---|
| 0 | Svar först | i provet 140 | Omskriven |
| 1 | H2 I-provet i siffror (Plikt- och prövningsverkets uppgifter) | | Finns |
| 2 | H2 Mönstringens tester: var I-provet kommer in | mönstring 1 120 | Finns, flyttas upp |
| 3 | H2 Sex uppgifter som i I-provet, gratis. **Provet**, D7, uppmaning 1 (provläge med konto) | mönstring test online 170 | Finns |
| 4 | H2 De sex deltesterna (H3 per deltest med en löst uppgift och typankare) | i-provet 220 | Finns |
| 5 | H2 Är I-provet ett IQ-test? En mening om skalan 1 till 9 och att kravnivån sätts per befattning, med källa | iq test mönstring cirka 370 | Finns, utökas med en mening |
| 6 | H2 Skalan 1 till 9 och vad som krävs | skala 30 | Finns |
| 7 | H2 Polisens prövning: I-provet, psykologtest och personlighetstest, med länk "krav för att bli polis" | polisprov cirka 750 | Finns |
| 8 | H2 Vad ändrades från UNIQ | | Finns |
| 9 | H2 Så övar du fram till provdatumet (bara I-provet) | | Finns, kortas |
| 10 | Vanliga frågor, källor, uppmaning 2 | | |

**Stryks:** Premium-raden som andra stycke.

**Egen data:** D7, 54 prov, snitt 3,28 av 6, 10 nov till 26 dec. n anges i prov.

**Verifiera** (B, svaga källor i dag):
- Provets format (antal deltest, tid, adaptivt eller linjärt) står i dag med andrahandskällor (Nyheter24, taktisk.se, en uppsats och Kvalitetsmagasinet). Plikt- och prövningsverkets egna sidor och årsredovisning söks först. Finns ingen primärkälla står "uppgifterna går isär" kvar, med vem som säger vad.
- Skalan 1 till 9 och provets namn mot Plikt- och prövningsverket.
- Riksrevisionens 78 och 82 procent (rapportnummer och sida).
- Spärr- och giltighetstider mot polisen.se.
- 2027-rutan mot Polisens pressmeddelande 14 dec.
- Krav per befattning hittas inte på om myndigheten inte publicerar dem.

### 5.7 /artiklar/arbetspsykologiska-tester
**Åtgärd:** omskriven, `mall: omtag`, utan prov med avsikt. Sidan är jämförelsegrupp inom omtaget.
**Längd:** 1 500 till 2 000 (alla eniga).

- **title, oförändrad:** Arbetspsykologiska tester: exempel på alla testtyper
- **H1:** Arbetspsykologiska tester vid rekrytering: testtyperna med exempel och dina rättigheter. "rekryteringstester" står inte i titel eller H1.

**Ordning:**
1. Svar först.
2. H2 Testtyperna, med ett kort exempel var: en uppgift per typ och länk till typsidan (exempel 110 plus 40).
3. H2 Psykometriska test: samma sak med ett annat namn (210).
4. H2 När i processen testerna kommer.
5. H2 Vem tolkar testerna och hur vet du att testet håller (EFPA, DNV).
6. H2 Dina rättigheter: återkoppling och resultat.
7. H2 Kan man vägra?
8. Vanliga frågor och källor.

"Öva gratis" länkas till hubben.

### 5.8 /artiklar/deduktivt-induktivt-test
**Åtgärd:** omskriven, `mall: omtag`. Syllogismer finns redan i två avsnitt (B, mätt i koden). De får en rubrik med ordet, en definition i första meningen och plats högre upp.
**Längd:** 1 500 till 2 000. B vann över A:s 2 200, eftersom ingen ny data eller källa bär mer.

- **title (57):** Deduktiv och induktiv: skillnaden, test och lösta exempel
- **description (152):** Deduktiv och induktiv slutledning förklarad: skillnaden, syllogismer, fem deduktiva format med lösning och ett gratis test med fem uppgifter utan konto.
- **H1:** Deduktivt och induktivt: skillnaden, syllogismer och test med lösningar

**Ordning:**
1. Svar först som ren definition (deduktiv 1 300, induktiv 590).
2. H2 Deduktiv slutledning: reglerna är givna (390).
3. H2 Induktiv slutledning: du hittar regeln (260).
4. H2 Fem deduktiva uppgifter, gratis (**provet**, D8b och D12 märkta "litet underlag", uppmaning 1).
5. H2 Syllogismer: alla, några och inga (720, sammanslaget ur de två befintliga avsnitten).
6. H2 Fem format i deduktiva test.
7. H2 Vilka leverantörer använder deduktiva test ("SHL-test" länkat till shl-test från släppet, "Aon-testet" länkat).
8. Källor och uppmaning 2.

**Verifiera:** SHL Verify Deductive Reasoning (belagt: 20 minuter, högst 18 frågor, faktablad 2022) och Aons deduktiva moduler switchChallenge och gapChallenge (belagt på Aons sida för kandidater).

### 5.9 /artiklar/rotation-test-guide (spatial förmåga)
**Åtgärd:** omskriven, `mall: omtag`.
**Längd:** 1 200 till 1 600. B vann, eftersom det inte finns någon egen data och källorna är få.

- **title och H1, oförändrade:** Spatial förmåga: vad det är, exempel och gratis test

**Ordning:**
1. Definition först (1 300, stigande trend).
2. H2 Vad betyder hög spatial förmåga? (90 plus 30 plus 20).
3. H2 Prova fem uppgifter (**provet**).
4. H2 Uppgiftstyperna (rotation, spegling, pappersvikning, tärningar, kuber).
5. H2 Fällan: rotation mot spegling.
6. H2 Så tränar du spatialt tänkande (90).
7. H2 Yrken som kräver spatial förmåga.
8. Källor.

Etymologi och SAOB stryks.

**Nedsatt spatial förmåga (B vann):** en kort mening med vårdkälla (1177 eller motsvarande) och hänvisning till vården. Finns ingen passande vårdkälla stryks det helt. Det är ett hälsoämne, och vi skriver inget om det utan vårdkälla.

### 5.10 /artiklar/personlighetstest-jobb-guide
**Åtgärd:** omskriven och kortad, `mall: omtag`.
**Längd:** 1 200 till 1 500.

- **title (60):** Personlighetstest vid rekrytering: exempel och hur du svarar. "Big Five" tas bort (A vann). Verktyget äger Big Five.
- **description (152):** Personlighetstest vid rekrytering mäter passning, inte rätt eller fel. Se exempel på påståenden, testen svenska arbetsgivare använder och hur du svarar.
- **H1:** oförändrad.

**Ordning:**
1. Svar först (210 plus 110).
2. H2 Personlighetstesten svenska arbetsgivare använder. Tabell med MAP, Alva, ADEPT-15, SHL OPQ, Hogan och Thomas PPA, belagd med leverantörernas egna sidor. Övriga personlighetsleverantörer från kartan står här som rader.
3. H2 Exempel på påståenden och hur de tolkas. Egna påståenden, aldrig leverantörernas (780 GSC-visningar).
4. H2 Hur ska man svara?
5. H2 Färgtester och DISC i rekrytering (kort, länk "färgtest").
6. Vanliga frågor och källor.

Länk till verktyget med ankaret "Big Five-test".

### 5.11 /artiklar/cubiks-logiks-test
**Åtgärd:** leverantörsmallens struktur (A och C):
1. Svar först.
2. Siffror.
3. Provet.
4. H2 per del (verbal, numerisk, abstrakt) med en egen löst uppgift var.
5. H2 Från Cubiks till Talogy.
6. Resultat och FAQ.

**Längd:** 1 200 till 1 500. B vann om längden, eftersom Talogys egna sidor inte bär mer. Säker volym är cirka 500, mer än MAP och SHL (mätt).

**Verifiera:** antal frågor och tider för Intermediate och Advanced mot Talogy.

### 5.12 /artiklar/matrislogik-test-guide (datahem)
**Åtgärd:** omskriven, `mall: omtag`.
- **title (58):** Matrislogik och Ravens matriser: regeltyper och lösta test
- Det befintliga avsnittet "Progressiva matriser" får rubriken "Ravens progressiva matriser: formatet bakom testen" (B). Det enda nya är de tre formerna (Standard, Advanced, Coloured) och utgivaren, belagda med utgivarens sida eller originalpublikationen. Vi har inga Raven-uppgifter och säger det rakt ut.
- "matristest" står som ord på sidan.

**Egen data:** D2 till D5, cirka 500 inloggade test med marginal mot femregeln (mätt, B). D2 och D5 publiceras först när skriptet är granskat. De kallas aldrig Raven-data.

### 5.13 Varsamma sidor och övriga

| Sida | Åtgärd | Ändring | Egen data |
|---|---|---|---|
| map-test-personlighetstest | `omtag-ram`, varsam | Säljytan före H2 bort, provblocket ersätts av egna exempelpåståenden och länk till personlighetstestet. Höll topp 10 (mätt) | Ingen. Verifiera att MAP bygger på femfaktormodellen |
| talserier | Varsam | Provet och ramen, brödtexten behålls. "Talserie eller talföljd?" står kvar | D6, 56 prov |
| ordforstaelse-test | Varsam | Provet och ramen. "ordtest" i svar först | Ingen |
| logiskt-test-figurer | Varsam | Provet och ramen | D8, 42 prov |
| numeriskt-test-guide | Typsida, 1 000 till 1 600 | Typsidans mall | Ingen |
| verbalt-test-guide | Typsida, 1 000 till 1 600 | Typsidans mall | D10, cirka 50 test |
| logiktest-exempel-med-losningar | Övningsark | 20 graderade uppgifter som går att svara på, ram högst 500 ord | Ingen |
| /verktyg/rekryteringstester | Varsam | Tabellen "Våra prov" (med "kognitiva tester" som ord) och tabellen "Testföretagen", där övriga logikleverantörer från kartan står som rader. ProvUtfall bort; matrisprovets n och snitt som rad | D9, 89 planer |
| alva-labs-personlighetstest | `omtag-ram`, halv kontroll | Pris före H2 bort | Ingen |
| tester-hos-myndigheter | Ramen kortad | Citaten behålls | Ingen |

### 5.14 /artiklar/shl-test (ny sida i släppet, ägarbeslut 6)
**Åtgärd:** ny adress, `mall: omtag`, leverantörsmallens struktur. Huvudord: shl test (140). Svensk volym är 360, plus 550 på engelska (mätt). Ersätter ingen adress.
**Längd:** 1 200 till 1 500, när de röda faktaraderna är belagda.

- **title (52):** SHL test: Verify, deltesten och uppgifter att öva på
- **description (151):** SHL:s test heter Verify: induktivt, numeriskt och deduktivt, adaptivt och på tid. Se deltesten, gör fem deduktiva uppgifter gratis och läs lösningarna.
- **H1:** SHL-test: så fungerar Verify, och så övar du på deltesten

**Ordning:**
1. Svar först (SHL:s faktablad för Verify Interactive 2022: induktivt 18 minuter med högst 15 uppgifter, numeriskt 18 minuter med högst 10, adaptivt).
2. H2 SHL Verify i siffror (källa per rad, de deltest som inte är belagda står röda tills de är det).
3. H2 Fem deduktiva uppgifter, gratis. **Provet** (ProvaFlow typ=deduktiv), uppmaning 1 (provdatum, mitt_test=shl).
4. H2 per Verify-del (induktivt, numeriskt, deduktivt) med **en egen löst uppgift var** (B:s krav). Uppgifterna är våra egna och byggda utanför de rättade bankerna.
5. H2 Det som gör SHL annorlunda: interaktiva uppgifter, adaptivt, mobil.
6. H2 OPQ, SHL:s personlighetstest (bara det SHL:s egna sidor belägger).
7. Vanliga frågor, källor, uppmaning 2.

**Egen data:** D8b och D12, märkta "litet underlag", med raden att de inte säger något om SHL:s test.

**Ankare:** "SHL-test" och "SHL Verify" pekar hit från släppet. Hubbens text som kallar deduktivt-induktivt-test för SHL-sidan blir en länk hit.

**Verifiera mot SHL:** deduktiv och verbal (tid, antal), OPQ, kandidatsidan, övningstesten och hur resultatet redovisas.

### 5.15 Kontroller som inte rörs
stanine-testresultat, krav-for-att-bli-polis, personlighet-farg och de fyra färgsidorna, intervjuartiklarna (varfor-ska-vi-anstalla-dig, beskriva-sig-sjalv, loneansprak med flera), /cv-exempel och /personligt-brev-exempel. Enda undantaget är länkadresserna i 4.

---

## 6. Datablocken

Ändringar mot v2 i fetstil. Ägaren och testkontona är undantagna. Alla siffror räknas om med granskat skript (bara SELECT, aggregat) före publicering.

| Id | Siffra | Sida | Status och n |
|---|---|---|---|
| D1 | Fördelning 0 till 5 rätt, gratisprovet i matris | logiska-tester; rad i hubbens "Våra prov" | **Finns: 1 140 prov i v3, 14 okt till 28 dec. v3 publiceras ensam. n i prov** |
| D2 | Andel rätt och mediantid per mönsterfamilj | matrislogik | Kräver analysskript, **cirka 500 test** |
| D3 | Mediantid per matrisuppgift, 24 s | matrislogik; en mening på matrigma och alva | Finns |
| D4 | Svåraste uppgiften | matrigma-test (en), matrislogik (två) | **Kräver analysskript.** En uppgift visas bara om den har minst 30 svar från minst 30 olika test och femregeln är prövad. Klarar ingen uppgift det stryks avsnittet på matrigma-test (5.1 rad 6). D4 väljs av analysskriptet bland uppgifter med minst 30 avslutade test och femregeln uppfylld. Finns ingen sådan uppgift, eller har familjen färre än tio uppgifter kvar efter uttaget, stryks D4-avsnittet. Uppgiften tas ur banken och visas med facit, siffran som historisk (ägarbeslut 1) |
| D5 | Vanligaste felalternativ per familj | matrislogik; en mening på matrigma | Kräver analysskript |
| D6 | Talserie, snitt 2,70 av 5 | talserier | **56 prov**, inga nya sedan mitten av dec |
| D7 | I-provet, snitt 3,28 av 6 | i-prov | **54 prov** |
| D8 | Figurserie, snitt 2,76 av 5 | logiskt-test-figurer | **42 prov** |
| D8b | Deduktiv, snitt 3,07 | deduktivt-induktivt-test | **30 prov**, märkt "litet underlag" |
| D9 | Vilket test användarna förbereder sig för | hubben | 89 planer |
| D10 | Verbalt inloggat, 84 % rätt, median 20 s | verbalt-test-guide | Cirka 50 test |
| D12 | Mediantid deduktiv inloggat, 64 s | deduktivt-induktivt-test | 34 test, märkt "litet underlag" |
| – | **Syllogism per undertyp (33 test), Big Five-fördelning (59 + 20), mönstringens deltest (8 prov, 2 personer)** | – | **För litet, publiceras inte** (B) |
| – | Spatial, numerisk, ordförråd och verbal gratisprov; övningseffekt; nivåfördelning | – | För litet, som i v2 |
| D18 | Vilken sida provet startades från | mätning | Kräver bygge före försteget |
| D20 | Längre tidsatt prov utan konto | prio 3 | Kräver bygge |

---

## 7. Release och tidsplan

Säsongen (mätt):

| dec 25 | jan | feb | mar | apr | maj | jun | jul | aug | sep | okt | nov |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 38 700 | 51 500 | 52 400 | 55 300 | 45 400 | 42 900 | 31 700 | 19 900 | 32 100 | 44 800 | 42 200 | 42 800 |

Nästa kärnuppdatering kan komma från mitten av februari till april (bedömning utifrån två till fyra månader mellan uppdateringarna, etablerat). Återhämtning syns oftast först vid den (Google).

| Datum | Steg |
|---|---|
| 29 dec till 11 jan | Ägarens SERP-avläsning (steg 0), ägarbesluten, text enligt avsnitt 5, skisser, faktakontrollerna, D18 och analysskripten. Inget live i klustret |
| Tis 12 jan | Baslinje per kluster, kontroll och sida |
| **Senast tis 12 jan** | **Förutsättningar för försteget** (teknisk granskning, docs/rapporter/teknisk-seo-gemensam-2026-12-28.md avsnitt 2 punkt 1, 2 och 4). Är de inte live skjuts försteget:<br>1. `htmlLimitedBots` i `next.config.ts` med Googlebot plus Nexts hela standardlista, så att title, robots och canonical står i head för sökrobotar. Kontroll: curl med Googlebots user agent mot /artiklar.<br>2. Logotypen och en enda Organization-nod: `logo` till /icon.png i `granskare.ts`, om-oss och startsidan, `GRANSKARE_ORGANISATION` som ren referens, `UTGIVARE_ORGANISATION` med url och publishingPrinciples. Kontroll: URL-inspektion utan fel i strukturerad data.<br>3. Städningen: /api (`src/app/api/page.tsx` raderas) och test-mascot-notifications bort, /app-start noindex, /press med egen metadata, /login och /register med egen title och noindex, `url` och `fb:app_id` bort ur rotens openGraph |
| **Ons 13 jan** | **Försteg:** mallen, matrigma-test och logiska-tester med fem 301:or, kontrollsidornas länkadresser, sajtkartan och länkarna. Big Five-tillägget på /verktyg/personlighetstest (ägarbeslut 4). Mätningen före försteget enligt ägarbeslut 1 och 4. URL-inspektion av renderad HTML och Core Web Vitals. **Är D18 inte live skjuts försteget, inte släppet** |
| **Tis 19 jan** | **Släppet:** i-prov, aon med 301, alva, arbetspsykologiska, deduktivt, spatial, cubiks, personlighetsguiden, matrislogik, typsidorna, de varsamma sidorna, övningsarket, hubbens tabeller och den nya sidan shl-test (ägarbeslut 6), i samma deploy. SHL-ankarna i klustret pekar dit från samma deploy. SEO-diff Fel 0 |
| Ons 20 jan | URL-inspektion och begäran om indexering för de tio största sidorna, en gång |
| Tis 2 feb | Avläsning: indexering, 301:orna (har matrigma-test tagit "adaptive matrigma"?), riktning |
| Från ons 3 feb | Övrig prio 2 får gå live enligt villkoren i 8.1 |
| Tis 16 feb | Riktning mot kontrollerna |
| Vecka 1 och 4 efter nästa kärnuppdatering | **Avgörande avläsning.** Testsidorna mot intervjukontrollen och de rankande testsidorna |

Efter släppet ändras inget i omtagets sidor förrän nästa kärnuppdatering är utrullad, utom buggrättningar och den tillagda länk som prio 2 får ge.

**Vad som skulle ändra bedömningen (från v2):**
- Om intervjusidorna och testsidorna rör sig likadant vid nästa kärnuppdatering avgör sajtnivån.
- Om omtagets sidor ligger kvar under 30 medan kontrollerna håller, flyttas tyngden till verktygssidorna.
- Om en kontroll faller utan att ha ändrats, blir den sämre som kontroll.

---

## 8. Prio 2 och prio 3

### 8.1 Prio 2: nya sidor
**Villkor för alla (A):**
- Ingen ny adress går live före 3 feb, och bara om avläsningen 2 feb visar att indexeringen är i ordning. Undantag: shl-test, som går i släppet (ägarbeslut 6).
- Sidan delar inget huvudord med en befintlig sida.
- Omtagets sidor får högst en tillagd länk. Ingen text skrivs om.
- Inget går live under en pågående kärnuppdatering.

| Ordning | Sida | Volym (mätt) | Villkor |
|---|---|---|---|
| – | /artiklar/shl-test | 360 svenska + 550 engelska | **Flyttad till släppet 19 jan (ägarbeslut 6), se 5.14** |
| 1 | Predictive Index, Thomas GIA | 400, 390 | Bara med ett prov i matchande format (B: inte före D20 eller blandprovet) |
| 2 | DISC-avsnitt på personlighet-farg | cirka 1 300 | Efter nästa kärnuppdatering, eftersom sidan är kontroll. Ingen ny adress |
| 3 | Yrkesrader (flygledare, brandman, pilot) på tester-hos-myndigheter | 220 till 510, tvetydigt | Låg prioritet |
| – | Engelska Alva-ord (1 000 + 260) | | Hör till flerspråkighetsplanen, inte till omtaget |

**Avstår:** MBTI och 16 personligheter (cirka 36 700, populärtest och varumärke; en rad "MBTI eller Big Five" finns redan på verktyget), EQ-test och SJT.

### 8.2 Prio 3: nya tester med sidor (A, B och C eniga om IQ)

| Ordning | Test | Volym (mätt) | Villkor |
|---|---|---|---|
| 1 | Färgprov utan konto på personlighet-farg | färg 2 700 + DISC 1 300 | Färgen räknas redan ur Big Five-svaren (`raknaFarg`), och 20 påståenden utan konto ger Big Five-poäng (B). Egna påståenden, inga DISC-frågor. Efter nästa kärnuppdatering |
| 2 | Längre tidsatt matrisprov (D20) på en egen verktygsadress för IQ- och Mensa-sökningar | cirka 50 000 | Aldrig ett IQ-tal: resultatet visas som placering mot andra som gjort samma prov på jobbcoach.ai, med raden "det här är inget IQ-tal". Fördelningen visas först efter 100 prov. Ägarens svenska SERP-avläsning först. Läggs aldrig på logiska-tester; den länkar "IQ-test" till den nya adressen |
| 3 | Blandprov i Wonderlic- eller PI-format på logiska-tester | 130 till 400 | Efter släppet, som i v2 |

---

## 9. Ägarbeslut (beslutade av ägaren 2026-12-28)

1. **Facit utan konto: ja.** Saas-lead avgjorde med A, B och C, och alla fyra är eniga (docs/rapporter/omtag-v3-saaslead-beslut-2026-12-28.md).
   - Lösningen till varje fast exempeluppgift ligger i serverns HTML bakom "Visa lösning", utan konto. Exempeluppgifterna byggs utanför de rättade bankerna.
   - Bakom konto står, som i dag, det rättade provet med resultat och nivå, historiken, provdatumet och hela simuleringen på tid.
   - Ingen uppgift publiceras med facit medan den ligger i en rättad bank.
   - D4-uppgiften tas ur banken i samma commit som den publiceras. Den visas då med facit, och siffran visas som historisk med n och slutdatum.
   - B:s tillägg, ordagrant: "D4 väljs av analysskriptet bland uppgifter med minst 30 avslutade test och femregeln uppfylld. Finns ingen sådan uppgift, eller har familjen färre än tio uppgifter kvar efter uttaget, stryks D4-avsnittet."
   - Mät andelen gratisprov som hämtas till konto (i dag cirka 9 av 100, 60 dagar till 28 dec) och konton med landningssida matrigma-test, före och fyra veckor efter försteget.
2. **Aggregerad statistik ur inloggade svar: ja.** Agenterna ändrar ingen policytext.
3. **Ny loggning D18: ja.** Kolumnen i prov_utfall anger vilken sida provet startades från, utan konto, IP eller token.
4. **Titel och H1 på /verktyg/personlighetstest: ja.** Ägarens villkor var att SEO-agenterna är eniga om att ändringen är en förbättring, och A, B, C och saas-lead är eniga.
   - Title (60): "Big Five personlighetstest gratis: så läser rekryteraren dig".
   - H1: "Personlighetstest enligt Big Five, gratis och utan konto".
   - Mät visningar och klickfrekvens på big five test, big five personlighetstest, femfaktormodellen och personlighetstest gratis, och sample_started med kind personality, fyra veckor före och efter 13 jan.
5. **Omtaget som helhet: ja.** Det omfattar sidkartan, de sex 301:orna med villkoren, omskrivningarna med strykningar enligt avsnitt 5 och de nya titlarna.
6. **SHL: ändrat.** shl-test går live med resten i släppet 19 jan, inte från 3 feb. Ägarens ord: "Den är ju lite relevant så den kan gå live med resten." B:s krav på egna uppgifter per Verify-del gäller, och ankarregeln för "SHL-test" gäller från släppet. Övrig prio 2 följer 8.1.
7. **Steg 0 (SERP-avläsning): öppen.** Ägaren har inte gjort den. Den blockerar ingenting utom prio 3 IQ och Mensa. Orden: matrigma test, matrigma test gratis, alva logiktest, logiska tester, logiktest gratis, map test, rekryteringstester, shl test, mönstring test, big five test, iq test gratis och mensa test.

---

## 10. Avgjorda oenigheter i v3

| Fråga | Utfall | Vem vann och varför |
|---|---|---|
| Ordspann matrigma | 2 500 till 3 000 | **B.** Tre av C:s teman bär bara en mening till ett kort stycke |
| Ordspann alva | 1 800 till 2 200 | **B.** Alvas egna källor tar slut före 2 500 |
| Cubiks | Leverantörsmallens struktur, 1 200 till 1 500 ord | **A och C om strukturen, B om längden.** Säker volym cirka 500 motiverar mallen; Talogys källor bär inte mer text |
| Deduktivt och spatial | 1 500 till 2 000 och 1 200 till 1 600 | **B.** Ingen ny data eller källa bär A:s övre gräns |
| Hur ordspannen räknas | Löptext, inte uppgifter och tabeller. Varje H2 kräver volym, fakta eller egen data | **A**, alla eniga |
| Underteman som redan finns (syllogismer, Ravens, mönstring, femfaktormodellen) | Ny rubrik och ny plats; ny text bara där något faktiskt saknas (Ravens tre former, OCEAN-frågorna) | **B.** Mätt i koden; mer text vore utfyllnad |
| /verktyg/personlighetstest | Målet är Big Five-orden. Titel och H1 är ägarbeslut. Små tillägg (H3, två FAQ) | **A** om målet (vi syns inte på "personlighetstest"), **B** om att avsnittet finns |
| "Big Five" i personlighetstest-jobb-guides seoTitle | Tas bort | **A.** Guiden fångar i dag "big five test svenska" på plats 61 och 70 |
| IQ och Mensa | Prio 3, egen adress, aldrig på logiska-tester | **A och B** över C:s "prio 2 eller 3" |
| MapTQ | Stryks, finns inte i Aons material (faktakontrollen) | **A och B.** C:s klassning var obelagd |
| SHL | I släppet 19 jan | **Ägaren** (beslut 6). Agenternas förslag var prio 2 från 3 feb. B:s krav på egna uppgifter per Verify-del står kvar |
| Nedsatt spatial förmåga | En mening med vårdkälla, annars stryks det | **B.** Det är ett hälsoämne |
| Gratisprovens n | Anges i prov, aldrig personer. Femregeln bara på inloggade data | **B.** prov_utfall saknar konto och IP (mätt) |
| D1:s bankversion | v3 ensam, 1 140 prov | **B.** v1 har 8 prov och v2 finns inte |
| Uppmaning 1 på leverantörssidorna | Provdatum (test_planer) | **B.** Nästa handling för den som har en inbjudan |
| Kontrollsidornas länkar till 301-adresser | Bara adressen byts, loggas | **A** |

---

## Ändringslogg

**Avsteg från frysregeln (2026-12-29):** länktillägg i samma fönster som släppet, godkända av ägaren och A, B och C 2026-12-29. Ur docs/rapporter/internlankning-omtag-2026-12-29.md: B1 (hubbens guidekort heter "Personlighetstest vid rekrytering" och bär inte verktygets ord), P1 (SHL-kortet länkar till shl-test), F1 till F5, F7 (hubbkortet "Logiktest exempel med lösningar") och F8. F6 är struken. Länkarna ligger på ord som redan stod på sidorna, ingen brödtext är ändrad och updated står kvar. Dessutom rättades två gamla småfel: hopplänken i personligt-brev-utbildning och länken utan www i vad-ar-en-jobbcoach.

**Faktakontrollen (2026-12-28):** Aon-rubriken om scales lst byttes mot switchChallenge och gapChallenge, och MapTQ ströks. Se docs/rapporter/omtag-v3-c-faktakontroll-2026-12-28.md.

**Tillägg efter teknisk granskning och testansvarig (2026-12-28):**
- Nya avsnitt 4.1 (fullständig länklista till de sex 301-källorna: 14 MDX-filer, hubbens page.tsx rad 485 och faktagranskade.ts), 4.2 (gamla ankar-id:n på H2) och 4.3 (undantag för byte av länkadresser på test- och kontrollsidor), ur docs/rapporter/teknisk-seo-gemensam-2026-12-28.md avsnitt 4.
- Hubbens kort `INFOR_TESTET` byter slug till logiska-tester och får ny korttext i försteget. Det ingår i omtaget, som ägaren har godkänt.
- Förutsättningar för försteget (avsnitt 7): htmlLimitedBots, logotypen och Organization-noden samt städningen av /api, /press, /login, /register och /app-start, live senast 12 jan.
- 5.1: matrigma-f5 flyttas inte till matrigma-test, eftersom den delar rader och facit med en aktiv bankuppgift. Exemplen i skissen c1 är nya och kontrollerade mot bankregel 1 och 2 (testansvarig, docs/rapporter/omtag-v3-testansvarig-uppgifter-2026-12-28.md).
- Provrutan visar aldrig facit på någon sida. Provets uppgift 1 dras ur den rättade banken med artikelns fasta frö.

**Ägarens beslut (2026-12-28):**
- Beslut 1 till 5 är ja. Beslut 1 gäller enligt saas-leads mellanväg med B:s D4-tillägg (5.1, 6 och 9).
- Beslut 4: title "Big Five personlighetstest gratis: så läser rekryteraren dig" (60) och H1 "Personlighetstest enligt Big Five, gratis och utan konto" (5.3).
- Beslut 6 är ändrat: shl-test går live med resten i släppet 19 jan. Ny sektion 5.14, och avsnitt 2, 3.4, 7, 8.1 och 10 är justerade.
- Beslut 7 (steg 0) är öppet och blockerar bara prio 3 IQ.

**Rättelser efter granskningen (2026-12-28), godkänd av A, B och C:**
- D4 följde inte dataregeln (B, omtag-v3-b-granskning-2026-12-28.md). Status är nu "kräver analysskript": en uppgift visas bara med minst 30 svar från minst 30 olika test och prövad femregel. Annars stryks avsnittet "Uppgiften flest missar på våra matriser" på matrigma-test, och sidan behåller bara D3-meningen.
- "Adaptiv Matrigma" byts mot "Adaptive Matrigma" i avsnitt 4, i 5.1 rad 4 och i ankartabellen 3.4 (A, omtag-v3-a-granskning-2026-12-28.md). "adaptive matrigma" har 590 sökningar i månaden, mot 50 för "adaptiv".
- Antalet nya ankare i ändringsloggen rättat från tolv till arton.

**Version 3 (2026-12-28), mot version 2:**
- Underlag: Google Ads sökordsplanerare (12 019 sökord, C:s karta) utöver Search Console.
- Ordtaken (matrigma cirka 2 000, aon cirka 1 800, i-prov tak 2 000) ersätts av spann i löptext och täckningslistor per sida. matrigma 2 500 till 3 000, aon och i-prov 2 500 till 3 000, alva 1 800 till 2 200, arbetspsykologiska 1 500 till 2 000, deduktivt 1 500 till 2 000, spatial 1 200 till 1 600, cubiks 1 200 till 1 500.
- Alla sex 301:or behålls med ett nytt villkor: H2 med den omdirigerade sidans huvudord i övre halvan, med stabilt id. aon-personlighetstest bär ADEPT-15.
- Nytt i prio 1: /verktyg/personlighetstest med Big Five (tillägg, titel och H1 som ägarbeslut). Var "orörd" i v2.
- i-prov äger mönstring och polisens provord. Titeln får "mönstring", och avsnittet flyttas upp.
- logiska-tester leder med "Logiktest" i titel och H1.
- Nya ord på befintligt innehåll: syllogismer (deduktivt), Ravens progressiva matriser (matrislogik), "matristest" flyttat dit.
- cubiks-logiks-test får leverantörsmallens struktur (var "mallen, kort").
- "Big Five" ut ur personlighetstest-jobb-guides seoTitle.
- SHL ur släppet till prio 2, tidigast 3 feb med villkor. Prio 2 får gå från 3 feb (v2: inget nytt förrän efter kärnuppdateringen).
- Nya fasta datum: försteg 13 jan, släpp 19 jan (v2: cirka 13 till 15 jan respektive senast cirka 20 jan).
- Dataregeln: gratisprovens n anges i prov, inte personer. Femregeln bara på inloggade data. D1 på v3 ensam (1 140 prov). Syllogism per undertyp, Big Five-fördelning och mönstringens deltest är för lite underlag.
- Konvertering: uppmaning 1 på leverantörssidorna är provdatum. Premium nämns inte i sakavsnitt.
- Ankarregeln utökad med arton nya ankare.
- Kontrollsidornas länkar till 301-adresser byts, utan annan ändring.
- Faktakontroller per sida tillagda (Assessio, Alva, Aon, Plikt- och prövningsverket, Riksrevisionen, Talogy, SHL). Felaktig mening om MAP-formatet på matrigma-test rättas.
- Prio 2 och 3 rangordnade med villkor. IQ och Mensa prio 3, aldrig på logiska-tester. Vi avstår från MBTI, EQ och SJT.
- Ägarbesluten utökade med Big Five-titeln, prio 2 från 3 feb och SERP-avläsning för tolv sökord.
- Statistiksidan efter släppet gäller som i v2 med samma tre villkor.

**Version 2 (2026-12-28):** godkänd av A, B och C. Se docs/plan-omtag-tester-2026-12-28.md.

- 2026-12-28 kväll, ägarbeslut: fördelningströskeln sänks från 100 till 80, så D9 (89 planer) publiceras. D4 publiceras i släppet med v7g-q25-poly-rotate-walk (46 test, 42 personer), som tas ur banken i samma commit.

- 2026-12-30, händelse att räkna med vid avläsningen 2 feb: pappersvikningens bilder ritades om, och det frivilliga exemplet "Så funkar pappersvikning" lades till på /artiklar/i-prov, /artiklar/rotation-test-guide och /verktyg/rekryteringstester/prova (typ=spatial och iprov, noindex). Ingen befintlig text, rubrik, länk, metadata eller updated ändrades. Avviker någon av de två artiklarna från klustret prövas den här händelsen först. Även övningskortens mått på de tre sidorna (baslinje-ovningskort-2026-12-29.csv) ska läsas med datumet i minnet. Commit: feat(tester): riktigt papper i pappersvikningen.

- 2026-12-30, händelse att räkna med vid avläsningen 2 feb: tärningarna ritades om och frågorna byttes. På /artiklar/i-prov tillkom en löst uppgift med två tärningar (sp-art-iprov-kub2), exemplet "Så funkar tärningarna" och tre meningar, och en mening om "vilken av fyra" rättades. På /artiklar/rotation-test-guide tillkom samma exempel och en tabellrad om utvikt tärning. Antalet uppgifter gick från "över 3 500" till "över 4 300" på /priser, /om-oss, /verktyg/rekryteringstester och i slutkorten. Rubriker, länkar, metadata, id och updated är oförändrade. Ägarbeslut att inte vänta till efter 2 feb. Avviker någon av sidorna från klustret prövas den här händelsen tillsammans med pappersvikningen ovan. Commit: feat(tester): nya tärningar.
