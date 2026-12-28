# Teknisk SEO och on-page, granskare 3 av 3

Datum: 2026-12-28. Kod läst på origin/main (56d419d5, 27 dec). Live: 27 anrop mot www.jobbcoach.ai med minst 4 sekunders mellanrum. Search Console: URL-inspektion av 22 adresser, sajtkartan och sökanalys för 28 dagar. Prestanda: PostHogs $web_vitals för 28 dagar. PageSpeed Insights gick inte att använda (429, dagskvoten slut utan nyckel), så CrUX saknas.

Märkning: **mätt** (våra data eller live), **Google** (dokumentation, länk), **bedömning**. Allvar: **fel**, **förbättring**, **ingen åtgärd**.

## Svaret

Tekniken är inte felfri, men den är god. Den förklarar inte rankingraset. Alla 22 inspekterade sidor är "Angiven och indexerad" med vår egen kanoniska adress, sajtkartan har inga fel, och fältdatan för Core Web Vitals ligger väl inom gränserna (mätt). Ett verkligt fel finns: logotypen i artiklarnas publisher-schema och på /om-oss ger 404. Utöver det finns ett tiotal förbättringar, där de viktigaste rör intern länkning i arkivet, datumens samstämmighet, Organization-noden och /press. Planen för testklustret har en teknisk lucka: listan över länkar till de sex adresserna som slås ihop är ofullständig.

## 1. Kanoniska adresser och omdirigeringar

| Kontroll | Resultat | Märkning | Allvar |
|---|---|---|---|
| https://jobbcoach.ai/x | 308 till https://www.jobbcoach.ai/x, ett hopp | mätt | ingen åtgärd |
| http://www.jobbcoach.ai/x | 308 till https, ett hopp | mätt | ingen åtgärd |
| http://jobbcoach.ai/x | två hopp: http till https på apex (Vercels uppgradering), sedan till www | mätt | ingen åtgärd. Vercel gör https-hoppet före vår regel. Google följer upp till tio hopp ([Google](https://developers.google.com/search/docs/crawling-indexing/301-redirects)) och URL-inspektionen visar apex som "Sida med omdirigering" med www som kanonisk |
| Avslutande snedstreck | 308 till adressen utan snedstreck | mätt | ingen åtgärd |
| Versaler (/Artiklar/matrigma-test) | 200, men canonical pekar på gemener | mätt | ingen åtgärd. Inga sådana adresser har visningar i Search Console |
| Okänd adress | 404 med rätt status | mätt | ingen åtgärd |
| Omdirigeringskedjor i next.config.ts och svep A–C (80 + cirka 60 regler) | inga kedjor. Inget mål är självt en källa | mätt (skript mot origin/main) | ingen åtgärd |
| Interna länkar till omdirigerade adresser, i artiklar och komponenter | 0 | mätt | ingen åtgärd |
| Canonical på artiklar, verktygssidor, yrkessidor, kategorier, räknare | egen, absolut och med www. Googles val är detsamma på alla 22 inspekterade adresser | mätt | ingen åtgärd |
| **/press** | ingen canonical och **startsidans title och description** (layoutens standard) | mätt | **förbättring**: lägg till `export const metadata` med egen title, description och canonical i `src/app/(public)/press/page.tsx`. Sidan är indexerad (mätt) och konkurrerar i dag med startsidans titel |

## 2. Indexstyrning

- robots.txt tillåter allt utom fyra konverteringsflöden. Sitemap-raden är rätt (mätt).
- Noindex finns där det ska: arkivets filter- och sidvyer, /exempel, /personlighet/exempelrapport (meta plus X-Robots-Tag), delade resultat, inbäddningar och /verktyg/rekryteringstester/prova (mätt i kod och live).
- **Förbättring, liten:** `/skapa-brev/start` och `/cv-mallar/prova` har både noindex och Disallow. Google kan inte läsa noindex på en blockerad sida, och en blockerad adress med många länkar kan indexeras utan innehåll ([Google](https://developers.google.com/search/docs/crawling-indexing/block-indexing)). Åtgärd: ta bort de två raderna ur `disallow` i `src/app/robots.ts` och låt noindex göra jobbet. Kontrollera först i Search Console att de inte står som "Indexerad trots blockering". Gör man inget händer troligen inget heller (bedömning).
- /login saknar noindex. Ingen åtgärd behövs i sak, men en rad `robots: { index: false }` i inloggningens metadata är billig (bedömning).

## 3. Sajtkartor

- 422 adresser, 516 bilder, nedladdad 27 dec, 0 fel och 0 varningar i Search Console (mätt). "indexed 0" i API:t är ett känt fel i rapporten och säger inget.
- Alla 161 artiklar finns med. Omdirigerade och uteslutna adresser filtreras bort i koden (mätt).
- lastmod: 385 av 422 har ett datum, taget ur `updated` eller yrkessidornas riktiga ändringsdatum. Inget byggdatum (mätt). Startsidan, /verktyg/*, /rakna-ut/* och /cv-mallar saknar lastmod. **Ingen åtgärd**: Google använder lastmod bara när det är konsekvent riktigt, och ett saknat värde skadar inte ([Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)).
- Indexerbara sidor utanför sajtkartan: /hjalpcenter, /integrationer, /press och /radera-konto. **Förbättring, liten:** lägg till /hjalpcenter och /press i `staticPages` i `src/app/sitemap.ts` (efter att /press har fått egen metadata). /radera-konto behöver inte stå där.

## 4. Rendering

Huvudinnehållet, rubrikerna, FAQ, källorna, brödsmulorna och länkarna finns i serverns HTML på alla stickprov: artikel cirka 5 650 ord, testhubben cirka 4 700 ord, lärarens CV-sida cirka 3 900 ord (mätt). URL-inspektionen visar SUCCESSFUL fetch och mobil crawl (mätt). Sidorna väger mycket: matrigma-test är 440 kB okomprimerad HTML, varav cirka 264 kB är React-data inbäddad i sidan (mätt). Fältdatan nedan visar att det inte kostar något märkbart. **Ingen åtgärd.**

## 5. Strukturerad data

| Fynd | Märkning | Allvar och åtgärd |
|---|---|---|
| **Logotypen i `UTGIVARE_ORGANISATION` och på /om-oss är https://www.jobbcoach.ai/logo.png, som ger 404.** Filen finns inte i `public/` (bara logo.svg). Startsidan använder /icon.png, som svarar 200 | mätt | **Fel.** Byt till en befintlig rasterbild på minst 112 × 112 px, till exempel `/pwa/icon-512.png` eller `/icon.png`, i `src/lib/seo/granskare.ts` (rad med `logo:`) och `src/app/(public)/om-oss/page.tsx` (rad 36). Använd samma värde som startsidan i `src/components/publikt/start/Startsidan.tsx`. Logotypen ska vara crawlbar ([Google, Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)) |
| Samma `@id` (`/#organization`) har olika `url` i author (/redaktionen) och publisher (/). Bylinen säger "Redaktionen på jobbcoach.ai", schemat "Jobbcoach.ai" | mätt | **Förbättring.** Låt `GRANSKARE_ORGANISATION` i `src/lib/seo/granskare.ts` ha `url: SAJT_URL` som publisher och lägg till `publishingPrinciples: 'https://www.jobbcoach.ai/redaktionen'` på organisationen. Då pekar en enda nod på policyn utan att motsäga sig själv (bedömning; egenskapen är schema.org, Google nämner den inte) |
| BlogPosting: headline = H1, datePublished och dateModified ur frontmatter, image 1536 × 1024 stämmer med filen, citation på de 10 artiklar som har `granskning.kallor` | mätt | ingen åtgärd |
| BreadcrumbList stämmer med synliga brödsmulor (Hem, Artiklar, titel). Search Console läser "Menysökvägar" utan fel | mätt | ingen åtgärd |
| FAQPage på alla 161 artiklar. Frågorna är identiska med de synliga. 26 av 989 svar är omformulerade jämfört med den synliga texten (samma sak, annan form) | mätt | ingen åtgärd. FAQ-resultat visas bara för myndigheter och vårdsajter sedan augusti 2023 ([Google](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). Search Console visar inga FAQ-resultat för oss (mätt). Ofarligt att behålla |
| HowTo på 37 artiklar. Stegen står ofta inte ordagrant i texten | mätt | ingen åtgärd. HowTo visas inte längre i sökresultat (samma källa). Ta bort när artikeln ändå skrivs om, som planen gör på matrigma-test |
| `speakable` och `hasPart` i BlogPosting | Google | ingen åtgärd. Speakable gäller bara nyhetssajter på amerikansk engelska ([Google](https://developers.google.com/search/docs/appearance/structured-data/speakable)) |
| Product på /cv-mallar: premiummallar har `price` lika med månadspriset för prenumerationen, som om mallen kostade det en gång | mätt i kod; 24 visningar med produktutdrag (mätt) | **Förbättring.** Lägg till `priceSpecification` med `UnitPriceSpecification` och `referenceQuantity` per månad, som /priser redan gör, i `src/app/(public)/cv-mallar/components/mallar-produkt.ts`. Priset i markeringen ska beskriva vad köparen betalar ([Google, produktutdrag](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)). Varningarna om review och shippingDetails är bara varningar |

## 6. Metadata

Mallkontroll över alla 161 artiklar i content/artiklar (mätt):

- seoTitle saknas: 0. Över 60 tecken: 0.
- description under 110 eller över 158 tecken: 0. Saknas: 0.
- Dubbletter av title eller description: 0.
- H1 i MDX-texten: 0. Bild eller alt-text saknas: 0. Markdown-tabeller: 0. Talstreck: 0.

60-teckensregeln är vår egen. Google har ingen teckengräns för titlar ([Google](https://developers.google.com/search/docs/appearance/title-link)).

Övrigt:
- **Startsidans title är 71 tecken** ("Jobbcoach.ai - CV, personligt brev, jobbmatchning & rekryteringstester") och kommer från rotlayoutens standard. **Förbättring, liten:** ge startsidan en egen title på högst 60 tecken. Rotlayoutens standard är samtidigt reservtiteln för sidor utan egen metadata. Därför är /press-fyndet ovan viktigare.
- **Artiklarnas OG saknar og:site_name, og:locale och article:modified_time.** Artikelns `openGraph` ersätter rotens i stället för att slås ihop med den (mätt). **Förbättring, liten:** lägg till `siteName: 'Jobbcoach.ai'`, `locale: 'sv_SE'` och `modifiedTime` (ur `updated ?? date`) i `generateMetadata` i `src/app/(public)/artiklar/[slug]/page.tsx`. Det påverkar delningar, inte ranking.
- /rakna-ut/lon-efter-skatt saknar og:url (mätt). Ingen åtgärd.

## 7. Rubrikstruktur

En H1 på varje stickprov (mätt). Ordningen är logisk på artikel, start, hubb, yrkessida och verktyg. I MDX hoppar tre artiklar från H2 till H4: arbetsintervju-guide, beskriva-sig-sjalv-intervju-egenskaper och rubrik-for-personligt-brev. **Förbättring, liten** (tillgänglighet, nästan ingen SEO-effekt): gör H4 till H3 i de tre filerna nästa gång de ändras. Tre H1:or är över 110 tecken (bristyrken, logiktest-arbetsintervju, ordforstaelse-test). Det är ingen regel att följa, bara noterat.

## 8. Intern länkning

| Fynd | Märkning | Allvar och åtgärd |
|---|---|---|
| **Arkivet /artiklar visar 9 artiklar per sida. Sida 2–18 har `noindex, follow`.** Google har sagt att noindex som ligger kvar länge med tiden behandlas som nofollow (John Mueller, 2017). Googles råd för paginering är att varje sida har en egen canonical och går att indexera ([Google](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)) | mätt i kod och live; Google | **Förbättring.** I `src/app/(public)/artiklar/page.tsx`: ta bort `page` ur `isFiltered` så att sidvyerna blir `index, follow` med egen canonical (som redan finns). Filtervyerna (tag, testtyp) får behålla noindex. Effekten är troligen liten, eftersom artiklarna också nås via sajtkartan och länkar mellan artiklarna (bedömning) |
| 8 artiklar saknar länk från någon annan artikels brödtext: bra-cv-guide, cubiks-logiks-test, europass-cv, rubrik-for-personligt-brev, tidshantering-cv, vad-ar-ett-personligt-brev, vad-motiverar-dig-svar och verifierade-testresultat-vs-cv. 25 artiklar har exakt en sådan länk | mätt (bara MDX; relaterade kort och menyer räknas inte) | **Förbättring.** Länka varje sida från en till tre ämnesnära artiklar, med beskrivande ankartext. cubiks-logiks-test hör till testklustret och bör få en länk från logiska-tester i omskrivningen. För testsidorna gäller tilläggsregeln |
| Brödsmulor synliga (`nav.ib-smula`) och i schema | mätt | ingen åtgärd |
| Ankartexterna är beskrivande ("tio Matrigma-exempel med facit", "Assessio test") | mätt (stickprov) | ingen åtgärd |
| Tre externa länkar går till http:// (web.archive.org, kaaj.com, angest.se) i karriarbyte-olika-aldrar, kroppssprak-intervju och panikangest-pa-jobbet | mätt | ingen åtgärd för SEO. Kontrollera att de lever när artikeln ändras |
| Startsidan länkar till testhubben men inte till någon artikel | mätt | ingen åtgärd. Hubben länkar vidare till 20 testartiklar (mätt) |

## 9. Bilder

Hjältebilden har `priority`, förladdas och saknar `loading="lazy"`. Övriga bilder har lazy-loading (mätt). WebP i 1536 × 1024, 39 kB för matrigma-test. OG-bilden är en 1200 × 630 JPG på 36 kB (mätt). 534 artikelbilder i snitt 60 kB, 8 över 400 kB (mätt). Tomma alt finns bara på dekorativa kort och filmens affisch, där kortets titel står som text bredvid (mätt). **Ingen åtgärd.** De 8 tunga filerna kan komprimeras om när de ändå rörs.

## 10. Prestanda och Core Web Vitals

PostHog $web_vitals, 75:e percentilen, 28 dagar (mätt; vår egen RUM, inte CrUX):

| Sidtyp | Enhet | n | LCP | INP | CLS |
|---|---|---|---|---|---|
| Artikel | mobil | 683 | 1,09 s | 74 ms | 0 |
| Artikel | dator | 929 | 1,36 s | 64 ms | 0 |
| Verktyg | mobil | 363 | 1,02 s | 96 ms | 0 |
| Yrkessidor | mobil | 102 | 1,04 s | 124 ms | 0 |
| Start | mobil | 182 | 1,30 s | 92 ms | 0 |
| Start | dator | 117 | 2,12 s | 40 ms | 0 |

Allt ligger inom "bra" (LCP under 2,5 s, INP under 200 ms, CLS under 0,1) ([Google](https://developers.google.com/search/docs/appearance/page-experience)). Startsidan på dator har en p75 för FCP på 7,2 s mot en LCP på 2,1 s. Det går inte ihop och är troligen ett mätfel i ett litet urval (bedömning). **Ingen åtgärd.** Säkerheten är medel, eftersom CrUX inte gick att hämta.

## 11. hreflang och lang

`<html lang="sv">` och `og:locale sv_SE` (mätt). Ingen hreflang, vilket är rätt för en sajt på ett språk. **Ingen åtgärd nu.** När den norska versionen kommer (flerspråkighetsplanen) krävs hreflang i båda riktningarna plus x-default ([Google](https://developers.google.com/search/docs/specialty/international/localized-versions)).

## 12. Paginering, arkiv och filter

Tag- och testtypvyerna har noindex, follow och en egen canonical (mätt). Varje artikel länkar till sina taggvyer. Det ger många länkar till noindex-sidor, men skadar inte (bedömning). Om sidvyerna, se avsnitt 8. Kategorisidorna för CV och brev är indexerade med egen canonical (mätt).

## 13. E-E-A-T-signaler

- Avsändare "Redaktionen på jobbcoach.ai", raden "Granskad av redaktionen" med datum, länken "Så arbetar redaktionen", källor och /om-oss, /kontakt och /redaktionen i sidfoten (mätt). Inga påhittade personer.
- **Datumen stämmer inte helt.** Artikeln visar publiceringsdatum och "Granskad <datum>", men `dateModified` och sajtkartans lastmod tas ur `updated`. Det skiljer sig på 67 av 161 artiklar. På 59 är `updated` senare än det synliga datumet och visas inte, på 8 är det tidigare (mätt). Google vill att synligt datum och strukturerad data stämmer ([Google, datum](https://developers.google.com/search/docs/appearance/publication-dates)). **Förbättring:** visa "Uppdaterad <updated>" i `src/components/publikt/innehall/ArtikelHjalte.tsx` när `updated` är senare än det granskade datumet. Alternativet är att låta `granskadDatum` i `src/lib/artiklar/granskadDatum.ts` aldrig vara tidigare än `updated`, men bara om en granskning verkligen gjordes. Datum får inte flyttas utan en ändring i innehållet.
- /om-oss och /kontakt anger e-post men inte vilket bolag som står bakom (juridiskt namn och organisationsnummer). Kvalitetsbedömarnas riktlinjer frågar efter tydlig information om vem som ansvarar för en sajt som tar betalt (Google, Search Quality Rater Guidelines; bedömning om effekten). **Förbättring, ägarens beslut:** lägg till bolagsnamn och organisationsnummer i sidfoten eller på /kontakt, och `legalName` i Organization, om ett bolag finns. Inga personuppgifter behövs.

## 14. Mobil

Viewport finns, Google crawlar alla stickprov som mobil, och mobilens LCP är bättre än datorns (mätt). Search Consoles rapport för mobilanpassning lades ned 2023. **Ingen åtgärd.**

## 15. Planen för testklustret (plan-omtag-tester-v3-2026-12-28.md), teknik och on-page

1. **Listan över länkar till de sex adresserna är ofullständig.** Planen nämner bara kontrollsidorna stanine-testresultat och alva-labs-personlighetstest. På origin/main länkar ytterligare tio artiklar till de sex adresserna (mätt): alva-labs-logiktest, arbetspsykologiska-tester, cubiks-logiks-test, logiktest-exempel-med-losningar, logiska-tester, logiskt-test-figurer, map-test-personlighetstest, matrislogik-test-guide, personlighetstest-jobb-guide och tester-hos-myndigheter. Dessutom pekar testhubben `src/app/(public)/verktyg/rekryteringstester/page.tsx` (rad 485, `slug: 'logiktest-tips'`) på en av dem, och `src/lib/artiklar/faktagranskade.ts` (rad 82) listar den. Allmänna regeln på rad 112 täcker detta i sak. Men flera av sidorna är testsidor under tilläggsregeln. **Åtgärd:** skriv in i planen att byte av en länkadress till slutadressen är tillåtet på testsidor, och lista alla filer. Byt `logiktest-tips` på hubben till slutadressen och ta bort de borttagna sluggarna ur faktagranskade.ts i samma commit. En länk till en 301 fungerar, men kostar ett hopp och späder ut signalen (etablerat).
2. **Stabila id:n.** Planen kräver stabila id:n på de mottagande H2:orna. Det är rätt. Search Console visar visningar på hopplänkar (#ankare) för alva-labs-logiktest och arbetspsykologiska-tester (mätt). När en befintlig H2 byter text byts också dess id. **Åtgärd:** behåll det gamla id:t på H2:or som byter text på sidor med visningar på hopplänkar.
3. **Datum.** På de mottagande sidorna ändras innehållet, så `updated` ska ändras. Se till att det synliga datumet följer med (avsnitt 13). Annars får de viktigaste sidorna samma glapp mellan synligt datum och dateModified.
4. **Schema.** Att behålla FAQPage och stryka HowTo-dubbletten är rätt. FAQ ger inget utökat resultat men är ofarligt (Google, se avsnitt 5).
5. Föreslagna titlar och descriptions i planen håller 60 respektive 110–158 tecken (mätt på de som anges med längd).

## Slutsats

**Är tekniken felfri? Nej, men den är nära.** Indexering, kanoniska adresser, omdirigeringar, sajtkarta, rendering, metadatamallen och Core Web Vitals håller hög nivå (mätt). Det finns ett verkligt fel och flera förbättringar. Inget av dem förklarar raset 16–19 dec: Googles val av kanonisk adress och indexstatus är rätt på alla testpelare (mätt). Raset ska fortsatt förklaras med kvalitet, relevans och intention.

**De fem viktigaste förbättringarna, i ordning:**

1. **Fel:** byt logotypen /logo.png (404) mot en befintlig rasterbild i `src/lib/seo/granskare.ts` och `src/app/(public)/om-oss/page.tsx`. Ge samma Organization-nod samma url överallt och lägg till `publishingPrinciples` mot /redaktionen. Avläs med URL-inspektionen av en artikel efter nästa crawl.
2. **Planen:** lägg in den fullständiga länklistan för de sex sammanslagningarna (tio artiklar till, hubben och faktagranskade.ts), med uttryckligt undantag för adressbyten på testsidor. Behåll gamla id:n på H2:or med visningar på hopplänkar. Görs före försteget 13 jan.
3. **Datum:** visa "Uppdaterad" när `updated` är senare än granskningsdatumet (ArtikelHjalte.tsx), så att synligt datum, dateModified och lastmod säger samma sak. Gäller 67 artiklar i dag och alla omskrivna testsidor.
4. **Arkivets sidvyer:** gör /artiklar?page=2 till 18 indexerbara (ta bort `page` ur `isFiltered`), och ge de 8 artiklarna utan länkar från andra artiklar en till tre ämnesnära länkar, cubiks-logiks-test först.
5. **/press och startsidans titel:** ge /press egen metadata och canonical (den har i dag startsidans titel), och ge startsidan en egen title på högst 60 tecken.

Mindre: ta bort noindex-sidorna ur Disallow, lägg till OG-fälten på artiklarna, gör om H4-hoppen i tre artiklar och komplettera priset för premiummallarna i Product-schemat på /cv-mallar.

**Säkerhet:** hög för fynden om omdirigeringar, indexering, schema och metadata (mätt). Medel för prestanda, eftersom CrUX och PageSpeed saknades och PostHogs RUM är ett urval. Låg för hur mycket punkterna 3 till 5 påverkar ranking: de är hygien, ingen hävstång (bedömning). Bedömningen ändras om Search Console visar "Indexerad trots blockering" för de blockerade flödena, eller om CrUX visar sämre värden än vår RUM.
