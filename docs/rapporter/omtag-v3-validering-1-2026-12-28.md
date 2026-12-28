# Omtag v3, validering 1 av 3 (2026-12-28)

Område: matrigma-test, alva-labs-logiktest, aon-cut-e-test, cubiks-logiks-test, shl-test (ny), map-test-personlighetstest och hela den tekniska listan (docs/rapporter/teknisk-seo-gemensam-2026-12-28.md).
Underlag: arbetskopian C:\Users\chris\cvbrev-omtag (gren feat/omtag-tester-v3, ej committad), renderad HTML från http://localhost:3100 med Googlebots user agent, skisserna c1 till c6, planen v3, sökordslistan, copyförslagen, datablocken, faktakontrollerna och komponentrapporten. Search Console lästes en gång för hoppankare (1 sep till 26 dec). Inga filer ändrade utom den här rapporten.

Märkning: **mätt**, **Google**, **etablerat**, **bedömning**.

## Slutsats

**Inte godkänd för push.** Sex fel är blockerande. Alla är små och går att rätta på under en timme. Title, description och H1 stämmer tecken för tecken på alla sex sidor. H2- och H3-ordningen stämmer med skisserna, med undantagen nedan. Inga facit finns i provrutorna. Inget pris och ingen Premium-text står före första H2 eller i löptext. 301:orna, sajtkartorna, robots och metadata i head för Googlebot fungerar (mätt).

## BLOCKERANDE

**B1. Två FAQ-rubriker på fem sidor, varav en är tom (mätt).**
MDX har en egen H2 ("Vanliga frågor om Matrigma" och så vidare) och direkt under den `<FAQContainer>`, som själv ritar en H2 "Vanliga Frågor (FAQ)". Signaturrutan läggs in före `<FAQContainer` och hamnar därför mellan dem. Resultatet blir en H2 utan frågor, sedan signaturen och sedan en andra H2 med frågorna. Det avviker från skissernas låsta H2-ordning och från teknisk punkt 10 (rubriken ska vara "Vanliga frågor").
- Filer: content/artiklar/matrigma-test.mdx:277, alva-labs-logiktest.mdx:164, aon-cut-e-test.mdx:218, cubiks-logiks-test.mdx:108, shl-test.mdx:155 och src/components/mdx/FAQContainer.tsx:16.
- Åtgärd:
  - Ge `FAQContainer` valfria props `rubrik` och `id`, med standardrubriken "Vanliga frågor" (teknisk punkt 10).
  - Ta bort MDX-H2:n på de fem sidorna.
  - Skriv till exempel `<FAQContainer rubrik="Vanliga frågor om Matrigma" id="vanliga-fragor-om-matrigma">`.
  - Kontrollera att innehållsförteckningen fortfarande tar med rubriken.

**B2. "undefined" i renderad text på alva-labs-logiktest (mätt).**
Beskrivningen av exempel 1, alternativ F, lyder "en ofylld undefined". Alternativet är en sjuhörning, och namnlistan saknar 7.
- Fil: src/lib/artikelfigurer/omtag-exempel.json (alva-x1), genererad av scripts/omtag/exempel-ur-skiss.mjs:57 och :136.
- Åtgärd: lägg till `7: 'sjuhörning'` och pluralformen `sjuhörning: 'sjuhörningar'`, och generera om JSON. Alternativt ändra texten i JSON för hand. Kör sedan omtag-exempel.test.tsx.

**B3. Trasig källänk på shl-test (mätt).**
Källraden visar rå markdown: "[SHL: Occupational Personality Questionnaire, Assessment Fact Sheet (2022).pdf)](https://…Sheet%20(1)." Felet sitter i källan, där ".pdf)" har hamnat i länktexten.
- Fil: content/artiklar/shl-test.mdx:175.
- Åtgärd: ersätt slutet med `[SHL: Occupational Personality Questionnaire, Assessment Fact Sheet (2022)](https://service.shl.com/docs/OPQ%20Product%20Fact%20Sheet%20%281%29.pdf).*`

**B4. Gammalt ankar-id med visningar saknas på matrigma-test (mätt, plan 4.2).**
`#vad-ar-matrigma-och-vad-mater-testet` har 1 664 visningar. Innehållet, alltså vad testet mäter, står nu under "Matrigma test i siffror". Den H2:n har fått det nya id:t `matrigma-test-i-siffror`. Planens regel säger att H2:n tar det gamla id:t när inget annat id har det.
- Fil: content/artiklar/matrigma-test.mdx:42.
- Åtgärd: `## Matrigma test i siffror [#vad-ar-matrigma-och-vad-mater-testet]`. Hjältens länk "Läs guiden" följer med automatiskt.
- Övriga ankare: se I4.

**B5. D3-meningen saknar metodradens krav (plan 3.3).**
Siffrorna stämmer med datablocket: 24 s, 5 976 svar, 491 test, 201 personer, oktober 2025 till december 2026. Meningen säger däremot inte att det är självvalda jobbsökande och inget normurval. Planen kräver det alltid.
- Filer: content/artiklar/matrigma-test.mdx:258 och alva-labs-logiktest.mdx:128.
- Åtgärd: lägg till "Användarna har själva valt att öva och är inget normurval."
- D4 på matrigma-test (29 av 46 test, 42 personer, 22 juni till 9 oktober 2026, median 35 s) är korrekt med metodrad.

**B6. SEO-diffen bär inte kravet "Fel 0 utan odokumenterade undantag" (mätt).**
docs/qa/seo-diff/omtag-v3-diff.txt omfattar 48 sidor. Ingen av mina sex sidor är med. Inte heller i-prov, matrislogik, deduktivt, verbalt, talserier, logiskt-test-figurer, ordförståelse, logiktest-exempel, arbetspsykologiska, tester-hos-myndigheter eller kontrollsidorna stanine-testresultat och alva-labs-personlighetstest. De 39 felen ligger på logiska-tester, rotation, numeriskt, personlighetstest-jobb-guide, /, /verktyg/personlighetstest, /artiklar och hubben. Det finns ingen undantagsfil för omtaget i scripts/seo-baslinje/. Felen är troligen avsedda, men det är inte visat, och kontrollsidorna är inte prövade alls.
- Åtgärd:
  - Kör scripts/seo-diff-artiklar.ts mot alla artiklar och de två verktygssidorna.
  - Skriv scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json med ett undantag per avsett fel och hänvisning till planens avsnitt.
  - Kräv Fel 0.
  - Kontrollsidorna får bara visa bytta länkadresser (plan 4.3), och för alva-labs-personlighetstest dessutom att priset före H2 är borta.
- Felet om artikelbilden på /artiklar/cv-exempel-yrken är en artefakt: adressen ger 308 till /cv-exempel, och "ord i main" är 1 både före och efter. Sidan ska tas ur listan.

**B7. Tekniska listan är inte helt genomförd (ägarens uppdrag: alla åtgärder i detta svep).**
Inget av följande är gjort (mätt):
- Punkt 7: taggmolnet är inte bantat. /artiklar länkar till 28 taggfilter, och åtgärden var cirka tio. Paginering, canonical och noindex på filtren är klara.
- Punkt 10, artiklarnas OG: `og:site_name`, `og:locale` och `article:modified_time` saknas i head. Fil: src/app/(public)/artiklar/[slug]/page.tsx (generateMetadata).
- Punkt 10, artikelschemat: `articleSection` är fortfarande "Career Advice", och `wordCount` står kvar. Fil: src/lib/artiklar/artikelSchema.ts:35–36.
- Punkt 10, FAQ-rubriken: "Vanliga Frågor (FAQ)" står kvar. Löses med B1.
- Punkt 10, insikterna: "Teamet på jobbcoach.ai" står kvar i src/app/(public)/for-rekryterare/insikter/[slug]/page.tsx:156. Byt till `REDAKTIONEN.namn`. De två descriptions och den title som skulle kortas är inte kontrollerade.
- Punkt 10, `author`: fältet står kvar i frontmatter. Det är ofarligt, men inte gjort.

Ska inte göras nu, och ska noteras som uppskjutet:
- H4 till H3 i arbetsintervju-guide, beskriva-sig-sjalv-intervju-egenskaper och rubrik-for-personligt-brev. Intervjuartiklarna är kontrollsidor (plan 5.15), så punkt 10 krockar med planen. Görs efter avläsningen.
- Bolagsnamn och organisationsnummer: ägarens beslut.
- Punkt 8: övriga sju kontextlänkar läggs i januari. Cubiks länk från logiska-tester finns.

Allvaret är lågt för SEO (bedömning), men det är det ägaren beställde. Antingen görs punkterna, eller så skriver huvudsessionen uttryckligen att de skjuts upp, med datum.

## Icke-blockerande

**I1. Uppmaning 2 och H2 "Källor" (copyförslaget, godkänt här).**
Skissernas H3 för uppmaning 2 ("Gör hela simuleringen på tid", "Öva i Alvas format", "Träna i Aons tempo", "Träna de tre delarna", "Träna deduktiva uppgifter", "Hela personlighetstestet") och H2 "Källor" saknas på alla sex sidor. I stället står mallens slutkort, Premium med pris, och källraden "*Källor: …*".
- Skäl till godkännande: komponentrapporten gör slutkortet till uppmaning 2, så en egen H3 hade gett tre uppmaningar. Rubrikerna bär inget sökord (bedömning).
- Följden: uppmaning 2 blir "Köp Premium, 149 kr i månaden" och inte "hela simuleringen med gratis konto" som i plan 5.1. Det ryms i plan 3.2, men det skiljer sig från copywriter 2:s sidor, som behöll H3:n utan pris. Huvudsessionen bör välja en linje för hela klustret.

**I2. Ordspann (bedömning: godtagbart).**
Min räkning av löptexten i MDX, utan tabeller, lösningar, FAQ och källrad:

| Sida | Ord | Planens spann |
|---|---|---|
| matrigma-test | cirka 2 460 | 2 500 till 3 000 |
| alva-labs-logiktest | cirka 1 770 | 1 800 till 2 200 |
| aon-cut-e-test | cirka 2 570 | 2 500 till 3 000 |
| cubiks-logiks-test | cirka 1 150 till 1 230 | 1 200 till 1 500 |
| shl-test | cirka 1 000 till 1 200 | 1 200 till 1 500 |
| map-test-personlighetstest | cirka 1 310 | varsam |

Cubiks och SHL under spannet är godtagbart. Google säger att det inte finns något rekommenderat antal ord. Planen kräver att varje H2 bär volym, fakta eller egen data, och det gör de. B konstaterade att Talogys källor inte bär mer, och SHL:s spann gällde "när de röda raderna är belagda". Fyllnad för att nå spannet vore sämre än att ligga under.

**I3. 301-mottagarnas H2 står inte i övre halvan (mätt).**
Räknat i text ligger Adaptive Matrigma vid cirka 60 procent av artikeln, Assessio test vid 77 procent och ADEPT-15 på aon vid 75 procent. Tio Matrigma-exempel ligger vid 17 procent.
- Skisserna och planens egna avsnittstabeller (5.1 rad 4–5, 5.5 rad 8) placerar dem så, så planens avsnitt 4 motsäger sig själv. Bygget följer den låsta skissen.
- Id:na är stabila och rätt: `adaptive-matrigma`, `matrigma-exempel-med-facit`, `assessio-test` och `adept-15`. Länkarna från andra sidor landar där.
- Det finns ingen dokumenterad mekanism för att placeringen på sidan avgör om 301:an tar över relevansen (bedömning).
- Läses av 2 feb enligt planen. Flytta inte nu.

**I4. Fler gamla hoppankare med visningar (mätt, GSC 1 sep till 26 dec).**
Planens regel kräver inte att de bevaras, eftersom H2:n redan har ett id. Rekommendation: lägg dem som tomma ankare eller som id på en H3.
- matrigma-test:
  - `tre-exempeluppgifter-i-matrigma-stil-losta-steg-for-steg` (1 664): H2:n har 301-id:t.
  - `klassisk-eller-adaptiv-matrigma-vilken-far-du` (951): passar som id på H3 "Klassisk Matrigma", rad 208.
  - `vad-raknas-som-ett-bra-resultat-pa-matrigma` (918): resultat-H2:n har valt id:t med 65 visningar.
  - `hur-ser-en-matrigma-uppgift-ut` (862).
- alva-labs-logiktest: `vad-ar-alva-labs-logiktest` (1 733). Innehållet står under siffror-H2:n, som har `sa-ar-testet-uppbyggt` (1 736).
- Strukna avsnitt (veckoplanen 900 och tips 661) får landa högst upp. Det är accepterat.
- Alla MAP-ankare finns kvar.

**I5. Faktauppgifter som saknas i faktakontrollerna men har källa på sidan.**
- aon:
  - "sex arbetsstilar och 15 aspekter, tio kopplade till femfaktormodellen och fem ur Aons ledarskapsforskning". A strök det i a5, men det står i den låsta skissen c3. Jag kontrollerade Aons kunskapsbas (aonassessment.deskpro.com, Personlighetskartlegging ADEPT-15) 28 dec, och den belägger alla tre leden. Aons svenska sida belägger femfaktormodellen och de 15 egenskaperna, men inte de sex arbetsstilarna. Godtaget. Skriv in det i C:s faktakontroll.
  - Kunskapsbasen anger cirka 25 minuter och kandidatsidan cirka 30. Sidan säger 30 enligt kandidatsidan, och det är rätt enligt planen.
  - "ipsativt" står inte på kunskapsbasens sida. Kontrollera var det kommer ifrån.
- aon: cut-e grundat 2002 i Hamburg samt 12 miljoner bedömningar, 70 länder och 40 språk. Källan är Aons pressmeddelande, som finns i källraden.
- alva: validitet 0,83 (134 deltagare) och reliabilitet 0,81 (117 deltagare), plus poängexemplet med nivå 9. Alvas hjälpsidor finns i källraden och i granskningsrutan.
- map: "200 påståenden" i description och svar först. A strök det i a5, men sidan belägger det med Assessios PDF om MAP 3 i granskningsrutan. Godtaget.
- cubiks: "Resultatet är en personuppgift, så du kan begära ut det." Meningen är sann enligt dataskyddsförordningen (artikel 15), men källa saknas. Lägg en källa (IMY) eller stryk meningen. Det är inte vår policytext.
- shl: "17 till 19 minuter i snitt" för det verbala testet och "relationer, tankestil och känslor" för OPQ står inte i C:s faktakontroll. Kontrollera dem mot faktabladen (2018 och 2022).

**I6. Uppmaningar utöver skissen.**
- alva: "personlighetstest gratis" till /verktyg/personlighetstest, i avsnittet om personlighetstestet.
- map: "prova fem matrisfrågor utan konto" till /verktyg/rekryteringstester/prova, som står kvar från dagens text (varsam sida).
- Båda följer ankarregeln och är inget pris. Räknat strikt blir det tre vägar till konto på map. Bedömning: acceptabelt, men stryk prova-länken på map om huvudsessionen vill hålla två uppmaningar.
- map: skissens knapp "Gör personlighetstestet" finns inte. Löptextlänken bär samma sak.

**I7. Hjälten.**
- Alla omtagssidor visar description som ingress under H1, och "Prova fem uppgifter gratis" och "Läs guiden" som hopplänkar. Det står inte i skisserna, men komponentrapporten säger att knappen är dagens. Inga pris.
- Svar först ligger efter innehållsförteckningen men före första H2, med 52 till 68 ord. Det uppfyller plan 3.1.

**I8. Uppmaning 1, provdatum (mätt i koden).**
- `uppmaning="provdatum"` står på matrigma, alva, aon och shl. `ARTIKEL_MITT_TEST` ger matrigma, alva, aon och shl.
- `fragaProvdatumEfterKonto` i src/lib/analytics/provkalla.ts frågar efter provdatum direkt efter kontot bara för iprov och lokforare.
- Kontrollera att den som klickar "Spara resultatet och lägg in ditt provdatum" på matrigma, alva, aon och shl faktiskt får frågan om provdatum efter registreringen. Annars håller uppmaningen inte vad den lovar.
- Det gick inte att klicka fram resultatet utan webbläsare, så det är inte mätt.

**I9. Sökordstäckning.**
Alla sökord i listan finns på sidan, eller så har förslagsfilen ett skäl som håller.
- Ordagrant saknas bara ordningsvarianter och böjningar, som "logiktest alva" och "assessio test gratis". Google matchar dem semantiskt (etablerat).
- Engelska former saknas. "alva labs logic test" (1 000 i månaden) hör till flerspråkighetsplanen enligt plan 8.1.
- Felstavningar saknas, och "alva labs ab", "cubiksonline" och "maptq" saknas med belagda skäl.
- "problemlösningstest matrigma" saknas, eftersom faktakontrollen strök namnet.

**I10. Övrigt.**
- matrigma-test: D4-figurens beskrivning är kortare än de andra exemplens ("Femhörningen vrider sig stegvis") och säger delvis regeln. Det är kosmetiskt.
- shl-test: villkorslistan i provet visar "11.", "22." och "33." i textutdraget. Kontrollera i webbläsaren om numret ritas två gånger.
- Schemats `citation` tar bara granskningsrutans källor (3 och 3), inte källraden. Det stämmer med synligt innehåll, men kan utökas.

## Godkänt efter kontroll (mätt)

- **Title, description och H1** är ordagrant lika med skisserna på alla sex sidor. Antal tecken: matrigma 57/149, alva 58/154, aon 58/155, cubiks 53/149, shl 52/151 och map 49/153.
- **H2 och H3** står i skissens ordning, utöver B1 och I1. Id:na enligt komponentrapporten finns.
- **Ankartexter.** Skissernas ankare finns, och alla interna ankare följer ankarregeln 3.4. "SHL-test" pekar på shl-test från deduktivt-induktivt-test och numeriskt-test-guide. Inga länkar till de sex 301-källorna finns kvar i content eller src. Hubbens `INFOR_TESTET` och faktagranskade.ts är rättade.
- **Datablocken.** D3 och D4 stämmer med datablocket (se B5). Det finns inga platshållare och inga tankstreck.
- **Provet.** Provet är andra H2 på alla leverantörssidor. Inget facit finns i serverns HTML eller i RSC-datan. Uppmaning 1 är provdatum på matrigma, alva, aon och shl. Cubiks har standardspärren enligt skissen.
- **Fakta.** De ritade exemplens facit stämmer mot faktakontrollens avsnitt 5: matrigma 1 C, 2 B, 3 C, 4 B, 5 B, 6 E, 7 E, 8 B, 9 B och 10 A, och alva 1 B, 2 B och 3 D. Jag räknade om tre för hand. Det finns ingen MapTQ och ingen scales lst. Lokföraravsnittet bygger på Transportstyrelsen och nämner ingen Premium.
- **Schema.** BlogPosting, BreadcrumbList och FAQPage finns. FAQPage stämmer med de synliga frågorna. publisher har en Organization-nod med `@id`, url, /icon.png och publishingPrinciples, och author är en ren referens. citation finns. dateModified är 2026-12-28.
- **htmlLimitedBots.** Värdet i next.config.ts:242 är Googlebot plus Next 16.0.7:s lista ordagrant. Med Googlebots user agent står title, canonical och robots i head på:
  - /artiklar
  - /artiklar?page=2 (index, egen canonical och "sida 2" i title)
  - /skapa-brev/start (noindex)
  - /artiklar?tag=matrigma (noindex, follow)
  - /verktyg/rekryteringstester/prova
- **Logotyp och Organization.** /icon.png ger 200, /logo.png används ingenstans, och /, /om-oss och artiklarna har samma Organization med samma url och logotyp.
- **Städningen.**
  - /api och /test-mascot-notifications ger 404.
  - /press har egen title och canonical.
  - /login och /register?borja=jobb har noindex och egen title, och /register har canonical utan frågesträng.
  - /app-start har noindex.
  - `og:url` saknas på /kontakt, och fb:app_id finns ingenstans.
- **robots.txt** har ingen disallow och listar båda sajtkartorna.
- **Den tillfälliga sajtkartan** har 147 adresser. Alla ger 301 eller 308 direkt till en sida med 200, utan kedjor. Alla sex omtagskällor finns med. Sajtkartan har /press, /hjalpcenter, /integrationer och shl-test, och inga 301-källor.
- **Startsidans title** har 59 tecken.
- **Product** har UnitPriceSpecification med referenceQuantity.

## Avläsning

Plan 7 gäller: 2 feb för indexering och för om matrigma-test har tagit "adaptive matrigma" och "matrigma test facit", plus hoppankarna i I4. Därefter riktning 16 feb och den avgörande avläsningen efter nästa kärnuppdatering.

## Omkontroll (2026-12-28, efter rättelserna)

Kontrollerat mot localhost:3100 med Googlebots user agent, bygget kl. 23.48, och mot koden.

| Punkt | Utfall |
|---|---|
| B1 FAQ-rubriker | **Rättad.** En H2 per sida med stabilt id: vanliga-fragor-om-matrigma, -alva-labs-logiktest, -aon-testet, -cubiks-och-logiks, -shl-test och på map `vanliga-fragor`. Frågorna står direkt under rubriken. "Vanliga Frågor (FAQ)" finns inte i texten. FAQPage stämmer med sidan: 4, 3, 4, 3, 3 och 6 frågor. |
| B2 undefined på alva | **Rättad.** alva-x1 har sjuhörning i omtag-exempel.json. Ordet "undefined" står inte i den synliga texten på någon av de sex sidorna. |
| B3 OPQ-länken på shl-test | **Inte rättad.** content/artiklar/shl-test.mdx:175 är oförändrad, senast ändrad 23.24. Den renderade sidan visar fortfarande `[SHL: Occupational Personality Questionnaire, Assessment Fact Sheet (2022).pdf)](https://…Sheet%20(1).` som rå text. Åtgärd: ersätt med `[SHL: Occupational Personality Questionnaire, Assessment Fact Sheet (2022)](https://service.shl.com/docs/OPQ%20Product%20Fact%20Sheet%20%281%29.pdf).*` |
| B4 ankaret på matrigma | **Rättad.** H2 "Matrigma test i siffror" har `#vad-ar-matrigma-och-vad-mater-testet`. |
| B5 D3-metodraden | **Rättad.** "Normurval" står i D3-meningen: matrigma-test.mdx:258 och alva-labs-logiktest.mdx:128. |
| B6 SEO-diffen | **Rättad.** omtag-v3-diff.md har 165 sidor och Fel 0, och undantagsfilen scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json finns. Alla sex sidor och båda kontrollsidorna är med. Kontrollsidorna visar bara bytta länkadresser och de tekniska schemaändringarna. Alva-personlighetstestet visar dessutom att priset före H2 är borta. Anmärkning: diffen kördes kl. 23.44, före det sista bygget, och den fångar inte B3. |
| B7 tekniska listan | **Rättad.** Taggmolnet har 10 taggar. Alla sex sidor har `og:site_name`, `og:locale` sv_SE och `article:modified_time`. articleSection är "Rekryteringstester" och wordCount är borta. Insikterna använder `REDAKTIONEN.namn`. |

**Nya fel efter rättelserna:**
- Inga hittade på de sex sidorna.
- Title och description har samma antal tecken som förut.
- H2- och H3-ordningen och id:na är oförändrade, utom B4.
- Svepet sökte efter "undefined", tankstreck och rå markdown, och hittade inget utöver B3.

**Slutsats efter omkontroll:** inte godkänd för push förrän B3 är rättad. B3 är en enradsrättning. Kontrollera sedan /artiklar/shl-test en gång. Därefter är sidan godkänd från min sida.
