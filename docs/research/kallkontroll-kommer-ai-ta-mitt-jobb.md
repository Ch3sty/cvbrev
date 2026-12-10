# Källkontroll: kommer-ai-ta-mitt-jobb

Artikel: content/artiklar/kommer-ai-ta-mitt-jobb.mdx (publicering 9 februari 2027). Kontrollerad 2026-12-10.
"Dossiern" = docs/research/ai-jobben-kallor-2026-12.md. "Datagrunden" = public/ai-jobben/yrken.json och data/ai-jobben/METOD.md (samma data som tabellen i sakra-yrken-ai).

## De tre frågorna och deras källor

| Fråga | Källa | Var |
|---|---|---|
| 1. Hur lång och avgränsad är uppgiften? | METR, kvartalsrapporten 20 nov 2026 och arXiv 2503.14499 v4; OpenAI GDPval (egen part) | Dossiern avsnitt 5 (METR, båda posterna) och avsnitt 4 (GDPval) |
| 2. Kräver uppgiften kroppen, platsen eller mötet? | Microsoft Research v7 (egen part); ILO WP 140 Table 5 (gradient 1); AF Omvärldsrapport 2023 | Dossiern avsnitt 4 (Microsoft), 3 (ILO WP 140), 1 (AF 2023:5) |
| 3. Vem bär ansvaret och fattar beslutet? | IMF WP/23/216 (Pizzinelli m.fl., okt 2023), måttet på komplementaritet; IMF SDN/2024/001; Saco (intresseorganisation) | IMF WP/23/216: läst själv i IMF:s textversion https://www.imf.org/-/media/files/publications/wp/2023/english/wpiea2023216-print-pdf.pdf.md (se nedan). SDN och Saco: dossiern avsnitt 5 och 2 |

IMF WP/23/216, ordagrant ur textversionen (avsnitt 2, "Construction of the complementarity measure θ"): "Communication: i) Face-to-Face, ii) Public Speaking." / "Responsibility: i) Responsibility for outcomes, ii) Responsibility for others' health." / "Physical Conditions: i) Exposure to Outdoors Environments, ii) Physical Proximity to Others." / "Criticality: i) Consequence of Errors, ii) Freedom of Decisions, iii) Frequency of Decisions." / "Routine: i) Degree of Automation, ii) Unstructured vs Structured Work" / "Skills: Job Zones (captures education, on-the-job training, and professional experience;" / "θ is the arithmetic mean of these six components". Exemplet: "lawyers and judges (high AIOE, high θ) vs telemarketers (similar AIOE, low θ)." Förbehåll: textversionen lästes via WebFetch i fragment, inte i nedladdad PDF. Utgivningsmånad oktober 2023 enligt IMF:s publiceringssida (URL 2023/10/04).

## Varje siffra i artikeln

| Siffra i artikeln | Källa | Var |
|---|---|---|
| ILO maj 2025, 2 861 uppgifter, 52 558 bedömningar, värde 0 till 1 | ILO WP 140 | Dossiern avsnitt 3, "Vad den mäter och metod" |
| ILO: alla uppgifter väger lika (begränsning) | ILO WP 140, fotnot 18 s. 38 | Dossiern avsnitt 3, Begränsningar |
| 429 svenska yrken | Datagrunden, METOD.md | data/ai-jobben/METOD.md "Yrkena" |
| METR: omkring en timme i mars 2025 | METR 20 nov 2026 (b) | Dossiern avsnitt 5, "When time horizon was first released..." |
| METR: upp till 27 timmar på verifierbara delen av TH2 | METR 20 nov 2026 (b) | Dossiern avsnitt 5 |
| METR: fördubbling ungefär var 110:e dag | METR 20 nov 2026, avsnitt 3.C.1 (3,61 månader, 110 dagar) | Dossiern avsnitt 5 |
| METR: 50 procents sannolikhet; 80 procent ger ungefär fem gånger kortare horisont; sämre på röriga uppgifter; kan överskatta | METR arXiv v4 och 20 nov 2026 | Dossiern avsnitt 5, båda METR-posterna |
| GDPval: 44 kunskapsyrken, 47,6 procent lika bra eller bättre, engångsuppgifter, vinsten krymper med granskning | OpenAI GDPval, avsnitt 3.1 och Table 2 | Dossiern avsnitt 4 |
| Microsoft: 200 000 Bing Copilot-samtal, lägst för fysiskt arbete med människor, maskiner, manuellt; städare och takläggare nära noll (0,008 och 0,009) | Microsoft v7, avsnitt 5.2 och Table L.5 | Dossiern avsnitt 4 |
| Microsoft: att läsa listan som automatisering vore ett misstag | Microsoft v7, s. 10 | Dossiern avsnitt 4 |
| ILO gradient 1, definition | ILO WP 140, Table 5, s. 38 | Dossiern avsnitt 3 |
| AF 2023: "många arbetsuppgifter som kräver social och kommunikativ kompetens är svåra att automatisera bort" | AF Omvärldsrapport 2023, avsnitt 3.2 | Dossiern avsnitt 1 |
| IMF komplementaritet, sex delar, jurister/domare mot telefonförsäljare | IMF WP/23/216 | Se ovan, läst själv |
| IMF: omkring 60 procent av jobben i avancerade ekonomier exponerade, ungefär hälften negativt, resten kan gynnas | IMF SDN/2024/001, Executive Summary | Dossiern avsnitt 5 (delvis verifierad: textversion och blogg, PDF blockerad) |
| Saco: knappt 32 procent hög exponering och hög komplementaritet, ungefär 26 procent hög och låg; ekonomiassistenter och kundtjänstpersonal | Saco Mitt i skiftet, s. 10 och 11 | Dossiern avsnitt 2 |
| Canaries: 19 procent, revision 12 aug 2026, 22 till 25 år; nedgång där AI ersätter, oförändrad eller ökande där den kompletterar, särskilt erfarna; beskrivande | Canaries, s. 1, 3, 4 | Dossiern avsnitt 3 |
| Anthropic: 57/43 feb 2025 | Economic Index 1 | Dossiern avsnitt 4 |
| Anthropic: 49 procent automatisering sep 2025, första gången störst | Economic Index 3, kap. 1 och fotnot 4 | Dossiern avsnitt 4 |
| Anthropic: 52 procent förstärkning i rapporten jan 2026 (data nov 2025) | Economic Index 4, kap. 1 | Dossiern avsnitt 4 |
| Anthropic: 77 procent automatiseringsmönster i API-trafiken sep 2025 | Economic Index 3, kap. 3 | Dossiern avsnitt 4 |
| Anthropic: en del av automatiseringen kan vara förstärkning | Economic Index 1, Caveats | Dossiern avsnitt 4 |
| Humlum och Vestergaard: elva yrken, omkring 3 procent tid sparad, 85 procent lägger tiden på andra uppgifter, lön och timmar ej märkbart påverkade, nya uppgifter | Still Waters, Rapid Currents (mars 2026), s. 1, 23, 41 | Dossiern avsnitt 3 |
| Ekonomiassistenter: ILO 0,64, gradient 4 (nivå 5 i datan), högsta värdet i tabellen delat med backofficepersonal | Datagrunden, rad 4111 (lo=hi=64, gl=gh=5); sortering på lo | public/ai-jobben/yrken.json |
| ILO: 13 yrken i gradient 4, de flesta kontorsyrken, bland dem bokföringsassistenter | ILO WP 140, s. 40 | Dossiern avsnitt 3 |
| Ekonomiassistenter: små möjligheter nu, oförändrad efterfrågan fem år | Yrkesbarometern december 2026 (2026-2) | Datagrunden rad 4111 (jm "små", p "vara oförändrad"); dossiern avsnitt 1 listar ekonomiassistenter bland små möjligheter |
| Ekonomiassistenter: 38 235 anställda 2024 | SCB yrkesregistret, TAB4428 enligt METOD.md | Datagrunden rad 4111 (a) |
| Undersköterskor hemtjänst m.m.: 127 792 anställda 2024, största yrket i tabellen | SCB yrkesregistret | Datagrunden rad 5321; sortering på a |
| Undersköterskor: ILO 0,14 till 0,25, ej exponerat till minimal | ILO WP 140 via datagrunden | Datagrunden rad 5321 (lo 14, hi 25, gl 0, gh 1) |
| Undersköterskor: stora möjligheter nu, oförändrad efterfrågan | Yrkesbarometern december 2026 | Datagrunden rad 5321 |
| AF 2020: omsorgsyrken lägre grad | AF Analys 2020:5, s. 4 och bilaga 1 | Dossiern avsnitt 1 |
| Systemutvecklare: ILO 0,49 till 0,60, gradient 2 till 4 | ILO WP 140 via datagrunden | Datagrunden rad 2512 (lo 49, hi 60, gl 3, gh 5) |
| Systemutvecklare: medelstora möjligheter, oförändrad | Yrkesbarometern december 2026 | Datagrunden rad 2512; dossiern avsnitt 1 citerar textfältet för 2512 |
| Anthropic: programmerare 75 procents täckning (observed exposure), mars 2026 | Labor market impacts of AI | Dossiern avsnitt 4 |
| Akavia: maj 2025, 84 procent tror på påverkan inom tre år, 8 procent mindre att göra | Akavia, s. 34 | Dossiern avsnitt 2 |
| Örebro (Lodefalk m.fl.): 22 till 25 år, minus 5,5 procent i mest exponerade yrken | Same Storm, Different Boats, s. 6 | Dossiern avsnitt 2 |
| Yale Budget Lab: inget tydligt AI-avtryck, tracker 1 dec 2026 | Yale tracker, Key Takeaways | Dossiern avsnitt 3 |
| ILO: förändring troligast, men effektivare arbete kan betyda färre | ILO WP 140, s. 1 och 44 | Dossiern avsnitt 3 |
| Anthropic Working with AI: 58 företag, två tredjedelar minskad rekrytering, bara två hade sett en tjänst försvinna | Working with AI, 23 nov 2026 | Dossiern avsnitt 4 |
| WEF 2027: över 1 500 arbetsgivare, 40 procent av kärnkompetenserna, 64 av 100 behöver utbildning till 2032 | Future of Jobs Report 2027, s. 6 och 7 | Dossiern avsnitt 5 |
| AF Hitta yrken har fliken liknande yrken | AF:s yrkesvägledning, kontroll 2026-12-10 | Dossiern avsnitt 1, "Kontroll: används automatiseringsprognosen..." |
| CV-byggaren: tre förslag gratis per konto, Premium 30 per dygn; Skriv punkter åt mig; kompetensförslag; uppladdning; yrkestiteln styr rubriker och exempeltext; PDF | Produktkoden | src/lib/quota/quotaService.ts (FREE_CV_BYGG_AI_PER_ACCOUNT = 3, PAID_CV_BYGG_AI_PER_DAY = 30, CV_BYGG_AI_FEATURES), src/app/dashboard/skapa-cv/texter.ts, src/app/(public)/verktyg/skapa-cv/page.tsx |

## Bedömningar som inte är mätningar

Tabellerna för de tre yrkena (uppgifter och omdömen) är redaktionens egna bedömningar med de tre frågorna och står som det i texten ("våra egna bedömningar ... inte mätningar"). Inga tidsandelar per uppgift anges.

## Ej använt

Uppgifter under "Ej verifierat" i dossiern används inte. Canaries-siffran anges med revision (19 procent, 12 augusti 2026).
