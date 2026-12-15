# SEO-genomgång: rekryteringstester och personlighet, 2026-12-15

Uppdrag från ägaren: gå igenom alla sidor om rekryteringstester, inklusive funktioner och priser, och se om innehåll behöver rättas med hänsyn till Keyword Planner och om internlänkar behövs. Inget ändras bara för sakens skull.

Gjord av SEO-strategen (Opus 5.5) i arbetskopian `cvbrev-seo-genomgang`, gren `seo/rekryteringstester-genomgang`, från origin/main add9c6b3.

## Underlag

- **Search Console**, 90 dagar 2026-09-15 till 2026-12-13, per sida och per fråga (hämtad 2026-12-15, 12 238 rader sida och fråga).
- **Keyword Planner** 2026-12-15 (`docs/design/personlighet-resultat-2026-12-15/keyword-stats-2026-12-15.tsv` och `-b.tsv`). Varianter med samma volym är samma grupp hos Google och räknas en gång: "personlighet färg" och "färg personlighet" är en grupp på 880, inte 1 760.
- Logikorden ur `docs/seo-avstamning-2026-12-14.md` och `docs/plan-serp-karnord-2026-12.md` (Semrush och GSC 14 dec).
- Produktens läge: `docs/plan-personlighet-resultat-2026-12.md` (P1 till P6 klara 15 dec), `beslut-premium-personlighet-2026-12-15.md`, artikelplanen `docs/plan-artiklar-personlighet-2026-12.md`, koden på grenen.

### Sökorden som styr bedömningen

| Grupp (Keyword Planner, sökningar i månaden) | Vem ska ta ordet | Läget i GSC, 90 dagar |
|---|---|---|
| personlighetstest 3 600, personlighetstest gratis 320, gratis personlighetstest 170 | /verktyg/personlighetstest | 2 visningar på huvudordet (pos 17), 14 på "personlighetstest gratis" (pos 23) |
| personlighet färg 880, personlighetstest färg 720, personlighetstyper färg 260, färg personlighetstest 210 | /artiklar/personlighet-farg | 0 visningar, sidan ny 15 dec |
| röd 480, grön 480, blå 480, gul 390 personlighet | färgsidorna | 0 visningar, nya 15 dec |
| personlighetstest rekrytering 210, personlighetstest jobb 110, personlighetstest rekrytering exempel 30 | /artiklar/personlighetstest-jobb-guide | guiden pos 47 (226 visn), exempel pos 23 (5 klick). Delas med rekryterarinsikten (pos 53), arbetspsykologiska-tester (exempel pos 25, 132 visn), logiska-tester, hubben och verktyget |
| alva labs personlighetstest 140, alva personlighetstest 70 | /artiklar/alva-labs-personlighetstest (ny 14 dec) | i dag visas alva-labs-logiktest, pos 7 till 10 |
| map personlighetstest 70 (+ map 50) | map-test-personlighetstest | pos 6, 14 klick på frågorna |
| aon personlighetstest 40 | aon-cut-e-test | pos 6,8 |
| rekryteringstester 70, rekryteringstest 30 | /verktyg/rekryteringstester | 652 visn pos 27, 175 visn pos 23. arbetspsykologiska-tester tar 135 visningar på pos 31 |

### Klick per sida, 90 dagar

alva-labs-logiktest 363, logiska-tester 330, matrigma-test 284, map-test-personlighetstest 156, logiktest-exempel-med-losningar 104, /verktyg/rekryteringstester 72, arbetspsykologiska-tester 69, matrislogik-test-guide 56, stanine-testresultat 55, aon-cut-e-test 53, i-prov 50, logiktest-tips 44, tester-hos-myndigheter 39, rotation-test-guide 38, talserier 28, personlighetstest-jobb-guide 27, ordforstaelse-test 25, deduktivt-induktivt-test 20, numeriskt-test-guide 17, verbalt-test-guide 11, /verktyg/personlighetstest 10, cubiks-logiks-test 8, vad-ar-en-jobbcoach 2, /priser 1, jobbcoach-online 1, verifierade-testresultat-vs-cv 0, din-digitala-jobbcoach 0, /funktioner 0, /for-rekryterare/insikter/personlighet-i-urval 0. alva-labs-personlighetstest, logiskt-test-figurer och de fem färgsidorna är för nya för att ha data.

## Fönster som gäller just nu

- **Logikklustret rörs inte** i vecka 51 (plan-serp-karnord, fas 0), och logiska-tester läses av 18 till 22 dec.
- **Matrigma- och Alva-sidorna** ingår inte i svep (feedback_testsidor_bara_tillagg).
- **/verktyg/personlighetstest** fick P5-ändringarna 15 dec. Inget mer i samma fönster; backningsregeln läses 29 dec (artikelplanen P8).
- **map-test-personlighetstest**: snabbtestet byttes i P2, inga fler ändringar i samma fönster (artikelplanen).
- **alva-labs-personlighetstest**: rörs inte före första avläsningen 2027-01-11.
- **Artikelplanens omgångar** för tillägg på befintliga personlighetssidor: guiden cirka 5 jan, rekryterarinsikten 12 jan, verktyget 19 jan, arbetspsykologiska-tester 26 jan, en sida per omgång.

## Åtgärdslista per sida

Ordning: först det som ändrats i den här genomgången, sedan förslag som läggs in i befintliga omgångar, sist sidorna utan åtgärd.

### Ändrat nu

| Sida | Åtgärd | Skäl | Risk |
|---|---|---|---|
| /verktyg/rekryteringstester, personlighetsrutan | Snabbtestets tid "två minuter" blir "ungefär tre minuter" på två ställen, ur `PERSONLIGHET_PROV_MINUTER` | **Fel information.** Uppmätt median 2,5 minuter, kvartiler 2,0 och 3,4; beslut-premium 5.1 bytte samma tal på personlighetstestets sida men hubben missades | Låg. Ingen rubrik, title, meta eller schema rörd |
| samma | Stegnamnen Provet, Hela testet och Fördjupade testet blir Snabbtest, Personlighetstest och Fördjupat | **Fel information för den som klickar vidare.** Appen och personlighetstestets trappa använder de nya namnen sedan 15 dec (beslut-premium 5.3). Etiketter, inga rubriker | Låg |
| samma | Fördjupat: "30 delfaktorer. Din arbetsstil och frågorna rekryteraren får som intervjuguide, att öva på" blir "Alla frågor din profil väcker, var den är en styrka i 21 yrkesområden och en detaljerad rapport om dig" (talet ur `ANTAL_YRKESOMRADEN`) | **Fel information.** Vi vet inte vad som står i rekryterarens intervjuguide och övningen finns inte längre (beslut-premium 5.4). Ersatt med Premiums löften 1, 2 och 5 | Låg |
| samma | Tillägg i Personlighetstest-steget: "Dessutom din färg och ditt djur", länkad till /artiklar/personlighet-farg | **Läsarnytta och länk.** Gratiskontot visar färg och djur sedan 15 dec och steget nämnde det inte. Färgklustret (cirka 3 000 sökningar i månaden enligt beslut-premium, 880 + 720 + 260 + 210 i grupperna ovan) har i dag inga länkar in från resten av sajten, bara från sina egna fem sidor. Ankaret följer artikelplanens regel (ord med färg pekar på hubben) | Låg. Hubben har en titel bytt 15 dec och läses av ihop med provet; en länk i personlighetsrutan påverkar inte logikorden |
| /priser, kortet "Efter personlighetstestet" | Exempelfrågan "När kostade strukturen dig flexibilitet?" byts mot första frågan för tydligt strukturerad ur frågebanken (`FRAGOR.drag.conscientiousness.mer[0]`, "Berätta om en gång du släppte planen för att nå målet."), och "med förslag på hur du svarar" blir "varför de kommer och vad rekryteraren lyssnar efter" | **Fel information.** Den gamla frågan var en omskriven rekryterarrad, inte en fråga produkten ställer. Resultatet ger varför och vad rekryteraren lyssnar efter, inte svarsförslag. Frågan läses nu ur samma data som resultatet | Låg. 1 klick på 90 dagar |
| /priser, steget Personlighetstestet | "Profilen, kravprofilerna och frågorna rekryteraren lär ställa. Det fördjupade testet ger 30 delfaktorer och din arbetsstil." blir gratisdelen (färg och djur, tre frågor, sex yrkesområden) och Premiums löften (alla frågor, styrka i 21 yrkesområden, det som skiljer dig från andra med samma resultat, en detaljerad rapport) | **Fel och ofullständig information.** Beslut-premium avsnitt 2: funktionsnamn står aldrig som löfte. Säljytan sa inget om det som gör Premium värt pengarna | Låg |
| /priser, jämförelsetabellen (priser-data.ts) | Raden Personlighetstestet: underraden blir "profilen, färg och djur, yrkesområdena och frågorna din profil väcker"; gratis "50 påståenden, sex yrkesområden och tre frågor"; Premium "120 påståenden, alla frågor din profil väcker, alla yrkesområden och rapporten" | Samma som ovan. Inga priser rörda (`PLANS`, `paketMedPris` orörda) | Låg. Tabellen läses av copytesterna; inga förbjudna ord (dygn, obegränsat, Nivåkoll, mittpunkt) |
| /funktioner, testernas Premiumrad | Tillägg: "det fördjupade personlighetstestet, med alla frågor din profil väcker och en detaljerad rapport om dig" | **Läsarnytta.** Sidan nämnde bara testets namn. 0 klick, pos 60: inget att förlora | Låg |
| personlighetstest-jobb-guide | **Gjort 2026-12-15, ägarens beslut.** Fyra länkar med ankartexten "öva på ett personlighetstest gratis" (snabbsvaret och avsnittet om vanliga test), "gratis personlighetstest du kan öva på" och "gör ett personlighetstest gratis" pekar på /verktyg/personlighetstest i stället för /verktyg/rekryteringstester. Texten orörd | **Felriktade länkar.** Ankarregeln säger att "personlighetstest" och "gratis personlighetstest" bara pekar på verktyget. Verktyget har 2 visningar på huvudordet (3 600) och 14 på "personlighetstest gratis" (320); ankarna skickade ordet till fel sida, och läsaren landade på en hubb där personlighetstestet är avsnitt 6 | Låg. 27 klick. Backningsregeln från 2026-12-15. Inbäddade snabbtestets mätning per source_slug påverkas inte |
| personlighetstest-jobb-guide | **Gjort 2026-12-15, ägarens beslut.** Orden "Alvas personlighetstest" i meningen om Alva och MAP (avsnittet med råd) blir en länk till /artiklar/alva-labs-personlighetstest. Ingen ny text | "alva labs personlighetstest" 140 och "alva personlighetstest" 70 visas i dag på logiktestets sida. Guiden länkade till MAP tre gånger men aldrig till Alvas personlighetssida | Låg |
| /verktyg/personlighetstest | **Gjort 2026-12-15, ägarens beslut (T7 tidigarelagd från omgång 3).** Länken "Läs mer om färgerna och vad de betyder" till /artiklar/personlighet-farg efter FAQ-svaret "Vad är min färg och mitt djur?" (FAQ-komponentens `lank`). Svaret och FAQPage-schemat orörda | "personlighetstest färg" (720) är andra förslaget i autocomplete för huvudordet (artikelplanen 1b.1), och färgklustret saknade länkar in | Låg. Backningsregeln från 2026-12-15, ihop med P5 samma dag |

Inget av ovan rör H1, title, meta description, H2 eller H3, FAQ-frågor eller -svar eller JSON-LD. SEO-diffen ska därför bara visa nya innehållslänkar (hubben och verktyget till /artiklar/personlighet-farg, guiden till verktyget och Alvas personlighetssida), att guidens länk till /verktyg/rekryteringstester finns kvar på andra ställen, och ordantal inom några ord.

### Förslag som läggs in i befintliga omgångar (inte gjort nu)

| Sida | Förslag | Skäl | När |
|---|---|---|---|
| /verktyg/personlighetstest | T7b (FAQ om Big Five på svenska) enligt artikelplanen. Därtill: FAQ-svaret "Vad ingår om jag betalar?" nämner bara "120 påståenden och 30 delfaktorer"; en mening läggs till med Premiums löften, svaret i övrigt orört | FAQ-svaret är inte fel men säger inget om det man betalar för | Omgång 3 (19 jan) |
| arbetspsykologiska-tester | En ny mening efter "Alva Labs personlighetstest anpassar till och med nästa påstående" (rad 280) med länk till /artiklar/alva-labs-personlighetstest | Samma Alva-ord som ovan. Sidan har 69 klick, så bara tillägg | Omgång 4 (26 jan), ihop med T8 |
| alva-labs-logiktest | Ingen ändring. Den länkar redan till Alvas personlighetssida | Google bör flytta Alva-personlighetsorden till rätt sida när den indexerats. Avläses 11 jan | Avläsningen 2027-01-11 |

### Ingen åtgärd

| Sida | Varför |
|---|---|
| /verktyg/personlighetstest (utöver T7 ovan) | P5 gjorde de beslutade rättelserna 15 dec och `publik-sida-krockar.test.tsx` låser dem. Kvarvarande "Passar kravprofilen" i mätarna och "sex kravprofiler" är beslutade att stå kvar (beslut-premium 5.3, löptext ersätts inte för konsekvensens skull) |
| /verktyg/rekryteringstester, kravprofilplattan och frågeplattan | Plattan räknas fortfarande med `smakprov-tolkning` (chippet "Passar profilen") och inte med yrkesområdesmotorn. Samma val som personlighetstestets sida efter P5, och märkt "exempel". Att byta motor är kod som ska renderas och granskas; tas med när hubben blir testsidan i januari |
| /verktyg/rekryteringstester, FAQ | Alla svar stämmer med produkten, också "det fördjupade personlighetstestet med 120 påståenden; grundtestet är gratis" |
| /verktyg/rekryteringstester/prova | noindex, inget personlighetsinnehåll |
| /personlighet/exempelrapport | noindex, ny 15 dec |
| map-test-personlighetstest (156 klick) | "bryter ner dem i facetter" är ett ord, inte fel: de 30 delarna finns. Fönster efter P2 |
| alva-labs-logiktest, matrigma-test | Undantagna från svep. Inga fel om produkten |
| logiska-tester | Mitt i avläsningen 18 till 22 dec. Inga fel om produkten |
| logiktest-exempel-med-losningar, logiktest-tips, matrislogik-test-guide, numeriskt-test-guide, verbalt-test-guide, talserier, ordforstaelse-test, rotation-test-guide, deduktivt-induktivt-test, cubiks-logiks-test, i-prov, stanine-testresultat, tester-hos-myndigheter, verifierade-testresultat-vs-cv, logiskt-test-figurer, aon-cut-e-test | Logikklustret rörs inte i vecka 51. Påståendena om produkten kontrollerade mot `testConfig.ts` och gratisnivån: fem uppgifter utan konto, ett grundnivåtest om dagen, 15 uppgifter per nivå i talserier och spatial, 20 ord på 8 minuter i ordförråd, 12 uppgifter på 15 minuter i deduktivt, övningsproven i Premium. Allt stämmer |
| arbetspsykologiska-tester | Inga fel. Delar "rekryteringstester" med hubben (135 visn pos 31 mot hubbens 652 pos 27) men länkar redan till hubben med ankaret "rekryteringstester"; tilläggen ovan väntar till omgång 4 |
| personlighetstest-jobb-guide | Inga fel om produkten ("grundtestet med 50 påståenden är gratis med konto, det fördjupade med 120 ingår i Premium" stämmer). Länkarna rättade ovan |
| alva-labs-personlighetstest | Ny 14 dec, inga fel |
| personlighet-farg, rod-, gul-, gron-, bla-personlighet | Skrivna 15 dec mot den nya produkten. Tre minuter, färg med gratiskonto, sex och 21 yrkesområden stämmer. Alla fem länkar till varandra och till verktyget. Det som saknas är länkar in från resten av sajten; första läggs på hubben ovan, nästa är T3 och T7 |
| /for-rekryterare/insikter/personlighet-i-urval | 0 klick. T6 (länken till guiden) är redan gjord. T5 i omgång 2 |
| vad-ar-en-jobbcoach, din-digitala-jobbcoach, jobbcoach-online | Räknar upp "det fördjupade personlighetstestet" i Premium och "grundversionen" gratis, vilket stämmer. Att lägga till Premiums löften där vore att uppdatera för sakens skull: sidorna har 0 till 2 klick och handlar om jobbcoachning |
| personliga-egenskaper-intervju, styrkor-svagheter-intervju | Kontrollerade för länkar. Länkar redan till verktyget; "öva på samma personlighets- och kognitiva tester" pekar rätt på hubben |

## Utanför uppdraget, för samordnaren

- **Inloggat:** `src/app/dashboard/intervju/infor-intervjun-copy.ts` rad 134 säger "Femtio påståenden, tio minuter". `TESTTAL.personlighetGrund.minuter` är 6. Raderna 82 och 186 säger "Smakprovet" om det som nu heter Snabbtest.
- **Arbetsytan:** rotmappens `node_modules` var tom (0 filer, ändrad 21:01:29 den 15 dec), så tsc, vitest och servern kunde inte köras i den här arbetskopian. Se verifieringen nedan.

## Verifiering (2026-12-15, efter att rotmappens node_modules återställts)

- **tsc** `--noEmit -p .`: 0 fel.
- **vitest**: pricing, reklam-copy, plans, hubbens och prissidans tester, `components/publikt/__tests__` (bland annat `publik-sida-krockar`): 25 filer, 276 tester gröna. Testerna som läser artiklarna (artikelprov-kontrakt, artiklar-2026-11, artikel-kluster, cta-kluster, seo-testerna) och funktioner: 9 filer, 409 tester gröna.
- **Bygge**: `next build --webpack` grönt (första försöket slog i heapgränsen, andra med `NODE_OPTIONS=--max-old-space-size=6144`).
- **SEO-diff** mot live för /verktyg/rekryteringstester, /verktyg/personlighetstest, /priser, /funktioner och /artiklar/personlighetstest-jobb-guide: **Fel 0** (`docs/qa/seo-diff/genomgang-tester-2026-12-15-diff.md`). Nya innehållslänkar: /artiklar/personlighet-farg på hubben och verktyget, /artiklar/alva-labs-personlighetstest på guiden. Inga länkar borta, inga rubriker, FAQ-frågor, title, meta eller JSON-LD ändrade. Ordantal +0 till +2,7 %.
- **Rendering**: produktionsservern lokalt, Pixel 7-bredd (412 px) och 1440 × 900, skärmdumpar av hubbens personlighetsruta, verktygets FAQ med färglänken, /priser (steget, kortet, jämförelseraden), /funktioner och guidens två ställen. Texten radbryts rent, länkarna syns på mörk och ljus botten, inget klipps. Server stängd, .next och .env.local borttagna.
- Inga tankstreck och inga pipe-tabeller i innehållet.
