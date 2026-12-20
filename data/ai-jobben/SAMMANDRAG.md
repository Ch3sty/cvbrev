# Sammandrag för skribenten: säkra yrken och AI

Genererat av `scripts/ai-jobben/bygg-exponering.mjs` 2026-12-20. Ändra inte för hand, kör skriptet igen.
Metoden står i METOD.md. Alla tal gäller 429 yrken (SSYK 2012, fyrsiffrig nivå) och 4 949 062 anställda 2024.

## Reglerna

- **Hög exponering**: varje ISCO-kod som yrket motsvarar ligger i ILO:s gradient 2, 3 eller 4 (måttlig till högst). **Låg**: varje kod ligger i gradient 1, minimal exponering eller ej exponerat. Yrken där koderna hamnar på båda sidor kallas **blandade** och ligger utanför de fyra fälten.
- **Växande**: anställda ökade med minst 5 %. **Krympande**: minskade med minst 5 %. Däremellan **stabil**, utanför de fyra fälten. Utvecklingen är perioderna 2020 till 2022 och 2023 till 2024 länkade ihop, eftersom SCB bytte åldersgräns och började imputera yrken 2023. Steget från 2022 till 2023 går inte att mäta och ingår inte. Skriv därför aldrig "sedan 2020" om de här procenten.
- **Oense**: AF 2020 placerar yrkesgruppen i "högre grad" av automatisering men ILO ger låg exponering, eller AF säger "lägre grad" men ILO ger hög exponering. Tänk på att AF bedömde på tvåsiffrig nivå och räknade med all automatisering (robotar och maskiner också), medan ILO bara mäter generativ AI.
- Obs: 2020 var ett pandemiår. Den första perioden påverkas av det i bland annat restaurang, resor och vård.

## Fyra fält

| Fält | Yrken | Anställda 2024 | Andel av alla anställda |
|---|---:|---:|---:|
| hög exponering, växande | 40 | 537 833 | 10,9 % |
| hög exponering, krympande | 8 | 70 184 | 1,4 % |
| låg exponering, växande | 161 | 1 601 319 | 32,4 % |
| låg exponering, krympande | 50 | 243 462 | 4,9 % |

Utanför fälten: 29 blandade yrken, 135 stabila (inom ±5 %), 6 utan ILO-data.

### Hög exponering, växande: de tio största

| SSYK | Yrke | Anställda 2024 | Utveckling* | ILO 2025 | AF 2020 |
|---|---|---:|---:|---|---|
| 2512 | Mjukvaru- och systemutvecklare m.fl. | 110 299 | +11,3 % | 0,49–0,6, gradient 2, måttlig till gradient 4, högst | måttlig |
| 2421 | Lednings- och organisationsutvecklare | 50 274 | +15,3 % | 0,46, gradient 2, måttlig | lägre |
| 2511 | Systemanalytiker och IT-arkitekter m.fl. | 28 806 | +22,5 % | 0,49, gradient 2, måttlig | måttlig |
| 2431 | Marknadsanalytiker och marknadsförare m.fl. | 28 113 | +16,3 % | 0,5–0,55, gradient 3, betydande | lägre |
| 2423 | Personal- och HR-specialister | 27 320 | +18,6 % | 0,41–0,45, gradient 2, måttlig | lägre |
| 1252 | Försäljnings- och marknadschefer, nivå 2 | 23 678 | +14,2 % | 0,41–0,55, gradient 2, måttlig till gradient 3, betydande | måttlig |
| 2432 | Informatörer, kommunikatörer och PR-specialister | 23 428 | +5 % | 0,43, gradient 2, måttlig | lägre |
| 2412 | Controller | 22 818 | +9 % | 0,51, gradient 3, betydande | lägre |
| 2519 | Övriga IT-specialister | 20 091 | +18,5 % | 0,49–0,55, gradient 2, måttlig till gradient 3, betydande | måttlig |
| 3324 | Ordersamordnare m.fl. | 19 425 | +7,4 % | 0,44, gradient 2, måttlig | måttlig |

### Hög exponering, krympande: de tio största

| SSYK | Yrke | Anställda 2024 | Utveckling* | ILO 2025 | AF 2020 |
|---|---|---:|---:|---|---|
| 4111 | Ekonomiassistenter m.fl. | 38 235 | -7,6 % | 0,64, gradient 4, högst | högre |
| 4420 | Brevbärare och postterminalarbetare | 13 116 | -7,9 % | 0,41, gradient 2, måttlig | högre |
| 3341 | Gruppledare för kontorspersonal | 7 129 | -5,4 % | 0,43–0,54, gradient 2, måttlig till gradient 3, betydande | måttlig |
| 3352 | Skattehandläggare | 3 935 | -19,3 % | 0,49, gradient 2, måttlig | måttlig |
| 2643 | Översättare, tolkar och lingvister m.fl. | 2 979 | -8,7 % | 0,59, gradient 3, betydande | lägre |
| 4223 | Telefonister | 2 819 | -11,2 % | 0,54, gradient 3, betydande | måttlig |
| 4211 | Croupierer och oddssättare m.fl. | 1 006 | -13,7 % | 0,45, gradient 2, måttlig | måttlig |
| 4226 | Marknadsundersökare och intervjuare | 965 | -5,8 % | 0,55, gradient 3, betydande | måttlig |

### Låg exponering, växande: de tio största

| SSYK | Yrke | Anställda 2024 | Utveckling* | ILO 2025 | AF 2020 |
|---|---|---:|---:|---|---|
| 5222 | Butikssäljare, dagligvaror | 102 089 | +7,1 % | 0,38, gradient 1, låg | måttlig |
| 9111 | Städare | 92 925 | +11,2 % | 0,12–0,14, ej exponerat | lägre |
| 9412 | Restaurang- och köksbiträden m.fl. | 88 593 | +11,1 % | 0,13, ej exponerat | måttlig |
| 5342 | Vårdare, boendestödjare | 84 495 | +9,8 % | 0,14–0,25, ej exponerat till minimal exponering | lägre |
| 2221 | Grundutbildade sjuksköterskor | 55 767 | +6,1 % | 0,25, ej exponerat | lägre |
| 5120 | Kockar och kallskänkor | 46 422 | +5,1 % | 0,18, ej exponerat | måttlig |
| 5312 | Elevassistenter m.fl. | 42 696 | +8,2 % | 0,24, ej exponerat | lägre |
| 7411 | Installations- och serviceelektriker | 40 248 | +6,2 % | 0,19, ej exponerat | måttlig |
| 2149 | Övriga civilingenjörsyrken | 34 472 | +21,9 % | 0,3, ej exponerat | lägre |
| 3112 | Ingenjörer och tekniker inom bygg och anläggning | 31 780 | +7 % | 0,28, ej exponerat | måttlig |

### Låg exponering, krympande: de tio största

| SSYK | Yrke | Anställda 2024 | Utveckling* | ILO 2025 | AF 2020 |
|---|---|---:|---:|---|---|
| 5152 | Fastighetsskötare | 43 290 | -8,8 % | 0,27, minimal exponering | måttlig |
| 3113 | Ingenjörer och tekniker inom elektroteknik | 26 522 | -22,6 % | 0,27–0,45, ej exponerat till minimal exponering | måttlig |
| 8331 | Buss- och spårvagnsförare | 24 632 | -7,4 % | 0,18, ej exponerat | måttlig |
| 3360 | Poliser | 19 748 | -6,1 % | 0,14–0,23, ej exponerat | måttlig |
| 3411 | Behandlingsassistenter och socialpedagoger m.fl. | 18 147 | -9,8 % | 0,33, minimal exponering | måttlig |
| 5341 | Skötare | 16 380 | -7,6 % | 0,14, ej exponerat | lägre |
| 7112 | Murare m.fl. | 8 767 | -6,1 % | 0,09–0,11, ej exponerat | måttlig |
| 8211 | Fordonsmontörer | 6 932 | -10,2 % | 0,27, minimal exponering | högre |
| 9621 | Reklamutdelare och tidningsdistributörer | 5 708 | -7,3 % | 0,37, gradient 1, låg | måttlig |
| 8172 | Processoperatörer, papper | 5 301 | -8,9 % | 0,28, minimal exponering | högre |

## AF 2020 och ILO 2025 oense

75 yrken är oense enligt regeln: 52 där AF sa högre grad och ILO ger låg exponering, 23 där AF sa lägre grad och ILO ger hög exponering.

### De tio tydligaste: fem åt varje håll (minst 1 000 anställda, längst från gränsen räknat i ILO:s nivåer, sedan flest anställda)

| SSYK | Yrke | Anställda 2024 | AF 2020 | ILO 2025 | Riktning |
|---|---|---:|---|---|---|
| 2431 | Marknadsanalytiker och marknadsförare m.fl. | 28 113 | lägre | 0,5–0,55, gradient 3, betydande | AF lägre, ILO hög |
| 2412 | Controller | 22 818 | lägre | 0,51, gradient 3, betydande | AF lägre, ILO hög |
| 2411 | Revisorer m.fl. | 15 482 | lägre | 0,51, gradient 3, betydande | AF lägre, ILO hög |
| 2642 | Journalister m.fl. | 10 262 | lägre | 0,54, gradient 3, betydande | AF lägre, ILO hög |
| 2413 | Finansanalytiker och investeringsrådgivare m.fl. | 8 647 | lägre | 0,57–0,62, gradient 3, betydande till gradient 4, högst | AF lägre, ILO hög |
| 7223 | Maskinställare och maskinoperatörer, metallarbete | 52 063 | högre | 0,18, ej exponerat | AF högre, ILO låg |
| 7231 | Motorfordonsmekaniker och fordonsreparatörer | 37 096 | högre | 0,13–0,18, ej exponerat | AF högre, ILO låg |
| 7233 | Underhållsmekaniker och maskinreparatörer | 29 734 | högre | 0,17, ej exponerat | AF högre, ILO låg |
| 7212 | Svetsare och gasskärare | 13 826 | högre | 0,13, ej exponerat | AF högre, ILO låg |
| 8129 | Övriga maskin- och processoperatörer vid stål- och metallverk | 11 051 | högre | 0,26, ej exponerat | AF högre, ILO låg |

### Alla oense, efter riktning och storlek

| SSYK | Yrke | Anställda 2024 | AF 2020 | ILO 2025 |
|---|---|---:|---|---|
| 7223 | Maskinställare och maskinoperatörer, metallarbete | 52 063 | högre | 0,18, ej exponerat |
| 7231 | Motorfordonsmekaniker och fordonsreparatörer | 37 096 | högre | 0,13–0,18, ej exponerat |
| 7233 | Underhållsmekaniker och maskinreparatörer | 29 734 | högre | 0,17, ej exponerat |
| 8213 | Montörer, metall-, gummi- och plastprodukter | 16 320 | högre | 0,32, minimal exponering |
| 8219 | Övriga montörer | 15 613 | högre | 0,32, minimal exponering |
| 8212 | Montörer, elektrisk och elektronisk utrustning | 14 962 | högre | 0,28, minimal exponering |
| 7212 | Svetsare och gasskärare | 13 826 | högre | 0,13, ej exponerat |
| 8129 | Övriga maskin- och processoperatörer vid stål- och metallverk | 11 051 | högre | 0,26, ej exponerat |
| 8191 | Drifttekniker vid värme- och vattenverk | 10 898 | högre | 0,2–0,28, ej exponerat |
| 8142 | Maskinoperatörer, plastindustri | 8 764 | högre | 0,17, ej exponerat |
| 8173 | Operatörer inom sågverk, hyvleri och plywood m.m. | 7 456 | högre | 0,14, ej exponerat |
| 8169 | Övriga maskinoperatörer inom livsmedelsindustri m.m. | 6 953 | högre | 0,15, ej exponerat |
| 8211 | Fordonsmontörer | 6 932 | högre | 0,27, minimal exponering |
| 7213 | Byggnads- och ventilationsplåtslagare | 6 755 | högre | 0,21, ej exponerat |
| 8192 | Processövervakare, kemisk industri | 6 601 | högre | 0,29, ej exponerat |
| 8172 | Processoperatörer, papper | 5 301 | högre | 0,28, minimal exponering |
| 8181 | Maskinoperatörer, påfyllning, packning och märkning | 4 658 | högre | 0,22, ej exponerat |
| 8131 | Maskinoperatörer, farmaceutiska produkter | 4 386 | högre | 0,24, ej exponerat |
| 8163 | Maskinoperatörer, kvarn-, bageri- och konfektyrindustri | 4 374 | högre | 0,15, ej exponerat |
| 8161 | Maskinoperatörer, kött- och fiskberedningsindustri | 4 369 | högre | 0,15, ej exponerat |
| 8214 | Montörer, träprodukter | 4 328 | högre | 0,32, minimal exponering |
| 8122 | Valsverksoperatörer | 4 143 | högre | 0,26, ej exponerat |
| 7214 | Tunnplåtslagare | 3 680 | högre | 0,21, ej exponerat |
| 8143 | Maskinoperatörer, pappersvaruindustri | 3 601 | högre | 0,18, ej exponerat |
| 7322 | Tryckare | 3 456 | högre | 0,25, ej exponerat |
| 8189 | Andra process- och maskinoperatörer | 3 378 | högre | 0,14–0,17, ej exponerat |
| 8151 | Maskinoperatörer, blekning, färgning och tvättning | 3 324 | högre | 0,1–0,21, ej exponerat |
| 7311 | Finmekaniker | 3 025 | högre | 0,2–0,21, ej exponerat |
| 7221 | Smeder | 2 895 | högre | 0,17, ej exponerat |
| 8121 | Maskinoperatörer, ytbehandling | 2 846 | högre | 0,2, ej exponerat |
| 8112 | Processoperatörer, stenkross- och malmförädlingsanläggning | 2 703 | högre | 0,21, ej exponerat |
| 8159 | Övriga maskinoperatörer, textil-, skinn- och läderindustri | 2 579 | högre | 0,15–0,16, ej exponerat |
| 8171 | Processoperatörer, pappersmassa | 2 350 | högre | 0,28, minimal exponering |
| 8114 | Maskinoperatörer, cement-, sten- och betongvaror | 2 295 | högre | 0,23, ej exponerat |
| 8132 | Maskinoperatörer, kemisktekniska och fotografiska produkter | 1 859 | högre | 0,24–0,27, ej exponerat |
| 8193 | Processövervakare, metallproduktion | 1 836 | högre | 0,31, minimal exponering |
| 7215 | Stålkonstruktionsmontörer och grovplåtsslagare | 1 812 | högre | 0,11–0,13, ej exponerat |
| 8141 | Maskinoperatörer, gummiindustri | 1 798 | högre | 0,18, ej exponerat |
| 7222 | Verktygsmakare | 1 739 | högre | 0,2, ej exponerat |
| 8111 | Gruv- och stenbrottsarbetare | 1 471 | högre | 0,17, ej exponerat |
| 8162 | Maskinoperatörer, mejeri | 1 399 | högre | 0,15, ej exponerat |
| 7321 | Prepresstekniker | 1 110 | högre | 0,38, gradient 1, låg |
| 7224 | Slipare m.fl. | 1 081 | högre | 0,17, ej exponerat |
| 7211 | Gjutare | 867 | högre | 0,13, ej exponerat |
| 7323 | Bokbindare m.fl. | 848 | högre | 0,22, ej exponerat |
| 7319 | Musikinstrumentmakare och övriga konsthantverkare | 821 | högre | 0,13–0,19, ej exponerat |
| 8116 | Stenhuggare m.fl. | 706 | högre | 0,11, ej exponerat |
| 8113 | Brunnsborrare m.fl. | 625 | högre | 0,19, ej exponerat |
| 8115 | Bergssprängare | 580 | högre | 0,12, ej exponerat |
| 8174 | Maskinoperatörer inom ytbehandling, trä | 517 | högre | 0,22, ej exponerat |
| 7312 | Guld- och silversmeder | 391 | högre | 0,18, ej exponerat |
| 7232 | Flygmekaniker m.fl. | 333 | högre | 0,19, ej exponerat |
| 2421 | Lednings- och organisationsutvecklare | 50 274 | lägre | 0,46, gradient 2, måttlig |
| 2431 | Marknadsanalytiker och marknadsförare m.fl. | 28 113 | lägre | 0,5–0,55, gradient 3, betydande |
| 2423 | Personal- och HR-specialister | 27 320 | lägre | 0,41–0,45, gradient 2, måttlig |
| 2432 | Informatörer, kommunikatörer och PR-specialister | 23 428 | lägre | 0,43, gradient 2, måttlig |
| 2412 | Controller | 22 818 | lägre | 0,51, gradient 3, betydande |
| 2411 | Revisorer m.fl. | 15 482 | lägre | 0,51, gradient 3, betydande |
| 2642 | Journalister m.fl. | 10 262 | lägre | 0,54, gradient 3, betydande |
| 2413 | Finansanalytiker och investeringsrådgivare m.fl. | 8 647 | lägre | 0,57–0,62, gradient 3, betydande till gradient 4, högst |
| 2622 | Bibliotekarier och arkivarier | 8 199 | lägre | 0,47–0,55, gradient 2, måttlig till gradient 3, betydande |
| 2172 | Grafisk formgivare m.fl. | 7 298 | lägre | 0,49, gradient 2, måttlig |
| 2352 | Studie- och yrkesvägledare | 4 746 | lägre | 0,45, gradient 2, måttlig |
| 2643 | Översättare, tolkar och lingvister m.fl. | 2 979 | lägre | 0,59, gradient 3, betydande |
| 2621 | Museiintendenter m.fl. | 2 698 | lägre | 0,47, gradient 2, måttlig |
| 2414 | Traders och fondförvaltare | 2 442 | lägre | 0,57, gradient 3, betydande |
| 2122 | Statistiker | 2 001 | lägre | 0,56, gradient 3, betydande |
| 2133 | Farmakologer och biomedicinare | 1 738 | lägre | 0,4, gradient 2, måttlig |
| 2415 | Nationalekonomer och makroanalytiker m.fl. | 1 579 | lägre | 0,55, gradient 3, betydande |
| 2641 | Författare m.fl. | 1 563 | lägre | 0,55, gradient 3, betydande |
| 2164 | Lantmätare | 1 449 | lägre | 0,44, gradient 2, måttlig |
| 2623 | Arkeologer och specialister inom humaniora m.m. | 1 339 | lägre | 0,47–0,48, gradient 2, måttlig |
| 2132 | Växt- och djurbiologer | 951 | lägre | 0,4, gradient 2, måttlig |
| 2121 | Matematiker och aktuarier | 791 | lägre | 0,56, gradient 3, betydande |
| 2112 | Meteorologer | 168 | lägre | 0,54, gradient 3, betydande |

## ILO och DAIOE som percentiler

ILO-percentilen är vår (se METOD.md), DAIOE-percentilen är DAIOE:s egen (pctl_rank_g2gen, 2025). 420 yrken har båda. Spearmans rangkorrelation: 0,82.

### DAIOE högre än ILO, de tio största skillnaderna (minst 5 000 anställda)

| SSYK | Yrke | Anställda 2024 | ILO-percentil | DAIOE-percentil | ILO 2025 |
|---|---|---:|---:|---:|---|
| 2142 | Civilingenjörsyrken inom bygg och anläggning | 15 698 | 52 | 92 | 0,3, ej exponerat |
| 5312 | Elevassistenter m.fl. | 42 696 | 35 | 74 | 0,24, ej exponerat |
| 2149 | Övriga civilingenjörsyrken | 34 472 | 52 | 88 | 0,3, ej exponerat |
| 2341 | Grundskollärare | 118 963 | 43 | 78 | 0,26, ej exponerat |
| 2343 | Förskollärare | 64 669 | 29 | 64 | 0,21, ej exponerat |
| 2342 | Fritidspedagoger | 18 169 | 29 | 63 | 0,21, ej exponerat |
| 5141 | Frisörer | 8 983 | 17 | 50 | 0,17, ej exponerat |
| 2273 | Arbetsterapeuter | 9 276 | 27 | 58 | 0,2, ej exponerat |
| 7111 | Träarbetare, snickare m.fl. | 52 904 | 6 | 37 | 0,13–0,14, ej exponerat |
| 2144 | Civilingenjörsyrken inom maskinteknik | 20 643 | 57 | 85 | 0,32, ej exponerat |

### ILO högre än DAIOE, de tio största skillnaderna (minst 5 000 anställda)

| SSYK | Yrke | Anställda 2024 | ILO-percentil | DAIOE-percentil | ILO 2025 |
|---|---|---:|---:|---:|---|
| 9621 | Reklamutdelare och tidningsdistributörer | 5 708 | 70 | 8 | 0,37, gradient 1, låg |
| 4420 | Brevbärare och postterminalarbetare | 13 116 | 80 | 23 | 0,41, gradient 2, måttlig |
| 8129 | Övriga maskin- och processoperatörer vid stål- och metallverk | 11 051 | 43 | 3 | 0,26, ej exponerat |
| 8213 | Montörer, metall-, gummi- och plastprodukter | 16 320 | 57 | 18 | 0,32, minimal exponering |
| 5230 | Kassapersonal m.fl. | 15 571 | 87 | 53 | 0,35–0,58, gradient 1, låg till gradient 3, betydande |
| 8219 | Övriga montörer | 15 613 | 57 | 23 | 0,32, minimal exponering |
| 4321 | Arbetsledare inom lager och terminal | 7 062 | 70 | 37 | 0,37, minimal exponering |
| 1732 | Chefer inom handel, nivå 2 | 8 002 | 78 | 45 | 0,36–0,44, minimal exponering till gradient 2, måttlig |
| 8172 | Processoperatörer, papper | 5 301 | 47 | 15 | 0,28, minimal exponering |
| 5221 | Säljande butikschefer och avdelningschefer i butik | 14 971 | 78 | 45 | 0,36–0,44, minimal exponering till gradient 2, måttlig |

## Täckning

| Fält | Antal yrken |
|---|---:|
| Anställda 2024 och länkad utveckling | 429 av 429 |
| ILO, ett exakt värde | 290 |
| ILO, spann över flera ISCO-koder | 128 |
| ILO, värde men någon ISCO-kod saknas hos ILO | 11 |
| ILO saknas helt | 6 |
| DAIOE 2025 | 423 |
| AF 2020 (via yrkesgruppen) | 426 |
| Yrkesbarometern 2026-2, bedömd | 210 |
| Alla fyra källorna | 210 |
