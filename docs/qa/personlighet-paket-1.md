# P1, motor, data och version 2: not

Gren feat/personlighet-resultat, 2026-12-15, Opus 5.5.

## Byggt

- Migreringen (körd i prod, se personlighet-migreringar-2026-12.md).
- `src/lib/personlighet/`: typer, niva, band, norm (+ norm.server), nara, sticker-ut, farg, svarsstil, skiljer, fragor, yrken, resultat (+ resultat.server), startlage.
- Innehållet: `scripts/personlighet/importera-innehall.ts` genererar `src/lib/personlighet/innehall/*.data.ts` ur de fyra innehållsfilerna. Kör om skriptet när en innehållsfil ändras.
- Grund-v2: `itemsGrundV2.ts` (urvalet i 4.1, seedad ordning, provets 20 först), `bank.ts`, `skapaSession.server.ts` (franSnabbtest, 90 dagar, idempotens). Session-, svars- och avslutsrutterna väljer bank efter version; avslutet fryser `resultat` och `norm_version`.
- `sparade.server.ts`: version och token i svaren, `lage` och `snabbtest` i startläget. Testsidan för grund ger v2-ordningen.
- Cronen: `uppdateraNormer` den första i månaden i midnattsslotten.
- testConfig: Personlighetstest 6 min, Personlighetstest Fördjupat 12 min; `PERSONLIGHET_PROV_MINUTER = 3`.
- Kontoraderingen loggar antalet delningar före deleteUser.
- Kalibreringen: grinden föll på färgen (gul 67 %), prior-2026-12b för grund-v1/v2 (eget medel för Utåtriktning och Vänlighet). Rapport: personlighet-kalibrering-2026-12.md.

## Avvikelser från specen, med skäl

1. `hamtaNorm` ligger i `norm.server.ts`, inte `norm.ts`, eftersom norm.ts ska vara fri från databasanrop (3).
2. Reservvägen i 3.1 utsträckt till färggrinden: färgen avgörs bara av Utåtriktning och Vänlighet, så det är deras medel som byts. b gäller bara grund-v1 och grund-v2; snabbtestet (andra påståenden, n = 15) och Fördjupat (IPIP-NEO-120 som Kajonius) behåller a.
3. Frågor för "som de flesta": innehållet har egna frågor per drag för mitten, så de används i stället för tecknet på z (3.9). Premium får fortfarande två per drag.
4. Yrkesområdenas sortering följer innehallets 3.2 (lägen, inte summan av marginaler). Gratiskontot visar de sex AF-områdena i GRATIS_MAPPNING; `KRAVPROFILER` står kvar orörd för publika sidan och dagens snabbtest (innehållet 4.1 regel 2).
5. Känsliga delar (n3, a2, o6, n5) hålls utanför "det som skiljer dig" enligt specen, fast innehållet skrev kort för a2. Kortet används inte.
6. Nya fördjupade sessioner får `test_version = 'avancerad-v1'` (null betyder fortfarande v1).

## Kvar och att veta för nästa paket

- P2: snabbtestets tre yrkesnamn. Specen säger "tre av de sex med störst styrka" (`provYrkesnamn`), innehållet 3.2 säger "de tre översta som inte är bland de sex" (`suddadeYrkesnamn`). Båda finns; P2 väljer.
- P3: texterna för C2-raderna, frågornas "Varför"-chip och skälraderna är mallar i innehållsfilerna, inte genererad data. Bygg dem i copyfilerna.
- Nära gräns följer 3.4 bokstavligt (alla fyra gränser). Skissens Sara (Vänlighet 1,3) blir då nära gränsen 1,25 också; exempelprofilen i P5 bör få Vänlighet 1,4 om skissens två rader (Öppenhet, Stabilitet) ska stämma.
- Kontroll vid 100 avslutade grund-v2: provdelen mot IPIP-delen, reserver g-17 och g-45.
