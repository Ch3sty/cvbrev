# Teknisk SEO: granskare 2 svarar på granskare 1 och 3

Datum: 2026-12-28. Jag har läst `teknisk-seo-granskare-1-2026-12-28.md` och `teknisk-seo-granskare-3-2026-12-28.md` och kontrollerat de omtvistade punkterna med 3 nya anrop mot live. Märkning som förut: mätt, Google, etablerat och bedömning.

## 1. htmlLimitedBots, granskare 1 punkt 2.1: håller med, och det är fel nummer ett

Min egen rapport missade detta. Kontrollen:

- **Mätt, live med Googlebots user agent:** på `/artiklar` slutar `</head>` vid byte 4 770. `<title>` står vid byte 65 255, robots vid 65 601 och canonical vid 65 748, alltså alla i `<body>`. Som kontrollgrupp har `/artiklar/logiska-tester` (statisk, utan searchParams) allt i `<head>`, vid byte 6 086 till 6 657 av 10 494.
- **Mätt, orsaken:** Next 16.0.7. Standardlistan `HTML_LIMITED_BOT_UA_RE` i `next/dist/shared/lib/router/utils/html-bots.js` omfattar Bingbot, applebot, facebookexternalhit, `-Google`-varianterna och `Google-InspectionTool`, men **inte Googlebot**. Next räknar med att Googlebot klarar strömmad metadata. `next.config.ts` på origin/main sätter inte `htmlLimitedBots`.
- **Mätt, följden i Search Console:** min egen URL-inspektion visar samma sak som granskare 1. `/artiklar` saknar användarvald kanonisk adress, medan alla statiska sidor har den. Noindex på filtervyerna respekteras ändå, eftersom Google läser dem efter rendering.
- **Google:** rel=canonical godtas bara i `<head>` ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)).
- **Åtgärd, med ett förtydligande:** `htmlLimitedBots` **ersätter** standardlistan och lägger inte till något i den. Mönstret måste därför innehålla standardlistan plus Googlebot, till exempel `new RegExp(HTML_LIMITED_BOT_UA_RE.source + '|Googlebot', 'i')`. Alternativet är att skriva hela listan för hand i `next.config.ts`. Med granskare 1:s kortare mönster skulle `-Google`-robotarna och flera förhandsvisare falla bort. Kostnaden är bara blockerande metadata för robotar på dynamiska sidor. Avläsning: curl med Googlebots user agent direkt efter deploy, och URL-inspektion av `/artiklar` efter nästa crawl.
- **Säkerhet:** hög att felet finns. Effekten på ranking är låg, eftersom det rör hubben och noindex-vyer och inte testartiklarna (bedömning).

## 2. Övriga fynd som inte fanns i min rapport

| Fynd | Ställning | Skäl |
|---|---|---|
| G1 2.3, G3 2: robots.txt spärrar noindex-flöden, `/cv-mallar/prova` är "Indexerad men blockerad" | **Håller med, och ändrar min bedömning** | Jag skrev "ingen åtgärd". Granskare 1 mätte indexeringen, och Google säger att noindex kräver crawl ([Google](https://developers.google.com/search/docs/crawling-indexing/block-indexing)). Ordningen är viktig: åtgärda punkt 1 först, eftersom `/skapa-brev/start` läser searchParams. Lägg sedan noindex i head och ta bort spärrarna sist |
| G1 2.4: rotlayoutens openGraph ger `og:url` = startsidan på sju sidor | Håller med | Det följer av koden i `src/app/layout.tsx`, där `openGraph.url` ärvs. Det påverkar delningar, inte ranking. Lösningen att ta bort url, title och description ur rotens openGraph är rätt |
| G1 2.5: `/app-start` svarar 200 utan noindex | Håller med | Jag såg i koden att sidan saknar noindex, men kontrollerade den inte live. Den ska in i samma städning som `/test-mascot-notifications` |
| G1 2.6: tillfällig sajtkarta med omdirigerade adresser | Håller med, låg prioritet | Google föreslår sajtkartor med gamla adresser vid flytt ([Google](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)). Kostnaden är liten. Search Console kommer att visa dem som "Sida med omdirigering", och det är avsikten |
| G1 2.7: taggmolnet med sökordsvarianter | Håller med i sak, bedömning | Ofarligt, men det sprider interna länkar till noindex-vyer. Testtypsknapparna räcker |
| G1 2.11: insikterna visar "Teamet på jobbcoach.ai" och har tre metatexter över gränsen | Håller med, inte kontrollerat | Det följer redaktionsbeslutet. Alla 161 artiklar har också `author: "Teamet på jobbcoach.ai"` i frontmatter (mätt), men artikelsidan läser inte fältet. Fältet bör städas bort så att det inte används av misstag |
| G1 2.13, G3 6: startsidans title har 71 tecken | Håller med | Mätt även av mig: 71 tecken. Liten åtgärd |
| G1 2.14, G3 3: /hjalpcenter, /integrationer och /press saknas i sajtkartan | Håller med, låg | /press först efter att den fått egen metadata |
| G1 3.3, G3 15.2: behåll ankar-id:n på H2:or med visningar på hopplänkar | Håller med | Jag mätte också visningar på hopplänkar, till exempel alva-labs-logiktest, där sju ankare har 271–541 visningar var. Det bör stå i planen före försteget |
| G1 3.1, G3 15.1: hubben `verktyg/rekryteringstester/page.tsx` rad 485 och `faktagranskade.ts` pekar på en sammanslagen slug | Håller med | Jag räknade bara MDX (20 filer). Hubben och faktagranskade.ts kommer till |
| G3 5: Product på /cv-mallar har månadspriset som engångspris | Håller med | Markeringen ska beskriva det köparen betalar ([Google](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)). `UnitPriceSpecification` per månad är rätt |
| G3 13: synligt datum och dateModified skiljer sig på 67 artiklar | **Håller inte med i den formen** | **Mätt live** på `ai-och-jobben-forskningen`: hjälten visar "Granskad 10 december 2026", men signaturen visar "Senast ändrad 20 december 2026" i `<time>`, och dateModified är 2026-12-20. Det ändrade datumet syns alltså och stämmer med schemat, som granskare 1 skrev. Kvar finns en kosmetisk punkt: hjälten visar granskningsdatumet och inte det senaste. Det kan förbättras, men det strider inte mot Googles råd |
| Min egen punkt: 8 artiklar med "Granskad 15 nov" efter dateModified | **Drar ned till ingen åtgärd** | Samma skäl som ovan: "Senast ändrad" stämmer med dateModified. Att granskningen är senare än den senaste ändringen är sant och inget fel |
| G3 1: versaler ger 200 med canonical till gemener | Håller med, ingen åtgärd | Ingen sådan adress har visningar |
| G3 8: tre externa http-länkar | Håller med, ingen åtgärd | |
| G3 10: FCP på startsidan (dator) är högre än LCP | Håller med att det är ett mätfel | Litet urval |

## 3. Mina egna unika fynd, prövade mot deras

- **/api: försvarar.** Ingen av de andra nämner sidan. Det jag mätte: live svarar den 200, och URL-inspektionen visar "Angiven och indexerad", crawlad 16 dec, med en taggvy som hänvisande sida. Den har 2 visningar på 28 dagar. Sidan är en `'use client'`-sida med startsidans titel som lovar "Personliga brev via API", "REST API" och "OAuth 2.0 och API-nycklar". Vi säljer ingen sådan tjänst (bedömning, ägaren bekräftar). Felet är litet i trafik men gäller förtroende: en indexerad sida som beskriver en produkt som inte finns. Åtgärd som i rapporten: radera `src/app/api/page.tsx`, så att adressen ger 404. API-rutterna under `src/app/api/*` påverkas inte, eftersom de är egna route-filer.
- **/login och /register:** alla tre har fynden. Vi är eniga.
- **Logotypen (404):** alla tre har fyndet. Vi är eniga om att det är ett fel. Ny fil: `/icon.png` (8,7 kB, 200, mätt) eller `/icon-512.png`. Båda klarar Googles krav på minst 112 px. Välj en och använd den i alla tre Organization-noderna.
- **Arkivets sidor 2–18 och de 8 artiklarna utan inlänkar:** alla tre har fynden, med samma åtta slugar. Vi är eniga.

## 4. Gemensam slutsats som jag kan skriva under

Tekniken är inte felfri, men den är stark, och inget av fynden förklarar raset 16–19 dec. Min reviderade topp fem:

1. `htmlLimitedBots` med standardlistan plus Googlebot i `next.config.ts` (fel, mätt).
2. Logotypen till en fil som finns, och en enda Organization-nod (fel, mätt).
3. Städa ärvd och felaktig metadata: /press får egen metadata, /login och /register får noindex, /api och /test-mascot-notifications raderas och /app-start får noindex, och rotlayoutens openGraph rättas.
4. Planen före försteget 13 jan: hela länklistan (20 MDX-filer, hubben och faktagranskade.ts), stabila ankar-id:n och den tillfälliga sajtkartan för de sex 301:orna.
5. Arkivets sidvyer blir indexerbara, de åtta artiklarna får kontextlänkar, och sedan byts robots.txt-spärrarna mot noindex (efter punkt 1).
