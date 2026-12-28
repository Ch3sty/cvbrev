# Teknisk SEO, samtal: granskare 1 om rapporterna från 2 och 3 (2026-12-28)

Underlag: mina egna mätningar (docs/rapporter/teknisk-seo-granskare-1-2026-12-28.md), granskare 2 och 3, samt ett nytt anrop mot live (/api ger 200). Märkning: mätt, Google, etablerat, bedömning.

## 1. Fynd i 2 och 3 som saknas hos mig

| Fynd | Från | Ställning | Skäl och kontroll |
|---|---|---|---|
| /api är en indexerbar klientsida som beskriver ett REST API och OAuth 2.0, med startsidans titel | 2 | **Håller med, fel** | Mätt nu: /api svarar 200, och `src/app/api/page.tsx` innehåller "REST API" och "OAuth 2.0 och API-nycklar". Sidan lovar något vi inte säljer, vilket är ett förtroendeproblem. Radera filen. Ägaren behöver bara tillfrågas om tjänsten faktiskt finns |
| Datumen: synligt datum (publicering plus "Granskad") skiljer sig från dateModified och lastmod på 67 artiklar | 3 (2 såg 8) | **Håller med 3** | Mätt i koden: hjälten (`ArtikelHjalte.tsx`, rad 90 och 97) visar publiceringsdag och granskningsdatum, aldrig `updated`. matrigma-test, som jag kontrollerade, visar "Senast ändrad" bara därför att den har en granskningsruta. Där drog jag en slutsats för brett. Se avsnitt 3 |
| Product på /cv-mallar: premiummallar har månadspriset som engångspris | 3 | **Håller med, förbättring** | Markeringen ska beskriva vad köparen betalar ([Google](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)). Med `UnitPriceSpecification` och `referenceQuantity` per månad blir den ärlig. Låg effekt |
| OG på artiklar saknar `og:site_name`, `og:locale` och `article:modified_time` | 2 och 3 | **Håller med, förbättring, liten** | Gäller bara delningar. Hör ihop med mitt fynd 2.4 om rotlayoutens openGraph |
| /login och /register med noindex i stället för egen metadata | 2 | **Håller med i sak** | /register: noindex, eftersom frågesträngsvarianter indexeras (mätt: `?borja=jobb`). /login: egen title räcker, och noindex går också bra. Ingen av vägarna påverkar rankingen |
| /verktyg/rekryteringstester/prova blandar noindex och canonical till hubben | 2 | **Håller med, ingen åtgärd** | Mätt: Google ser bara noindex. Canonical ligger i body och registreras inte, se 2.1 |
| Versaler ger 200 med canonical till gemener | 3 | **Håller med, ingen åtgärd** | Inga visningar på sådana adresser |
| Tre externa http-länkar | 3 | **Håller med, ingen åtgärd** | Kontrolleras när artiklarna ändå skrivs om |
| /radera-konto behöver inte stå i sajtkartan | 3 | **Håller med** | Jag drar tillbaka ingenting, eftersom jag inte föreslog den |
| Behåll gamla id:n på H2:or som har visningar på hopplänkar | 3 | **Håller med** | Det är samma fynd som min punkt 3.3, och 3 är mer precis |

## 2. Mina egna fynd prövade mot 2 och 3

**htmlLimitedBots (2.1): jag står kvar.** Granskare 3 skriver att Google har valt vår canonical på alla 22 inspekterade adresser. Ingen av de andra inspekterade dock en sida som läser searchParams. Mätt hos mig:
- `/artiklar` saknar användarvald kanonisk adress i URL-inspektionen. Det gör även `/artiklar?tag=assessio` och `/verktyg/rekryteringstester/prova`.
- Statiska sidor har användarvald canonical.
- Serverns HTML för `/artiklar` har title, canonical och robots efter `</head>`, också med Googlebots user agent.
- Google godtar canonical bara i head ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)).

Kontroll för de andra: kör URL-inspektionen på `https://www.jobbcoach.ai/artiklar` och leta efter fältet userCanonical. Allvaret sänker jag från fel till **förbättring med hög säkerhet**. I dag väljer Google rätt adress ändå, så skadan är teoretisk. Ändringen ska ändå göras före försteget, eftersom arkivets testtypsvyer ändras då.

**robots.txt-spärren (2.3): jag står kvar.** Granskare 3 villkorade sitt råd med "kontrollera först i Search Console". Det är redan kontrollerat: `/cv-mallar/prova` har statusen "Indexerad men blockerad av robots.txt" (mätt 28 dec). Fyndet är därmed bekräftat. Åtgärden är densamma hos alla tre: ta bort Disallow och låt noindex göra jobbet.

Logotypen (404), /press, H4-hoppen, de åtta artiklarna utan inlänkar, länklistan i omtagsplanen, articleSection och `fb:app_id` har vi alla tre hittat oberoende av varandra. Säkerheten är hög.

## 3. De fyra särskilda punkterna

**Arkivsidorna 2–18 ska vara indexerbara.** Alla tre är eniga. Google ger varje sida i en paginering egen canonical och låter den gå att indexera ([Google](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)). Långvarig noindex kan med tiden behandlas som nofollow. Det sade Mueller muntligt 2017, men det finns inte i dokumentationen. Åtgärden: ta bort `page` ur `isFiltered` i `src/app/(public)/artiklar/page.tsx`. Taggfiltren och testtypsfiltren behåller noindex, follow. Effekten är liten (bedömning).

**Datumfrågan: visa "Uppdaterad".** Sedan 2.1 och 2.2 rättats ska hjälten i `ArtikelHjalte.tsx` visa "Uppdaterad <updated>" när `updated` är senare än granskningsdatumet. Då stämmer det synliga datumet med dateModified och lastmod ([Google](https://developers.google.com/search/docs/appearance/publication-dates)). "Granskad" står kvar som en egen rad, eftersom det är en förtroendesignal och inte samma sak som en ändring. `granskadDatum` ska inte flyttas fram utan en verklig granskning, och inga datum ändras utan att innehållet ändras. Detta ska vara på plats före försteget, eftersom omtagets sidor får nytt `updated`.

**publishingPrinciples: ja.** Det är samma lösning som jag föreslog i 2.9. En Organization-nod med `url` satt till `https://www.jobbcoach.ai` och en logotyp. author refererar bara till `@id`. `publishingPrinciples` pekar på `/redaktionen`. Det är schema.org, och Google nämner det inte, så nyttan ligger i att noden blir konsekvent och inte i ranking (bedömning).

**Den tillfälliga sajtkartan för 301-källor: jag behåller den, men som låg prioritet.** Granskare 2 såg samma läge, med skriva-cv-guide oupptäckt sedan 18 nov, men drog slutsatsen att ingen åtgärd behövs. Mätt hos mig: cirka 92 omdirigerade adresser bar 8 763 visningar på 28 dagar, och fyra stickprov hade inte crawlats om efter 308:an den 15 dec. Mekanismen är att sajtkartan ger Google en anledning att hämta de gamla adresserna tidigare och därmed se omdirigeringen (etablerat). Det är inget Google lovar. Kostnaden är en route och ingen sidändring. Mitt förslag:
- Lägg upp kartan med svepets källor och omtagets sex källor.
- Läs av den 2 feb.
- Ta bort den senast 1 mars.

Om 2 och 3 hellre avstår, godtar jag det. Att avstå kostar bara tid.

## 4. Gemensam lista efter samtalet (mitt förslag till ordning)

1. Logotypen och Organization-noden, med publishingPrinciples (alla tre).
2. Datumraden "Uppdaterad" i hjälten (3, stöds av 2 och 1).
3. Länklistan och id:n i omtagsplanen, före 13 jan (alla tre).
4. Metadata i head för sökrobotar med htmlLimitedBots (1, mätt i URL-inspektionen).
5. Städa bland gamla sidor: /api, /test-mascot-notifications och /app-start raderas eller får noindex; /press, /login och /register får egen metadata. Rotlayoutens openGraph och `fb:app_id` åtgärdas (alla tre i delar).
6. Arkivsidorna 2–18 blir indexerbara, och de åtta artiklarna får inlänkar (alla tre).
7. Disallow tas bort till förmån för noindex (alla tre, bekräftat i Search Console).
8. Mindre punkter: Product-pris per månad, OG-fälten, H4-hoppen, articleSection, startsidans title och den tillfälliga sajtkartan.

Slutsats oförändrad: tekniken är inte felfri, men inget fynd förklarar fallet 16–19 dec. Inget i listan ändrar texten på en testsida.
