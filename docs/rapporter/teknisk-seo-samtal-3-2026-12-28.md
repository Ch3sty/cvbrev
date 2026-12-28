# Teknisk SEO, samtal: granskare 3 tar ställning

Datum: 2026-12-28. Underlag: granskare 1 och 2:s rapporter, min egen (teknisk-seo-granskare-3-2026-12-28.md) och tre nya anrop mot live med Googlebots user agent (/artiklar, /api, /app-start). Märkning: **mätt**, **Google**, **bedömning**.

## 1. Mina egna unika fynd, prövade

| Fynd | Ställning | Skäl |
|---|---|---|
| Datumen på 67 artiklar: dateModified syns inte | **Drar tillbaka** | Granskare 1 hade rätt. Signaturrutan visar "Senast ändrad <updated>" när fältet finns (`src/components/publikt/innehall/Signatur.tsx`, rad 65; mätt live på matrigma-test: "Publicerad 8 november 2026, Senast ändrad 21 december 2026"). Jag läste bara hjälten. Synligt datum, dateModified och lastmod stämmer alltså. De 8 artiklar där "Granskad" är senare än dateModified är heller inget fel: en granskning utan ändring ska inte flytta dateModified (Google: [datum](https://developers.google.com/search/docs/appearance/publication-dates)). Ingen åtgärd, och därmed håller jag inte med granskare 2:s punkt om de 8 |
| publishingPrinciples mot /redaktionen | **Försvarar, men som låg prioritet** | Granskare 1 föreslår samma egenskap (på BlogPosting). Den är giltig schema.org på både CreativeWork och Organization. Google använder den inte för utökade resultat, så det handlar om renhet. Huvudsaken är att `@id` /#organization får en url och en logotyp. Där är alla tre överens |
| Startsidans title, 71 tecken | **Försvarar, låg** | Alla tre såg det. Google har ingen teckengräns ([titellänkar](https://developers.google.com/search/docs/appearance/title-link)), men titeln kortas i resultatet och är reservtitel för sidor utan metadata. Korta den när startsidan ändå ändras |
| Product-priset för premiummallar på /cv-mallar | **Står kvar, förbättring** | De andra såg bara varningarna. Mitt fynd gäller att `price` är månadspriset som engångspris. Det är en fråga om att priset ska vara korrekt, inte en varning |

## 2. Granskare 1:s fynd som inte finns hos mig

| Fynd | Ställning | Skäl och kontroll |
|---|---|---|
| **2.1 Metadata i body, htmlLimitedBots** | **Håller med. Det är det viktigaste fyndet i hela revisionen** | Mätt nu med Googlebots user agent: på /artiklar kommer `</head>` vid tecken 4 770, medan `<title>`, canonical och robots kommer vid 65 255–65 748. Min egen URL-inspektion visade också att /artiklar saknar användarvald canonical (mätt), men jag tolkade inte orsaken. Google läser rel=canonical bara i head ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)). **Tillägg:** `htmlLimitedBots` ersätter Next standardlista i stället för att lägga till. Mönstret måste därför ta med standardlistans robotar (Bingbot, Slurp, DuckDuckBot, facebookexternalhit, Twitterbot, Slackbot och så vidare) plus Googlebot. Kontroll efter deploy: samma curl, där title ska komma före `</head>` |
| 2.3 /cv-mallar/prova "Indexerad men blockerad av robots.txt" | **Håller med, och det höjer mitt fynd från villkorat till fel** | Jag skrev att spärren borde tas bort om Search Console visade just den statusen. Granskare 1 har mätt att den gör det. **Ordning:** rätta 2.1 först, eftersom prova och skapa-brev/start läser searchParams, och ta sedan bort Disallow |
| 2.4 Rotlayoutens openGraph ärvs (og:url = startsidan på /kontakt med flera) | **Håller med om felet, oklart om åtgärden** | Jag såg samma mönster: /rakna-ut/lon-efter-skatt saknar og:url, och artiklarna saknar og:site_name (mätt). Att bara ta bort title och description ur rotens openGraph ger troligen inte og:title från sidans title, eftersom Next inte fyller i den av sig själv (bedömning). **Kontroll:** testa på en sida lokalt. Annars får varje berörd sida ett eget openGraph-block. Att ta bort `og:url` ur roten är rätt i båda fallen |
| 2.4 fb:app_id-platshållaren, /login och /register utan metadata, /register?borja=jobb indexerad | **Håller med** | Mätta visningar. noindex och egen title i layout.tsx, och canonical utan frågesträng |
| 2.5 /test-mascot-notifications och /app-start svarar 200 | **Håller med** | Mätt nu: /app-start svarar 200 med startsidans title och utan robots. Ta bort eller sätt noindex |
| 2.6 Tillfällig sajtkarta med omdirigerade adresser | **Håller med** | Google beskriver det som ett sätt att få omdirigeringar upptäckta vid flytt ([Google](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)). Det kostar lite, och omtagets sex 301:or bör ingå |
| 2.7 Taggmolnet med drygt 40 noindex-filter | **Håller med, låg** | Det stämmer med min iakttagelse om många länkar till noindex-sidor. Effekten är liten |
| 2.9 articleSection på engelska, wordCount | **Håller med, låg** | Jag noterade det men gav det ingen åtgärd. Inget hinder mot att rätta |
| 2.10 "Vanliga Frågor (FAQ)" | **Håller med, kosmetiskt** | |
| 2.11 Insikter visar "Teamet", två descriptions över 158 tecken och en title på 62 | **Håller med** | Jag granskade inte insikterna. Avsändaren ska vara densamma som i schemat och policyn |
| 3.3 Hopplänk med 1 614 visningar på matrigma-test | **Håller med** | Det stärker mitt krav på att behålla gamla id:n |

## 3. Granskare 2:s fynd som inte finns hos mig

| Fynd | Ställning | Skäl och kontroll |
|---|---|---|
| **/api är indexerad med startsidans title och lovar "REST API" och "OAuth 2.0"** | **Håller med, fel** | Mätt nu: /api svarar 200, med startsidans title, utan canonical och utan robots. `src/app/api/page.tsx` är en klientsida från 11 okt. Ingen komponent länkar dit (mätt i koden). En sida som beskriver en tjänst vi inte har är ett förtroendeproblem. **Åtgärd:** ta bort `src/app/api/page.tsx`. API-routerna under /api/* påverkas inte |
| Testsidorna (/test-mascot-notifications) | **Håller med** | Se 2.5 ovan. /app-start hör till samma grupp |
| /verktyg/rekryteringstester/prova har både noindex och canonical | **Håller med om ingen åtgärd** | Google följer noindex (mätt hos granskare 1) |
| Ingen omdirigering får ha de sex slugarna som mål | **Håller med** | Det är en kontroll i samma commit, och den kostar ingenting |
| Byte av länkadress på testsidor "följer regeln om tillägg" | **Delvis oenig** | I sak är det rätt att bara adressen byts. Men ägarens regel säger "bara tillagda rader". Därför ska undantaget stå uttryckligen i planen, så att ingen agent tvekar eller låter bli. Det är en formulering, inte en sakfråga |
| Antalet filer som länkar till de sex (20 hos granskare 2, 14 hos granskare 1, 10 andra artiklar plus hubben hos mig) | **Samma sak, räknad olika** | Skillnaden är om de sex sidorna själva och mottagarna räknas med. Listan tas fram med grep i commit-steget, inte ur någon av rapporterna |

## 4. Gemensam prioritering, mitt förslag

1. Metadata i head för sökrobotar (`htmlLimitedBots` med standardlistan plus Googlebot). Görs före försteget 13 jan.
2. publisher.logo till `/icon.png`, och en enda Organization-nod (url, logotyp, eventuellt publishingPrinciples).
3. Städning av sidor med ärvd eller felaktig metadata: ta bort /api och testsidorna, noindex på /login, /register och /app-start, egen metadata på /press, rotens og:url bort och fb:app_id bort.
4. robots.txt-spärrarna bort efter punkt 1, en tillfällig sajtkarta med omdirigerade adresser inklusive omtagets sex, och planen kompletterad med full länklista, undantag för adressbyten och gamla id:n.
5. Arkivets sidor 2–18 indexerbara, länkar till de åtta artiklarna utan inkommande länkar, och taggmolnet bantat.

Låg prioritet: startsidans titel, articleSection, H4-hoppen, FAQ-rubriken, insikternas avsändare och metatexter, OG-fälten och Product-priset.

Ingen av de tre granskarna har hittat något som förklarar raset 16–19 dec.
