# Validering 1 av 3: struktur och teknik (övningskortet, 2026-12-29)

seo-expert. Gren feat/ovningskort-2026-12-29 (main 46faf9b98 + 4d2212a56 + ocommittade ändringar), byggd på localhost:8300. Före-läget är live (www.jobbcoach.ai = 46faf9b98, Vercel-status success), hämtat med 2,5 s paus. Plan: docs/rapporter/uppgiftsvisning-gemensam-plan-2026-12-29.md.

**Godkänd för push: ja.**

## BLOCKERANDE fel

Inga.

## Resultat per kontroll

**K12, SEO-diff (mätt).** 158 sidor: alla 156 artiklar, /verktyg/rekryteringstester och /verktyg/rekryteringstester/prova. Utan ny undantagsfil gav diffen Fel 3. Alla tre kommer från länkrättelserna 4d2212a56, inte från kortet:
- /artiklar/personligt-brev-utbildning: den trasiga hopplänken med två bindestreck är borta och den rättade står i stället (internlänkningsrapporten, avsnitt 1).
- /artiklar/shl-test: /artiklar/matrigma-test har fallit ur Läs vidare. Taggen logiktest på logiskt-test-figurer (F8) gör att logiskt-test-figurer väljs i stället. Det rör inte brödtexten.
- /verktyg/rekryteringstester: h3 "Personlighetstest" heter nu "Personlighetstest vid rekrytering" (B1, ankarregeln).

Undantagen står i scripts/seo-baslinje/ovningskort-2026-12-29-undantag.json, med skäl per rad. Med den filen ger diffen **Fel 0** (docs/qa/ovningskort/diff-2.md). Kortet lägger inte till någon ny länk utom `#prova` (bron).

**JSON-LD, V11 (mätt).** Jag jämförde blocken direkt mellan live och lokalt på alla 158 sidor, eftersom diffens äldre breda LD-undantag annars döljer skillnader. Det finns en enda skillnad: `keywords` i BlogPosting på logiskt-test-figurer, där taggen logiktest har lagts till (F8, 4d2212a56). Ingen ny typ har tillkommit, och det finns ingen Quiz-markering. FAQPage, BreadcrumbList och övriga fält i BlogPosting är oförändrade. wordCount är också oförändrad.

**K13 och V10 (mätt i efter-HTML).**
- Alla stabila id finns exakt en gång: #adaptive-matrigma, #assessio-test och #matrigma-exempel-med-facit på matrigma-test, #logiskt-tankande, #logiktest-vid-rekrytering och #infor-provet på logiska-tester, och #adept-15 och #testet-for-lokforare på aon-cut-e-test.
- Varje id som finns i live-HTML på de 13 sidorna finns också kvar exakt en gång. Undantaget är 20 React-genererade id (`_R_…-rubrik`) från den borttagna Svarsval på logiktest-exempel. Inget länkar dit och inget mäts på dem.
- Rubrikernas id och deras ordning är desamma som live på alla 13 sidor.
- Det finns inga h-element i `.ov`.
- Det finns inga id-krockar på någon av de 158 sidorna.

**V12, provet (mätt).**
- session/typer/Matris.tsx har ingen diff. Matris.tsx har en egen MatrisUppgift och importerar inget ur artiklarnas MatrisUppgift.
- I artiklarnas MatrisUppgift.tsx är det bara `export` som har lagts till, på fem rader. Det ändrar inget beteende.
- I globals.css har inga rader tagits bort. Alla tillagda selektorer har `.ov` eller `.omtag-losning` som rot. Inga `.sess-*`-regler har lagts till eller ändrats på global nivå.
- Provrutans `aside.art-prov` är tecken för tecken densamma som live på alla 13 sidor, utom `id="prova"`. Där finns också en skillnad i CSS-modulernas hash, som beror på bygget. Detta gäller även matrigma-test.
- Bedömning: de tillagda `export` och `id`-propen bryter inte mot V12. V9 tillåter uttryckligen "ett eventuellt id".

**V13 (mätt).**
- `id="prova"` finns exakt en gång på varje sida, alltid på provrutans aside.
- Bron länkar bara till `#prova`. Den förekommer så här: matrigma 11, alva 3, matrislogik 3, logiktest-exempel 3 (bara matriserna) och rotation 1.
- Hubben har ett enda "prova", från Lyft som fanns före. Hubbens ArtikelProv får inget id. /verktyg/rekryteringstester/prova har inget "prova".

**V4 och V6 (mätt).**
- Domplatsen (`.ov-dom`) är tom i serverns HTML i samtliga 46 kort.
- "Lös först, öppna sedan." står bara på matrigma-test. Där förekommer den 2 gånger, en i texten och en i RSC-datan, precis som live.
- Alla `details[data-losning] > summary` har exakt texten "Visa lösning". Antalet summary per text och antalet `<details>` är desamma som live på alla 13 sidor.

**Googlebot (mätt).** Med Googlebots user agent är `main` identisk med den vanliga hämtningen på alla 13 sidor. Uppgiften, alla alternativ och lösningstexten står i serverns HTML. Matrigma har 11 kort och 66 alternativ, logiktest-exempel 20 kort och 89 alternativ, figurer 5 och 30, och rotation 1 och 6. Talserien läses som "4, 9, 14, 19" i textinnehållet.

## Icke-blockerande

1. **Ordantalet på logiktest-exempel, 3658 → 3550 (−3,0 %).** Diffen släpper igenom det på omtagets OMSKRIVEN-undantag från 2026-12-28. Jag räknade om med mellanslag vid elementgränser. Det som försvinner är då "Välj ditt svar" ×20, som planen tillåter, och bokstäverna A–F på textalternativen. Bokstäverna ligger nu i en aria-hidden-span. Inga ord i sak försvinner. Google läser aria-hidden-text, så sökbilden påverkas inte (bedömning).
2. **Skärmläsare hör inte bokstaven på textalternativen.** `<span class="sr-only">. </span>` ligger inne i den aria-hidden tangenten i Ovning.tsx (rad 254–256), och knappen har ingen aria-label när alternativet är text. En skärmläsare kan därför inte koppla "Rätt svar: B" till rätt knapp. Det hör till V8 och validerare 3. Ett förslag: ge textknapparna `aria-label` med bokstaven först, eller flytta sr-only-spannet ut ur tangenten.
3. **`id="prova"` sätts på alla artiklar med ArtikelProv**, även på fem sidor utanför de 13: i-prov, krav-for-att-bli-polis, ordforstaelse-test, stanine-testresultat och talserier. Ingen krock och ingen SEO-effekt (mätt och bedömning). Det är ett tillagt attribut och inget annat.
4. **Läs vidare på shl-test** byter matrigma-test mot logiskt-test-figurer (F8). Det är avsiktligt enligt länkrättelsen. Matrigma-test har kvar länkar från andra sidor.

## Filer

- docs/qa/ovningskort/sidor.txt, fore-live.json, efter-local.json, diff-2.md (Fel 0)
- docs/qa/ovningskort/kontroll-struktur.mjs och kontroll-struktur.txt (K13, V4, V6, V13, Googlebot, provrutan)
- docs/qa/ovningskort/ordlista2.cjs (ordjämförelsen)
- scripts/seo-baslinje/ovningskort-2026-12-29-undantag.json
