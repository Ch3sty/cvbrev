# Omtag v3, agent A: struktur per befintlig sida (2026-12-28)

Underlag till C:s plan v3. Inget är ändrat på sajten. Läst: plan v2 (docs/plan-omtag-tester-2026-12-28.md), mina rapporter omtag-tester-a-*.md, C:s sökordskarta (omtag-v3-c-sokordskarta-2026-12-28.md och sokordskarta.csv), rubrikerna och frontmatter på origin/main (56d419d5) och en ny GSC-kontroll av sida per fråga för 19 huvudord (17 nov till 15 dec mot 19 till 27 dec, dataState all, tillfälligt skript raderat).

Märkning: **mätt** (planeraren, GSC eller koden), **Google** (Googles dokumentation), **etablerat**, **bedömning**. Volymer är planerarens svenska månadsvolym efter C:s variantrensning.

---

## 1. Svaret först

1. **Jag håller med C i allt väsentligt:** alla sex 301:or med H2-villkoret, längdspann i stället för tak, i-prov som ägare av mönstring och polisprov, SHL till prio 2 och "Logiktest" först i titeln på logiska-tester.
2. **Tre invändningar som ändrar planen:**
   - **/verktyg/personlighetstest ska in, men målet är Big Five-orden, inte "personlighetstest".** Vi rankar i praktiken inte på "personlighetstest" (mätt: 1 visning 17 nov till 15 dec och 3 visningar 19 till 27 dec, mot cirka 3 600 sökningar i månaden). Placeringen 10 och 20 i kartan bygger alltså på enstaka visningar. Sidan har redan en H2 "Bygger på femfaktormodellen (Big Five)" och "Big Five" i description (mätt). Det som saknas är ordet i titel och H1, och att personlighetstest-jobb-guide slutar konkurrera med "Big Five" i sin titel.
   - **Kontrollsidan stanine-testresultat länkar till två av 301-adresserna** (adaptive-matrigma, logiktest-tips), och alva-labs-personlighetstest till adaptive-matrigma (mätt). Där byts bara adressen i länken, inte ankartexten eller något annat, och bytet loggas i kontrolloggen.
   - **IQ och Mensa är prio 3, inte prio 2.** De kräver både ett nytt prov och en ny adress. De får aldrig läggas på logiska-tester.
3. **Prio 2 kan gå tidigare än plan v2 tillåter**, från 3 feb: nya adresser som inte ändrar omtagets sidor utöver en tillagd länk (bedömning, avsnitt 5).

---

## 2. Ställning till C:s förslag

| C:s förslag | Ställning | Skäl |
|---|---|---|
| Alla sex 301:or behålls, med villkoret att den mottagande sidan har en H2 som bär den omdirigerade sidans huvudord | **Håller med** och skärper villkoret: H2:n ska stå i övre halvan av sidan, och dess id ska vara stabilt så att interna länkar kan peka på avsnittet | Mekanism: en 301 för över länksignaler, inte relevans. Utan avsnittet finns det inget på målsidan som matchar "adaptive matrigma" (590, där satelliten står på 12,5 efter raset, mätt). Sammanslagningar tappar ofta något i början (etablerat). Det accepteras, eftersom Google i dag växlar mellan tre eller fyra egna sidor på "matrigma" och "logiktest" (mätt) |
| Längdspann (matrigma 2 500–3 500, aon och i-prov 2 500–3 000, alva 1 800–2 500, arbetspsykologiska 1 500–2 000) | **Håller med**, med två regler för att spannen inte ska fyllas med fyllnad: (1) spannet räknar löptext, inte uppgifter, lösningar och tabeller; (2) varje H2 ska kunna kopplas till ett undertema med volym i kartan, en faktafråga om testet eller egen data. Det som inte klarar det stryks oavsett längd | Google: det finns inget rekommenderat antal ord. Ägarens invändning mot kraftiga kortningar och C:s täckningslistor pekar åt samma håll. Strykningen gäller allmänna råd, upprepningar och delar som hör till andra test, inte teman med volym (bedömning) |
| /verktyg/personlighetstest in i prio 1 som tillägg | **Håller med, med invändning om målet** | Se 1.2. Realistiskt mål är Big Five-svansen, cirka 1 100 till 3 200 i månaden (big five test 480, femfaktormodellen 480, big five personlighetstest 260 med flera, mätt). Där matchar sidan intentionen exakt: den är ett Big Five-test. "personlighetstest" 3 600 är ett långsiktigt mål, inget som tillägget kan förväntas flytta (bedömning) |
| logiska-tester leder med "Logiktest" (880 mot 260) | **Håller med**, men "logiska tester" ska stå kvar i titeln som andra led | Mätt: sidan rankade 7,8 på "logiska tester" före raset (291 visningar på fyra veckor) och har 2 282 GSC-visningar på ordet totalt, mot 86 på "logiktest" där logiktest-tips var Googles sida (311 visningar, 10,3). Båda orden i titeln, "Logiktest" först |
| SHL till prio 2 | **Håller med** | 360 svenska sökningar, "shl test" 140, noll visningar i dag (mätt). En ny adress i samma släpp gör avläsningen grumligare utan att ge volym av betydelse (bedömning) |
| i-prov äger mönstring och polisprov | **Håller med**, med en rättelse | H2:n "Mönstringens tester: var kommer I-provet in?" finns redan (mätt), men först efter de sex deltesterna. Den flyttas upp till direkt efter faktatabellen och får ordet i titeln. "mönstring test" 320 har noll visningar (mätt), så ordet saknas där Google väger tyngst: titel, H1 och tidigt avsnitt |
| MapTQ och ADEPT-15 till aon-cut-e-test | **Håller med om ADEPT-15** (Aons eget personlighetstest, sidan aon-personlighetstest finns redan). **MapTQ ska beläggas** mot Aons egen dokumentation innan det står på sidan | Jag kan inte bekräfta att MapTQ är ett Aon-test. Om det inte går att belägga utgår avsnittet. Inga påståenden utan källa (ägarens regel) |
| cubiks-logiks-test får hel leverantörsmall | **Håller med** | Cirka 500 säker volym, mer än MAP och SHL (mätt) |
| Syllogismer på deduktivt-induktivt, Ravens matriser på matrislogik | **Håller med** | Syllogismer 720 och Ravens 320+90+50, med noll visningar i dag (mätt). Båda passar sidans intention och har ingen annan ägare |
| IQ och Mensa som prio 2 eller 3 | **Invändning: prio 3** | Ingen befintlig sida matchar intentionen (att göra ett test och få ett tal). Det kräver ett nytt prov, en ny adress och svensk SERP-avläsning. På logiska-tester skulle det späda ut logiktest-intentionen och skapa kannibalisering (bedömning) |

---

## 3. Gemensamt för alla sidor i prio 1

**Ordning på sidan (gäller alla mallsidor):** H1, svar först (40–70 ord, utan rubrik), faktatabell, provet som första eller andra H2, sedan undertemana i fallande volym, därefter vanliga frågor, källor och avslutande uppmaning. Undantag anges per sida.

**Konvertering utan att störa rankingen (bedömning, mekanism inom parentes):**
- **Provet är både ranking och konvertering.** Det står högt därför att det matchar intentionen "öva gratis" (relevans och sidans syfte), och det är också första steget mot konto.
- **Uppmaning 1** står i provets resultat: "Gör hela simuleringen med gratiskonto" (konto). Den syns bara för den som gjort provet och tar ingen plats från huvudinnehållet.
- **Uppmaning 2** står efter sista sakavsnittet: Premium eller Träningspaketet, med pris och kampanjmärkning enligt reglerna. Inget pris, ingen Premium-rad och inget säljkort före första H2 (kvalitetsbedömarnas riktlinjer: säljytor som trycker undan huvudinnehållet är ett negativt drag).
- Menyns Premium-kort och den fasta mobilknappen (StickyMobileCTA) lämnas. Den är en liten list, inte en påträngande interstitial (Google: påträngande interstitialer är det som räknas negativt).

**Schema (Google: strukturerad data är ingen direkt rankingfaktor):** befintligt BlogPosting, BreadcrumbList och FAQPage ur frontmatter behålls. FAQ-utdrag visas sedan 2023 bara för auktoritativa myndighets- och vårdsajter (Google), så FAQPage ger ingen synlig effekt men skadar inte så länge frågorna står synligt på sidan. Inga nya schematyper i släppet. Dataset hör till statistiksidan efter släppet.

**`updated`** ändras på de sidor som skrivs om, eftersom innehållet ändras. Inte på kontrollerna.

### 3.1 Ankarregeln, uppdaterad med kartan

Exakt huvudord som ankare bara mot ägaren (bedömning, mekanism: ankartext anger målsidans ämne). Nytt mot plan v2 är markerat med *.

| Ankare | Ägare |
|---|---|
| logiktest, logiska tester, logiskt tänkande*, problemlösningstest* | logiska-tester |
| rekryteringstester, begåvningstest*, kognitiva tester* | /verktyg/rekryteringstester |
| matrigma, matrigma test, adaptive Matrigma*, Assessio test* | matrigma-test |
| MAP-test | map-test-personlighetstest |
| Alva Labs logiktest / Alvas personlighetstest | alva-labs-logiktest / alva-labs-personlighetstest |
| Aon-testet, cut-e, ADEPT-15* | aon-cut-e-test |
| Cubiks, Logiks, Talogy | cubiks-logiks-test |
| I-provet, mönstringens test*, polisens begåvningstest* | i-prov |
| krav för att bli polis | krav-for-att-bli-polis (kontroll, länkas till, ändras inte) |
| personlighetstest, personlighetstest gratis, Big Five-test*, femfaktormodellen* | /verktyg/personlighetstest |
| personlighetstest vid rekrytering | personlighetstest-jobb-guide |
| färgtest, DISC* | personlighet-farg (kontroll) |
| matristest*, Ravens matriser*, matrislogik | matrislogik-test-guide |
| syllogismer*, deduktiv slutledning, induktiv slutledning | deduktivt-induktivt-test |
| spatial förmåga | rotation-test-guide |
| talserier, talföljder* | talserier |
| ordförståelse, ordtest* | ordforstaelse-test |
| logiktest exempel | logiktest-exempel-med-losningar |
| stanine, C-skalan | stanine-testresultat |
| arbetspsykologiska tester, psykometriska test* | arbetspsykologiska-tester |
| SHL-test | ingen länk förrän shl-test finns (prio 2) |

Två mätta skäl till ändringarna: "matristest" gav matrigma-test 12 visningar på plats 8,3 före raset (mätt), så matrigma-test ska inte bära ordet. "problemlösningstest" ligger i dag på tre egna sidor samtidigt (logiktest-arbetsintervju 17,4, logiska-tester 46,0, logiktest-tips 59,1, mätt).

---

## 4. Disposition per sida

Volym i parentes är kartans månadsvolym för det undertema rubriken bär. "Ny" betyder att avsnittet inte finns i dag.

### 4.1 /artiklar/matrigma-test (tar emot adaptive-matrigma, matrigma-exempel-med-facit, assessio-test)

- **title (57):** Matrigma test: öva gratis med facit, adaptiv och klassisk
- **description (149):** Matrigma test från Assessio: fem uppgifter gratis utan konto, tio exempel med facit, adaptiv och klassisk version och vad C-skalan 0 till 10 betyder.
- **H1:** Matrigma test: öva gratis med tio exempel och facit, och så fungerar Assessios test
- **Längd:** 2 500–3 500 ord löptext.

| # | Rubrik | Undertema (volym) |
|---|---|---|
| 0 | Svar först: vad Matrigma är, adaptiv 12 minuter, klassisk 30 uppgifter på 40 minuter, C-skala 0–10, källa Assessio | matrigma test 1 900, matrigma 1 000 |
| 1 | H2 Matrigma test i siffror (faktatabell, källa per rad) | tid och "12 minuter" 130 |
| 2 | H2 Fem uppgifter i Matrigmas format, gratis och på tid. **Provet.** Uppmaning 1 i resultatet | gratis och öva 2 310 |
| 3 | H2 Tio Matrigma-exempel med facit, från lätt till svår. H3 Uppgift 1–3: en regel; H3 4–7: två regler; H3 8–10: sammanslagning. Lösning bakom "Visa lösning" i HTML | facit och exempel 420 (301-villkor) |
| 4 | H2 Adaptive Matrigma: så fungerar testet på 12 minuter. H3 Ett fel i början, förstör det resultatet? H3 Klassisk Matrigma: 30 uppgifter på 40 minuter | adaptiv 1 030 (301-villkor) |
| 5 | H2 Assessio test: Matrigma och MAP i samma inbjudan. H3 Problemlösningstest och andra namn i mejlet (Bloom, Ascend). H3 Ordning och sammanlagd tid. Länk "MAP-test" | Assessio 2 250 varav 1 000 varumärke; problemlösningstest matrigma 70 (301-villkor) |
| 6 | H2 Uppgiften flest missar på våra matriser (D4, och D3 som en mening med länk till matrislogik) | egen data, ingen volym |
| 7 | H2 Resultatet: C-skalan från 0 till 10. Länk "C-skalan" till stanine | resultat 70 + GSC "över medel" |
| 8 | H2 Tiden: så räcker minuterna. Bara det som gäller Matrigma | tid 130 |
| 9 | Vanliga frågor (4): går det att fuska, kan man göra om, hur många frågor, MAP samtidigt | fusk 50 men 434 GSC-visningar (mätt) |
| 10 | Källor, uppmaning 2 | |

Stryks från i dag: förberedelseveckan och vanliga misstag (allmänt, står på logiska-tester), "Om det gick dåligt" (står på logiska-tester under rekrytering), "Så gick det på provet" (D1 hör till logiska-tester).

### 4.2 /artiklar/logiska-tester (tar emot logiktest-tips, logiktest-arbetsintervju)

- **title (55):** Logiktest: öva gratis på logiska tester vid rekrytering
- **description (157):** Logiktest vid rekrytering: gör fem uppgifter gratis utan konto, se testtyperna och leverantörerna, skillnaden mot IQ-test och hur du tränar logiskt tänkande.
- **H1:** Logiktest: så fungerar logiska tester vid rekrytering, och så övar du gratis
- **Längd:** 1 800–2 500 ord.

| # | Rubrik | Undertema (volym) |
|---|---|---|
| 0 | Svar först: vad ett logiktest är, typerna, tid | logiktest 880, logiska tester 260, logik test 260 |
| 1 | H2 Gör ett logiktest gratis: fem uppgifter utan konto. **Provet.** Uppmaning 1 | öva och gratis cirka 930 |
| 2 | H2 Så gick det på provet: fördelningen av rätt svar (D1, enda platsen) | egen data |
| 3 | H2 Typerna av logiska tester och vem som använder dem (tabell typ × leverantör × tid, typankare till typsidorna) | logiska tester, logiskt test 90 |
| 4 | H2 Logiktest, begåvningstest och IQ-test: vad skiljer dem? "begåvningstest" länkas till hubben | begåvningstest (ägare hubben), IQ-frågan |
| 5 | H2 Logiskt tänkande: vad testet mäter och om det går att träna. H3 Vad forskningen säger om övning | logiskt tänkande cirka 400 (301-villkor) |
| 6 | H2 Logiktest vid rekrytering: när det kommer och hur det går till. H3 Testet på plats och omtest. H3 Frågor du kan ställa om resultatet | rekrytering och intervju cirka 230 + 816 GSC (301-villkor) |
| 7 | H2 Inför logiktestet: veckan före och testdagen (de allmänna råden, en gång på sajten). H3 Dyslexi eller svenska som andraspråk | tips cirka 40 |
| 8 | Vanliga frågor (3–4, bland annat problemlösningstest och fusk), källor, uppmaning 2 | problemlösningstest 50 |

Hubben äger "begåvningstest". Avsnitt 4 står kvar, eftersom skillnaden mot IQ-test är en sakfråga, men ankaret och titeln går till hubben. Mätt: på "begåvningstest gratis" delar sidorna redan på visningarna efter raset (hubben 29 på 25,2, logiska-tester 33 på 43,4).

### 4.3 /verktyg/personlighetstest (tillägg, ingen rad tas bort)

Tilläggsregeln gäller. Titeln och H1 bestämdes av ägaren 15 dec, så de är **ägarbeslut**.
- **title (58), ägarbeslut:** Personlighetstest gratis på Big Five: vad rekryteraren ser. I dag: "Personlighetstest gratis: vad rekryteraren läser ut av dig".
- **H1 (52), ägarbeslut:** Personlighetstest på Big Five, gratis och utan konto. I dag: "Personlighetstest, gratis och utan konto". Ändringen är att ord läggs till.
- **description:** orörd. Den har redan "femfaktormodellen (Big Five)" (mätt).

Tillägg under den befintliga H2:n "Bygger på femfaktormodellen (Big Five)":
| Tillagd rad | Undertema (volym) |
|---|---|
| H3 De fem faktorerna i femfaktormodellen (rubrik ovanför den lista som redan finns) | femfaktormodellen 480, fem faktor modellen 90, ocean big five 110 |
| H3 Big Five-test på svenska: därför IPIP (2–3 meningar, källan finns redan) | big five test 480, big five personlighetstest 260, big five test svenska 70 |
| H3 Big Five, HEXACO och NEO-PI (en mening var, med källa) | hexaco 90, neo pi 90+50 |
| En rad i "Olika sorters personlighetstest": MBTI eller Big Five | tar emot den som kommer från MBTI-sökningar; ingen egen sida (C) |
| Två frågor i FAQ: "Vad står OCEAN för?" och "Är Big Five samma sak som femfaktormodellen?" | ocean big five 110 |

Står orört: provet, resultatet, alla säljytor och uppmaningar, sparandetexterna och avsnittet "Det här sparas, och det här ser ingen annan" (datalagring rörs inte). Inga nya uppmaningar. Schema: WebApplication och FAQPage som i dag, FAQ-tilläggen följer med automatiskt.

Samtidigt på personlighetstest-jobb-guide: "Big Five" ut ur seoTitle (4.10). Mätt: "big five test svenska" landar i dag på guiden, på plats 61 och 70.

### 4.4 /artiklar/alva-labs-logiktest

- **title (58), oförändrad:** Alva logiktest: öva gratis och förstå resultatet 1 till 10. Den höll plats 9,3 på "alva logiktest" före raset (mätt), och titeln var inte problemet.
- **description (154):** Alva Labs logiktest: 20 matrisuppgifter med två minuter var. Gör fem gratis utan konto, se lösta exempel, vad 6, 7 eller 8 betyder och när du får göra om.
- **H1, oförändrad:** Alva Labs logiktest: så fungerar testet, så läser du resultatet och så övar du
- **Längd:** 1 800–2 500.

| # | Rubrik | Undertema (volym) |
|---|---|---|
| 0 | Svar först (med "Alva Labs test" i första meningen) | alva labs logiktest 320, alva logiktest 260, alva labs test 480, alva test 320 |
| 1 | H2 Alva Labs logiktest i siffror | |
| 2 | H2 Fem uppgifter i Alvas format, gratis och på tid. **Provet.** Uppmaning 1 | öva och gratis cirka 400 + 840/549/402 GSC |
| 3 | H2 Tre ritade exempel med lösning | exempel 50, facit 20 (100 GSC) |
| 4 | H2 Varför testet ska kännas svårt (adaptiviteten) | testspecifikt |
| 5 | H2 Resultatet: skalan 1 till 10 | resultat 30 |
| 6 | H2 Göra om testet: 24 månader och inga diagonaler | testspecifikt |
| 7 | H2 Personlighetstestet i samma utskick, länk "Alvas personlighetstest" | alva labs personlighetstest 140 |
| 8 | Vanliga frågor, källor, uppmaning 2 | |

### 4.5 /artiklar/aon-cut-e-test (tar emot aon-personlighetstest)

- **title (58):** Aon test (cut-e): moduler, ADEPT-15 och exempel att öva på
- **description (155):** Aon-testet, tidigare cut-e: korta moduler på 5 till 12 minuter med minuspoäng för fel. Modulerna, lösta exempel, ADEPT-15 och fem uppgifter att öva gratis.
- **H1:** Aon-testet (tidigare cut-e): modulerna, tiderna, lösta exempel och ADEPT-15
- **Längd:** 2 500–3 000.

| # | Rubrik | Undertema (volym) |
|---|---|---|
| 0 | Svar först | aon test 590 |
| 1 | H2 Aon-testet i siffror: modulerna och tiderna (tabell per modul) | |
| 2 | H2 Fem uppgifter i Aons format, gratis. **Provet** (typ enligt B och testansvarig). Uppmaning 1 | gratis och öva 260 |
| 3 | H2 Scales numerical: sant, falskt eller kan inte avgöra (löst uppgift) | 170 |
| 4 | H2 Deduktiv slutledning i Aon: scales lst (löst uppgift) | 150, varav "deduktiv slutledningsförmåga aon" 90 |
| 5 | H2 Scales verbal | 100 |
| 6 | H2 De induktiva modulerna: scales ix, clx och cls | 40 |
| 7 | H2 switchChallenge och gapChallenge | GSC i dag |
| 8 | H2 ADEPT-15: Aons personlighetstest. MapTQ som H3 bara om B belägger det | ADEPT-15 240 (301-villkor); MapTQ 200 villkorat |
| 9 | H2 Testet för lokförare | 120 |
| 10 | H2 Resultatet, kort, med länk till stanine | |
| 11 | Vanliga frågor, källor, uppmaning 2 | |

### 4.6 /artiklar/i-prov

- **title (60):** I-prov och mönstring: de sex deltesterna och lösta uppgifter
- **description (152):** I-provet är begåvningstestet vid mönstringen och i polisens antagning. Gör sex uppgifter gratis, se deltesterna, skalan 1 till 9 och vad polisen kräver.
- **H1:** I-provet: mönstringens begåvningstest, de sex deltesterna och polisens krav
- **Längd:** 2 500–3 000. B kontrollerar mot Plikt- och prövningsverket att "skalan 1 till 9" och provets namn stämmer.

| # | Rubrik | Undertema (volym) |
|---|---|---|
| 0 | Svar först | i provet 140 |
| 1 | H2 I-provet i siffror (Pliktverkets uppgifter) | |
| 2 | H2 Mönstringens tester: var I-provet kommer in (flyttad upp) | mönstring 1 120 |
| 3 | H2 Sex uppgifter som i I-provet, gratis. **Provet**, D7. Uppmaning 1 | mönstring test online 170 |
| 4 | H2 De sex deltesterna. H3 per deltest med en uppgift och typankare (talserier, ordförståelse, spatial förmåga) | i-provet 220 |
| 5 | H2 Är I-provet ett IQ-test? | iq test mönstring 140 + 110 + 70 + 50 |
| 6 | H2 Skalan 1 till 9 och vad som krävs | iq test mönstring skala 30, krav |
| 7 | H2 Polisens prövning: I-provet, psykologtest och personlighetstest. Länk "krav för att bli polis" | polisprov cirka 750 |
| 8 | H2 Vad ändrades från UNIQ | GSC i dag |
| 9 | H2 Så övar du fram till provdatumet (fyra veckor, bara I-provet) | |
| 10 | Vanliga frågor, källor, uppmaning 2 | |

Premium-raden som andra stycke tas bort (plan v2).

### 4.7 /artiklar/arbetspsykologiska-tester (förklarande, utan prov)

- **title (52), oförändrad:** Arbetspsykologiska tester: exempel på alla testtyper
- **description:** behålls i sak, kortas om B stryker SJT-exemplet.
- **H1:** Arbetspsykologiska tester vid rekrytering: testtyperna med exempel och dina rättigheter. Ordet "rekryteringstester" står inte i titel eller H1 (plan v2).
- **Längd:** 1 500–2 000. Sidan saknar prov med avsikt: den är jämförelsegrupp inom omtaget (plan v2 avsnitt 8).

Ordning: svar först; H2 Testtyperna, med ett kort exempel var (H3 per typ, en uppgift och länk till typsidan; arbetspsykologiska tester exempel 110, och mätt: "logiska tester vid rekrytering exempel" gav sidan 55 visningar på plats 8,1 före raset); H2 Psykometriska test: samma sak med ett annat namn (210); H2 När i processen testerna kommer; H2 Vem tolkar testerna och hur vet du att testet håller (EFPA, DNV); H2 Dina rättigheter: återkoppling och resultat; H2 Kan man vägra?; vanliga frågor; källor. "Öva gratis" länkas till hubben. "arbetspsykologiska test gratis" (110) landade före raset på logiska-tester på plats 7,4 (mätt). Det är provets intention, och den får provsidorna sköta.

### 4.8 /artiklar/deduktivt-induktivt-test

- **title (57):** Deduktiv och induktiv: skillnaden, test och lösta exempel
- **description (152):** Deduktiv och induktiv slutledning förklarad: skillnaden, syllogismer, fem deduktiva format med lösning och ett gratis test med fem uppgifter utan konto.
- **H1:** Deduktivt och induktivt: skillnaden, syllogismer och test med lösningar
- **Längd:** 1 500–2 200.

Ordning: svar först som ren definition (deduktiv 1 300, induktiv 590); H2 Deduktiv slutledning: reglerna är givna (deduktiv slutledningsförmåga 390); H2 Induktiv slutledning: du hittar regeln (260); H2 Fem deduktiva uppgifter, gratis (**provet**, D8b och D12 märkta "litet underlag", uppmaning 1); **H2 Syllogismer: alla, några och inga (ny; 720)**; H2 Fem format i deduktiva test (H3 per format); H2 Vilka leverantörer använder deduktiva test (SHL nämns utan länk tills shl-test finns; Aon-modulen länkas med "Aon-testet"); källor; uppmaning 2.

### 4.9 /artiklar/rotation-test-guide (spatial)

- **title (52) och H1, oförändrade:** Spatial förmåga: vad det är, exempel och gratis test
- **Längd:** 1 500–2 000 (plan v2 sade "omskriven och kortad").
- Ordning: definition först (spatial förmåga 1 300, ökande trend); H2 Vad betyder hög och nedsatt spatial förmåga? (behålls, 40+30+90); H2 Prova fem uppgifter (**provet**); H2 Uppgiftstyperna (H3 rotation, spegling, pappersvikning, tärningar, kuber); H2 Fällan: rotation mot spegling; H2 Så tränar du spatialt tänkande (90); H2 Yrken som kräver spatial förmåga; källor. Etymologi, SAOB och 1177 stryks (plan v2).

### 4.10 /artiklar/personlighetstest-jobb-guide

- **title (60):** Personlighetstest vid rekrytering: exempel och hur du svarar. I dag: "... 10 exempel och Big Five". Big Five lämnas till verktyget.
- **description (152):** Personlighetstest vid rekrytering mäter passning, inte rätt eller fel. Se exempel på påståenden, testen svenska arbetsgivare använder och hur du svarar.
- **H1, oförändrad.** **Längd:** 1 200–1 500 (C).
- Ordning: svar först (personlighetstest rekrytering 210, jobb 110); H2 Personlighetstesten svenska arbetsgivare använder (tabell: MAP, Alva, ADEPT-15, SHL OPQ, Hogan, Thomas PPA, belagt med leverantörernas egna sidor); H2 Exempel på påståenden och hur de tolkas (egna påståenden; rekrytering exempel 30, men 780 GSC-visningar); H2 Hur ska man svara?; H2 Färgtester och DISC i rekrytering (kort, länk "färgtest"); vanliga frågor; källor. Länk till verktyget med ankaret "Big Five-test".

### 4.11 Övriga sidor i prio 1, kortform

| Sida | title (oförändrad om inget anges) | Struktur som ändras | Volym som motiverar |
|---|---|---|---|
| cubiks-logiks-test | Cubiks test (Talogy Logiks): format, tider och övning | Hel leverantörsmall: svar först, siffror, provet, H2 per del (verbal, numerisk, abstrakt), H2 Från Cubiks till Talogy, resultat, FAQ. 1 500–2 000 | cirka 500 säker |
| matrislogik-test-guide | **Matrislogik och Ravens matriser: regeltyper och lösta test (58)** | Ny H2 Ravens progressiva matriser: testet bakom formatet. D2–D5 som plan v2. "matristest" som ord på sidan | ravens 320+90+50, matristest 70 |
| map-test-personlighetstest | oförändrad | Varsam: ramen, säljytan före H2 bort. Höll topp 10 (mätt) | map test 320 |
| talserier, ordforstaelse-test, logiskt-test-figurer | oförändrade | Varsam: provet och ramen. talserier behåller "Talserie eller talföljd?"; ordforstaelse får "ordtest" i svar först | talföljder 260, ordtest 720 |
| numeriskt-test-guide, verbalt-test-guide | oförändrade | Typsidans mall, 1 000–1 600 | 390, 900 |
| logiktest-exempel-med-losningar | oförändrad | Övningsark enligt plan v2 | 290 |
| /verktyg/rekryteringstester | oförändrad | Tabellerna enligt plan v2. "Kognitiva tester" läggs till som ord i tabellen "Våra prov". Övriga leverantörer som rader i "Testföretagen" (C) | begåvningstest 320, kognitiva 170+170+140 |
| alva-labs-personlighetstest, tester-hos-myndigheter | oförändrade | Ramen, enligt plan v2 | |

---

## 5. Release-ordning och tidsplan

Säsong (mätt, C): januari ligger 33 % över december, januari till mars är 32 % av året, och Matrigma, Alva, logiktest och Aon toppar i mars. Personlighetstest toppar i januari. Nästa kärnuppdatering kan komma från mitten av februari till april (bedömning utifrån två till fyra månader mellan uppdateringarna, etablerat).

| Datum | Steg | Varför just då |
|---|---|---|
| 29 dec–11 jan | Text enligt dispositionerna (B), skisser, ägarbesluten, D18. Inget live i klustret | Baslinjen ska vara ren |
| Tis 12 jan | Baslinje per kluster, kontroll och sida | Plan v2 |
| Ons 13 jan | **Försteg:** mallen, matrigma-test och logiska-tester med fem 301:or. Samma dag: Big Five-tillägget på /verktyg/personlighetstest, om ägaren säger ja till titeln | Bär störst volym (matrigma 7 800, logiktest 3 660) och ligger före januaritoppen. Personlighetsverktyget är en annan sidtyp med egna kontroller (färgsidorna) och stör inte avläsningen av mallen |
| Tis 19 jan | **Släppet:** resten, i den här ordningen inom samma deploy: i-prov, aon (med 301), alva, arbetspsykologiska, deduktivt, spatial, cubiks, personlighetsguiden, typsidorna, övningsarket, hubbens tabeller | Allt live före sista januariveckan och sex veckor före marstoppen |
| Ons 20 jan | URL-inspektion och begäran om indexering för de tio största | |
| Tis 2 feb | Avläsning: indexering, 301:orna, riktning | |
| **Från ons 3 feb** | **Prio 2 får gå live** (SHL först) om avläsningen 2 feb visar att indexeringen är i ordning | Avvikelse från plan v2 steg 8, se nedan |
| Tis 16 feb | Riktning mot kontrollerna | |
| Vecka 1 och 4 efter nästa kärnuppdatering | Avgörande avläsning | |

**Avvikelsen om prio 2 (bedömning):** en ny adress med egna sökord ändrar inte de omskrivna sidornas signaler. Den behöver vara crawlad före kärnuppdateringen och marstoppen. Villkor:
- Sidan delar inget huvudord med en befintlig sida.
- Omtagets sidor får högst en tillagd länk (raden i hubbens tabell finns redan som text och blir länk). Ingen text skrivs om.
- Inget nytt går live under en pågående kärnuppdatering.

Annars väntar prio 2 till efter uppdateringen.

**Kontrollerna:** stanine-testresultat länkar till adaptive-matrigma och logiktest-tips, och alva-labs-personlighetstest länkar till adaptive-matrigma (mätt). Länkarnas adress byts till slutadressen i försteget och ingenting annat ändras. `updated` ändras inte, och bytet noteras i kontrolloggen. Inga intervjuartiklar länkar till de sex adresserna (mätt), så den kontrollen är orörd.

---

## 6. Prio 2 och 3: strukturell bedömning av C:s listor

| Kluster | Volym (C, mätt) | Befintlig sida bär det? | Ny adress? | Kannibaliseringsrisk | Min prio |
|---|---|---|---|---|---|
| Big Five | cirka 3 200 | Ja, verktyget | Nej | Med guiden, åtgärdas i 4.10 | **1** |
| Mönstring och polisprov | 1 350 + 750 | Ja, i-prov | Nej | Med krav-for-att-bli-polis på "polis"-orden. Lös med ankarregeln: kraven dit, proven hit | **1** |
| Syllogismer, Ravens | 720, 460 | Ja, deduktivt och matrislogik | Nej | Ingen | **1** |
| Övriga leverantörer som tabellrader | Hogan, PI, Thomas, Saville cirka 2 500 alla språk | Ja: logikleverantörer på hubben, personlighetsleverantörer på personlighetsguiden | Nej | Låg, en rad var | **1** |
| SHL | 360 + 550 engelska | Nej | Ja, /artiklar/shl-test | Med deduktivt på "SHL" (i dag pekar SHL-länkar dit). Länkarna byts när sidan finns | **2**, från 3 feb |
| Predictive Index, Thomas GIA | 400, 390 | Nej | Ja, en adress var, bara med matchande prov | Låg | **2**, efter SHL |
| DISC | cirka 1 300 | Ja, personlighet-farg (kontroll) | Nej | Ingen | **2**, efter nästa kärnuppdatering |
| Yrken (flygledare, brandman, pilot) | 220–510, tvetydigt | Delvis, tester-hos-myndigheter | Nej | Låg | 2, rader |
| Engelska Alva-ord | 1 000 + 260 | Nej, inte utan en engelsk sida med hreflang | Ja (engelsk version) | Ingen mot svenskan | Utanför omtaget; hör till flerspråkighetsplanen |
| Färgprov (DISC-stil) | färg 2 700 + DISC 1 300 | Ja: provet på personlighet-farg, samma mönster som "provet på ägarsidan" | Nej | Ingen | **3**, efter kärnuppdateringen (kontroll) |
| IQ och Mensa | cirka 50 000 | Nej | Ja, en verktygssida (intentionen är att göra ett test). Svensk SERP läses först | Hög om det läggs på logiska-tester; låg på egen adress där logiska-tester länkar "IQ-test" dit | **3** |
| Blandprov i Wonderlic- eller PI-format | 130–400 | Ja, logiska-tester (blandprovet i plan v2) | Nej | Ingen | 3 |
| MBTI, EQ, SJT | 36 700 pop, 1 200, 650 | En rad på verktyget (MBTI) och arbetspsykologiska (SJT) | Nej | Ingen | Avstå |

---

## 7. Säkerhet

- **Hög:** att titel, H1 och tidiga H2:or ska bära de ord som saknas (mönstring, Big Five, logiktest, syllogismer). Volymen är mätt, och att vi saknar visningar på orden är mätt.
- **Medel:** att 301:orna med H2-villkoret behåller satelliternas ord. Det skulle ändras om avläsningen 2 feb visar att matrigma-test inte tar över "adaptive matrigma".
- **Låg:** att Big Five-tillägget flyttar "personlighetstest". Det skulle ändras om visningarna på huvudordet stiger på verktyget efter 13 jan.
- **Låg:** när och hur mycket rankingen kommer tillbaka. Det avgörs vid nästa kärnuppdatering (Google).

## Metod

- Rubriker, titlar och descriptions ur `git show origin/main:` för 24 testartiklar och två verktygssidor.
- Kartan aggregerad per ägarsida, bara representanter och svenska ord (tillfälligt skript i scratchpad).
- GSC: sida per fråga för 19 huvudord, två perioder, tillfälligt skript `scripts/_tmp-a-gsc.ts`, raderat.
- Teckenlängder räknade med node. Ingen fråga mot databasen.
