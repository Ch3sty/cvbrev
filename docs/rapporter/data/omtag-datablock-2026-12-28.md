# Datablocken i omtaget, framräknade 2026-12-28

Källa: Supabase (prod), aggregerade SELECT via MCP, en fråga åt gången. Inloggade data utan `admin_undantagna_konton()`. **Brytdatum för alla block: till och med 27 dec 2026** (hela dygn, svensk tid), så att siffrorna går att räkna om exakt. Dataregeln enligt plan v3 avsnitt 3.3: fördelning från 100, snitt med n från 30, femregeln på inloggade data (inget block om hälften av testen kommer från fem personer eller färre).

## Sammanfattning

| Id | Värde | n | Period | Får publiceras |
|---|---|---|---|---|
| D1 | 25,4 % alla fem rätt, snitt 3,47 av 5 | 1 136 prov | 14 okt till 27 dec 2026 | **Ja** |
| D2 | Andel rätt och mediantid per mönsterfamilj, överlagring svårast (47 %) | 5 338 svar, 11 familjer, 89 till 154 personer per familj | 22 jun till 27 dec 2026 | **Ja**, alla elva rader |
| D5 | Vanligaste fel i spegling: vrider i stället för att spegla, 39 % av felen | 129 felsvar, 41 test, 34 personer | 22 jun till 27 dec 2026 | **Ja för spegling**, nej för övriga |
| D3 | 24 s i median per matrisuppgift | 5 976 svar, 491 test, 201 personer | 19 okt 2025 till 27 dec 2026 | **Ja** |
| D4 | v7g-q25-poly-rotate-walk: 63 % rätt (29 av 46), median 35 s | 46 test, 42 personer | 22 jun till 9 okt 2026 (uppgiften pensionerad 12 okt) | **Ja**, villkoret uppfyllt; siffran är historisk |
| D6 | Talserie, snitt 2,70 av 5 | 56 prov | 20 nov till 16 dec 2026 | **Ja** |
| D7 | I-provet, snitt 3,28 av 6 | 54 prov | 10 nov till 26 dec 2026 | **Ja** |
| D8 | Figurserie, snitt 2,76 av 5 | 42 prov | 17 nov till 26 dec 2026 | **Ja** |
| D8b | Deduktiv, snitt 3,07 av 5 | 30 prov | 13 nov till 18 dec 2026 | **Ja**, märkt "litet underlag" |
| D9 | Matrigma 43, Alva 19, I-prov 7, annat 6, Aon 3, personlighet 2, SHL 2, inget val 7 | 89 planer från 89 personer | 12 okt till 18 dec 2026 | **Nej enligt bokstaven** (fördelning under 100), se nedan |
| D10 | 82 % rätt, 14 s i median per påstående | 1 438 påståenden, 46 test, 39 personer | 14 jan till 27 dec 2026 | **Ja, med nya värden** (planens 84 % och 20 s håller inte) |
| D12 | 64 s i median per deduktiv uppgift | 216 svar, 34 test, 17 personer | till 27 dec 2026 | **Nej**, femregeln bryts |

Ändringar mot plan v3 avsnitt 6: D1 är 1 136 prov (inte 1 140) med brytdatum 27 dec, och andelen alla rätt blir 25,4 %. D10 får nya värden. D12 faller på femregeln. D9 bryter tröskeln för fördelningar. D2 och D5 är framräknade. D4-uppgiften användes 22 jun till 9 okt 2026.

---

## D1. Gratisprovet i matrislogik (bankversion v3)

- **Källa:** `prov_utfall`, testtyp `matris-prova`, version `v3`, totalt 5. Tabellen har inget konto och ingen IP.
- **Fördelning:**

| Rätt | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Prov | 42 | 48 | 172 | 231 | 355 | 288 |
| Andel | 3,7 % | 4,2 % | 15,1 % | 20,3 % | 31,3 % | 25,4 % |

- **n:** 1 136 prov. **Period:** 14 okt till 27 dec 2026. **Snitt:** 3,47 av 5. **Alla fem rätt:** 288 prov, 25,4 %.
- v1 (8 prov, 26 sep till 6 okt) ingår inte. v2 finns inte.
- **Citerbar mening:** "Av 1 136 gratisprov i matrislogik på jobbcoach.ai fick 25,4 procent alla fem rätt (14 oktober till 27 december 2026)."
- **Metodrad:** "Gratisprovet i matrislogik på jobbcoach.ai, fem uppgifter, 1 136 prov från 14 oktober till 27 december 2026. Siffran räknar prov, inte personer, och samma person kan ha gjort provet flera gånger. De som gjort provet är självvalda jobbsökande och inget normurval."
- **Publiceras:** ja (fördelning, över 100). Femregeln går inte att pröva på gratisproven.

## D2. Andel rätt och mediantid per mönsterfamilj, inloggat

- **Källa:** `logic_test_v4_sessions`, alla `matrislogik*`, avslutade test, svar till och med 27 dec 2026. Familjen hämtas ur fältet `family` i bankfilerna på origin/main (`src/lib/logicTestV7/questionBank*.v7.json` och `kandidater/*.v7.json`, 700 uppgifter). Familjenamnen ur `familjer.json`.
- **Utanför:** v7g-q25-poly-rotate-walk (D4, 46 svar). Uppgifter utan familj räknas inte: **30 uppgifter** (de äldre v4- och v5-bankerna) med 594 svar i 40 test från 25 personer, 19 okt 2025 till 15 jun 2026.
- **Villkor:** alla elva familjer har minst 30 avslutade test och klarar femregeln med god marginal (högst 32 % av testen från de fem mest aktiva, i spegling).
- **Tabellen som den ska stå på sidan** (sorterad från svårast):

| Mönsterfamilj | Andel rätt | Mediantid | Svar | Test | Personer |
|---|---|---|---|---|---|
| Två rutor läggs ihop (överlagring) | 47 % | 59 s | 726 | 295 | 142 |
| Figuren speglas | 50 % | 56 s | 269 | 150 | 89 |
| Vrider sig och byter utseende | 65 % | 31 s | 290 | 181 | 107 |
| Antalet ökar eller minskar | 69 % | 34 s | 206 | 140 | 94 |
| Två saker rör sig samtidigt | 71 % | 46 s | 306 | 175 | 91 |
| Figuren vrider sig | 78 % | 23 s | 621 | 279 | 153 |
| Hela mönstret vrider sig | 83 % | 27 s | 633 | 254 | 130 |
| Figuren flyttar sig runt kanten | 84 % | 19 s | 557 | 251 | 152 |
| Form och antal, en gång var per rad | 86 % | 21 s | 546 | 302 | 151 |
| Varje antal en gång per rad | 87 % | 17 s | 360 | 222 | 138 |
| Varje form en gång per rad | 94 % | 14 s | 824 | 288 | 154 |

- **n totalt:** 5 338 svar. Samma test förekommer i flera rader, eftersom ett test blandar familjer. **Period:** 22 jun till 27 dec 2026.
- Exakta värden: överlagring 47,1 %, spegling 50,2 %, byte 65,2 %, antal 69,4 % (median 33,5 s), två rörelser 70,9 %, vridning 77,8 %, mönsterrotation 82,9 %, vandring 84,2 %, latin-flera 85,5 %, latin-antal 86,9 %, latin-form 94,1 %.
- **Citerbar mening:** "Överlagring är den regel flest missar på jobbcoach.ai: 47 procent rätt på 726 svar från 142 personer."
- **Metodrad:** "Andel rätt och mediantid per uppgift i jobbcoach.ai:s egna matrisuppgifter, alla nivåer, 5 338 svar från inloggade användare, juni till december 2026. Ett test innehåller uppgifter från flera familjer. Självvalda jobbsökande, inget normurval, och inga resultat från något leverantörstest."
- **Publiceras:** ja, alla elva rader. D4-villkoret om minst tio uppgifter kvar i familjen: vridning har 58 besvarade uppgifter utöver D4-uppgiften. Uppfyllt.

## D5. Vanligaste felalternativ per familj

- **Går att räkna.** Svaren sparar `selected`, alternativets index i bankens ordning (servern översätter klickad position till originalindex). Varje felalternativ har en beskrivning i bankens fält `misstag`. Felen grupperas på den beskrivningen inom familjen.
- **Underlag:** 1 280 felsvar i de elva familjerna, samma test, personer och period som D2. 104 felsvar utan valt alternativ (tiden gick ut, 40 test från 19 personer) räknas inte. D4-uppgiften är utanför.
- **Förbehåll:** felet tolkas med bankens nuvarande `misstag`. Om ett alternativ har bytts sedan svaret gavs blir tolkningen fel för det svaret. Bedömning: liten risk, eftersom uppgifter pensioneras i stället för att skrivas om.
- **Resultat per familj** (vanligaste felet, andel av familjens felval):

| Mönsterfamilj | Vanligaste felet | Felval | Andel av felen | Test | Personer |
|---|---|---|---|---|---|
| Figuren speglas | Vrider i stället för att spegla | 50 av 129 | 39 % | 41 | 34 |
| Hela mönstret vrider sig | Ett steg för långt (29) eller åt fel håll (27) | 56 av 103 | 54 % | 26 + 23 | 22 + 21 |
| Vrider sig och byter utseende | Vridningen stämmer, men längden har inte växlat | 19 av 101 | 19 % | 18 | 17 |
| Varje antal en gång per rad | Ett antal som inte finns i matrisen | 14 av 38 | 37 % | 6 + 6 | 6 + 6 |
| Två saker rör sig samtidigt | Den ena står rätt, den andra har flyttat åt fel håll | 22 av 88 | 25 % | 11 + 10 | 10 + 9 |
| Två rutor läggs ihop | Tar med det gemensamma, som ska bort | 32 av 322 | 10 % | 30 | 25 |
| Övriga fem familjer | Inget fel över 15 % av felvalen | | | | |

- Näst vanligaste fel i speglingen: "Speglar i fel linje", 37 felval (29 %) i 31 test från 20 personer. Spegling har alltså två fel som tillsammans står för 68 % av felvalen.
- Rader med "+" slår ihop två närliggande felbeskrivningar. Test och personer anges per beskrivning, eftersom de kan överlappa.
- **Publiceras:** ja för **spegling**, där ett fel är tydligt vanligast och bärs av 41 test från 34 personer. Övriga familjer nej: inget enskilt fel når 30 test, och en mening om dem skulle säga mer än datan bär (bedömning; dataregeln i sig är uppfylld på familjenivå). Mönsterrotationen kan nämnas utan siffra ("de flesta fel är ett steg för långt eller åt fel håll") om sidan behöver det.
- **Citerbar mening:** "Det vanligaste felet på speglingsuppgifterna är att vrida figuren i stället för att spegla den: 39 procent av felsvaren på jobbcoach.ai, 129 felsvar från juni till december 2026."
- **Metodrad:** "Vilket felaktigt alternativ som valdes, grupperat efter vilket misstag alternativet bygger på. 1 280 felsvar i jobbcoach.ai:s egna matrisuppgifter från inloggade användare, juni till december 2026. Självvalda jobbsökande, inget normurval."

## D3. Mediantid per matrisuppgift, inloggat

- **Källa:** `logic_test_v4_sessions`, alla `matrislogik*` (grund, nivåkoll, pass, avancerad, expert, riktat, general, prov), avslutade test, varje svar med `time_spent` över 0.
- **Värde:** 24 s i median. Andel rätt över alla svar: 76,7 % (inte del av blocket).
- **n:** 5 976 svar i 486 test med sparade svar (491 avslutade) från 201 personer. Femregeln: de fem mest aktiva står för 95 av 491 test (19 %). Uppfylld.
- **Period:** 19 okt 2025 till 27 dec 2026.
- **Metodrad:** "Mediantid per uppgift på jobbcoach.ai:s egna matrisuppgifter, alla nivåer, 5 976 svar i 491 test från 201 inloggade användare, oktober 2025 till december 2026. Självvalda jobbsökande, inget normurval. Säger inget om tidsgränsen i något leverantörstest."
- **Publiceras:** ja.

## D4. Svåraste uppgiften

- **Villkor:** minst 30 avslutade test med svar på uppgiften och femregeln uppfylld per uppgift.
- **Uppgift:** v7g-q25-poly-rotate-walk (familjen vridning). Den pensionerades med bankversion 3 den 12 okt 2026 och har inte dragits sedan dess.
- **Värde:** 63,0 % rätt, 29 av 46 test. Mediantid 35 s.
- **n:** 46 test från 42 personer. Femregeln: de fem mest aktiva står för 9 av 46 test (20 %). Uppfylld.
- **Period (faktisk, ur svaren):** 22 jun till 9 okt 2026.
- **Dataregeln:** uppfylld (över 30 test, femregeln hålls). Siffran är historisk och ska märkas så.
- **Metodrad:** "Uppgiften användes på jobbcoach.ai från juni till oktober 2026. 29 av 46 inloggade test (42 personer) hade rätt. Självvalda jobbsökande, inget normurval. Uppgiften är tagen ur banken och kommer inte i våra test."
- Näst svårast bland uppgifter som klarar villkoret: v7g-q28-vector-len-walk, 65,9 % i 41 test. Villkoret om minst tio uppgifter kvar i familjen prövas under D2.

## D6. Talserie, gratisprov

- **Källa:** `prov_utfall`, `talserie-prova` v1, totalt 5.
- **Värde:** snitt 2,70 av 5. **n:** 56 prov. **Period:** 20 nov till 16 dec 2026. Inga nya prov efter 16 dec.
- **Metodrad:** "Gratisprovet i talserier på jobbcoach.ai, fem uppgifter, 56 prov från 20 november till 16 december 2026. Siffran räknar prov, inte personer, och samma person kan ha gjort provet flera gånger. Självvalda jobbsökande, inget normurval."
- **Publiceras:** ja (snitt, över 30). Ingen fördelning.

## D7. I-provet, gratisprov

- **Källa:** `prov_utfall`, `iprov-prova` v1, totalt 6.
- **Värde:** snitt 3,28 av 6. **n:** 54 prov. **Period:** 10 nov till 26 dec 2026.
- **Metodrad:** "Smakprovet på I-provet på jobbcoach.ai, sex uppgifter, 54 prov från 10 november till 26 december 2026. Siffran räknar prov, inte personer, och samma person kan ha gjort provet flera gånger. Självvalda jobbsökande, inget normurval, och inget resultat på Plikt- och prövningsverkets prov."
- **Publiceras:** ja (snitt).

## D8. Figurserie, gratisprov

- **Källa:** `prov_utfall`, `figurserie-prova` v1, totalt 5.
- **Värde:** snitt 2,76 av 5. **n:** 42 prov. **Period:** 17 nov till 26 dec 2026.
- **Metodrad:** "Gratisprovet i figurserier på jobbcoach.ai, fem uppgifter, 42 prov från 17 november till 26 december 2026. Siffran räknar prov, inte personer, och samma person kan ha gjort provet flera gånger. Självvalda jobbsökande, inget normurval."
- **Publiceras:** ja (snitt).

## D8b. Deduktivt, gratisprov

- **Källa:** `prov_utfall`, `deduktiv-prova` v1, totalt 5.
- **Värde:** snitt 3,07 av 5. **n:** 30 prov, precis på tröskeln. **Period:** 13 nov till 18 dec 2026. Inga nya prov efter 18 dec.
- **Metodrad:** "Litet underlag: gratisprovet i deduktivt tänkande på jobbcoach.ai, fem uppgifter, 30 prov från 13 november till 18 december 2026. Siffran räknar prov, inte personer, och samma person kan ha gjort provet flera gånger. Självvalda jobbsökande, inget normurval."
- **Publiceras:** ja, märkt "litet underlag".

## D9. Vilket test användarna förbereder sig för

- **Källa:** `test_planer`, fältet `mitt_test`. En plan per person (89 planer, 89 personer).
- **Värde:** Matrigma 43, Alva 19, I-prov 7, annat 6, Aon 3, personlighet 2, SHL 2, inget val 7.
- **n:** 89 planer från 89 personer. **Period:** 12 okt till 18 dec 2026. Femregeln uppfylld (en plan per person).
- **Metodrad:** "Vilket test 89 inloggade användare på jobbcoach.ai angav att de förbereder sig för, 12 oktober till 18 december 2026. Självvalda jobbsökande, inget normurval."
- **Publiceras: nej enligt dataregelns bokstav.** Blocket är en fördelning och 89 är under 100. Plan v3 avsnitt 6 har godkänt det som antal utan andelar, men 3.3 gör inget sådant undantag. Antingen beslutar huvudsessionen ett uttryckligt undantag för antal, eller väntar blocket på 100 planer. Inga nya planer sedan 18 dec.

## D10. Verbalt, inloggat

- **Källa:** `logic_test_v4_sessions`, `verbal-resonemang` (33 test), `verbal-nivakoll` (9), `verbal-pass` (3), `verbal-resonemang-v2` (1). Avslutade test med sparade svar. Varje svar är ett påstående (sant, falskt, kan inte avgöras), inte en hel textuppgift.
- **Värde:** 82 % rätt (82,4 %), 14 s i median per påstående.
- **n:** 1 438 påståenden med rättning (1 437 med tid) i 46 test från 39 personer. 49 test är avslutade, tre saknar sparade svar. Femregeln: de fem mest aktiva står för 12 av 46 test (26 %). Uppfylld.
- **Period:** 14 jan till 27 dec 2026.
- **Avvikelse mot planen:** planens 84 % och 20 s går inte att återskapa. 20 s är medianen bara i nivåkollen (72 påståenden). Den äldre versionen (1 315 påståenden) har 13 s och 81,9 %, och den väger tyngst. Publicera 82 % och 14 s, eller skilj versionerna åt, men inte 84 % och 20 s.
- **Metodrad:** "Andel rätt och mediantid per påstående i jobbcoach.ai:s verbala test, 1 438 påståenden i 46 test från 39 inloggade användare, januari till december 2026. Självvalda jobbsökande, inget normurval."
- **Publiceras:** ja, med de nya värdena.

## D12. Mediantid deduktivt, inloggat

- **Källa:** `logic_test_v4_sessions`, alla `deduktiv-*` (grund, nivåkoll, pass, expert).
- **Värde:** 64 s i median per uppgift, 69 % rätt.
- **n:** 216 svar i 33 test med svar (34 avslutade) från 17 personer.
- **Femregeln: bryts.** De fem mest aktiva står för 19 av 34 test (56 %). Passläget (10 test från 4 personer) och grundnivån (10 test från 6 personer) drar upp andelen.
- **Publiceras: nej.** Planens "litet underlag" räcker inte. Blocket kan prövas igen när fler personer har gjort testet. Ett alternativ som skulle klara regeln är att bara räkna nivåkollen (14 test från 14 personer), men det är under 30 test och faller på snittgränsen.

## Frågornas form (för omräkning)

- Gratisprov: `select ratt, count(*) from prov_utfall where testtyp = '<typ>' and version = '<v>' and skapad <= '2026-12-27' group by ratt`.
- Inloggat: `logic_test_v4_sessions` med `completed_at is not null and completed_at < '2026-12-28 00:00+01'` och `user_id not in (select user_id from admin_undantagna_konton())`, svaren ur `jsonb_array_elements(answers)` med `coalesce(correct, isCorrect)` och `coalesce(time_spent, timeSpent)`, median med `percentile_cont(0.5)` på tider över 0.
- Femregeln: summan av test för de fem användare som har flest test, mot alla test.
