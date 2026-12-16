# Krav för att bli polis 2027: byggnot

Publicerad 2026-12-16. Text slutgodkänd av SEO-agenten, copywritern och saas-lead; ägarens ja till publicering före jul och till tillägget på /artiklar/i-prov.

## Vad som ändrats

- Ny artikel `content/artiklar/krav-for-att-bli-polis.mdx`.
- Tillägg på `content/artiklar/i-prov.mdx`: rutan "Nytt från 1 januari 2027" mellan stycket om spärr- och giltighetstider och "Hur många klarar testet?", och en källänk till Polisens nyhet 14 december 2026 i källraden. Bara tillägg (kontrollerat med `git diff --word-diff`), `updated` orörd.
- Artikelbild "På bordet": `public/images/artiklar/krav-for-att-bli-polis-v2.webp` (32 kB) och delningsbild `-v2-og.jpg`, underlag i `docs/qa/artikelbilder/underlag/krav-for-att-bli-polis.json`.
- `artikelprov-kontrakt.test.tsx`: sluggen i ARTIKLAR och i flödestestet (K1).
- SEO-undantag `scripts/seo-baslinje/krav-for-att-bli-polis-2026-12-16-undantag.json`: BlogPosting wordCount på i-prov.

## Beroenden att känna till (K5)

- Testklustret och hjältens knapp ("Prova sex uppgifter gratis" mot `/verktyg/rekryteringstester/prova?typ=iprov`) hänger på taggen **"polis fystest krav"**. Det är den enda taggen med ordet "test", och den lägger artikeln i testklustret (`src/lib/cta/clusters.ts`). Tas taggen bort hamnar artikeln i ett annat kluster.
- Att inget matriskort injiceras mellan ingress och snabbsvar hänger på **`<ArtikelProv typ="iprov" ersatterProvkort />`** (`injectClusterCta` i `src/app/(public)/artiklar/[slug]/page.tsx`). Provtypen iprov ger också hjältens provtyp.

## Avvikelse

- imageAlt: den godkända alt-texten (16 ord, kalenderblad) bröt bildvalideringens gräns 8 till 15 ord och beskrev ett motiv som mallen saknar kort för. Ny alt som beskriver den ritade bilden: "Högst fem prövningar från 1 januari 2027, bredvid en checklista med simintyg och läkemedelslista".

## Källkontroll samma dag (2026-12-16)

- Polisens sida Giltighets- och spärrtider: oförändrad, granskad 10 september 2026, 12 månader för begåvningstest och personlighetstest.
- Polisens nyhet Nya antagningskrav till polisutbildningen: 18 månaders spärrtid nämns bara för psykologbedömningen. Inget i artikeln motsägs.

## Kontroller (en gång, 2026-12-16)

- tsc: 0 fel.
- vitest, berörda filer (artiklar, prov, kluster, cta, seo, delningsbild, sitemap-datum, inga-pahittade-personer): 18 filer, 665 test gröna, inklusive artikelprov-kontraktet för krav-for-att-bli-polis (uppgift 1 i server-HTML och flödet till spärren).
- `next build --webpack`: grönt, 741 sidor, 156 artiklar.
- SEO-diff mot live (i-prov): Fel 0. Ord 4784 → 4847, en ny intern länk (/artiklar/krav-for-att-bli-polis), BlogPosting enligt undantaget, rubriker, FAQ och övriga block orörda. Nya sidan: 200, 30 h2/h3, 4 JSON-LD-block (BlogPosting, FAQPage, HowTo, BreadcrumbList).
- Klicktest mot `next start` (Chrome, 1440×900 och Pixel 7, förladdning avstängd, 4 sidladdningar): hjälteknappen "Prova sex uppgifter gratis" mot /verktyg/rekryteringstester/prova?typ=iprov; inget kort mellan ingress och snabbsvar; smakprovet sex uppgifter till spärren (/register?test=…); två JSX-tabeller (10 och 9 rader), inga råa pipes; FAQPage och HowTo i HTML; på i-prov står rutan mellan spärrstycket och Hur många klarar testet?, länken och källänken är länkar. Inga konsolfel utöver de avbrutna förladdningarna.
- Iakttagelse utanför uppdraget: mobilens fasta bottenrad säger "Prova fem uppgifter gratis" medan hjälten säger sex, samma som redan live på /artiklar/i-prov.
