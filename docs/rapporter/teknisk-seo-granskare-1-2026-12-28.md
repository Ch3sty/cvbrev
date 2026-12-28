# Teknisk SEO och on-page, granskare 1 (2026-12-28)

**Svaret:** Tekniken är inte felfri, men grunden är stark. Inget fynd är ett troligt skäl till testartiklarnas fall 16–19 dec (bedömning). Det finns fem tekniska fel som är lätta att rätta och ett antal förbättringar. Det viktigaste felet är att /artiklar skickar title, canonical och robots i `<body>` och inte i `<head>`. Search Console har därför inte registrerat vår canonical där (mätt).

Underlag: koden på origin/main (56d419d5, 27 dec) och 27 anrop mot live med minst 3 sekunders mellanrum. Från Search Console kommer URL-inspektion av 37 adresser, sajtkartorna och sidrapporten för 28 dagar. Från PostHog kommer `$web_vitals` för 28 dagar. PageSpeed Insights gick inte att använda, eftersom dagskvoten utan nyckel var slut (429). CrUX kräver nyckel, och någon sådan finns inte i `.env.local`.

Märkning: **mätt** (våra data), **Google** (Googles dokumentation, med länk), **etablerat**, **bedömning**. Allvar: **fel**, **förbättring** eller **ingen åtgärd**.

---

## 1. Det som fungerar (kort)

- **Omdirigeringar (mätt):** www med https är kanonisk. `http://jobbcoach.ai` går via `https://jobbcoach.ai` till `https://www.jobbcoach.ai`, alltså två hopp med 308. Vercel uppgraderar till https först, och det är normalt. Ett avslutande snedstreck ger 308 till adressen utan. En okänd artikel ger 404 med rätt status. 134 omdirigeringar i `next.config.ts` och `redirects-svep-*.ts` är kontrollerade: inga kedjor, och inga mål som saknas.
- **Interna länkar (mätt):** ingen länk i MDX, komponenter eller lib går till en omdirigerad adress eller en artikel som inte finns. Inga länkar har avslutande snedstreck.
- **Sajtkartan (mätt):** 422 adresser och 516 bilder. Search Console läste den 27 dec utan varningar eller fel. Sajtkartan innehåller inga omdirigerade adresser eller noindex-sidor, eftersom `sitemap.ts` filtrerar bort dem. Alla 161 artiklar finns med. lastmod är sidans riktiga ändringsdatum och utelämnas annars. Det stämmer med Googles råd ([Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)).
- **Indexering av stickprov (mätt):** 18 av 18 indexerbara sidor i urvalet har "Angiven och indexerad" och samma Google-canonical som vår, utom /artiklar (avsnitt 2.1). Noindex-sidorna (/exempel, /personlighet/exempelrapport, /verktyg/rekryteringstester/prova och taggfilter) har "Utesluten av taggen noindex", som avsett.
- **Rendering (mätt):** brödtext, uppgifter, figurer (SVG), FAQ och länkar finns i serverns HTML på artiklar, hubb och yrkessida. Ingen sida faller tillbaka till klientrendering.
- **Metadata i artiklarna (mätt):** alla 161 artiklar har seoTitle på högst 60 tecken och description på 110–158 tecken. Alla har bild med alt-text. Ingen title eller description förekommer två gånger. Ingen artikel har en extra H1, och inga Markdown-tabeller finns.
- **Schema (mätt):** BlogPosting, FAQPage och BreadcrumbList tolkas utan fel. FAQ-frågorna står i synlig text. datePublished och dateModified stämmer med de synliga datumen ("Senast ändrad", `<time>`) och med lastmod. Bildmåttet 1536 × 1024 i schemat stämmer med filen. Author och publisher är organisationen och ingen påhittad person.
- **Core Web Vitals (mätt, PostHog, 28 dagar, p75):** LCP ligger på 1,25 s för artiklar (n 557), 1,01 s för verktygssidor, 1,17 s för yrkessidor och 1,43 s för startsidan. INP ligger på 56–80 ms och CLS på 0. Allt ligger klart inom "bra" ([Google](https://developers.google.com/search/docs/appearance/core-web-vitals)). LCP-bilden förladdas och laddas inte lat. Övriga bilder laddas lat och är WebP på cirka 38 kB.
- **Språk och mobil (mätt):** `lang="sv"`, `og:locale sv_SE`, viewport finns och ingen interstitial. Hreflang behövs inte så länge sajten bara finns på svenska.

---

## 2. Fynd

### 2.1 Title, canonical och robots hamnar i body på dynamiska sidor (fel)

- **Mätt:** i serverns HTML för `/artiklar` står `<title>`, `<link rel="canonical">` och `<meta name="robots">` vid byte 65 500. `</head>` kommer vid byte 4 770. Samma sak gäller med Googlebots user agent (`/artiklar?page=2`). Orsaken är att Next 16 strömmar metadata på sidor som läser `searchParams`. Det gäller `/artiklar`, de nio `/rakna-ut/*/delad`, `/verktyg/rekryteringstester/prova`, `/skapa-brev/start` och `/personlighet/exempelrapport`.
- **Mätt, Search Console:** `/artiklar`, `/artiklar?tag=assessio` och `/verktyg/rekryteringstester/prova` saknar "användarvald kanonisk adress". Statiska sidor har den. Noindex respekteras ändå ("Utesluten av taggen noindex").
- **Google:** rel=canonical godtas bara i `<head>` ([konsolidera dubblettadresser](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)).
- **Mekanism:** Google väljer i dag rätt canonical av egen kraft, men utan vår signal. Det gör de delade kalkylatorlänkarna (`?brutto=…`) sårbara för dubbletter, och arkivets title riskerar att läsas sämre.
- **Åtgärd:** lägg `htmlLimitedBots` i `next.config.ts` med ett mönster som omfattar Googlebot, Bingbot och övriga sökrobotar (till exempel `/Googlebot|bingbot|Applebot|DuckDuckBot|YandexBot|facebookexternalhit|LinkedInBot|Twitterbot|Slackbot/i`). Då väntar servern in metadata och lägger den i `<head>` för dem ([Next.js-dokumentationen](https://nextjs.org/docs/app/api-reference/config/next-config-js/htmlLimitedBots)). Kontrollera efteråt med ett curl-anrop med Googlebots user agent, och se i URL-inspektionen att användarvald canonical dyker upp för /artiklar.

### 2.2 publisher.logo pekar på en fil som inte finns (fel)

- **Mätt:** `https://www.jobbcoach.ai/logo.png` ger 404. Adressen står som publisher.logo i BlogPosting och Article på alla artiklar, yrkessidor och insikter (`src/lib/seo/granskare.ts`, rad 46) och på `/om-oss` (`src/app/(public)/om-oss/page.tsx`, rad 36). Startsidans Organization använder i stället `/icon.png` under samma `@id`.
- **Google:** logotypen ska vara en crawlbar bild på minst 112 × 112 px ([Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)).
- **Åtgärd:** byt båda ställena till en fil som finns, till exempel `/icon-512.png` eller en ny `public/logo.png` (kvadratisk PNG, minst 112 px). Använd samma adress som startsidans Organization, så att en `@id` har en logotyp.

### 2.3 robots.txt blockerar sidor som redan är indexerade (fel)

- **Mätt:** `/cv-mallar/prova` har status "Indexerad men blockerad av robots.txt". Sidan har en canonical till /cv-mallar, men den kan inte läsas eftersom sidan är spärrad.
- **Google:** robots.txt hindrar inte indexering. Noindex fungerar bara om sidan går att crawla ([robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro), [blockera indexering](https://developers.google.com/search/docs/crawling-indexing/block-indexing)).
- **Åtgärd:** ta bort de fyra `disallow`-raderna i `src/app/robots.ts`. Se till att `/cv-mallar/prova`, `/verktyg/skapa-cv/start` och `/skapa-brev/start` har `robots: { index: false, follow: true }`. Gör det i `<head>`, och lös 2.1 först, eftersom två av dem läser searchParams. `/cv-mallar/start` är redan en 308.

### 2.4 Sidor utan egen metadata ärver startsidans (fel, litet)

- **Mätt:** `/press` saknar metadata helt och visar startsidans title och description, utan canonical. `/login` och `/register` saknar också metadata och har visningar i Google: 39, 8 respektive 4 visningar på `/register?borja=jobb`, som indexerats som en egen adress.
- **Mätt:** sju indexerbara sidor anger ingen `openGraph`. Därför ärver de `og:url = https://www.jobbcoach.ai` och startsidans og:title och og:description. Det gäller `/kontakt` (kontrollerat live), `/hjalpcenter`, `/jobbkartan`, `/for-rekryterare/insikter`, `/integritetspolicy`, `/anvandarvillkor` och `/radera-konto`. Rotlayouten sätter `og:url` och titlar som ärvs (`src/app/layout.tsx`, rad 69–89).
- **Mätt:** `fb:app_id` är platshållaren `1234567890` och skrivs som `name=` i stället för `property=` (`src/app/layout.tsx`, rad 91).
- **Åtgärd:** ta bort `url`, `title` och `description` ur `openGraph` och `twitter` i rotlayouten. Next fyller då i dem från sidans egen title och description, och `og:url` utelämnas i stället för att bli fel. Ge `/press`, `/login` och `/register` egen `metadata` med title, description och canonical. `/register` ska ha en canonical utan frågesträng. Ta bort raden `fb:app_id`.

### 2.5 Kvarglömda testsidor svarar 200 (fel, litet)

- **Mätt:** `/test-mascot-notifications` och `/app-start` svarar 200, saknar noindex och bär startsidans title. Google känner inte till dem ännu, och de länkas inte från något ställe.
- **Åtgärd:** radera `src/app/test-mascot-notifications/` om sidan inte används. Ge `/app-start` `robots: { index: false }` i `src/app/app-start/layout.tsx`, eller radera den om appen inte använder den.

### 2.6 Omdirigeringarna från 15 dec konsolideras långsamt (förbättring)

- **Mätt:** omdirigerade adresser hade 8 763 visningar på 28 dagar (cirka 92 adresser). `/artiklar/skriva-cv-guide`, `/artiklar/tips-pa-personligt-brev`, `/cv-mallar/chef` och `/personligt-brev-exempel/hemtjanst` står fortfarande som "Angiven och indexerad". De crawlades senast 16 nov till 13 dec, alltså före 308:an den 15 dec. Andra adresser är redan klara ("Sida med omdirigering").
- **Google:** signalerna förs över när Google har crawlat den gamla adressen ([omdirigeringar](https://developers.google.com/search/docs/crawling-indexing/301-redirects)).
- **Etablerat:** en tillfällig sajtkarta med de gamla adresserna gör att de crawlas om snabbare.
- **Åtgärd:** lägg till en tillfällig `sitemap-omdirigeringar.xml` (ny route i `src/app/`) med källorna ur `redirects-svep-*.ts`, de 308:or i `next.config.ts` som har visningar och omtagets sex 301:or från försteget. Skicka in den i Search Console och ta bort den när alla visar "Sida med omdirigering", senast 1 mars. Detta är ingen ändring på någon sida.

### 2.7 Arkivet: 18 sidor med nio artiklar, där sidorna 2–18 är noindex (förbättring)

- **Mätt:** `ITEMS_PER_PAGE = 9` i `src/app/(public)/artiklar/page.tsx`. Sidorna 2–18 har `noindex, follow`. Arkivet länkar dessutom till drygt 40 taggfilter, som också är noindex. Taggarna är sökordsvarianter, till exempel "adaptiv matrigma", "adaptive matrigma" och "matrigma adaptive test".
- **Google:** ge varje sida i en paginerad följd en egen canonical, och använd inte sida 1 som canonical för hela följden ([paginering](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)). Det stöd vi har är indexerbara sidor med egen canonical. Crawlbudget är inget problem för en sajt med drygt 400 sidor ([Google](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget)).
- **Bedömning:** artiklarna har andra vägar in (sajtkartan, Läs vidare och kontextlänkar), så effekten är liten. Arkivet är ändå en svag hubb.
- **Åtgärd:** låt sidorna 2 och framåt vara `index, follow` med egen canonical (ta bort `page` ur `isFiltered`). Visa testtypsknapparna i arkivet, men ta bort taggmolnet eller länka bara till de cirka tio största taggarna.

### 2.8 Interna länkar och föräldralösa artiklar (förbättring)

- **Mätt:** åtta artiklar har ingen kontextlänk från någon annan artikel: `bra-cv-guide`, `cubiks-logiks-test`, `europass-cv`, `rubrik-for-personligt-brev`, `tidshantering-cv`, `vad-ar-ett-personligt-brev`, `vad-motiverar-dig-svar` och `verifierade-testresultat-vs-cv`. De nås bara via arkivet, sajtkartan och Läs vidare.
- **Åtgärd:** lägg till en kontextlänk per artikel från en närliggande artikel som inte är testsida, med beskrivande ankartext. För `cubiks-logiks-test` görs det inom omtaget (logiska-tester).

### 2.9 Schema: små avvikelser (förbättring, låg)

- **Mätt:** samma `@id` (`/#organization`) har tre olika värden för `url` och logo: `/redaktionen` i author, `/` i publisher och `icon.png` mot `logo.png`. **Åtgärd:** i `src/lib/seo/granskare.ts`, låt `GRANSKARE_ORGANISATION` vara `{ '@type': 'Organization', '@id': ORGANISATION_ID, name }` utan egen `url`. Länken till redaktionen kan stå som `publishingPrinciples: SAJT_URL + '/redaktionen'` i BlogPosting.
- **Mätt:** `articleSection: 'Career Advice'` är engelska på en svensk sida, och `wordCount` räknar JSX och komponentnamn (4 306 för matrigma-test). **Åtgärd:** i `src/lib/artiklar/artikelSchema.ts`, sätt articleSection till klustrets svenska etikett (`KLUSTER_ETIKETT`) och ta bort wordCount. Google använder inte fältet.
- **Google:** HowTo visas inte längre som utökat resultat, och FAQ visas bara för myndigheter och vårdsajter ([Google 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). Speakable gäller nyhetsutgivare ([Google](https://developers.google.com/search/docs/appearance/structured-data/speakable)). **Ingen åtgärd:** markeringen skadar inte. Omtaget stryker HowTo på testsidorna.
- **Mätt:** /cv-mallar och de gamla /cv-mallar/[yrke] ger varningar för Product och säljaruppgifter: review, aggregateRating, shippingDetails och hasMerchantReturnPolicy saknas. **Ingen åtgärd:** det är varningar och inga fel, och betyg får inte hittas på.

### 2.10 Rubrikstruktur (förbättring, låg)

- **Mätt:** alla kontrollerade sidor har en H1. Tre artiklar hoppar från H2 till H4: `arbetsintervju-guide`, `beskriva-sig-sjalv-intervju-egenskaper` och `rubrik-for-personligt-brev`. **Åtgärd:** ändra `####` till `###` i de tre filerna och ändra inget annat. Det rör inga testsidor.
- **Mätt:** varje sida har en H2 "Sidfot", och FAQ-rubriken heter "Vanliga Frågor (FAQ)". **Bedömning:** ingen effekt på ranking. Ändra till "Vanliga frågor" när mallen ändå ändras.

### 2.11 Insikter: avsändaren skiljer sig från policyn (förbättring)

- **Mätt:** `/for-rekryterare/insikter/[slug]` visar `fm.author || 'Teamet på jobbcoach.ai'` (rad 156). Frontmatter har "Teamet på jobbcoach.ai", medan schemat och policyn säger "Redaktionen på jobbcoach.ai". Två insikter har description över 158 tecken (`kompetensbaserad-rekrytering` 160, `time-to-hire` 167), och en har title på 62 tecken (`hitta-kandidater-sourcing`).
- **Åtgärd:** visa `REDAKTIONEN.namn` på rad 156 i `src/app/(public)/for-rekryterare/insikter/[slug]/page.tsx`, och korta de tre metatexterna.

### 2.12 E-E-A-T: vem som står bakom (förbättring, kräver ägaren)

- **Mätt:** /om-oss, /redaktionen, /kontakt (med e-post) och en granskningsruta med källor per artikel finns. Inget juridiskt namn, organisationsnummer eller adress syns på de publika sidorna.
- **Google:** kvalitetsbedömarna ska kunna se vem som ansvarar för sajten, och det väger tyngre för tjänster som tar betalt ([Search Quality Rater Guidelines](https://services.google.com/fh/files/misc/hsw-sqrg.pdf)).
- **Bedömning:** detta är en förtroendesignal och ingen teknisk ranking. Åtgärden är ägarens beslut: företagsnamn och organisationsnummer i sidfoten och på /om-oss. Policytexterna rörs inte.

### 2.13 Prestanda (ingen åtgärd nu)

- **Mätt:** artiklarna väger 380–440 kB okomprimerat och cirka 65–68 kB med gzip. Av det är 250–280 kB inbäddad RSC-data. Fältdatan är god (avsnitt 1), så detta påverkar inte rankingen i dag ([sidupplevelse](https://developers.google.com/search/docs/appearance/page-experience)).
- Startsidans title har 71 tecken ([titellänkar](https://developers.google.com/search/docs/appearance/title-link)). **Förbättring, låg:** korta till högst 60 tecken när startsidan ändå ändras.

### 2.14 Sajtkartan saknar tre indexerade sidor (förbättring, låg)

- **Mätt:** `/hjalpcenter`, `/integrationer` och `/press` är indexerade men saknas i `src/app/sitemap.ts`. **Åtgärd:** lägg till dem bland `staticPages`, `/press` efter 2.4.

---

## 3. Omtagsplanen v3: teknik och on-page

Det som håller: 301:or direkt till slutadressen, MDX-filen bort i samma commit och sajtkartan filtrerad automatiskt. Provet och lösningarna ska stå i serverns HTML. HowTo-dubbletten stryks. `updated` ändras bara vid riktig ändring, och SEO-diffen ska ge Fel 0. Föreslagna titlar har 55–60 tecken (mätt).

Det som saknas eller behöver skärpas:
1. **Länkar till de sex källorna (mätt):** utöver kontrollsidorna länkar 14 artiklar och `src/app/(public)/verktyg/rekryteringstester/page.tsx` (rad 485, `logiktest-tips`) till någon av de sex adresserna. Även `src/lib/artiklar/faktagranskade.ts` nämner dem. Planens punkt om att uppdatera länkar i samma steg måste omfatta alla dessa. Länkkontrollen i avsnitt 1 visar dem som länkar till omdirigeringar när 301:orna har lagts in.
2. **Tillfällig sajtkarta** för de sex källorna (2.6). Den påskyndar det som avläses 2 feb.
3. **Ankar-id:n (mätt):** Search Console visar hopplänkar med visningar, till exempel `matrigma-test#kan-man-ova-pa-matrigma-gratis` med 1 614 visningar. Id:n byggs av rubriktexten. När en H2 får ny text försvinner hopplänken tills sidan crawlats om (bedömning: liten effekt). Behåll id:t där rubrikens sak är densamma.
4. **2.1 bör lösas före försteget den 13 jan**, så att arkivets filter och testtypsvyer har sin canonical i head när strukturen ändras.

---

## 4. Slutsats

**Tekniken är inte felfri.** Den är dock sund där det väger tyngst: omdirigeringar i ett hopp, ren sajtkarta, rätt canonical på alla statiska sidor, serverrenderat innehåll, giltigt schema som stämmer med sidan, och Core Web Vitals klart inom gränserna. Inget av fynden förklarar testartiklarnas fall 16–19 dec (bedömning). Felen är små och rättas på en dag. Ingen av åtgärderna ändrar texten på någon testsida.

**De fem viktigaste förbättringarna:**
1. Metadata i `<head>` för sökrobotar med `htmlLimitedBots` i `next.config.ts` (2.1). Avläsning: URL-inspektion av /artiklar en vecka efter deploy.
2. Rätta publisher.logo till en PNG som finns, i `src/lib/seo/granskare.ts` och `om-oss/page.tsx` (2.2).
3. Byt robots.txt-spärrarna mot noindex, follow (2.3). Avläsning: `/cv-mallar/prova` ska visa "Utesluten av taggen noindex" inom fyra veckor.
4. Tillfällig sajtkarta med omdirigerade adresser, inklusive omtagets sex (2.6). Avläsning 2 feb: andelen som visar "Sida med omdirigering".
5. Rensa ärvd metadata: rotlayoutens openGraph och twitter, egen metadata för /press, /login och /register, bort med `fb:app_id` och testsidorna (2.4, 2.5).

Säkerhet: hög för fynden i 2.1–2.5, som är mätta. Medel för effekten av 2.6 och 2.7, som är bedömning. Bedömningen ändras om URL-inspektionen efter rättningen av 2.1 fortfarande saknar användarvald canonical. Då ligger orsaken någon annanstans än i strömningen.
