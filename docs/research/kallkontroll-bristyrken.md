# Källkontroll: /artiklar/bristyrken

Gjord 2026-12-10 för artikeln `content/artiklar/bristyrken.mdx` (publicering 19 januari 2027). Varje siffra i artikeln och var den kommer ifrån. "Dossiern" = `docs/research/ai-jobben-kallor-2026-12.md`.

## Yrkesbarometern (AF, utgåvan december 2026, omgång 2026-2)

Data: `data/ai-jobben/kallor/af-yrkesbarometer-nationell.json` (AF:s öppna data, hämtad 2026-12-10, nationella rader). Räknat med node ur filen.

| Siffra i artikeln | Var |
|---|---|
| 455 yrken, 220 bedömda | Dossiern, yrkesbarometern, nyckelfynd 3; egen räkning ur json-filen |
| 95 stora, 86 medelstora, 39 små | Dossiern, samma punkt; json |
| 69 brist (alla inom stora), 26 paradox | Dossiern (brist 69, paradox 26); json, filtrerat på stora |
| 51 yrken med stora möjligheter och ökande efterfrågan | Dossiern, nyckelfynd 4; json |
| 4 yrken med stora möjligheter och minskande efterfrågan (CNC, processoperatörer metall, grundlärare fritidshem, modersmålslärare) | json; dossiern nyckelfynd 5 listar alla tio "minska" |
| 10 yrken med minskande efterfrågan, bl.a. förskollärare och grundlärare F till 6 | Dossiern (femårsprognos minska 10, nyckelfynd 5) |
| 22 yrken med medelstora möjligheter och ökande efterfrågan (psykologer, logopeder, biomedicinska analytiker, brandmän, kriminalvårdare, socialsekreterare m.fl.) | json, egen räkning |
| 38 av 51 ökande inom vård och omsorg, bygg, el ("tre av fyra") | json, egen räkning (vård och tandvård 20, omsorg 5, bygg 10, el 3) |
| Läget och prognosen i alla tabellrader | json, en rad per yb_yrke |
| Lärlingar och "utan yrkesbevis" saknar bedömning | json (alla sådana rader har jobbmojligheter null) |
| Mjukvaru- och systemutvecklare medelstora | Dossiern, nyckelfynd 4 |
| Lokförare medelstora, oförändrad; poliser, officerare, tull- och kustbevakningstjänstemän ingen bedömning | json |
| Ordet AI förekommer inte; "delvis till följd av teknisk utveckling och automatisering" | Dossiern, nyckelfynd 6 |
| Hitta yrken visade inte den nya bedömningen i december 2026 | Dossiern, "Kontroll: används automatiseringsprognosen...", driftmeddelandet |

## AF:s metodbeskrivning (2026-12-07)

https://arbetsformedlingen.se/download/18.2a41ff5018dcf02917129cd/1796797499906/metodbeskrivning-yrkesbarometern.pdf , läst i original (pdftotext) 2026-12-10.

| Uppgift | Var i PDF:en |
|---|---|
| 15 procent misslyckade rekryteringsförsök ger stora möjligheter (brist eller paradox), citatet | s. 2 |
| Paradox: hög arbetslöshet, hög andel deltid eller hög andel lämnare; över 80:e percentilen ("översta femtedelen") | s. 2, Tabell 1 och text |
| Enkäten varje månad till arbetsgivare som annonserat i Platsbanken, om tjänsten tillsatts | s. 3 |
| Prognos: "förväntas öka, vara oförändrad eller minska på fem års sikt", Raps, KI:s långtidsscenario, jämfört med befolkningen i arbetsför ålder | s. 4 |
| Minskande barnkullar som exempel | s. 4, fotnot 10 |
| Bedömning per yrke och län | s. 2 |
| Uppdateras i juni och december | s. 1 |

## Lön (SCB:s lönestrukturstatistik 2025)

Genomsnittlig månadslön, riket, samtliga sektorer, båda könen, år 2025. Källa: Jobbkartans data `public/jobbkartan/data/yrke/<ssyk>.json`, fältet `lon[0][2]` (region SE, år 2025), hämtad ur SCB TAB5696 av `scripts/jobbkartan/hamta-data.mjs`. Kontroll mot dossiern: SSYK 2512 ger 55 500 kr i båda (dossiern, SCB-posten, LoneSpridSektYrk4AN).

Exempel i texten: specialistläkare 98 000 kr (2211), restaurang- och köksbiträden 28 300 kr (9412), poliser 43 900 (3360), officerare 56 200 (0110), tull- och kustbevakningstjänstemän 43 000 (3351), lokförare 45 100 (8311). Saknas 2025 (värdet 0 i filen): 7213, 7121, 2281.

## Antal anställda 2024 (SCB:s yrkesregister)

`src/data/ai-exponering-yrken.json`, fältet `anstallda.senaste` (TAB4428, se data/ai-jobben/METOD.md): grundutbildade sjuksköterskor 55 767 (2221), undersköterskor hemtjänst m.m. 127 792 (5321).

## AI-exponering (ILO WP 140, 2025)

`src/data/ai-exponering-yrken.json`, fälten `ilo.gradient` och `ilo.exponering`, översatt med SCB:s nyckel enligt data/ai-jobben/METOD.md.

| Siffra | Var |
|---|---|
| 89 låg, 4 hög, 2 blandade bland de 95 | Egen räkning ur json (88 låg + sjuksköterskor akut med två SSYK som båda är låg) |
| Revisorer gradient 3, företagssäljare 2 till 3, IT-säkerhet och systemanalytiker 2; civilingenjörer el (2143) blandad | json |
| Citat "och inte den faktiska effekten på sysselsättningen" | Dossiern, ILO WP 140, s. 44 |
| Omvandling troligast; effektivisering kan betyda färre | Dossiern, ILO WP 140, s. 1 och s. 44 |
| 429 svenska yrken | data/ai-jobben/METOD.md |

## Utbildningens längd

Högskoleförordningen (1993:100), bilaga 2, ändrad t.o.m. SFS 2026:1486, läst på riksdagen.se 2026-12-10: sjuksköterskeexamen 180 hp, specialistsjuksköterskeexamen 60 hp (distriktssköterska 75 hp), barnmorskeexamen 90 hp plus legitimation som sjuksköterska, röntgensjuksköterskeexamen 180, läkarexamen 360, arbetsterapeut 180, fysioterapeut 180, optiker 180, tandläkare 300, tandhygienist 180, tandtekniker 180, apotekare 300, receptarie 180, socionom 210, hälso- och sjukvårdskurator 60 plus socionomexamen, ämneslärare 7 till 9 240 eller 270, speciallärare 90 plus lärarexamen, yrkeslärare 90, grundlärare fritidshem 180, civilingenjör 300, högskoleingenjör 180. "60 högskolepoäng = ett normalstudieår om 40 veckor": samma förordning.

Förordningen (1993:221) för Sveriges lantbruksuniversitet, ändrad t.o.m. SFS 2024:1306, läst 2026-12-10: veterinärexamen 330 hp, djursjukskötarexamen 180 hp.

## Övrigt

| Uppgift | Källa |
|---|---|
| Sista anmälningsdag till höstterminen normalt 15 april | Lunds universitet, https://www.lu.se/studera/anmalan-och-antagning/viktiga-datum-anmalan-och-antagning , läst 2026-12-10 |
| I-provet vid antagning till polisutbildningen och officersprogrammet, sedan maj 2025 | Befintliga artiklarna i-prov.mdx och stanine-testresultat.mdx (källor där: Plikt- och prövningsverket, Polisen, Polistidningen) |
| Tullaspiranter och kustbevakare: begåvningstest och psykologintervju | tester-hos-myndigheter.mdx (Tullverket, Kustbevakningen, lästa 2026-11-14) |
| Lokförare: test av koncentration, reaktionsförmåga och simultankapacitet | Järnvägar.nu, https://jarnvagar.nu/fa-klarar-test-for-att-bli-lokforare/ (4 juni 2024), läst 2026-12-10; återges även i aon-cut-e-test.mdx |
| AF:s sida använder inte ordet bristyrke | AF:s yrkesbarometersida, läst 2026-12-10 |
| CV- och brevexempel | Slugarna finns i både `src/app/(public)/cv-exempel/[yrke]/page.tsx` och `src/app/(public)/personligt-brev-exempel/[yrke]/exempel-data.ts`; ingen av dem har redirect i next.config.ts |
