# Omtaget v3: exempeluppgifterna mot provbankerna och facit (testansvarig, 2026-12-28)

Granskat: skisserna i docs/design/skiss-omtag-tester-v3-2026-12-28/ mot koden på origin/main (56d419d5, 2026-12-27). Inget är ändrat på sajten eller i skisserna.

Märkning: **mätt** (maskinell jämförelse mot bankfilerna eller egen kontrollräkning), **bedömning** (mitt omdöme).

## 1. Svaren i korthet

**Fråga 1. Ligger några av exempeluppgifterna i den rättade provbanken?**

- Ingen uppgift i skisserna är identisk med en uppgift i en bank (mätt).
- Två av dagens artikelexempel är i praktiken samma uppgift som en aktiv bankuppgift. Det ena står på talserier (b8), det andra är f5 på matrigma-exempel-med-facit, som enligt planen flyttar till matrigma-test (c1). Se fynd 2 och 3.
- Det största problemet gäller provrutorna, inte exemplen. I a2, c1, c2, c3, c4 och c5 står "Visa lösning" inne i provrutan under "Uppgift 1 av 5". I bygget ritas provets uppgift 1 ur den rättade banken med artikelns fasta frö. Byggs skissen som den är ritad ligger en bankuppgift med facit i serverns HTML. Se fynd 1.

**Fråga 2. Är lösningarna rätt?**

- Av de nyskrivna uppgifterna har alla rätt svar utom en: "Åsikt och fakta" i b5 är inte entydig (fynd 4).
- En nyskriven förklaring är fel: fällan i "Andel av helhet" i b4 (fynd 5).
- En skissritad provuppgift har två rätta svar: rotationsfiguren i b3 (fynd 6). Den visas utan facit och är ritad för skissen, men får inte byggas så.
- Alla uppgifter ur dagens artiklar har rätt svar och rätt förklaring (mätt, varje uppgift löst utan facit och jämförd).

## 2. Fynd som kräver åtgärd

| Nr | Fynd | Var | Åtgärd |
|---|---|---|---|
| 1 | "Visa lösning" i provrutan. Provets uppgift 1 är en bankuppgift i bygget (ArtikelProv, fast frö per artikel). Enligt min omräkning av urvalet är uppgift 1 i dag v7g-v3-rot-04 på matrigma-test och alva-labs-logiktest och v7g-v3-vrid-15 på logiska-tester (alla i questionBankGrundV3.v7.json). | a2, c1, c2, c3, c4, c5 | Ta bort "Visa lösning" ur provrutan. Stryk i c1 "du ser rätt svar och förklaringen direkt efter varje uppgift" och i a2 anteckningen "Uppgifterna och lösningen till uppgift 1 ligger i serverns HTML". Provet visar rätt och fel, som b1 redan skriver. |
| 2 | ts-art-fam-andra (24, 25, 27, 30, 34, 39, svar 45) är bankens ts-g-andra-23 (25, 27, 30, 34, 39, svar 45) med ett extra tal först. Bankuppgiften är aktiv. Exemplet har öppet facit redan i dag. | b8 talserier | Ta ts-g-andra-23 ur banken (pensionerad_fran i nästa talserieversion). Familjen har 52 aktiva på grundnivån, så uttaget märks inte. Sidan rörs då inte, vilket passar den varsamma behandlingen. |
| 3 | matrigma-f5 har samma första och tredje rad, samma regel och samma rätta figur som v7a-v3-antal-03 (questionBankAvanceradV3.v7.json, aktiv). Den som läst lösningen kan svaret på bankuppgiften. | c1, om planens "flyttas från exempel-med-facit" gäller | Byt f5 mot en ny uppgift när exemplen flyttas. Ta inte bankuppgiften: familjen antal-andras har bara 4 aktiva på avancerad nivå i bankversion 3. Används C:s nyritade exempel 2 till 10 i stället försvinner f5 med 301:an. |
| 4 | "Åsikt och fakta": texten säger "Enligt HR-chefen har introduktionen gjort att nyanställda kommer in snabbare", påståendet upprepar samma sak och facit är "går ej att avgöra". "Sant" går att försvara: SHL:s instruktion för Verify räknar, så vitt jag minns den, både uppgifter och åsikter i texten som grund för sant (verifieras av C mot källan). I de bankuppgifter jag läst står källan med i påståendet när texten återger någon ("enligt forskning"), så våra egna test prövar aldrig den här gränsen. | b5 | Skriv om påståendet så att det går utöver åsikten, till exempel "Mätningar visar att nyanställda kommer in i arbetet snabbare". Då är "går ej att avgöra" entydigt. |
| 5 | Fälltexten är fel. "C får den som delar Nord med bara Väst" stämmer inte: 150 delat med 200 är 75 procent. C (37,5 procent) är 150 delat med 400, alltså Nord delat med Nord plus Syd. D (60 procent) är Nord delat med Syd. | b4, Andel av helhet | Ny text: "C får den som glömmer Väst i summan och delar 150 med 400." Svaret B är rätt. |
| 6 | Provrutans figur har två rätta svar. A är originalet vridet ett kvarts varv, men C är originalet vridet ett halvt varv och alltså också "samma figur, bara vriden". | b3, provrutan | Ritad för skissen och utan facit. Får inte byggas så. Byt C mot en spegling om bilden ska användas. |
| 7 | Tabellen "Exempel ur texten ovan" ger facit till uppgiften som står i provrutan. I bygget kommer provets uppgift ur verbalbanken, och då pekar "texten ovan" på fel text. | b5 | Lägg apptexten som ett eget fast exempel under rubriken "Sant, falskt och går ej att avgöra", utanför provrutan. |
| 8 | gapChallenge-exemplet har tre former i ett rutnät om 4x4. Dagens artikel har fyra former (cirkel, kvadrat, triangel, stjärna) och kräver två steg. Skissens variant löses i ett steg och lämnar tomma rutor kvar, vilket inte är formatet. | c3 | Behåll dagens exempel 4 eller bygg det nya med fyra former. C verifierar formatet mot Aons övningsmaterial. |

## 3. Mindre anmärkningar (bedömning)

- **Svårighetsgrad i c1 och c2.** Exempel 4, 6 och 7 i c1 och exempel 2 i c2 är byggda så att raden bestämmer en egenskap och kolumnen en annan. Det är mönstret vår egen bankregel 1 förbjuder, eftersom svaret går att läsa av utan att förstå matrisen. I c1 exempel 5 följer fyllningen alltid formen (cirkeln är alltid svart), så de två reglerna är i själva verket en. Svaren är rätt, men stegen "två regler samtidigt" blir lättare än rubriken lovar. Byt minst 6 och 7 mot kopplade mönster av samma slag som matrigma-f4 och f9.
- **c2 exempel 1** står som texttecken med tre alternativ. Rita det som de andra, med sex alternativ.
- **c5.** Den induktiva (tre, fyra, fem hörn) och den numeriska (120, 150, 180) är mycket lätta för en sida om SHL Verify. Märk dem som lätta eller gör dem ett steg svårare. Den deduktiva uppgiften i provrutan är bra: flytta den till avsnittet "Det deduktiva deltestet", som i dag saknar löst uppgift (planens krav 5.14 punkt 4).
- **a4, SJT.** Skissen har strukit meningen om att ersättning kräver chefens godkännande. Utan den går det inte att se varför svaret "inte går utöver dina befogenheter". Lägg tillbaka den.
- **a2 uppgift 3.** "Den vanligaste fällan i deduktiva test" är obelagt. Skriv "en vanlig fälla".
- **b5, raden Sant.** "Appen lanserades under första kvartalet" kräver att läsaren vet att mars ligger i första kvartalet, på en sida som lär ut att bara texten räknas. Byt till ett påstående som följer direkt, till exempel "Appen laddades ned fler än 40 000 gånger under första kvartalet".
- **b2, ordningsuppgiften.** Mötena heter A till D och alternativen heter A till D. Ge mötena andra namn.
- **b4, Flera steg.** Lägg till "året efter" i frågan: "Hur många fler arbetar i produktion året efter?"
- **Samma uppgift på flera sidor.** 2, 6, 12, 20, 30 står i a2 och b7. Jackorna (240 till 300) står i b7 och c4, och samma tal i b4:s provruta. Truckkortspremissen står i a4, b2, c4 och c5. Syllogismen med konsulterna står i b2 och b7 med olika ortsnamn. Variera, så att den som läser flera sidor inte möter samma facit igen.

## 4. Uppgift för uppgift

"Nej" i bankkolumnen betyder att ingen bankuppgift har samma rutnät, serie, ord, figur eller text (mätt). Syskon anges där de finns.

### a2 logiska-tester (granskad version 21:13)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan, uppgift 1 (former och prickar) med "Visa lösning" | Ritad för skissen | Nej som ritad. I bygget är uppgift 1 bankens v7g-v3-vrid-15 | Ja, A | Fynd 1: visa utan facit |
| Logiskt tänkande 1: 2, 6, 12, 20, 30 | Samma serie som b7 uppgift 2 | Nej | Ja, 42 | Byt serie, den står redan i b7 |
| Logiskt tänkande 2: Lina och körkortet | Nyskriven | Nej | Ja | Ingen |
| Logiskt tänkande 3: tulpanerna | Nyskriven | Nej | Ja, går inte att avgöra | "en vanlig fälla" |

### a4 arbetspsykologiska-tester (21:11)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Matriser: prickar 1, 2, 3 och så vidare | Dagens artikel | Nej | Ja, fem | Ingen |
| Deduktiv: truckkort och introduktion | Dagens artikel | Nej | Ja, A | Ingen |
| Numeriskt: Nord och Syd | Dagens artikel | Nej | Ja, Nord (30 mot 16 procent) | Ingen |
| Verbalt: återvinningscentralen | Dagens artikel | Nej | Ja, går ej att avgöra | Ingen |
| Talserie: 3, 8, 18, 38, 78 | Dagens artikel | Nej | Ja, 158 | Ingen |
| Spatial: L-figuren | Dagens artikel, omskriven till öppen fråga | Nej | Ja, nedåt | Ingen |
| Ordförståelse: GRUNDLIG | Dagens artikel | Nej, ordet finns inte i ordbanken | Ja, B | Ingen |
| SJT: den försenade leveransen | Dagens artikel, kortad | Ingen SJT-bank finns | Rimligt svar, men premissen är struken | Lägg tillbaka meningen om chefens godkännande |

### b1 matrislogik-test-guide (21:08)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan, uppgift 1 (pilar), utan facit | Ritad för skissen | I bygget bankens uppgift, visas med rätt och fel | Inget facit visas | Ingen, rätt hållning |
| Matris 1 (matrislogik-u1) | artikelfigurer/matriser.json, recept v7g-3c-lant-04 | Nej. Receptet är pensionerat från bankversion 3. Syskon: v7g-q7-ray-count-latin (aktiv) har samma tre figurer och samma rätta figur i annan uppställning | Ja, B | Ingen, se avsnitt 5 |
| Matris 2 (matrislogik-u2) | Recept v7g-3c-lform-03, pensionerat | Nej | Ja, D | Ingen |
| Matris 3 (matrislogik-u3) | Recept v7g-3c-tva-03, pensionerat | Nej | Ja, F | Ingen |
| D4, uppgiften flest missade | Väljs av skriptet | Tas ur banken i samma commit | Kontrolleras när den är vald | Planens villkor gäller |

### b2 deduktivt-induktivt-test (21:12)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan: Ahmed och truckkortet, utan facit | Dagens artikel | Nej | Ja, C | Ingen |
| Syllogism 1, 2 och 3 | Dagens artikel | Nej | Ja: B, A, B | Ingen |
| Villkorskedja (ärende 114) | Dagens artikel | Nej | Ja, C | Ingen |
| Ordningsuppgift (fyra möten) | Dagens artikel | Nej | Ja, C | Byt mötenas namn |
| Sanningssägare och lögnare | Dagens artikel | Nej | Ja, B, entydig | Ingen |
| Tabellpussel (Alma, Bea, Carl) | Dagens artikel | Nej | Ja, C | Ingen |
| Det som inte kan stämma (pärmarna) | Dagens artikel | Nej. Banken har pärmuppgifter med andra färger och villkor | Ja, D | Ingen |

### b3 rotation-test-guide (21:08)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan: figuren som är vriden, utan facit | Ritad för skissen | Nej | Nej, både A och C är rätt | Fynd 6 |
| Tärningen | Dagens artikel | Nej | Ja, B (sex) | Ingen |
| Vridningen (väderstreck) | Dagens artikel | Nej | Ja, C (väster) | Ingen |
| Original, vriden, speglad | Ritade för skissen | Nej | Ja | Ingen |
| Pappersvikningarna som behålls (sp-art-u1-vik, sp-art-u1-ihop, sp-art-u1-kub) | Dagens artikel | Nej. sp-art-u1-ihop slutar i samma vikta figur som sp-g-d-03, men arket har andra hål | Inte ritade i skissen, facit i datafilen | Ingen |

### b4 numeriskt-test-guide (21:12)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan: Region Syd, utan facit | Dagens artikel | Nej | Ja, B | Ingen |
| Procentuell förändring (80 till 100) | Dagens artikel | Nej | Ja, B | Ingen |
| Andel av helhet (150, 250, 200) | Dagens tal, nya alternativ och ny fälltext | Nej | Svaret ja (B). Förklaringen nej | Fynd 5 |
| Flera steg (400 och 500 anställda) | Nyskriven | Nej | Ja, B (50), entydig | Lägg till "året efter" |

### b5 verbalt-test-guide (21:12)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan och tabellen: appen | Dagens artikel | Nej | Ja, men raden Sant är svag | Fynd 7, byt Sant-påståendet |
| Starka ord (hemifrån två dagar) | Nyskriven | Nej | Ja, C, entydig | Ingen |
| Åsikt och fakta (HR-chefen) | Nyskriven | Nej | Nej, inte entydig | Fynd 4 |

### b6 i-prov (21:08)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan: talserien 12, 30, 15, 26, 18, 22, utan facit | Ritad för skissen | Nej | Ja, A (21 och 18) | Ingen |
| 1 Synonymer, ANSTRÄNGANDE (of-art-iprov-syn) | Dagens artikel | Nej | Ja, B | Ingen |
| 2 Pappersvikning (sp-art-iprov-ihop) | Dagens artikel | Nej | Ja, C, kontrollräknad vikning för vikning | Ingen |
| 3 Talserier (ts-art-iprov) | Dagens artikel | Nej | Ja, C (47 och 105) | Ingen |
| 4 Motsatsord, SÄLLAN (of-art-iprov-ant) | Dagens artikel | Nej | Ja, C | Ingen |
| 5 Tärningar (sp-art-iprov-kub) | Dagens artikel | Nej. Startbilden är densamma som i sp-a-c-30, sp-g-c-09 och sp-g-c-15, men tärningen, alternativen och facit är andra | Ja, B, kontrollräknad | Ingen |
| 6 Pappersvikning med klipp (sp-art-iprov-klipp) | Dagens artikel | Nej | Ja, A, kontrollräknad | Ingen |

### b7 logiktest-exempel-med-losningar (21:08)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| 1 till 3, sifferserier | Dagens artikel | Nej | Ja: 24, 42, 11 | Ingen |
| 4 till 6, figurserier (logik-u4, u5, u6) | Dagens artikel | Nej. logik-u5 har samma rätta figur som fs-a-vrid-16, men serien och regeln är andra | Ja: A, C, D | Ingen |
| 7 till 9, matriser (logik-u7, u8, u9) | Dagens artikel | Nej | Ja: A, E, E, kontrollräknade | Ingen |
| 10 till 12, deduktiva | Dagens artikel | Nej | Ja: C, A, D | Ingen |
| 13 till 16, verbal logik | Dagens artikel | Nej | Ja: falskt, går inte att avgöra, sant, falskt | Ingen |
| 17 och 18, analogier (logik-u18) | Dagens artikel | Nej | Ja: D, C | Ingen |
| 19 och 20, numeriska | Dagens artikel | Nej | Ja: 25 procent, 396 kronor | Ingen |

### b8 talserier (21:08)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan: 8, 11, 17, 26, 38, utan facit | Ritad för skissen | Nej | Ja, C (53) | Ingen |
| ts-art-fam-andra (ett av de åtta regelexemplen) | Dagens artikel | Ja i praktiken: talserierV1/bankGrund.json, ts-g-andra-23 | Ja, 45 | Fynd 2: ta bankuppgiften ur banken |
| Övriga sju regelexempel, tolv uppgifter och ts-art-p1 | Dagens artikel | Nej | Ja, alla 20 kontrollräknade | Ingen |

### c1 matrigma-test (granskad version 21:09)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan, uppgift 1 (pilar) med "Visa lösning" | Samma uppgift som dagens matrigma-e2 | Nej. I bygget är uppgift 1 bankens v7g-v3-rot-04 | Ja, D | Fynd 1 |
| Exempel 1 (form och fyllning) | Dagens matrigma-e1 | Nej | Ja, C | Ingen |
| Exempel 2 (vridning) | Nyritad av C | Nej | Ja, B | Ingen |
| Exempel 3 (antal) | Nyritad av C | Nej | Ja, C | Ingen |
| Exempel 4 (antal och form) | Nyritad av C | Nej | Ja, C | Parallellt mönster, se avsnitt 3 |
| Exempel 5 (form och fyllning) | Nyritad av C | Nej | Ja, D | Reglerna sammanfaller, se avsnitt 3 |
| Exempel 6 (vridning och fyllning) | Nyritad av C | Nej | Ja, E | Parallellt mönster, byt |
| Exempel 7 (antal och fyllning) | Nyritad av C | Nej | Ja, F | Parallellt mönster, byt |
| Exempel 8 (lägg ihop) | Nyritad av C | Nej | Ja, B | Ingen |
| Exempel 9 (det gemensamma stryks) | Nyritad av C | Nej | Ja, B | Ingen |
| Exempel 10 (bara det gemensamma) | Nyritad av C | Nej | Ja, A | Ingen |
| D4 | Väljs av skriptet | Tas ur banken i samma commit | Kontrolleras när den är vald | Planens villkor gäller |

### c2 alva-labs-logiktest (21:09)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan, uppgift 1 (trianglar) med "Visa lösning" | Ritad för skissen | Nej. I bygget är uppgift 1 bankens v7g-v3-rot-04 | Ja, D | Fynd 1 |
| Exempel 1 (varje form en gång) | Nyskriven, texttecken | Nej | Ja, B | Rita med sex alternativ |
| Exempel 2 (två regler) | Nyritad av C | Nej | Ja, D | Parallellt mönster |
| Exempel 3 (stryk det gemensamma) | Nyritad av C | Nej | Ja, D | Ingen |

### c3 aon-cut-e-test (21:11)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan, figurserie (pilen) med "Visa lösning" | Ritad för skissen | Nej som ritad. I bygget ur figurseriebanken | Ja, B | Fynd 1 |
| Scales numerical (Norr och Syd) | Nyskriven | Nej | Ja, sant | Ingen |
| gapChallenge 4x4 | Nyskriven, ersätter dagens exempel 4 | Nej | Ja, A, entydig | Fynd 8 |

### c4 cubiks-logiks-test (21:09)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan, figurserie (antal och form) med "Visa lösning" | Ritad för skissen | Nej som ritad. Dagens prov på sidan är numeriskt och dras ur banken | Ja, C | Fynd 1 |
| Verbal (Kim och truckkortet) | Dagens artikel | Nej | Ja, går inte att avgöra | Ingen |
| Numerisk (jackorna) | Dagens artikel, samma som b7 uppgift 19 | Nej | Ja, B | Variera mot b7 |
| Abstrakt (pricken i hörnen) | Nyritad | Nej. De gamla bankerna V4 och V5 har en matris med samma idé, men de dras inte till nya test | Ja, B | Ingen |

### c5 shl-test (21:10)

| Uppgift | Källa | Finns i bank | Lösningen stämmer | Åtgärd |
|---|---|---|---|---|
| Provrutan, deduktiv (Kim och nattskiftet) med "Visa lösning" | Nyskriven | Nej. I bygget ur deduktivbanken | Ja, B, entydig | Fynd 1. Flytta uppgiften till det deduktiva avsnittet |
| Induktiv (hörn som ökar) | Nyritad | Nej | Ja, C | Mycket lätt |
| Numerisk (order per kvartal) | Nyskriven | Nej | Ja, 210 | Mycket lätt, saknar alternativ |

### Övriga skisser

a1, a3, a5, a6, a7 och c6 har inga uppgifter med facit. Personlighetspåståendena i a3, a5 och c6 har inga rätta svar och visas inte som om de hade det.

## 5. Syskon i banken, utan krav på åtgärd (bedömning)

Fyra artikelexempel delar figurer, regel och rätt figur med en aktiv bankuppgift, men i en annan uppställning. Alla är latinska kvadrater med tre figurer, där det bara finns tolv möjliga uppställningar och var tredje har samma svar. Jag räknar dem inte som samma uppgift.

| Artikelexempel | Bankuppgift | Bankfil |
|---|---|---|
| matrislogik-u1 (b1) | v7g-q7-ray-count-latin | questionBankGrund.v7.json |
| matrigma-f2 | v7g-v3-lform-01 | questionBankGrundV3.v7.json |
| matrigma-f3 | v7g-3c-lform-05 | questionBankGrund3c.v7.json |
| matrigma-f7 | v7a-3c-lfler-03 och v7e-3c-lfler-07 | questionBankAvancerad3c.v7.json, questionBankExpert3c.v7.json |

Förslag: lägg en spärr i kontrollkedjan för src/lib/artikelfigurer, som felar när ett artikelexempel har samma rader som en aktiv bankuppgift i två av tre rader och samma facit. Den hade fångat fynd 3.

Utanför skisserna: på ordforstaelse-test, som får samma behandling som b8, är två ordpar bankens par åt andra hållet. of-art-02 (begripa, svar förstå) mot of-g-s-42 (förstå, svar begripa) och of-art-13 (förbjuda, svar tillåta) mot of-g-m-27 (tillåta, svar förbjuda). Byt de två orden i artikeln när sidan byggs om.

## 6. Så gjordes jämförelsen

- **Figurer (matriser, serier, analogier):** varje uppgift i src/lib/artikelfigurer jämförd ruta för ruta mot alla 2 589 figuruppgifter i JSON-filerna under src/lib, kandidatfilerna och de gamla bankerna V4 till V6 inräknade. Ingen har samma rutnät. Därefter sökning efter syskon (samma rutor i annan ordning, eller nästan samma rader, med samma facit).
- **Talserier:** exakt serie, delserie och "samma fyra sista tal och samma svar" mot 516 bankserier.
- **Ord:** samma ord och omvända par mot 557 bankposter.
- **Spatialt:** samma ark, vikningar eller tärning mot 577 bankposter.
- **Deduktivt, verbalt, numeriskt:** sökning på namn, premisser och tal i bankerna och underlagen.
- **Nyritade uppgifter i c1 till c5, a2 och b3:** avlästa ur skissernas SVG och lösta för hand. De finns bara som ritningar, så jämförelsen mot banken är gjord regel för regel, inte maskinellt.
- Nivåkollen, dagspassen, övningsproven och gratisproven drar ur samma bankfiler (prov-typer.server.ts, selectQuestions.v7.ts), så de täcks av jämförelsen.

**Inte kontrollerat:** ritningarna i b1 och b7 är kopior ritade efter lösningstexten. Jag har granskat datafilerna som sidan faktiskt ritar ur, inte kopiorna. ordforstaelse-test och logiskt-test-figurer saknar egna skisser. Deras datafiler är jämförda mot bankerna, men lösningstexterna är inte lästa. Påståendet om SHL:s instruktion i fynd 4 bygger på mitt minne och ska beläggas av C.
