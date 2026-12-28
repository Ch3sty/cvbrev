# Teknisk SEO och on-page: gemensam slutsats från granskare 1, 2 och 3

Datum: 2026-12-28. Underlag:
- teknisk-seo-granskare-1/2/3-2026-12-28.md
- teknisk-seo-samtal-1/2/3-2026-12-28.md
- en kodkontroll på origin/main (56d419d5) när den här sammanställningen skrevs

Märkning: **mätt**, **Google** (med länk), **etablerat**, **bedömning**. Granskarna anges som G1, G2 och G3.

## 1. Slutsats

Tekniken är inte felfri. Ett fel av betydelse, metadata som hamnar i body på dynamiska sidor, och en handfull mindre fel finns. Grunden håller hög nivå: omdirigeringar, sajtkarta, kanoniska adresser på statiska sidor, serverrendering, metadatamallen i alla 161 artiklar och Core Web Vitals (mätt av alla tre). Inget fynd förklarar raset 16–19 dec. Google väljer rätt adress och indexerar alla testpelare, så raset ska fortsatt förklaras med kvalitet, relevans och intention (mätt och bedömning, alla tre).

## 2. Åtgärdslista i byggordning

Ingen punkt ändrar texten på en testsida. Punkt 3 är ett dokumentbeslut och kan göras först.

### 1. Metadata i head för sökrobotar (htmlLimitedBots)

- **Allvar:** fel enligt G2 och G3. G1 kallar det förbättring med hög säkerhet, eftersom Google i dag ändå väljer rätt adress. Alla tre vill att det byggs först.
- **Mätt:**
  - Live med Googlebots user agent kommer `</head>` på /artiklar vid tecken 4 770, medan title, robots och canonical kommer vid 65 255–65 748 (G1, G2, G3).
  - URL-inspektionen visar att /artiklar, /artiklar?tag=assessio och /verktyg/rekryteringstester/prova saknar användarvald kanonisk adress. Statiska sidor har den (G1, G2, G3).
  - Kontrollgruppen /artiklar/logiska-tester har allt i head (G2).
- **Orsak:** Next strömmar metadata på sidor som läser searchParams. Standardlistan i Next 16.0.7 omfattar inte Googlebot. Google godtar rel=canonical bara i head ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)).
- **Berörda sidor:**
  - /artiklar med sid- och filtervyer
  - de nio /rakna-ut/*/delad
  - /verktyg/rekryteringstester/prova
  - /skapa-brev/start
  - /personlighet/exempelrapport
- **Åtgärd:** i `next.config.ts`, lägg till i `nextConfig`:
  ```ts
  htmlLimitedBots: /Googlebot|[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight/i,
  ```
  Allt efter `Googlebot|` är Nexts standardlista `HTML_LIMITED_BOT_UA_RE` i 16.0.7, ordagrant ur `node_modules/next/dist/shared/lib/router/utils/html-bots.js` (mätt). Inställningen **ersätter** standardlistan, så hela listan måste stå med (G2, G3). Skriv den som en literal och importera den inte från Nexts interna sökväg, eftersom den kan flyttas vid uppgradering. Kontrollera listan mot filen vid varje uppgradering av Next.
- **Beroenden:** inga. Punkt 5 och 7 bygger på den här.
- **Kontroll:** curl med Googlebots user agent mot /artiklar direkt efter deploy. Title, robots och canonical ska stå före `</head>`. URL-inspektion av /artiklar efter nästa crawl ska visa userCanonical.
- **Klar:** före försteget 13 jan.
- **Står bakom:** G1 (hittade det), G2 och G3.

### 2. Logotypen och en enda Organization-nod

- **Allvar:** fel (G1, G2, G3).
- **Mätt:** https://www.jobbcoach.ai/logo.png ger 404 men används som publisher.logo i alla artiklar, yrkessidor och insikter, och på /om-oss. Startsidan använder /icon.png (200, 8,7 kB) under samma `@id`. Samma `@id` har dessutom två url, /redaktionen och /. Logotypen ska vara crawlbar och minst 112 × 112 px ([Google](https://developers.google.com/search/docs/appearance/structured-data/organization)).
- **Åtgärd:**
  - I `src/lib/seo/granskare.ts`: sätt `logo` till `${SAJT_URL}/icon.png`.
  - Låt `GRANSKARE_ORGANISATION` bli en ren referens: `{ '@type': 'Organization', '@id': ORGANISATION_ID, name: 'Jobbcoach.ai' }`, utan egen url.
  - Ge `UTGIVARE_ORGANISATION` `url: SAJT_URL` och `publishingPrinciples: \`${SAJT_URL}/redaktionen\``.
  - Byt `logo` på rad 36 i `src/app/(public)/om-oss/page.tsx` till samma adress.
  - Låt Organization i `src/components/publikt/start/Startsidan.tsx` (rad 159–166) läsa logotyp och url från samma konstanter.
- **Beroenden:** inga.
- **Kontroll:** URL-inspektion av en artikel efter deploy, utan fel i strukturerad data. curl /icon.png ska ge 200.
- **Klar:** före 13 jan, så att URL-inspektionen den dagen visar rent schema (G2).
- **Står bakom:** G1, G2 och G3. publishingPrinciples föreslogs av G1 och G3.

### 3. Tillägg i omtagsplanen (avsnitt 4 nedan)

- **Allvar:** förbättring. Utan tillägget pekar runt 40 länkar på 301:or, och ett kort på hubben försvinner tyst.
- **Mätt:** grep på origin/main (G1, G2, G3).
- **Åtgärd:** lägg in avsnitt 4 i `docs/plan-omtag-tester-v3-2026-12-28.md`.
- **Klar:** före 13 jan, före bygget av försteget.
- **Står bakom:** G1, G2 och G3.

### 4. Städa sidor med ärvd eller felaktig metadata

- **Allvar:** fel för /api (förtroende) och /press (dubblett av startsidans title). Förbättring för resten.
- **Mätt:**
  - /api svarar 200, är indexerad och lovar "REST API" och "OAuth 2.0" (G2, och G1 och G3 kontrollerade live).
  - /press är indexerad med startsidans title och har ingen canonical.
  - /login har 39 visningar och /register 8 visningar, varav 4 på `/register?borja=jobb`. Båda har startsidans title.
  - /app-start och /test-mascot-notifications svarar 200 utan noindex.
  - Rotlayoutens openGraph ger `og:url` som startsidan på /kontakt och sex andra sidor.
  - `fb:app_id` är platshållaren 1234567890.
- **Åtgärd:**
  - Radera `src/app/api/page.tsx`. Routerna under `src/app/api/*` påverkas inte.
  - Radera `src/app/test-mascot-notifications/`.
  - Lägg `robots: { index: false }` i `src/app/app-start/layout.tsx`.
  - Ge `src/app/(public)/press/page.tsx` en `export const metadata` med egen title, description och canonical.
  - Skapa `src/app/login/layout.tsx` och `src/app/register/layout.tsx` med egen title och `robots: { index: false, follow: true }`. /register får dessutom canonical utan frågesträng.
  - Ta bort `url` ur `openGraph` i `src/app/layout.tsx` och raden `fb:app_id`.
- **Beroenden:** inga. /press läggs in i sajtkartan först efter detta (punkt 9).
- **Kontroll:** curl av /api ska ge 404, och /press ska ha egen title. Sidindexeringsrapporten läses av efter 4 veckor.
- **Klar:** före 13 jan om tid finns, annars senast 31 jan. Det rör inte testsidorna.
- **Står bakom:** G2 hittade /api, G1 /app-start och rotens openGraph, G1, G2 och G3 /press, /login och /register.

### 5. robots.txt-spärrarna bort, noindex gör jobbet

- **Allvar:** fel.
- **Mätt:** /cv-mallar/prova har statusen "Indexerad men blockerad av robots.txt" (G1, 28 dec). Noindex fungerar bara om sidan går att crawla ([Google](https://developers.google.com/search/docs/crawling-indexing/block-indexing)).
- **Åtgärd:** ta bort hela `disallow`-raden i `src/app/robots.ts`.
  - `/cv-mallar/prova` har redan `robots: { index: false, follow: true }` (mätt i koden).
  - `/skapa-brev/start` har noindex i `generateMetadata`, som läser searchParams. Därför krävs punkt 1.
  - `/verktyg/skapa-cv/start` är en `route.ts` och `/cv-mallar/start` en 308, så de behöver ingen noindex.
- **Beroende:** punkt 1 ska vara live och kontrollerad. Med curl och Googlebots user agent ska noindex stå i head på /skapa-brev/start.
- **Kontroll:** /cv-mallar/prova ska visa "Utesluten av taggen noindex" inom fyra veckor.
- **Klar:** efter punkt 1, senast 31 jan.
- **Står bakom:** G1 mätte det, G2 och G3 ändrade sina bedömningar efter mätningen.

### 6. Tillfällig sajtkarta med omdirigerade adresser

- **Allvar:** förbättring, låg.
- **Mätt:** omdirigerade adresser hade 8 763 visningar på 28 dagar. Stickprov som skriva-cv-guide har inte crawlats om sedan 308:an 15 dec (G1, G2). Google beskriver sajtkartor med gamla adresser som ett sätt att få omdirigeringar upptäckta ([Google](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)).
- **Åtgärd:**
  - Skapa en ny route `src/app/sitemap-omdirigeringar.xml/route.ts` med källorna ur `src/lib/seo/redirects-svep-*.ts`, de permanenta 308:orna i `next.config.ts` som har visningar och omtagets sex 301-källor.
  - Lägg adressen i `sitemap` i `src/app/robots.ts` som en lista, så att ingen inskickning i Search Console behövs.
  - Ta bort kartan senast 1 mars.
- **Beroenden:** omtagets sex källor finns först när försteget är byggt, och aon-personlighetstest först i släppet. Bygg routen i försteget och lägg till aon-raden i släppet.
- **Kontroll:** 2 feb, andelen källor med statusen "Sida med omdirigering".
- **Klar:** med försteget 13 jan.
- **Står bakom:** G1 föreslog den, G2 och G3 håller med.

### 7. Arkivets sidor 2–18 indexerbara, taggmolnet bantat

- **Allvar:** förbättring.
- **Mätt:** 9 artiklar per sida och 18 sidor, där sidorna 2–18 har `noindex, follow`. Över 40 taggfilter, alla noindex. Google vill att varje sida i en paginering har en egen canonical och kan indexeras ([Google](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)). Att långvarig noindex till slut behandlas som nofollow har Google sagt muntligt, i Mueller 2017.
- **Åtgärd:** i `src/app/(public)/artiklar/page.tsx`, ta bort `page` ur `isFiltered` (rad 59). Tagg- och testtypsfiltren behåller noindex, follow. Visa testtypsknapparna och länka bara till de cirka tio största taggarna.
- **Beroende:** punkt 1, eftersom sidvyerna läser searchParams och annars får canonical och robots i body.
- **Kontroll:** efter 6 veckor, i crawlstatistiken och i indexeringen av de svagt länkade artiklarna.
- **Klar:** i försteget, där arkivets testtypsvyer ändå ändras, eller senast 31 jan.
- **Står bakom:** G1, G2 och G3. Taggmolnet föreslogs av G1, och G2 och G3 håller med.

### 8. Kontextlänkar till de åtta artiklarna utan inlänkar

- **Allvar:** förbättring.
- **Mätt, samma åtta hos alla tre:** bra-cv-guide, cubiks-logiks-test, europass-cv, rubrik-for-personligt-brev, tidshantering-cv, vad-ar-ett-personligt-brev, vad-motiverar-dig-svar och verifierade-testresultat-vs-cv.
- **Åtgärd:** en till tre kontextlänkar per artikel från närmaste ämnesartikel, med beskrivande ankartext, i `content/artiklar/<slug>.mdx`.
  - cubiks-logiks-test får sin länk i omskrivningen av logiska-tester.
  - På testsidor sker det bara som tillagd rad.
- **Beroenden:** inga.
- **Klar:** cubiks i försteget, resten i januari.
- **Står bakom:** G1, G2 och G3.

### 9. Sajtkartan kompletteras

- **Allvar:** förbättring, låg.
- **Mätt:** /hjalpcenter, /integrationer och /press är indexerade men saknas i sajtkartan.
- **Åtgärd:** lägg in dem i `staticPages` i `src/app/sitemap.ts`. /radera-konto ska inte med.
- **Beroende:** /press först efter punkt 4.
- **Klar:** senast 31 jan.
- **Står bakom:** G1, G3, och G2 håller med.

### 10. Mindre punkter, samlade

Alla är förbättringar med låg allvarlighet och utan beroenden. De görs när filerna ändå rörs, senast i släppet.

- **Product-priset för premiummallar** anges som engångspris. Lägg till `UnitPriceSpecification` med `referenceQuantity` per månad, som /priser redan har, i `src/app/(public)/cv-mallar/components/mallar-produkt.ts` ([Google](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)). Från G3, G1 och G2 håller med.
- **Artiklarnas OG** saknar `siteName`, `locale: 'sv_SE'` och `modifiedTime: updated ?? date`. Lägg till dem i `generateMetadata` i `src/app/(public)/artiklar/[slug]/page.tsx`. Alla tre.
- **H2 som följs av H4** finns i arbetsintervju-guide, beskriva-sig-sjalv-intervju-egenskaper och rubrik-for-personligt-brev. Gör `####` till `###`. Alla tre.
- **articleSection** sätts till klustrets svenska etikett, och `wordCount` tas bort, i `src/lib/artiklar/artikelSchema.ts`. Alla tre.
- **Startsidans title** har 71 tecken. Ge startsidan en egen title på högst 60 tecken ([Google](https://developers.google.com/search/docs/appearance/title-link), som saknar gräns; regeln är vår). Alla tre.
- **FAQ-rubriken** "Vanliga Frågor (FAQ)" blir "Vanliga frågor" i artikelmallen. G1 och G2.
- **Insikterna** visar "Teamet på jobbcoach.ai". Byt till `REDAKTIONEN.namn` på rad 156 i `src/app/(public)/for-rekryterare/insikter/[slug]/page.tsx`. Korta också två descriptions och en title. Från G1.
- **Det oanvända frontmatterfältet `author`** städas bort i artiklarna. Från G2.
- **Bolagsnamn och organisationsnummer** i sidfoten och `legalName` i Organization, om ett bolag finns. Det är ägarens beslut, och inga personuppgifter behövs. Alla tre.

## 3. Det som stryks

- **Datumfynden. Ingen åtgärd (alla tre; granskare 1 bekräftade i koden 2026-12-28).** G3 påstod att `updated` inte syns på 67 artiklar. Det stämmer inte. Signaturrutan visar "Senast ändrad <updated>" när fältet finns, och den läggs in på **alla** artiklar.
  - I koden: `injectSignatur` anropas utan villkor (page.tsx rad 441) och skickar `uppdaterad={post.frontmatter.updated}` till `Signatur` (rad 458–466, Signatur.tsx rad 65).
  - Live: matrigma-test (G3) och ai-och-jobben-forskningen (G2).
  - Synligt datum, dateModified och lastmod stämmer alltså ([Google](https://developers.google.com/search/docs/appearance/publication-dates)).
  - G1:s samtalsförslag om en raden "Uppdaterad" i hjälten stryks av samma skäl. Det bygger på antagandet att bara artiklar med granskningsruta visar "Senast ändrad", och koden visar motsatsen.
- **G2:s punkt om åtta artiklar ("Granskad" senare än dateModified).** Den stryks och G2 drog själv tillbaka den. En granskning utan ändring i innehållet ska inte flytta dateModified. Att granskningsdatumet ligger efter den senaste ändringen är sant och inget fel.
- **Inga åtgärder för följande:**
  - noindex plus canonical på /verktyg/rekryteringstester/prova, där Google följer noindex
  - versaler som ger 200 med canonical till gemener, utan visningar
  - de två hoppen från http://jobbcoach.ai, som är Vercels standard
  - saknad lastmod på statiska sidor
  - FAQPage, HowTo och speakable, som är ofarliga och där omtaget stryker HowTo på testsidorna
  - varningarna för Product på /cv-mallar
  - tre externa http-länkar
  - HTML-vikten, eftersom fältdatan är god

## 4. Tillägg till omtagsplanen (docs/plan-omtag-tester-v3-2026-12-28.md, avsnitt 4)

### 4.1 Fullständig länklista till de sex 301-källorna

Slutadresserna:
- adaptive-matrigma, matrigma-exempel-med-facit och assessio-test går till /artiklar/matrigma-test.
- logiktest-tips och logiktest-arbetsintervju går till /artiklar/logiska-tester.
- aon-personlighetstest går till /artiklar/aon-cut-e-test (i släppet).

Radnummer gäller origin/main 56d419d5 och tas fram på nytt med grep i commit-steget. Länken byts till slutadressen med det stabila ankar-id:t för mottagarens H2, till exempel `/artiklar/matrigma-test#<id för Adaptive Matrigma-avsnittet>`.

**Artiklar som står kvar och länkar till en källa (mätt):**

| Fil | Rad (källa) | Typ |
|---|---|---|
| alva-labs-logiktest.mdx | 120 (adaptive-matrigma), 136 (matrigma-exempel-med-facit), 274 (logiktest-tips) | testsida |
| alva-labs-personlighetstest.mdx | 62 (adaptive-matrigma) | kontrollsida |
| aon-cut-e-test.mdx | 461 (aon-personlighetstest) | mottagare i släppet. Länken ersätts av det egna avsnittet |
| arbetspsykologiska-tester.mdx | 390 (assessio-test), 396 (aon-personlighetstest), 412 (logiktest-arbetsintervju) | testsida |
| cubiks-logiks-test.mdx | 115 och 130 (logiktest-tips) | testsida |
| logiktest-exempel-med-losningar.mdx | 307 (matrigma-exempel-med-facit), 724 (logiktest-arbetsintervju) | testsida |
| logiska-tester.mdx | 95 (logiktest-arbetsintervju), 206 (assessio-test) | mottagare. 95 blir en länk inom sidan. 206 går till matrigma-test |
| logiskt-test-figurer.mdx | 208 (logiktest-tips) | testsida |
| map-test-personlighetstest.mdx | 188 (assessio-test) | testsida |
| matrigma-test.mdx | 135 (adaptive-matrigma), 191 (matrigma-exempel-med-facit), 299 (assessio-test) | mottagare. Länkarna blir avsnitt på sidan |
| matrislogik-test-guide.mdx | 220 (matrigma-exempel-med-facit) | testsida |
| personlighetstest-jobb-guide.mdx | 161 (assessio-test), 165 (aon-personlighetstest) | testsida. 165 byts i släppet |
| stanine-testresultat.mdx | 107 (adaptive-matrigma), 155 och 167 (logiktest-tips) | kontrollsida |
| tester-hos-myndigheter.mdx | 189 (logiktest-tips) | testsida |

Källfilerna själva tas bort i samma commit: adaptive-matrigma, assessio-test, logiktest-arbetsintervju, logiktest-tips, matrigma-exempel-med-facit och aon-personlighetstest. Deras inbördes länkar försvinner med dem.

**Utanför MDX:**
- **`src/app/(public)/verktyg/rekryteringstester/page.tsx` rad 485,** `INFOR_TESTET`: `slug: 'logiktest-tips'`. Kortet visas bara när artikeln finns i bygget. Om MDX-filen tas bort försvinner kortet från hubben **utan fel och utan varning** (mätt i koden, rad 478–479). Byt sluggen till `'logiska-tester'`. Kortets rubrik och text måste beskriva det som står kvar på logiska-tester. Se avsnitt 5.
- **`src/lib/artiklar/faktagranskade.ts` rad 82,** `'logiktest-tips'`: raden tas bort i samma commit. Detsamma gäller de andra fem slugarna om de står där. Bara logiktest-tips finns i dag (mätt).
- **Kontroll i samma commit:** ingen omdirigering i `next.config.ts` eller `src/lib/seo/redirects-svep-*.ts` har någon av de sex som mål (G2). Det gäller för YouTube-kortlänkarna också, vilket det gör i dag (mätt).

### 4.2 Gamla ankar-id:n på H2

- **Mätt:** Search Console visar visningar på hopplänkar, till exempel matrigma-test#kan-man-ova-pa-matrigma-gratis med 1 614 visningar (G1) och sju ankare på alva-labs-logiktest med 271–541 visningar var (G2, G3).
- **Regel:** när en H2 byter text men behandlar samma sak, behåller den sitt gamla id. När en H2 tas bort och dess sak flyttas till en annan H2, får den nya H2:n det gamla id:t om inget annat id redan har det. Nya H2:or som tar emot en 301 får ett stabilt id som skrivs i planen före bygget. Id:t sätts uttryckligen och räknas inte fram ur rubriktexten.
- **Kontroll:** lista ankare med visningar ur Search Console för de omskrivna sidorna före bygget och jämför med den renderade sidans id:n efter bygget.

### 4.3 Undantag från tilläggsregeln

Text att lägga in i planen:

> På testsidorna och kontrollsidorna (stanine-testresultat och alva-labs-personlighetstest) får en länks adress bytas till slutadressen för en 301 i omtaget, med ankar-id. Ankartexten, den omgivande texten och `updated` rörs inte. Varje byte noteras i kontrolloggen med fil och rad. Undantaget gäller bara länkadresser till de sex källorna. Det gäller också `slug` i hubbens kort `INFOR_TESTET`, men kortets text omfattas inte.

Skäl: G2 menar att ett adressbyte redan ryms i regeln. G1 och G3 vill ha det uttryckligt, så att ingen agent tvekar eller låter bli. Alla tre är överens om sakfrågan.

## 5. Kvarstående oenigheter

1. **Allvaret för punkt 1:** G2 och G3 säger fel, G1 säger förbättring med hög säkerhet. Det påverkar inte ordningen. Den byggs först.
2. **Var publishingPrinciples ska stå:** G1 sa BlogPosting, G3 Organization. Båda är giltig schema.org. Här väljs Organization-noden i `granskare.ts`, eftersom den läses av alla sidtyper. Ingen av granskarna har invänt.
3. **Rotlayoutens openGraph (punkt 4):** G1 föreslår att också `title` och `description` tas bort ur roten. G3 bedömer att Next då inte fyller i og:title från sidans title. **Kontroll vid bygget:** ta bort `url` först, och ta bara bort `title` och `description` om en sida utan eget openGraph då får sin egen titel i og:title. Annars får de sju sidorna egna openGraph-block.
4. **Hubbens kort "Tips inför testet":** sluggen byts enligt undantaget. Kortets text ("en plan för veckan före och sju saker att komma ihåg på testdagen") kan sluta stämma om den allmänna rådgivningen på logiska-tester kortas. Att ändra den är en textändring på en testsida och omfattas inte av undantaget. **saas-lead och testansvarig beslutar** före försteget om texten ska stå kvar, ändras genom ägarens ja eller om kortet ska strykas.
5. **Datumfrågan** är skriven som "ingen åtgärd" i väntan på G1:s bekräftelse (avsnitt 3). Koden som avgör frågan är angiven.
