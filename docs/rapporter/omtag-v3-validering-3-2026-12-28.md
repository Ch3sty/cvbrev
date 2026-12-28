# Omtaget v3: validering 3 av 3 före push (2026-12-28)

Validerare 3. Område: logiska-tester, /verktyg/rekryteringstester, /verktyg/personlighetstest, i-prov, arbetspsykologiska-tester, personlighetstest-jobb-guide, alva-labs-personlighetstest, tester-hos-myndigheter, samt klustrets struktur (301:or, interna länkar, ankarregeln, kontrollsidor, hela diffen).

Underlag: arbetskopian C:\Users\chris\cvbrev-omtag (gren feat/omtag-tester-v3, HEAD = origin/main 56d419d5, ej committad), den byggda sajten på localhost:3100 (renderad HTML, sajtkartor, statuskoder), skisserna a1 till a7 och b6, planen v3, datablocksfilen, faktakontrollerna, copy-förslagen, teknisk-seo-gemensam avsnitt 2 och 4, omtag-v3-diff.txt, och en egen Search Console-fråga på hopplänkar (1 sep till 26 dec 2026). Jämförelsen av title, description, H1, H2/H3 och ankartexter gjordes maskinellt mellan skissens HTML och den renderade sidan.

## Slutsats

**Godkänd för push: nej.** Fem blockerande fel. Alla är små att rätta. Strukturen i klustret (301:or, länkar, ankarregeln, kontrollsidorna) håller.

## Blockerande fel

1. **logiska-tester saknar länken till shl-test.** `content/artiklar/logiska-tester.mdx` rad 91 och 94. Skiss a2 rad 125 och 138 länkar "SHL-test" två gånger, eftersom shl-test går live i samma deploy. Copywriter 1 lät bli med hänvisning till försteget, men allt går nu i ett släpp och shl-test finns i bygget.
   Åtgärd: rad 91 `<td><a href="/artiklar/shl-test">SHL-test</a> (Verify)</td>`. Rad 94 `<td>Se <a href="/artiklar/shl-test">SHL-test</a></td>`, som i skissen. "Se SHL:s faktablad" utgår.

2. **i-prov: fel om stanineskalan.** `content/artiklar/i-prov.mdx` rad 273 säger att kravet 6 betyder att man ligger "bland den översta dryga fjärdedelen". Steg 6 till 9 är 17 + 12 + 7 + 4 = 40 procent av normgruppen. Den översta dryga fjärdedelen är steg 7 till 9 (23 procent). Övriga andelar i stycket stämmer med skalans definition, och det är rimligt att kalla dem allmän statistik, eftersom de beskriver skalan och inte Plikt- och prövningsverkets normer.
   Åtgärd: byt till "Kravet 6 för officersprogrammet betyder att du behöver ligga bland de översta 40 procenten."

3. **i-prov: deltestnamnen tillskrivs manualen med fel ord.** Svar först (rad 22) och faktatabellen (rad 45) säger att Försvarshögskolans manual, enligt taktisk.se, räknar upp "synonymer, pappersvikning, talserier, …". Taktisk.se (hämtad 28 dec) skriver "sifferserier", och sidan säger det själv på rad 189 ("Manualen kallar deltestet sifferserier"). Sidan motsäger alltså sig själv i det påstående som ska bära källan. I övrigt håller attribueringen: namnen och ordningen står som andrahandskälla med namngiven primärkälla, och Plikt- och prövningsverket anges för de sex kategorierna. Det räcker, eftersom myndigheten inte publicerar namnen.
   Åtgärd: på rad 22 och 45 står "sifferserier" i den lista som tillskrivs manualen. H3 "3. Talserier" och rad 189 får stå kvar som de är.

4. **SEO-diffen är inte klar.** `docs/qa/seo-diff/omtag-v3-diff.txt` visar **Fel: 39** utan någon undantagsfil för omtaget i `scripts/seo-baslinje/`. Körningen omfattar också bara standardurvalet på 48 sidor. i-prov, matrigma-test, shl-test, arbetspsykologiska-tester, tester-hos-myndigheter, alva-sidorna, stanine-testresultat och de flesta typsidor saknas, men plan 3.1 kräver körning mot alla artiklar. Kravet före push är Fel 0 utan odokumenterade undantag.
   Åtgärd:
   - Kör `scripts/seo-diff-artiklar.ts` mot alla artiklar och verktygssidorna.
   - Skriv `scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json` med de planerade ändringarna per sida (title, H1, rubrikträd, FAQ, länkar, ordantal och BreadcrumbList), med hänvisning till plan v3.
   - Kör om tills Fel är 0.
   - Raden om cv-exempel-yrken (artikelbilden) är en artefakt, eftersom adressen är en 308 sedan 15 dec. Den dokumenteras som undantag och rättas inte.

5. **Två FAQ-rubriker efter varandra på omtagets sidor.** Den renderade sidan har H2 "Vanliga frågor" (ur MDX, tom) direkt följd av H2 "Vanliga Frågor (FAQ)" (ur `src/components/mdx/FAQContainer.tsx` rad 16). Skisserna har en rubrik, så rubrikträdet avviker från skissen. Mätt på logiska-tester, i-prov, arbetspsykologiska-tester och personlighetstest-jobb-guide, och troligen likadant på övriga omtagssidor med samma mönster.
   Åtgärd: FAQContainer får ett valfritt attribut `utanRubrik`. Omtagets sidor sätter det, eller så sätts det automatiskt när `mall` är omtag. Standardläget lämnas orört, så att kontrollsidorna renderas exakt som förut. Rör inte rubriktexten globalt, eftersom den står på kontrollsidorna.

## Icke-blockerande fel och anmärkningar

**Låsta rader och skisserna**
- Title, description och H1 stämmer ordagrant på alla åtta sidor. H2- och H3-ordningen stämmer på alla sidor, utom FAQ-dubbletten (punkt 5) och avsnittet efter FAQ (nedan).
- På i-prov, arbetspsykologiska-tester och personlighetstest-jobb-guide står skissens H3 för uppmaning 2 efter FAQ, och därmed under FAQ-rubriken. "Källor" är en kursiv rad och ingen H3. Copywriter 1 och 3 har dokumenterat det: granskningstestet kräver formen för källraden. Ingen SEO-agent har ännu godkänt det. Det bör godkännas uttryckligen.
- logiska-tester saknar skissens H3 "Träna i samma format som ditt test" med Träningspaketet. Uppmaning 2 är i stället mallens Premium-slutkort (149 kr). Det ryms i plan 3.2 ("Premium eller Träningspaketet"), men det avviker från a2.
- logiska-tester: typlänkarna står i löptext med liten begynnelsebokstav ("matrislogik", …), medan skissen har knappar med stor bokstav. Orden, målen och ankarregeln är desamma.
- arbetspsykologiska-tester: skiss a4 säger "inget pris" i slutrutan, men mallens slutkort med 149 kr står efter den. Det blir två uppmaningar, vilket är inom regeln, men en av dem har pris mot skissens besked. SEO och saas-lead behöver ta beslutet, som copywriter 3 bad om.

**Fakta**
- logiska-tester, löptexten och FAQ: "Assessio kallar Matrigma ett problemlösningstest". C:s faktakontroll (rad 33) fann att namnet inte är belagt. Belagt är att Assessio beskriver testet som ett mått på problemlösningsförmåga. Föreslagen rättelse: "Assessio beskriver Matrigma som ett test av problemlösningsförmåga". Ändra samma rad i frontmatter-FAQ:n.
- Hubbens tabell "Testföretagen": Aon-raden heter "scales (tidigare cut-e)". C:s faktakontroll fann att "scales lst" inte finns i Aons material för kandidater. Kontrollera att namnet "scales" är belagt, annars står "Aon (tidigare cut-e)".
- arbetspsykologiska-tester: Arbetsförmedlingen-raden är rättad (rad 210: återanvändning inom sex månader, Publikt 2022 om fyra sökande). "Inte utan ditt samtycke" finns inte kvar. Godkänt.
- i-prov: D7 står med 54 prov, 3,28 av 6, 10 nov till 26 dec, n i prov och metodrad. Godkänt.

**Siffror (mätt mot datablockfilen)**
- D1 på logiska-tester och i hubben: 1 136 prov, fördelningen 42/48/172/231/355/288 (summa 1 136), 25,4 % och snittet 3,47 är omräknade och stämmer. Metodraden har prov och inte personer.
- D9 i hubben: 89 planer, 43/19/7/3/2/2/6/7 (summa 89). Perioden och metodraden stämmer, och publiceringen följer den nya gränsen 80.
- Hubbens rader för D6, D7, D8 och D8b stämmer med datablocken.

**Hopplänkar (plan 4.2, mätt i Search Console 1 sep till 26 dec)**
- logiska-tester tappar hopplänkar med visningar: #vad-ar-ett-logiskt-test (2 405), #darfor-anvander-arbetsgivare-logiska-tester (1 839), #testleverantorerna-du-moter-i-sverige (1 061), #sa-tolkas-ditt-resultat (979), #sa-forbereder-du-dig-infor-ett-logiskt-test (425) och #kan-man-ova-sig-till-ett-battre-resultat (349). Regeln i 4.2 är uppfylld enligt bokstaven, eftersom målrubrikerna redan har id eller är H3. Två id:n går ändå att rädda utan konflikt: H3 "Vad forskningen säger om övning" kan få `[#kan-man-ova-sig-till-ett-battre-resultat]` och H3 "Frågor du kan ställa om resultatet" kan få `[#sa-tolkas-ditt-resultat]`.
- personlighetstest-jobb-guide: H2 "Hur ska man svara på ett personlighetstest?" kan få `varfor-du-ska-svara-arligt` (22 visningar).
- i-prov behåller alla id:n med visningar.
- Kontrollen i 4.2, att lista ankarna före bygget och jämföra efter, finns inte dokumenterad. Den här listan ersätter den för mina sidor.

**Ordspann i löptext (räknat utan tabeller, uppgifter, lösningar, FAQ och källor)**
- logiska-tester ligger på cirka 1 790 ord, mot spannet 1 800 till 2 500. Det är på gränsen, och utfallet beror på hur man räknar.
- i-prov cirka 2 620 (2 500 till 3 000), arbetspsykologiska-tester 1 507 (1 500 till 2 000) och personlighetstest-jobb-guide 1 208 (1 200 till 1 500), alltså inom spannen. Två av dem ligger precis på golvet.
- tester-hos-myndigheter är cirka 240 ord kortare med samma räknesätt som förut. Det stämmer med skissen.

**Sökordstäckning**
- Huvudorden står i title, H1 eller H2 på alla sidor.
- Ord som saknas ordagrant är engelska formuleringar, felstavningar ("logik test") eller böjningar och nära varianter ("mönstring test online" täcks av "test online inför mönstringen"). Copywriterns skäl håller.
- Hubben saknar "koncentrationstest" (50), och skälet håller: vi har inget sådant prov.

**Länkar och kontrollsidor**
- stanine-testresultat och tester-hos-myndigheter länkar till logiska-tester#infor-provet med texten om vad forskningen säger om övning. Forskningen står under #vad-forskningen-sager-om-ovning. Det går inom regeln, men målet blir bättre om id:t i föregående punkt sätts. På stanine får bara adressen ändras.
- tester-hos-myndigheter har inte längre någon länk till arbetspsykologiska-tester (svar först och länklistan är strukna enligt a7). Det är godtagbart, men det är en intern länk mindre till en omskriven sida.
- alva-labs-personlighetstest (halv kontroll): utöver ramen och länkadressen är frontmatter-fältet `author` ändrat från "Teamet" till "Redaktionen". Fältet används inte i den renderade sidan, och det hör till teknisk punkt 10, så det är ofarligt. Men det är formellt mer än "bara ramen".

**Teknik (utanför mitt område, noterat i genomgången av diffen)**
- Teknisk punkt 10 är bara delvis gjord: H4 i tre artiklar, articleSection och wordCount, FAQ-rubriken, "Teamet" i insikterna och städningen av `author` återstår. Punkt 8 (sju kontextlänkar) gäller för januari.
- Med snedstreck i slutet ger källorna 308 till adressen utan snedstreck, och därefter 301. Det är Nexts standard för alla adresser och inget att åtgärda.
- `sitemap-omdirigeringar.xml` innehåller de sex källorna med avsikt (teknisk punkt 6). Huvudsajtkartan har dem inte.

## Det som är kontrollerat och godkänt

- **De sex 301:orna:** alla ger 301 direkt till slutadressen (localhost:3100). De sex MDX-filerna är borttagna. Ingen av dem finns i sitemap.xml, i arkivet eller i filtervyerna. Ingen omdirigering i next.config.ts eller redirects-svep-* har dem som mål, och det gäller YouTube-kortlänkarna också. `faktagranskade.ts` är rensad.
- **Interna länkar:** inga länkar till källorna i content/ eller src/, utöver själva omdirigeringsfilen. Alla 14 filer i 4.1 och hubbens `INFOR_TESTET` (slug logiska-tester, ny korttext) är bytta.
- **Ankarregeln 3.4:** maskinell genomgång av alla MDX-länkar och de renderade verktygssidorna. Inget huvudord som exakt ankare pekar på någon annan än ägaren.
- **Kontrollsidorna:**
  - `git diff origin/main` visar för stanine-testresultat bara tre radbyten, alla i länkadresser. Text, ankartext och `updated` är orörda.
  - Intervjuartiklarna, krav-for-att-bli-polis, färgsidorna, /cv-exempel och /personligt-brev-exempel finns inte i diffen.
  - Mallens ändringar i [slug]/page.tsx gäller bara när `mall` är omtag. Rubrikernas id:n räknas fram på samma sätt som förut, och SEO-diffen visar inga fel på intervjukontrollerna.
- **/verktyg/personlighetstest:** diffen består bara av tillagda rader: två H3, ett stycke om NEO-PI och HEXACO och två FAQ-frågor, plus title och H1 enligt ägarbeslut 4. Avsnittet "Det här sparas, och det här ser ingen annan", sparandetexterna och provet är orörda.
- **Inget pris och ingen Premium-rad före första H2** på någon av de åtta sidorna (renderat). Högst två uppmaningar per sida.
- **Inga talstreck och inga platshållare** i renderad text på de åtta sidorna.
- **Hela diffen mot origin/main:**
  - Varje ändrad fil går att föra tillbaka på plan v3 eller på teknisk-seo-gemensam punkt 1, 2, 4, 5, 6, 7, 9 och 10.
  - Ändringarna i talserie- och ordförrådsbankerna hör till testansvarigs krav att exempel med facit inte får finnas i en rättad bank.
  - D18 är prov_utfall-migreringen och server-koden.
  - Ingen sida utanför planen är ändrad.
- htmlLimitedBots fungerar lokalt. Med Googlebots user agent står title och canonical före `</head>` på /artiklar.

## Omkontroll (2026-12-28, efter rättelserna)

Varje punkt är kontrollerad mot koden i arbetskopian och mot den ombyggda sajten på localhost:3100.

1. **shl-test-länkarna på logiska-tester: rättat.**
   - Rad 91 och 94 länkar till /artiklar/shl-test, och den renderade sidan har två länkar dit.
   - Påståendet om problemlösningstest i löptexten och FAQ:n lyder nu "Assessio beskriver Matrigma som ett test av problemlösningsförmåga". Det är belagt.
   - De två hoppankarna kan-man-ova-sig-till-ett-battre-resultat och sa-tolkas-ditt-resultat finns i renderad HTML.
2. **Stanine på i-prov: rättat.** Rad 273 säger nu "bland de översta 40 procenten".
3. **Deltestnamnen på i-prov: rättat.** Svar först (rad 22) och faktatabellen (rad 45) räknar upp "sifferserier" i listan som tillskrivs manualen. Det stämmer med taktisk.se och med rad 189.
4. **SEO-diffen: rättat.**
   - Den slutliga körningen omfattar 165 sidor och ger Fel 0 (docs/qa/seo-diff/omtag-v3-diff.md, 23:50).
   - Jag har gått igenom undantagsfilen scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json, 86 rader i nio typer. Varje rad hänvisar till plan v3, skissen, teknisk-seo-gemensam eller ett ägarbeslut.
   - Det enda undantaget på kontrollsidorna är länkadresserna på stanine-testresultat enligt plan 4.1 och 4.3. Det gäller också länken på verifierade-testresultat-vs-cv, som renderas ur taggarna.
   - Cubiks inlänk från verifierade-testresultat-vs-cv finns kvar på den renderade sidan.
5. **FAQ-rubriken: rättat.**
   - Omtagets sidor har en enda FAQ-rubrik: logiska-tester, i-prov, arbetspsykologiska-tester, personlighetstest-jobb-guide, tester-hos-myndigheter, alva-labs-personlighetstest, matrigma-test, alva-labs-logiktest, aon-cut-e-test, cubiks-logiks-test, shl-test, map-test-personlighetstest och talserier.
   - Kontrollsidorna (krav-for-att-bli-polis, personlighet-farg, varfor-ska-vi-anstalla-dig-svar och stanine-testresultat) visar som förut "Vanliga Frågor (FAQ)". FAQContainer ändrar sitt standardläge bara på omtagets sidor.

**Svep efter nya fel**
- Inga länkar till de sex källorna i content/ eller src/, utöver själva omdirigeringsfilerna. Ingen av källorna finns i sitemap.xml, och adaptive-matrigma svarar fortfarande 301.
- Hubbens Aon-rad heter nu "Aon-testet (tidigare cut-e)", och "scales" står inte kvar.
- Ankarorden på logiska-tester och i-prov pekar fortfarande på sina ägare.
- De nya filerna i diffen hör alla till teknisk punkt 10: insikternas sida, artikelSchema, Arkiv.tsx och seo-diff-skriptet. Ingen kontrollsidas MDX är ändrad.

**Omkontrollens slutsats: godkänd för push.** De icke-blockerande punkterna ovan står kvar som rekommendationer och hindrar inte push.
