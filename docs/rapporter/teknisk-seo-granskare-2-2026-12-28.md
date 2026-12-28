# Teknisk SEO och on-page, granskare 2 av 3

Datum: 2026-12-28. Kod läst på origin/main (56d419d5). Live: cirka 20 anrop med minst 3 sekunders mellanrum. Search Console: sajtkartor, URL-inspektion av 29 adresser och sidor med visningar de senaste 28 dagarna. PostHog: web vitals från riktiga besök, 28 dagar.

Märkning: **mätt** (våra data eller live), **Google** (med länk), **bedömning**. Allvarlighet: **fel**, **förbättring**, **ingen åtgärd**.

## Svaret först

Tekniken är inte felfri, men den är god. Grunden håller: omdirigeringar, kanoniska adresser, indexstyrning, sajtkarta, serverrendering och Core Web Vitals. Inget av det jag hittat förklarar rankingraset 16–19 dec. Fynden är ett trasigt logotypfält i artiklarnas schema, några gamla sidor som är indexerade med startsidans titel, och små inkonsekvenser i schema och datum. On-page på mallnivå är mycket bra: alla 161 artiklar klarar regeln för seoTitle och description. Svagheten är inte tekniken utan att arkivet och klustren bär länkarna sämre än de kunde.

## 1. Omdirigeringar och kanoniska adresser

| Kontroll | Resultat | Märkning | Allvarlighet |
|---|---|---|---|
| http://www → https://www | 308, ett hopp | mätt | ingen åtgärd |
| https://apex → https://www (samma sökväg) | 308, ett hopp | mätt | ingen åtgärd |
| http://apex/ | 308 till https://apex/, sedan 308 till www. Två hopp | mätt | ingen åtgärd (Vercels standard; HSTS gör att webbläsare bara tar hoppet en gång. Google följer upp till 10 hopp, [Google](https://developers.google.com/search/docs/crawling-indexing/301-redirects)) |
| Avslutande snedstreck | 308 till adressen utan snedstreck | mätt | ingen åtgärd |
| Okänd adress | 404 | mätt | ingen åtgärd |
| Gamla adresser (/karriar, /authors/linda, /cv-mallar/kock) | 308 direkt till slutadress | mätt | ingen åtgärd |
| Kedjor i svepets 120 statiska källor | Inga interna länkar i MDX, komponenter eller publika sidor pekar på en omdirigerad adress | mätt i koden | ingen åtgärd |
| Kanonisk adress på artiklar, verktyg, yrkessidor, hubbar | Självrefererande, Googles val = vårt val i alla 17 inspekterade sidor | mätt (URL-inspektion) | ingen åtgärd |
| http://jobbcoach.ai/ har 77 visningar i Search Console | Inspektionen: "Sida med omdirigering", Googles kanoniska = https://www.jobbcoach.ai/. Hänvisare är en Reddit-tråd | mätt | ingen åtgärd |
| Sammanslagna artiklar visar fortfarande visningar (fardigheter-cv-exempel 873, skriva-cv-guide 762) | fardigheter-cv-exempel är redan konsoliderad. skriva-cv-guide crawlades senast 18 nov och står kvar som indexerad; Google har inte sett 308:an än | mätt | ingen åtgärd. Signaler förs över när båda adresserna crawlats, det tar veckor ([Google](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)) |

## 2. Indexstyrning

**robots.txt** (mätt): tillåter allt utom fyra startflöden. Sajtkartan anges. Ingen åtgärd.

**Meta robots** (mätt i koden och live):
- Artiklar: `index, follow, max-image-preview:large`. Bra.
- /exempel: noindex, follow, inte i sajtkartan, Google bekräftar "Utesluten av taggen noindex". Konsekvent.
- /verktyg/rekryteringstester/prova: noindex plus canonical till hubben. Två signaler som säger olika saker; Google avråder från att blanda metoder ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)). Liten effekt. **Ingen åtgärd** nu, bedömning.
- Exempelrapporten och delade resultat: X-Robots-Tag noindex. Bra.

**Sidor som borde ha egen metadata eller noindex** (mätt live och i URL-inspektionen):

| Adress | Läge | Allvarlighet | Åtgärd |
|---|---|---|---|
| /press | Indexerad. Har startsidans title och description, ingen canonical. 16 visningar | **fel** (dubblett av startsidans titel) | Lägg `export const metadata` med egen title, description och `alternates.canonical` i `src/app/(public)/press/page.tsx` |
| /login | Indexerad, 39 visningar, startsidans title, ingen canonical | **förbättring** | `robots: { index: false, follow: true }` och egen title i en `src/app/login/layout.tsx` (sidan läser adressen på servern, så metadata kan inte ligga i en klientkomponent) |
| /register | Samma som /login, 8 visningar | **förbättring** | Samma som /login, i `src/app/register/` |
| /api | Indexerad. `'use client'`-sida som lovar "OAuth 2.0 och API-nycklar" och "REST API". Startsidans titel | **fel** (förtroende: sidan beskriver en tjänst vi inte säljer, bedömning) | Ta bort `src/app/api/page.tsx` (ger 404) eller gör den noindex. Ägaren avgör om texten stämmer |
| /test-mascot-notifications | Svarar 200, testsida för maskotnotiser, ingen noindex | **förbättring** | Ta bort `src/app/test-mascot-notifications/` eller lägg noindex |

Mekanism: dubbla titlar och tunna sidor drar inte ned andra sidor direkt, men de är kvalitetssignaler på sajtnivå och tar visningar från rätt sida på varumärkessökningar (bedömning).

## 3. Sajtkartan

- **Mätt:** 422 adresser, 516 bilder. Search Console: senast hämtad 27 dec, 0 fel, 0 varningar.
- **Mätt:** inga noindex- eller omdirigerade adresser i kartan (filtret mot svepets omdirigeringar fungerar). /exempel står inte med.
- **Mätt:** 37 adresser saknar lastmod (startsida, verktyg, hubbar, policyer). Det följer regeln "inget datum hellre än byggdatum". Ingen åtgärd.
- **Mätt:** 200 adresser har lastmod 2026-12-15 (yrkessidorna, YRKESSIDOR_ANDRAD). Rimligt om det är verkligt ändringsdatum.
- **Google:** priority och changefreq ignoreras ([Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)). Ofarliga, ingen åtgärd.
- **Mätt:** sajtkartan skickades in senast 15 dec. Ingen åtgärd, Google hämtar den själv.

## 4. Rendering

**Mätt** på /artiklar/logiska-tester, /verktyg/rekryteringstester, /verktyg/personlighetstest, /cv-exempel/sjukskoterska och startsidan: H1, alla H2 och H3, brödtext (1 900 till 5 200 ord), FAQ och interna länkar står i serverns HTML. Sidorna är förrenderade (`X-Nextjs-Prerender: 1`, CDN-träff). Undantag: /api och /test-mascot-notifications är klientkomponenter. Ingen åtgärd utöver punkt 2.

## 5. Strukturerad data

URL-inspektionen ger PASS på alla inspekterade sidor (mätt). Fynd i innehållet:

| Fynd | Märkning | Allvarlighet | Åtgärd |
|---|---|---|---|
| **publisher.logo pekar på https://www.jobbcoach.ai/logo.png som ger 404.** Gäller alla artiklar (BlogPosting) och alla yrkessidor (Article), samt Organization på /om-oss | mätt | **fel** | Byt `logo` i `src/lib/seo/granskare.ts` (rad 46) och `src/app/(public)/om-oss/page.tsx` (rad 36) till `${SAJT_URL}/icon.png`, som svarar 200 och som startsidans Organization redan använder. Google rekommenderar logotyp för utgivaren ([Google](https://developers.google.com/search/docs/appearance/structured-data/article)) |
| Samma `@id` (`/#organization`) har två olika `url` (author: /redaktionen, publisher: /) och två olika logotyper (startsidan icon.png, artiklar logo.png) | mätt i koden | förbättring | En definition i `src/lib/seo/granskare.ts`: author = `{ '@id': ORGANISATION_ID }` som referens, publisher med url `/`. Startsidans Organization läser samma konstant |
| author och publisher är Organization, ingen Person | mätt | ingen åtgärd. Ärligt och tillåtet ([Google](https://developers.google.com/search/docs/appearance/structured-data/article#author-bp)) |
| `citation` med källorna ur granskningen | mätt | ingen åtgärd. Giltigt schema.org; Google använder det inte för utökade resultat |
| `speakable` | mätt | ingen åtgärd. Beta, bara engelska nyheter i USA ([Google](https://developers.google.com/search/docs/appearance/structured-data/speakable)). Kan tas bort för renhetens skull |
| HowTo på /verktyg/rekryteringstester och i artiklar med howTo | mätt | ingen åtgärd. Utökade HowTo-resultat är borttagna ([Google](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). Ofarligt |
| FAQPage | mätt | ingen åtgärd. Visas bara för myndigheter och vård ([Google](https://developers.google.com/search/blog/2023/08/howto-faq-changes)), men frågorna står synligt på sidan, så markeringen är korrekt |
| `articleSection: 'Career Advice'` på svenska sidor | mätt | förbättring, liten | `'Karriär'` eller klustrets namn i `src/lib/artiklar/artikelSchema.ts` |
| `wordCount` räknar MDX-taggar och JSX | mätt i koden | ingen åtgärd. Google använder inte fältet |
| /cv-mallar: Produktutdrag och Säljaruppgifter, bara varningar (aggregateRating, review, shippingDetails, returpolicy) | mätt (URL-inspektion) | ingen åtgärd. Varningar stoppar inte indexering |
| dateModified: 8 artiklar visar "Granskad 15 nov 2026" men har dateModified före det (t.ex. loneforhandling: 2026-07-19, vilka-kompetenser-har-jag: 2026-06-21) | mätt i koden | förbättring, liten | Google vill att synligt datum och schemadatum stämmer ([Google](https://developers.google.com/search/docs/appearance/publication-dates)). Antingen sätts `updated` till granskningsdagen bara om texten ändrades då, eller så visas "Granskad" tydligt åtskilt från "Uppdaterad". Ändra inte datum utan innehållsändring |
| BreadcrumbList på artiklar: Hem › Artiklar › titel, stämmer med synliga brödsmulor | mätt | ingen åtgärd |

## 6. Metadata (mallkontroll, alla 161 artiklar)

**Mätt** på origin/main:
- seoTitle saknas: 0. Över 60 tecken: 0.
- description utanför 110–158 tecken: 0. Saknas: 0.
- Dubbla seoTitle eller description: 0.
- Bild och imageAlt saknas: 0.
- Framtida datum, eller `updated` före `date`: 0.
- Markdown-tabeller: 0. Tankstreck i brödtext: 0.

Live (mätt): artiklar har OG med 1200 × 630 JPG, Twitter `summary_large_image`, canonical och `max-image-preview:large`. Verktygs- och yrkessidor har egna OG-bilder.

**Förbättring, liten:** artiklarnas `openGraph` saknar `modifiedTime`. Lägg `modifiedTime: updated ?? date` i `generateMetadata` i `src/app/(public)/artiklar/[slug]/page.tsx`. Det påverkar bara delningar, inte ranking (bedömning).

**Förbättring, liten:** `other['fb:app_id']: '1234567890'` i `src/app/layout.tsx` är en platshållare. Ta bort raden eller sätt det riktiga id:t. Ingen SEO-effekt.

## 7. Rubrikstruktur

- **Mätt:** en H1 på alla fem livesidor. Ingen artikel har `# ` i MDX.
- **Mätt:** tre artiklar hoppar från H2 till H4: `arbetsintervju-guide` (2 ställen), `beskriva-sig-sjalv-intervju-egenskaper` (3), `rubrik-for-personligt-brev` (1). **Förbättring, liten:** `####` blir `###` i `content/artiklar/<slug>.mdx`. Rubrikordningen påverkar inte ranking (bedömning, i linje med vad Googles sökteam sagt i intervjuer), men den spelar roll för tillgänglighet och tydlighet.
- **Mätt:** varje sida har en dold H2 "Sidfot" (sr-only). Ingen åtgärd.
- **Mätt:** "Vanliga Frågor (FAQ)" med versalt F i artikelmallen. Liten språkfix.

## 8. Intern länkning

- **Mätt:** inga interna länkar till omdirigerade adresser (MDX, komponenter, publika sidor).
- **Mätt:** arkivet /artiklar visar 9 artiklar per sida, alltså 18 sidor. Sida 2 och framåt samt alla tagg- och testtypsfilter är `noindex, follow`.
  - **Google:** Googles sökteam (John Mueller, Webmaster Hangout december 2017) har sagt att en sida som länge står som noindex till slut behandlas som noindex, nofollow, och då följs länkarna inte längre. Det är ett muntligt uttalande och finns inte i dokumentationen. Googles råd för paginering är att varje sida får en egen canonical och går att indexera ([Google](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)).
  - Följd (bedömning): artiklar som bara nås via arkivets djupa sidor får svagare intern länkning än de kunde.
  - **Förbättring:** låt `?page=N` vara `index, follow` med egen canonical i `src/app/(public)/artiklar/page.tsx` (rad 56–64, villkoret `isFiltered`). Taggfiltren kan stå kvar som noindex.
- **Mätt i koden:** åtta artiklar har ingen inkommande länk från någon annan artikel eller komponent utom Läs vidare och arkivet: `bra-cv-guide`, `cubiks-logiks-test`, `europass-cv`, `rubrik-for-personligt-brev`, `tidshantering-cv`, `vad-ar-ett-personligt-brev`, `vad-motiverar-dig-svar`, `verifierade-testresultat-vs-cv`. Ytterligare 22 har bara en. `cubiks-logiks-test` ligger i testklustret. **Förbättring:** en kontextuell länk från närmaste pelare per artikel. Testsidorna får den bara som tillagd rad.
- **Mätt:** brödsmulor finns synligt och i schema på artiklar, verktyg och yrkessidor.
- **Mätt:** CTA-länkar till startflödena har `rel="nofollow"` och flödena är spärrade i robots.txt. Ingen åtgärd.

## 9. Bilder

**Mätt** på logiska-tester: hjältebilden är eager, förladdad med `<link rel="preload" as="image">` och srcset/sizes via next/image (WebP). Övriga bilder är lazy. Alla har width och height (inga layoutskiften) och alt-text, utom dekorativa bilder med tom alt. Bildsajtkarta finns. **Ingen åtgärd.**

## 10. Prestanda och Core Web Vitals

PageSpeed Insights API gav kvotfel utan nyckel, så CrUX kunde inte hämtas. Mätt i stället med PostHog web vitals (riktiga besök med samtycke, 28 dagar, 75:e percentilen):

| Segment | LCP | INP | CLS |
|---|---|---|---|
| Artiklar | 1,25 s | 64 ms | 0 |
| Övriga sidor | 1,50 s | 80 ms | 0,0001 |
| Mobil (publika sidor) | 1,10 s | 88 ms | 0 |
| Dator (publika sidor) | 1,22 s | 64 ms | 0 |

Alla långt inom "bra" (LCP under 2,5 s, INP under 200 ms, CLS under 0,1; [Google](https://web.dev/articles/vitals)). Urvalet är bara besökare som godkänt kakor, så säkerheten är medel. **Ingen åtgärd.** HTML-vikten är hög (383 kB på logiska-tester, 600 kB på personlighetstestet, mätt), men det syns inte i måtten.

## 11. Språk

**Mätt:** `<html lang="sv">`, `og:locale sv_SE`, `inLanguage sv-SE`. Ingen hreflang, vilket är rätt för en enspråkig sajt. **Ingen åtgärd nu.** När norska och danska kommer (flerspråkighetsplanen) krävs ömsesidiga hreflang-par plus x-default ([Google](https://developers.google.com/search/docs/specialty/international/localized-versions)).

## 12. Pagination, arkiv och filter

Se punkt 8. Tagg- och testtypsfilter är noindex med egen canonical (mätt), alltså inga indexerade dubbletter. Search Console visar att Google crawlar filteradresser och följer länkar från dem till /login, /hjalpcenter och /api (mätt, hänvisande adresser i URL-inspektionen). Ingen åtgärd utöver punkt 2 och 8.

## 13. E-E-A-T-signaler

**Mätt:** avsändaren "Redaktionen på jobbcoach.ai" med länk till /redaktionen, "Granskad"-datum, källruta med länkar och citation i schemat, /om-oss, /kontakt, info@jobbcoach.ai i Organization, sameAs till Facebook, Instagram och YouTube. Det är ärligt och konsekvent.

**Förbättring (bedömning):** jag hittar inget bolagsnamn, organisationsnummer eller ansvarig utgivare på /kontakt, /om-oss eller /redaktionen. Kvalitetsbedömarna ska kunna se vem som står bakom sajten, och jobb och försörjning ligger nära YMYL ([Google, riktlinjerna för kvalitetsbedömare](https://services.google.com/fh/files/misc/hsw-sqrg.pdf), avsnittet om vem som ansvarar för webbplatsen). Ägaren avgör vad som visas. Inga påhittade personer.

## 14. Mobil

**Mätt:** viewport finns, Search Console visar genomsnittlig placering 10,1 på mobil mot 23,7 på dator (28 dagar), och mobilens web vitals är bäst av alla segment. **Ingen åtgärd.**

## 15. Omtagsplanen (bara teknik och on-page)

`docs/plan-omtag-tester-v3-2026-12-28.md` är tekniskt sund: 301 utan kedjor, MDX bort i samma commit, sajtkarta och länkar i samma steg, titlar under 60 tecken, inga nya schematyper. Tre tillägg:

1. **Fler filer länkar till de sex sammanslagna adresserna än planen nämner.** 20 MDX-filer har länkar till dem (mätt). Utöver kontrollsidorna och omtagets egna sidor gäller det bland annat `tester-hos-myndigheter`, `logiskt-test-figurer`, `logiktest-exempel-med-losningar` och `map-test-personlighetstest`. Alla länkadresser byts till slutadressen i försteget. Det är ett byte av adress, inte av text, och följer regeln om tillägg.
2. **Kontrollera i samma commit** att ingen omdirigering i `src/lib/seo/redirects-svep-*.ts` eller `next.config.ts` får de sex slugarna som mål. Det gör ingen i dag (mätt), men en framtida rad skulle annars skapa en kedja.
3. **Mottagarsidorna ska få `updated`** eftersom innehållet ändras. Då följer sajtkartans lastmod och dateModified med. Det står redan i planen. Logotypfelet i punkt 5 bör rättas före försteget 13 jan, så att URL-inspektionen den dagen visar rent schema.

## Slutsats

**Är tekniken felfri? Nej, men den är stark, och inget fel är stort.** Crawl, indexering, kanoniska adresser, omdirigeringar, sajtkarta, serverrendering, bilder och Core Web Vitals håller hög nivå (mätt). Mallen för on-page är konsekvent i alla 161 artiklar (mätt). Inget i tekniken förklarar raset 16–19 dec. Det stöder att raset gäller kvalitet och relevans, och att omtaget är rätt spår (bedömning). Det finns fel att rätta och det finns förbättringar att göra.

**De fem viktigaste förbättringarna, i ordning:**

1. **Rätta publisher.logo (404)** i `src/lib/seo/granskare.ts` och `src/app/(public)/om-oss/page.tsx` till `/icon.png`, och samla Organization till en definition med samma url och logotyp. Fel, gäller alla artiklar och yrkessidor. Avläsning: URL-inspektion av en artikel efter deploy.
2. **Städa de gamla indexerade sidorna:** egen metadata och canonical på /press, noindex på /login och /register, och ta bort /api och /test-mascot-notifications (eller noindex). Avläsning: 4 veckor efter deploy, sidindexeringsrapporten.
3. **Gör arkivets sidor 2–18 indexerbara** (`isFiltered` utan `page` i `src/app/(public)/artiklar/page.tsx`), så att länkarna till djupa artiklar fortsätter att följas. Avläsning: 6 veckor, crawlstatistik och indexering av de svagt länkade artiklarna.
4. **Ge de åtta artiklarna utan inkommande länkar** en kontextuell länk från sin pelare. Testsidorna får den bara som tillagd rad. Börja med `cubiks-logiks-test` och `verifierade-testresultat-vs-cv`.
5. **Datum och smådetaljer:** synligt granskningsdatum och dateModified ska stämma i de åtta artiklarna, men bara med verklig innehållsändring. Rubrikhoppen H2 till H4 rättas i tre artiklar, `articleSection` blir svensk, `og:modifiedTime` läggs till, och platshållaren för `fb:app_id` tas bort.

Säkerhet: hög för fynden som är mätta live och i koden. Medel för Core Web Vitals, eftersom de bygger på PostHog och inte CrUX. Låg till medel för effekten av punkt 3 och 4 på ranking: de stärker crawl och länksignaler, men de väger lätt jämfört med innehållets kvalitet. Bedömningen ändras om CrUX visar sämre fältdata än PostHog, eller om sidindexeringsrapporten visar många artiklar som "Genomsökt men inte indexerad".

Tillfälliga skript (`scripts/_tmp-g2-*.ts`) är raderade.
