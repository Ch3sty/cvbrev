# Omtaget v3: validering 2 av 3 (2026-12-28)

Validerare 2. Område: matrislogik-test-guide, deduktivt-induktivt-test, rotation-test-guide, numeriskt-test-guide, verbalt-test-guide, talserier, ordforstaelse-test, logiskt-test-figurer och logiktest-exempel-med-losningar.

Underlag: arbetskopian C:\Users\chris\cvbrev-omtag (feat/omtag-tester-v3, ej committad) mot origin/main, renderad HTML från http://localhost:3100, plan v3, skisserna b1 till b8, sökordslistan, förslagsfilen, datablockfilen, faktakontrollerna, testansvarigs uppgiftsgranskning, komponentrapporten och SEO-diffen. Inga filer är ändrade utom den här rapporten.

Märkning: **mätt** (renderad HTML, MDX eller diff), **Google**, **etablerat**, **bedömning**.

## Slutsats

**Godkänd för push: nej.** Två blockerande fel. Innehållet på mina nio sidor håller i övrigt: låsta rader, data, uppgifter och testansvarigs rättelser stämmer (mätt). Felen gäller SEO-diffen och övningsarket.

---

## Blockerande fel

### B1. SEO-diffen har Fel 39, inga undantag och täcker inte sidorna
- **Fil:** docs/qa/seo-diff/omtag-v3-diff.txt, rad 1 till 6 ("Sidor: 48", "Fel: 39"). Mina sidor: rotation-test-guide rad 82 till 87 och numeriskt-test-guide rad 100 till 110 (FEL på h1, rubrikträd, FAQ-frågor, ordantal, länkar och BreadcrumbList).
- **Mätt:** det finns ingen undantagsfil för omtaget i scripts/seo-baslinje/ (sökning på "omtag" ger ingen träff). Diffen gäller bara 48 sidor. Sju av mina nio sidor (matrislogik, deduktivt, verbalt, talserier, ordförståelse, figurer, logiktest-exempel) finns inte med alls. Plan 3.1 kräver att diffen körs mot alla artiklar, och sajtens regel före push är Fel 0 utan odokumenterade undantag.
- **Åtgärd:**
  1. Kör scripts/seo-diff-artiklar.ts med origin/main som före-läge mot samtliga artiklar och verktygssidor.
  2. Skriv scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json med en rad per sida och felklass: title, description, h1, rubrikträd, FAQ-frågor, ordantal, interna länkar och BreadcrumbList. Varje rad ska hänvisa till plan v3 och skissen.
  3. Gå vidare först vid Fel 0. På logiktest-exempel-med-losningar ska borttaget FAQPage stå som eget undantag (se I8).

### B2. Övningsarket: uppgifterna går inte att svara på
- **Fil:** content/artiklar/logiktest-exempel-med-losningar.mdx, alla 20 uppgifter (till exempel rad 84 till 88 för uppgift 1).
- **Mätt:** alternativen renderas som en statisk lista (`- A. 21`), och svaret ligger bakom "Visa lösning". Plan 5.13 kräver "20 graderade uppgifter som går att svara på". Skissen b7 säger "Uppgifterna blir interaktiva med lösning bakom knapp" och ritar svarsknappar till alla 20. Ägarens regel är att en funktion som är ritad i en godkänd skiss byggs fullt ut.
- **Åtgärd:** bygg ett svarsval per uppgift. Ett klick på ett alternativ visar rätt eller fel, och lösningen ligger kvar i serverns HTML bakom "Visa lösning". Alternativet är att saas-lead eller ägaren uttryckligen skjuter upp funktionen, och att beslutet står i omtag-v3-copy-forslag-2026-12-28.md före push.

---

## Icke-blockerande fel och anmärkningar

| Nr | Sida | Fynd | Åtgärd |
|---|---|---|---|
| I1 | logiktest-exempel-med-losningar | Provrutan finns kvar, med ett nytt stycke före ("Vill du känna på tempot först?", MDX rad 72 till 74). Skissen b7 stryker provrutan ("Provet finns på logiska-tester och typsidorna", "Ingen uppmaning bland uppgifterna"). Avvikelsen är inte dokumenterad. | **Bedömning:** godtagbart. Provet matchar "öva gratis" och sidan har ändå högst två uppmaningar. Skriv in avvikelsen som godkänd i förslagsfilen, eller stryk raderna. |
| I2 | matrislogik, deduktivt, rotation, numeriskt, verbalt | "Granskad 15 november 2026" står på sidor som skrevs om och faktakontrollerades 28 dec. Copywriter 1:s sidor har `granskad: "2026-12-28"`, men mina har inte fältet. Skissen säger "Granskad [datum vid publicering]". | Lägg till `granskad: "2026-12-28"` i frontmatter på de fem sidorna. Bör göras före push, eftersom datumet är en förtroendesignal. |
| I3 | ordforstaelse-test | Särskrivning för att få in sökordet: "Det är ett kort ord test i ordkunskap". | Ändra till "ett kort ordtest i ordkunskap". **Bedömning:** Google behandlar ordtest och ord test som nära varianter, och särskrivningen syns för läsaren. |
| I4 | logiskt-test-figurer | Samma sak i svar först: "Samma sorts mönster test finns i många IQ-test". | Ändra till "mönstertest". |
| I5 | verbalt-test-guide | FAQ-svaret slutar med "Ordtest finns på ordförståelse test." Meningen är klumpig. | Till exempel: "Ordförrådet prövas i ett eget test, se ordförståelse test." Ankaret behålls. |
| I6 | rotation-test-guide | Löptexten är cirka 1 050 ord (mätt, utan uppgifter, lösningar och tabeller). Spannet är 1 200 till 1 600. | Ingen rankingeffekt av ordantalet i sig (Google). Notera avvikelsen. Fyll inte ut texten. |
| I7 | rotation-test-guide | Svar först och "Yrken som kräver spatial förmåga" anger I-provets tre spatiala deltest med namn, utan källa. B:s faktakontroll har deltestnamnen kvar som röda. i-prov anger "enligt Försvarshögskolans manual, som taktisk.se refererar". | Lägg till samma källangivelse i meningen i yrkesavsnittet, eller skriv "enligt …". |
| I8 | logiktest-exempel-med-losningar | FAQ och FAQPage är borttagna enligt skissen. Plan 3.1 säger att FAQPage behålls. | Godkänt, eftersom skissen är mer specifik. Google visar sedan 2023 FAQ-utdrag bara för välkända myndighets- och vårdsajter, så borttaget schema syns inte i SERP. Ska stå som undantag i B1. |
| I9 | talserier, ordforstaelse-test | "Omkring 70 minuter" står kvar, med taktisk.se som källa (FAQ på båda sidorna och löptext på ordförståelse rad 87). B:s faktakontroll strök uppgiften på i-prov. Påståendet har källa och är inte fel, men klustret säger emot sig självt. | Ta bort tidsangivelsen eller låt den stå med källan. Det är varsamma sidor, så det kräver ett beslut. |
| I10 | talserier, ordforstaelse-test | FAQ-svaren "Kan man öva gratis?" nämner Premium. Texten fanns redan och sidorna är varsamma. | Lämnas. Notera. |
| I11 | ordforstaelse-test | "Så övar du vidare" har en tredje uppmaning i löptext ("Se alla tester och nivåer … börja med grundnivån"). Den fanns redan och sidan är varsam. | Lämnas. Notera. |
| I12 | verbalt-test-guide | Description är 161 tecken. Standarden är 110 till 158, men skissen anger 161 och texten följer skissen ordagrant. | Godtas. Kan kortas i nästa omgång. |
| I13 | numeriskt, logiktest-exempel | Tre uppgifter om procentuell förändring har samma svar (25 %) och samma fälla (20 %): 80 till 100, 180 000 till 225 000 och 240 till 300 jackor. Testansvarig bad att uppgifterna skulle varieras. | Byt tal i en av dem i nästa omgång. |
| I14 | matrislogik, deduktivt, rotation, numeriskt, verbalt | Uppmaning 1 i provresultatet är komponentens vanliga konto-uppmaning ("Mät din nivå …" eller "Se förklaringen …"), inte skissens "Spara resultatet och gör ett nytt grundtest varje dag". | Plan 3.2 tillåter nivåkoll på typsidor, så det godtas. Texten syns bara på klienten och är inte avläst i HTML. |
| I15 | src/lib/artikelfigurer/ordforrad.json | of-art-02 och of-art-13 är bytta till "främja" och "ödmjuk" i grenen, men renderas inte på någon sida. Förslagsfilen säger felaktigt att de "redan" hade andra ord. | Ofarligt. Rätta meningen i förslagsfilen. |

---

## Copywriters förslag: mina beslut

| Förslag | Beslut |
|---|---|
| matrislogik: H3 "Fällan i varje regel" byts mot "Fällan i speglingen och vridningen" | **Godkänt.** Texten visar siffror för spegling, mönsterrotation utan siffra och inget för övriga regler, så rubriken lovar för mycket. Byt rubriken. Id:t `fallan-i-varje-regel` kan stå kvar, eftersom det saknar historik. |
| matrislogik: H3 "Den uppgift flest missade" struken | **Godkänt.** D4 står bara på matrigma-test, eftersom ett datablock bara får stå på en sida. |
| ordforstaelse-test: ny H2 "Fem ord att lösa, utan konto" | **Godkänt.** Plan 3.1 vill ha provet som första eller andra H2, och talserier har samma lösning. |
| Alla nio: uppmaningens H3 sist i sista sakavsnittet, utan pris, och källistan sist | **Godkänt.** Slutkortet är uppmaning 2, så en egen ruta hade gett tre uppmaningar. |
| "Vanliga Frågor (FAQ)" från FAQContainer | **Godkänt.** Rubriken kommer från komponenten. |
| logiktest-exempel: dagens id:n i stället för skissens korta | **Godkänt** (plan 4.2). |
| deduktivt: "deduktiv slutledningsförmåga test gratis" utan ordagrann form | **Godkänt.** Den ordagranna formen är inte naturlig svenska. |

---

## Vad som är kontrollerat och håller (mätt)

**1. Låsta rader.** Maskinell jämförelse av renderad HTML mot skisserna b1 till b5, b7 och b8:
- title, description, H1, varje H2 och H3 i ordning och ankartexterna stämmer ordagrant.
- Undantagen är de godkända förslagen ovan.
- Ankartexterna följer ankarregeln: matrislogik, talserier, I-provet, Aon-testet, SHL-test, ordförståelse test, logiska tester, logiktest exempel med facit och Matrigma.
- Teckenantal för seoTitle och description: matrislogik 58/148, deduktivt 57/152, rotation 52/144, numeriskt 50/146, verbalt 52/161, talserier 55/141, ordförståelse 48/158, figurer 58/150 och logiktest-exempel 55/147.

**2. Sökord.** Alla 55 sökord för mina nio sidor finns i den renderade texten, ordagrant eller i naturlig böjning eller ordföljd. Inget sökord har fyllts på bara för täthetens skull, utom de två särskrivningarna i I3 och I4.

**3. Data.** Siffrorna stämmer exakt med datablockfilen, med n, period och metodrad:
- **D2:** elva familjer, alla 18 tal per rad, 5 338 svar, 22 jun till 27 dec.
- **D3:** 24 s, 5 976 svar, 491 test, 201 personer, 19 okt 2025 till 27 dec 2026.
- **D5:** bara spegling: 39 %, 129 felsvar, 41 test och 34 personer. Mönsterrotationen står utan siffra.
- **D6:** 2,70, 56 prov, 20 nov till 16 dec.
- **D8:** 2,76, 42 prov, 17 nov till 26 dec.
- **D8b:** 3,07, 30 prov, märkt "litet underlag".
- **D10:** 82 % och 14 s, 1 438 påståenden, 46 test, 39 personer.
- **D12:** finns inte på sidan.
- Varje block står på en sida. Hubbens tabell har bara n och snitt som en rad, enligt skissen a1. D3 står som en mening på matrigma och alva, vilket plan 6 tillåter.

**4. Uppgifter.**
- Provrutan har inget facit i HTML eller i RSC-datan. Ingen correct-nyckel finns i första uppgiftens data.
- b5: "Åsikt och fakta" är entydig ("Mätningar visar …", svar C), och raden Sant säger "fler än 40 000".
- b4: fälltexten "glömmer Väst … 150 med 400" och "året efter" är rättade.
- b3: provets figur ritas ur banken, inte ur skissen.
- ts-g-andra-23 har `pensionerad_fran: 5`, och TALSERIE_VERSION är 5.
- Ordparen ANLÄNDA och VIDGA finns inte som par i ordförrådsbanken.
- b2: mötenas namn är bytta.
- Ingen artikeluppgift (id) står på två sidor.
- Sju stickprov, lösta själv, har alla rätt facit och entydigt svar:
  - matrislogik matris 1 (B)
  - deduktivt sanningssägare (B)
  - pärmarna (D)
  - tabellpusslet (C)
  - syllogism 3 (B)
  - numeriskt "flera steg" (B, 50)
  - logiktest-exempel uppgift 3 (D, 11) och uppgift 12 (D, Dana)

**5. Fakta, form och pris.**
- Källorna följer faktakontrollerna: Ravens matriser 1938 och Pearson, APM- och CPM-målgrupperna strukna, Uttal 2013, Shepard och Metzler 1971, vårdkällan för nedsatt förmåga, SHL:s faktablad, Aons tider och Talogys tider.
- Inga tankstreck, inga platshållare och inga pris- eller Premium-rader före första H2 eller i löptext. Pris finns bara i menyn och slutkortet.

**6. Ordspann (mätt, ungefärligt).** Uppgifter, lösningar och tabeller räknas inte.

| Sida | Ord | Spann |
|---|---|---|
| matrislogik | cirka 1 500 | 1 000 till 1 600 |
| deduktivt | cirka 1 600 | 1 500 till 2 000 |
| numeriskt | cirka 1 100 | 1 000 till 1 600 |
| verbalt | cirka 1 150 | 1 000 till 1 600 |
| logiktest-exempel, ramen | cirka 370 | högst 500 |
| rotation | cirka 1 050 | 1 200 till 1 600, se I6 |

**7. FAQ och schema.**
- rotation och numeriskt har var sin ny FAQ med tre frågor, ordagrant enligt skisserna, och FAQPage finns i HTML. Frågorna är alltså ersatta, inte bara borttagna.
- FAQPage finns på åtta av nio sidor. logiktest-exempel saknar FAQ, se I8.
- BlogPosting med Redaktionen och dateModified 2026-12-28 och BreadcrumbList finns på alla nio.

**8. Varsamma sidor (diff mot origin/main).**
- **talserier:** svar först och källrad, TypProvKort och snabbsvar borta, H2 före provet, D6, PremiumPris struken i "Två luckor", länklistan borta, källorna som lista och uppmaningens H3. Brödtexten är i övrigt orörd.
- **ordforstaelse-test:** samma ram, Premium-meningen omskriven utan pris och de två ordparen bytta. Brödtexten är i övrigt orörd.
- **logiskt-test-figurer:** svar först, snabbsvar borta, D8 och länkadressen logiktest-tips bytt till logiska-tester#infor-provet. Ankartexten är orörd enligt 4.3, och id:t finns i renderad HTML.
- `updated` och `author` ändrade på alla tre, vilket regeln tillåter.

## Omkontroll (2026-12-28, kl. 23.50)

Kontrollerat mot den ombyggda sajten på localhost:3100 och koden i arbetskopian.

**Slutsats: godkänd för push.**

**B1, SEO-diffen: löst (mätt).**
- docs/qa/seo-diff/omtag-v3-diff.md (23.50) omfattar 165 sidor och har Fel 0.
- Mina nio sidor har 0 FEL var.
- I scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json har varje rad för mina sidor stöd i planen: 5.8, 5.9, 5.12 och 5.13. Raderna gäller H1, title och description, BlogPosting, FAQPage, BreadcrumbList och omskrivning (rubriker, länkar, FAQ, första bild och ordantal).
- FAQPage som tas bort på logiktest-exempel står som eget undantag (`bort: ["FAQPage"]`), vilket var mitt krav.
- H1-undantaget för rotation säger "enligt planen". Planen säger egentligen "oförändrade", men den nya H1:n är skissens text, så undantaget godtas.

**B2, övningsarket: löst (mätt).**
- Alla 20 uppgifter har `<Svarsval>` (klientkomponent). Knapparna finns i serverns HTML och visar rätt eller fel vid klick.
- Lösningen ligger kvar bakom "Visa lösning".
- Svarsvalets `ratt` stämmer med "Rätt svar" i lösningen på alla 20 uppgifterna (maskinell jämförelse).

**Rättelserna (mätt):**
- "Granskad 28 december 2026" står på matrislogik, deduktivt, rotation, numeriskt och verbalt.
- Särskrivningarna är borta ("ett kort ordtest"). Figurers svar först har inte längre "mönster test".
- Rubriken är bytt till "Fällan i speglingen och vridningen".
- FAQ-rubriken är nu "Vanliga frågor", som i skisserna.
- Provet står kvar på övningsarket. I1 är därmed avgjord och godtagen.

**Svep efter nya fel (mätt):**
- Rubrikträden på alla nio sidor är oförändrade sedan förra kontrollen, utöver rättelserna.
- Alla 55 sökord finns fortfarande på sidorna, också efter att meningarna med citerade sökord ströks.
- D2, D3, D5, D6, D8, D8b och D10 står kvar med n och period.
- FAQPage finns på åtta sidor, och BlogPosting och BreadcrumbList på alla nio.
- Inga tankstreck, inga platshållare och inget pris före första H2, utom i menyn.

**Kvar som icke-blockerande:** I6, I7 och I9 till I15 enligt tabellen ovan. Inget av dem hindrar push.

## Avläsning efter push
Avläsningen sker enligt plan 7: 20 jan (URL-inspektion), 2 feb (indexering) och vecka 1 och 4 efter nästa kärnuppdatering. Kontrollsidorna är intervjuartiklarna och stanine-testresultat.
