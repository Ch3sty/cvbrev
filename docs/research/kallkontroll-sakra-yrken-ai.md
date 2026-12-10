# Källkontroll: /artiklar/sakra-yrken-ai

Kontrollerad 2026-12-10 mot docs/research/ai-jobben-kallor-2026-12.md (dossiern), data/ai-jobben/METOD.md,
data/ai-jobben/SAMMANDRAG.md och public/ai-jobben/yrken.json (byggd ur src/data/ai-exponering-yrken.json).
Varje siffra i artikeln står nedan med källa. "Egen räkning" betyder räknat ur public/ai-jobben/yrken.json.

## Datagrunden (SAMMANDRAG.md och METOD.md)

| Siffra i artikeln | Källa |
|---|---|
| 429 yrken, SSYK 2012 fyrsiffrig nivå | METOD.md, Yrkena |
| 4 949 062 anställda 2024 | SAMMANDRAG.md, inledningen |
| 318 lågt, 76 högt exponerade, 29 blandade | METOD.md, Hög och låg exponering |
| 40 högt exponerade växande, 8 krympande ("drygt hälften" = 40 av 76) | SAMMANDRAG.md, Fyra fält |
| Fälttabellen: 40 / 537 833 / 10,9 %, 8 / 70 184 / 1,4 %, 161 / 1 601 319 / 32,4 %, 50 / 243 462 / 4,9 % | SAMMANDRAG.md, Fyra fält |
| 135 stabila, 29 blandade, 6 utan ILO-data utanför fälten | SAMMANDRAG.md, Fyra fält |
| Gränsen fem procent för växande och krympande | METOD.md, Antal anställda och utveckling |
| Pandemiåret 2020 (restaurang, resor, vård) | SAMMANDRAG.md, Reglerna |
| Topp fem per fält: anställda 2024 och utveckling (alla 20 raderna) | SAMMANDRAG.md, tabellerna per fält |
| Mjukvaruutvecklare 0,49 till 0,60, gradient 2 till 4 | SAMMANDRAG.md, hög exponering växande |
| Ekonomiassistenter 0,64, gradient 4, AF högre | SAMMANDRAG.md, hög exponering krympande |
| Övriga civilingenjörsyrken +21,9 %, 0,30, ej exponerat | SAMMANDRAG.md, låg exponering växande |
| Fordonsmontörer, processoperatörer papper: AF högre | SAMMANDRAG.md, låg exponering krympande |
| 75 oense, 52 och 23 | SAMMANDRAG.md, AF 2020 och ILO 2025 oense |
| Oense-tabellen, nio rader med AF-grad och ILO-värde | SAMMANDRAG.md, De tio tydligaste |
| 129 / 162 / 138 yrken per kopplingssätt | METOD.md, tabellen Hur yrket kopplas |
| 6 yrken utan ILO-data, 11 ofullständiga | METOD.md, AI-exponering enligt ILO 2025 |
| 210 yrken med barometerbedömning, 3,85 av 4,95 miljoner anställda | METOD.md, Jobbchansen enligt yrkesbarometern |
| SCB TAB4428, åldersgränsen 64 till 69 år 2023, beräknat yrke | METOD.md, Antal anställda och utveckling |
| SCB:s nyckel version 2016-09-05 | METOD.md, Källor |
| 46 yrken med stora möjligheter nu och ökande efterfrågan, inget högt exponerat | Egen räkning (jm = "stora", p = "öka"; fälten lv 16, s 24, lk 6). Dossierns 51 gäller barometeryrken, inte SSYK-yrken |
| Specialistläkare, tandläkare, sjuksköterskor, elektriker, betongarbetare, kockar, personliga assistenter i den gruppen | Egen räkning (2211, 2260, 2221, 7411, 7113, 5120, 5343); dossiern, yrkesbarometern, nyckelfynd 4 |
| Butikssäljare dagligvaror gradient 1, största yrket i Låg, växande | SAMMANDRAG.md (0,38, gradient 1, låg) |
| Mjukvaruutvecklare: medelstora möjligheter, efterfrågan oförändrad | Dossiern, yrkesbarometern, textfältet för 2512 |
| 41 yrken med CV-exempel | Egen koppling i scripts/ai-jobben/bygg-tabelldata.mjs (CV_EXEMPEL), varje slug kontrolleras mot exempeldatan |
| FAQ: städare, undersköterskor, sjuksköterskor, kockar, elektriker, snickare lågt exponerade | Egen räkning (9111, 5321, 2221, 5120, 7411, 7111 har e = l) |
| FAQ: städare, svetsare, fordonsmekaniker, poliser, vårdpersonal låga ILO-värden | SAMMANDRAG.md (9111 0,12 till 0,14; 7212 0,13; 7231 0,13 till 0,18; 3360 0,14 till 0,23; 5342 och 2221) |

## ILO Working Paper 140

| Siffra eller citat | Källa |
|---|---|
| Uppgiftsvärde 0 till 1, medelvärde per yrke | Dossiern, ILO WP 140, Vad den mäter |
| 1 640 yrkesverksamma i Polen, expertrundor | Dossiern, ILO WP 140, Vad den mäter |
| Gradienternas innebörd (gradient 1, 2, 4) | Dossiern, ILO WP 140, Table 5 (s. 38) |
| Gradient 4 mest kontorsyrken, dataregistrerare, bokföringsassistenter | Dossiern, ILO WP 140, s. 40 |
| "not the actual impact on employment" | Dossiern, ILO WP 140, s. 44 |
| Förändring troligast; färre personer kan behövas | Dossiern, ILO WP 140, s. 1 och s. 44 |
| Maj 2025, DOI 10.54394/HETP0387, CC BY 4.0, författarna | Dossiern, ILO WP 140, Utgivare och Författare |
| Gradient 2 eller högre från 0,4 "i regel" | Table 5: gradient 2 kräver 0,4 ≤ μ < 0,5 och μ + σ ≥ 0,5 |

## Microsoft (egen part)

| Siffra eller citat | Källa |
|---|---|
| 200 000 samtal med Bing Copilot | Dossiern, Microsoft Research: Working with AI, Vad den mäter |
| "This would be a mistake" | Dossiern, samma post, v7 s. 10 |
| Lägst för fysiskt arbete, maskiner, människor | Dossiern, samma post, v7 avsnitt 5.2 |

## Anthropic (egen part)

| Siffra eller citat | Källa |
|---|---|
| 57 % förstärkning, 43 % automatisering, februari 2025 | Dossiern, Economic Index 1 |
| Inga hela yrken automatiserade i datan | Dossiern, Economic Index 1 |
| 52 % och 45 % i november 2025 | Dossiern, Economic Index 4 (jan 2026), kapitel 1 |
| Tre av fyra fall automatisering via API | Dossiern, Economic Index 4, kapitel 2 |
| 58 amerikanska företag, kunder; två tredjedelar minskad rekrytering; två företag med förlorad tjänst; citatet "We may not be firing, but we're not hiring." | Dossiern, Anthropic: Working with AI (nov 2026) |

## Arbetsförmedlingen

| Siffra eller citat | Källa |
|---|---|
| Analys 2020:5, juni 2020 (2020-06-22), McKinsey-metod, all automatisering | Dossiern, AF Analys 2020:5; METOD.md |
| 21 % av arbetade timmar på tio år | Dossiern, AF Analys 2020:5, s. 4 |
| 43 yrkesgrupper, tre steg | METOD.md, Automatiseringsgrad enligt AF 2020 |
| Går inte att veta exakt hur många jobb som försvinner | Dossiern, AF Analys 2020:5, s. 6 |
| Yrkesbarometern december 2026, omgång 2026-2, nu och fem års sikt | Dossiern, yrkesbarometern; METOD.md |
| AI nämns inte; "delvis till följd av teknisk utveckling och automatisering" för revisorer, controllrar, journalister (nationellt eller län) | Dossiern, yrkesbarometern, nyckelfynd 5 |
| Journalister och marknadsanalytiker små möjligheter nu | Dossiern, yrkesbarometern, nyckelfynd 4 |
| Hitta yrken visar jobbmöjligheter men inget mått på AI-exponering | Dossiern, Kontroll av Hitta yrken |

## Svenska studier

| Siffra eller citat | Källa |
|---|---|
| Tillväxtanalys 2026:17, hösten 2026: ingen bred och snabb strukturomvandling; svagare start för nyutexaminerade från exponerade utbildningar; inget orsakssamband | Dossiern, Tillväxtanalys och Uppsala universitet, s. 4 |
| Lodefalk m.fl.: 22 till 25-åringar −5,5 % till första halvåret 2025, observationell | Dossiern, Lodefalk m.fl., s. 6 och Begränsningar |

## Produkten

| Påstående | Kontroll |
|---|---|
| Jobbkartan visar anställda per län, lön, lediga jobb och arbetslösa | Memory project_jobbkartan (TAB4428, TAB5696, TAB6428, TAB5663); lönen är per riksområde, därför "vad yrket ger i lön" utan län |
| Raden öppnar yrket på kartan | src/components/jobbkartan/app.ts läser #vy-LL-SSYK-KKKK-Q |

## Inte använt

AI Sweden och Arbetsmarknadens AI-råd (länkas av hurbra.se i SERP:en) finns inte i dossiern och används inte.
Microsofts bloggcitat är inte använda (dossiern: kontrollera manuellt), bara v7 av pappret.
