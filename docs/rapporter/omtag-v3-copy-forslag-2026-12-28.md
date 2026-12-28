# Omtaget v3: copywriternas förslag och sökordstäckning (2026-12-28)

Delad fil för copywriter 1 till 3. Låsta rader (title, seoTitle, description, H1, H2, H3, ankartexter och sökord) är inte ändrade i MDX. Förslag på dem står här, och SEO-agenterna avgör.

---

## Copywriter 3: i-prov, arbetspsykologiska-tester, personlighetstest-jobb-guide, alva-labs-personlighetstest, tester-hos-myndigheter

### Avvikelser från skisserna, med skäl

| Sida | Vad | Skäl | Förslag till SEO-agenterna |
|---|---|---|---|
| i-prov | Deltestens namn och ordning står kvar, med källan uttryckligen angiven: "enligt Försvarshögskolans manual, som taktisk.se refererar" i svar först, faktatabellen, deltestavsnittet och källistan. Samma källa används för att varje förmåga prövas i två deltest och att varje deltest har en sammanlagd maxtid. Provtiden (70 minuter) står inte med, eftersom B:s faktakontroll strök den. | Plikt- och prövningsverkets egen övning visar inte namnen (de laddas med skript, kontrollerat 28 dec). Dagens artikel angav taktisk.se och manualen som källa. Taktisk.se hämtades 28 dec: Móði, 17 juli 2026, "I-prov 2025, det linjära provet". | SEO-granskarna avgör om andrahandskällan räcker. Provkomponentens text säger "i provets ordning" (kod, inte rörd). |
| i-prov | Datablocket visar bara snitt 3,28 av 6 med n = 54 prov. Skissens "7,4 % hade alla sex rätt" är struken. | Värdet saknas i datablockfilen (D7). | Inget. |
| i-prov | H3 "Räkna baklänges från ditt provdatum" står ordagrant, med sakkunnig text om spärr- och giltighetstider, utan pris och utan Premium. | Låst rubrik. Uppmaning 2 med pris kommer i slutkortet. | Inget. |
| i-prov | Uppmaning 1 skrivs som `<ArtikelProv typ="iprov" uppmaning="provdatum" />`. | Uppdraget: uppmaning 1 på i-prov är "Spara resultatet och lägg in ditt provdatum". Komponentfilen nämner attributet bara för leverantörssidorna. | Byggagenten bekräftar att attributet fungerar för iprov. |
| i-prov | Nytt innehåll utan nya rubriker: mönstringens ordning och moment (Pliktguiden), värnplikt på egen ansökan (Plikt- och prövningsverket), polisens prövning steg för steg och personlighetstestet och psykologintervjun (polisen.se), nya I-provet och övergångsreglerna (Plikt- och prövningsverket, Nytt I-prov), stanineskalans fördelning, och övning per förmåga. | Planens 5.6: mönstring (1 120), polisprovets ord (cirka 750), i-provet (220). Spannet är 2 500 till 3 000. | Stanineskalans andelar (4, 7, 12, 17, 20 procent) är etablerad statistik, inte Plikt- och prövningsverkets normer. Granskarna bedömer formuleringen. |
| personlighetstest-jobb-guide | H3 "Se vad din profil väcker för frågor" står ordagrant, med text om vilka intervjufrågor en profil väcker och en länk till STAR-metoden. Inget pris och ingen Premium. | Låst rubrik. Slutkortet står för uppmaning 2. | Slutkortets text bör handla om Personlighetstest Fördjupat (bygg). |
| arbetspsykologiska-tester | Skissens egen slutruta utan pris står kvar ("Se hur testen ser ut innan du gör dem"). | Sidan har inget prov, så det blir två uppmaningar. | Skissen säger "inget pris" på sidan, men det automatiska slutkortet har pris. SEO avgör om slutkortet ska stängas av här. |
| tester-hos-myndigheter | Slutrutan "Öva på problemlösningen innan inbjudan kommer" står kvar utan Premium-meningen. Matrisprovet mitt på sidan är borttaget (skissen: "ingen prov på sidan"). | Premium och pris kommer i det automatiska slutkortet. | Inget. |
| alla | "Källor" står sist, efter "Vanliga frågor". | Uppdraget: källistan med URL ligger sist. I skissen stod slutrutan efter källorna. | Inget. |
| i-prov, arbetspsykologiska-tester, personlighetstest-jobb-guide | Artikelbilden i texten (`CustomImage`) är borttagen. `image` i frontmatter står kvar. | i-prov: skissen ersätter bilden med svar först. De andra två skisserna har ingen bild mellan H1 och svar först. | Byggagenten kontrollerar att ramen inte väntar sig bilden. |
| arbetspsykologiska-tester | H2 "Testtyperna, med ett kort exempel var" ersätter två gamla H2:or: "Vilka typer av arbetspsykologiska tester finns?" och "Exempel på arbetspsykologiska tester, uppgift för uppgift". Den kan bara få ett id. Jag har valt `exempel-pa-arbetspsykologiska-tester-uppgift-for-uppgift`. | Sökordet "arbetspsykologiska tester exempel" har 414 GSC-visningar. | SEO kontrollerar mot Search Console vilket av de två ankarna som har visningar och byter id vid behov. |
| personlighetstest-jobb-guide | FAQ-svaret "Alva Labs ger dig samma rapport som rekryteraren" står som i skissen. Dagens artikel sa att du ser resultatet men inte hur väl du matchar rollens profil. | Skissen är faktakontrollerad, så den gäller. | Faktakontrollen jämför de två formuleringarna mot Alvas hjälpsida. |
| alla omskrivna | Planens spann är nådda med belagt innehåll ur dagens artiklar och primärkällor (Pliktguiden, Plikt- och prövningsverket, polisen.se), utan nya H2 eller H3. | Ägarens krav: stora sidor kortas inte för mycket. | Inget. |

### Gamla ankar-id:n (plan 4.2), satta med `[#id]`

- i-prov: `monstringens-tester-var-kommer-i-provet-in`, `de-sex-deltesterna-i-i-provet`, `vad-kravs-pa-i-provet`, `sa-ser-polisens-provning-ut` och `sa-ovar-du-infor-i-provet-pa-fyra-veckor`. "Är I-provet ett IQ-test?" och "Vad ändrades från UNIQ och det gamla mönstringsprovet?" har oförändrad text och behåller därför sitt id utan suffix.
- arbetspsykologiska-tester: `exempel-pa-arbetspsykologiska-tester-uppgift-for-uppgift`, `nar-i-processen-kommer-testerna` och `dina-rattigheter-aterkoppling-och-ditt-resultat`. "Vem tolkar testerna …" och "Kan man vägra …" har oförändrad text.
- personlighetstest-jobb-guide: `vanliga-personlighetstest-i-svensk-rekrytering` och `exempel-pa-fragor-i-ett-personlighetstest-vid-rekrytering`.

### Löptext (utan tabeller, uppgifter, lösningar, FAQ, figur och källor)

| Sida | Ord | Planens spann |
|---|---|---|
| i-prov | 2 505 | 2 500 till 3 000 |
| arbetspsykologiska-tester | 1 507 | 1 500 till 2 000 |
| personlighetstest-jobb-guide | 1 208 | 1 200 till 1 500 |
| alva-labs-personlighetstest | cirka 920, oförändrad | oförändrad |
| tester-hos-myndigheter | cirka 1 680 | cirka 250 ord kortare än i dag |

### Sökordstäckning: i-prov

| Sökord | Var det står |
|---|---|
| polisens provord (polis test, iq test polis, polistester, personlighetstest polis, psykologtest polis) | Rubrik (H2 Polisens prövning), brödtext "polisens IQ-test", "Av polistesterna", personlighetstestet och psykologintervjun i samma H2 |
| mönstring test | Brödtext, "Av alla test vid mönstringen" (H2 Mönstringens tester) |
| mönstring test online | Brödtext, "Ett kort test online inför mönstringen" (H2 Sex uppgifter) |
| iq test mönstring | Brödtext, "IQ-testet eller intelligenstestet vid mönstringen" (H2 Är I-provet ett IQ-test?) |
| i provet | Rubrik, svar först, tabell och brödtext ("I-provet") |
| mönstring iq test | Brödtext, "IQ-test inför mönstringen" |
| i test mönstring | Brödtext, "I-provet, som många kallar I-testet" (H2 Mönstringens tester) |
| iq test mönstring 9 | Brödtext, "En nia på mönstringen är alltså det högsta steget, inte en IQ-poäng" (H2 Skalan) |
| försvarsmakten test | Brödtext, "Försvarsmaktens IQ-test" och "Säkerhetsprövningen gör Försvarsmakten i samband med mönstringen" |
| försvarsmakten iq test | Brödtext, "Försvarsmaktens IQ-test" |
| intelligenstest mönstring | Brödtext, "intelligenstestet vid mönstringen" |

### Sökordstäckning: arbetspsykologiska-tester

| Sökord | Var det står |
|---|---|
| arbetspsykologiska tester | Title, H1, brödtext ("exempel på arbetspsykologiska tester") och FAQ |
| psykometriska test | Rubrik (H2) och brödtext. Svar först har "psykometriskt test" |
| psychometric | Brödtext, "psychometric tests" |
| psychometric test | Brödtext, "psychometric tests" |
| arbetspsykologiska test gratis | FAQ, "Kan man öva gratis på arbetspsykologiska tester?" |
| arbetspsykologiska tester exempel | seoTitle ("exempel på alla testtyper"), brödtext ("exempel på arbetspsykologiska tester") |
| arbetspsykologiska | Title, H1 och brödtext |

### Sökordstäckning: personlighetstest-jobb-guide

| Sökord | Var det står |
|---|---|
| personlighetstest rekrytering | Title, seoTitle, H1, svar först ("personlighetstest vid rekrytering") |
| personlighetstest jobb | Brödtext, "Har du fått ett personlighetstest inför ett jobb" |
| personlighetstest rekrytering exempel | seoTitle ("exempel"), brödtext ("exemplen på ett personlighetstest vid rekrytering") |

### Sökordstäckning: alva-labs-personlighetstest

| Sökord | Var det står |
|---|---|
| alva labs personlighetstest | Title, seoTitle, H1 och brödtext, orörda |
| alva personlighetstest | Brödtext och FAQ, orörda |

### Sökordstäckning: tester-hos-myndigheter

Inga sökord i listan. Bara rubrikerna är låsta, och de är orörda.

---

## Copywriter 2: matrislogik-test-guide, deduktivt-induktivt-test, rotation-test-guide, numeriskt-test-guide, verbalt-test-guide, logiktest-exempel-med-losningar, talserier, ordforstaelse-test, logiskt-test-figurer

### Avvikelser i struktur som SEO-agenterna behöver godkänna

| Sida | Vad | Skäl |
|---|---|---|
| Alla nio | Skissens H3 för uppmaning 2 ("Öva matriser med klocka, varje dag", "Träna deduktiv slutledning med klocka", "Träna spatial förmåga varje dag", "Räkna med klocka, varje dag", "Träna bort fällan med klocka", "Öva talserier med klocka inför I-provet") står med samma text men med sakkunnig text utan pris, sist i sista sakavsnittet före FAQ. Källistan står sist. | Mallens slutkort är uppmaning 2 (komponentrapporten), så en egen Premium-ruta hade gett tre uppmaningar. Uppdraget kräver källistan sist. |
| Alla nio | H2 "Vanliga frågor" ritas av FAQContainer som "Vanliga Frågor (FAQ)". | Komponentens rubrik, inte min. |
| matrislogik-test-guide | H3 "Andel rätt per regel" (D2, alla elva regler) och "Fällan i varje regel" (D5, siffror bara för spegling, mönsterrotationen utan siffra, övriga utan) står med. H3 "Den uppgift flest missade" är struken. | D4-uppgiften står på matrigma-test (huvudsessionen). H3 bytt till "Fällan i speglingen och vridningen" efter validering 2. |
| ordforstaelse-test | Ny H2 "Fem ord att lösa, utan konto" före provet. | Samma behandling som b8, där provet fick H2 "Fem talserier att lösa, utan konto". Planen 3.1: provet som första eller andra H2. Stryk rubriken om ni inte vill ha den; provet står kvar. |
| logiktest-exempel-med-losningar | Provrutan (`<ArtikelProv typ="matris" />`) står kvar efter graderingstabellen, mot skissen. | Avsiktligt: provet är sidans konvertering och matchar sökintentionen "öva" (huvudsessionen). Provkontraktstestet kräver det. |
| logiktest-exempel-med-losningar | Skissens korta id:n (#sifferserier med flera) är ersatta av dagens id:n. FAQ i frontmatter och FAQContainer är struken, som skissen visar. | Plan 4.2: H2 behåller sitt gamla id. Följd: sidan tappar FAQPage-schemat. |

### Förslag på låsta rader (ej ändrade i MDX)

| Sida | Nuvarande | Förslag | Skäl |
|---|---|---|---|
| deduktivt-induktivt-test | Sökordet "deduktiv slutledningsförmåga test gratis" står som "test i deduktiv slutledningsförmåga, gratis" | Ingen ändring | Ordagrann form är inte naturlig svenska. |

### Strukna eller ersatta påståenden

- matrislogik: D2 och D5 kom in senare och står nu med, liksom meningen "Det är regeln som tar längst tid hos oss" (överlagring, 47 %, 59 s). D4 står inte här.
- deduktivt: D12 (64 s) är struken, eftersom femregeln bryts enligt datablocken. D8b står kvar som litet underlag.
- verbalt: D10 har datablockens värden 82 % och 14 s per påstående (46 test, 39 personer), inte skissens 84 % och 20 s.
- rotation: skissens ritade triptyk (original, vriden, speglad) har ingen komponent. Fällan visas med den befintliga MatrisUppgift rotation-u1.
- talserier: meningen om att övningsprovet ingår i Premium är struken i "Två luckor". Påståendet att talserierna kommer mellan ord och figurer i I-provet står inte i ramtexten, eftersom deltestens ordning inte är belagd (B:s faktakontroll).
- ordforstaelse-test: testansvarigs två ordpar är bytta i tabellen. BEGRIPA (förstå) blev ANLÄNDA (komma fram) och FÖRBJUDA (tillåta) blev VIDGA (smalna av). Inget av de nya orden eller svaren finns som ord eller svar i ordforradV1 (kontrollerat mot 557 bankposter). Uppgifterna of-art-02 och of-art-13 i ordforrad.json har redan andra ord.

### Sökordstäckning

**matrislogik-test-guide**

| Sökord | Var |
|---|---|
| ravens matriser | H1, H2, brödtext |
| raven test | Brödtext ("Ravens test, som det ofta kallas") |
| matristest | Svar först, H1, brödtext |
| abstract test | Brödtext (Vilka test använder matriser?) |
| matriser test | H2 "Vilka test använder matriser?" |
| ravens matriser test | Brödtext ("ett test i Ravens matriser") |
| mönsterigenkänning test | Brödtext ("ett test i mönsterigenkänning") |

**deduktivt-induktivt-test**

| Sökord | Var |
|---|---|
| deduktiv | Svar först, H2, brödtext |
| syllogismer | H1, H2, brödtext |
| induktiv | Svar först, H2, brödtext |
| deduktiv slutledningsförmåga | Brödtext (deduktiv-H2, provet) |
| induktiv slutledningsförmåga | Brödtext (induktiv-H2) |
| slutledningsförmåga | Brödtext, FAQ |
| deduktivt | Svar först, H1 |
| induktivt | Svar först, H1 |
| deduktiv slutledningsförmåga test | Brödtext ("test i deduktiv slutledningsförmåga") |
| induktiv slutledningsförmåga test | Brödtext ("test i induktiv slutledningsförmåga") |
| inductive reasoning test | Brödtext (induktiv-H2) |
| deduktiv slutledningsförmåga test gratis | Brödtext (provet), se förslag ovan |

**rotation-test-guide**

| Sökord | Var |
|---|---|
| spatial förmåga | H1, svar först, H2 |
| vad är spatial förmåga | Brödtext (provets ingress) |
| spatial förmåga test | Brödtext ("test i spatial förmåga") |
| spatialt tänkande | H2 "Så tränar du spatialt tänkande" |

**numeriskt-test-guide**

| Sökord | Var |
|---|---|
| numeriskt | H1, svar först, tabell |
| numerical test | Brödtext (leverantörer) |
| numeriskt test gratis | Brödtext ("numeriska tester gratis"), seoTitle "öva gratis" |
| numeriskt test | H1, svar först |
| numeriska tester öva | Brödtext ("övar på numeriska tester gratis") |

**verbalt-test-guide**

| Sökord | Var |
|---|---|
| verbalt | Svar först, H1 |
| läsförståelse test | Brödtext ("läsförståelsetest") |
| verbalt test | Svar först, brödtext |
| verbalt resonemang | H1, seoTitle, FAQ |

**talserier**

| Sökord | Var |
|---|---|
| aritmetisk talföljd | Brödtext (orörd) |
| talföljder | Brödtext (provets ingress, ny) |
| talserie | Svar först, H2, brödtext |
| talserier | H1, H2 |
| talföljder övningar | Brödtext ("övningar i talföljder", ny) |

**ordforstaelse-test**

| Sökord | Var |
|---|---|
| ordtest | Svar först, första ordet |
| ordförståelse | H1, H2, brödtext |
| ordkunskap | Svar först, provets ingress |
| ordförståelse test | Svar först, H1 |
| ord test | Täckt via nära variant ("ordtest" i svar först och provets ingress) |
| ordkunskap test | Täckt via nära variant ("ordkunskap" i svar först, "ordtest") |
| ordprov | Svar först |
| ordförråd test | Brödtext (orörd) |

**logiskt-test-figurer**

| Sökord | Var |
|---|---|
| logiskt test figurer förklaring | H1, svar först ("logiskt test med figurer", "med förklaring") |
| iq test mönster | Svar först ("mönster test ... i många IQ-test") |
| mönster test | Täckt via nära variant ("mönstertest" i svar först) |

**logiktest-exempel-med-losningar**

| Sökord | Var |
|---|---|
| logic sample test | Brödtext (graderingen) |
| logiskt tänkande övningar med facit | Brödtext efter svar först ("övningar i logiskt tänkande med facit") |
| logiska tester vid rekrytering exempel | Brödtext efter svar först |
| logiktest exempel | H1, seoTitle, description |
| logiska frågor | Brödtext (verbal logik) |

## Byggansvarig: hubben och personlighetstestet (2026-12-28)

**/verktyg/rekryteringstester** (tilläggen: tabellerna "Våra prov i siffror" och "Testföretagen och vad du övar på hos oss"):
- Täckta i det tillagda: begåvningstest, kognitiva tester, kognitivt test, kognitiv förmåga (test), kognitiva tester gratis ("gratis utan konto"), aptitude test (Matrigma Aptitude Test, Assessios produktnamn), tester vid rekrytering och begåvningstest rekrytering ("begåvningstest vid rekrytering"). Rekryteringstester, rekryteringstest, rekrytering tester och rekryteringstester öva (gratis) står redan på sidan.
- **koncentrationstest (50):** inte täckt. Vi har inget prov som mäter koncentration och inget testföretag i tabellen beskriver sitt test så. Att skriva ordet vore fyllnad.

**/verktyg/personlighetstest** (tilläggen: två H3, stycket om NEO-PI och HEXACO, två FAQ-frågor):
- Täckta: big five test och big five personlighetstest (H3 "Big Five-test på svenska", title och H1), femfaktormodellen, fem faktor modellen (samma ord), ocean big five (OCEAN, med källa), hexaco, neo pi och neo pi 3 (NEO-PI-3, med källa), big five test svenska och big five personlighetstest svenska ("Big Five-test på svenska"), personlighetstest gratis och gratis personlighetstest (title).
- **Inte täckta, med skäl:** big 5 traits, big five personality test, big 5 personality test, the big five test, big5 test, bigfive test, bigfive test con, ocean personality test, big 5 personality test free, the big five personlighetstest, big five personality test svenska, femfaktormodellen test gratis, personlighetstester. Det är engelska formuleringar, stavningsvarianter eller böjningar av ord som redan står på sidan. Skissen a3 och plan 5.3 anger texten ordagrant, och tilläggsregeln gäller: resten av sidan rörs inte. Förslag om ägaren vill: en mening i FAQ-svaret "Är Big Five samma sak som femfaktormodellen?" som nämner det engelska namnet "Big Five personality test".

## Copywriter 1: matrigma-test, logiska-tester, alva-labs-logiktest, aon-cut-e-test, cubiks-logiks-test, shl-test, map-test-personlighetstest

Inga låsta rader är ändrade. Title, seoTitle, description, H1, H2, H3 och ankartexter står som i skisserna. Svar först står ordagrant, med ett undantag: semikolonet i MAP:s svar först är nu en punkt. Källorna står som raden "*Källor: …*" sist, som i dagens artiklar, eftersom granskningstestet kräver den formen. Därför finns ingen H2 "Källor".

### Förslag och frågor till byggagenten

| Sida | Fråga | Förslag | Skäl |
|---|---|---|---|
| matrigma-test | Exempel 2 till 10 ritas med `<MatrisUppgift id="matrigma-x2" />` till `matrigma-x10` | Byggagenten lägger in C:s nyritade uppgifter i matriser.json under de id:na. Facit enligt c1 och C:s faktakontroll avsnitt 5: 2 B, 3 C, 4 B, 5 B, 6 E, 7 E, 8 B, 9 B, 10 A | Figurerna finns bara som SVG i skissen. Utan data fäller `hamta()` bygget |
| alva-labs-logiktest | Exemplen ritas med `alva-x1` till `alva-x3` | Samma som ovan, facit 1 B, 2 B, 3 D | Samma skäl |
| matrigma-test | D4-perioden | Står som "alla gjorda före 12 oktober 2026, då uppgiften togs ur vårt prov". Byts mot datablockets omräknade period när filen är uppdaterad | Datablocket har ännu inte räknat om perioden |
| matrigma-test | Gammalt id `kan-man-ova-pa-matrigma-gratis` (1 614 visningar) | Satt på provets H2 | Plan 4.2: saken flyttade dit |
| aon-cut-e-test | Provets typ | Figurserie, som i dag | Den röda testansvarig-raden är olöst |
| cubiks-logiks-test | Provets typ | Numerisk, som i dag. Det abstrakta exemplet står som text, inte ritat | Den röda raden är olöst, och inget ritat id finns |
| shl-test | `uppmaning="provdatum"` | Kontrollera att slugen shl-test ger mitt_test=shl | Komponentrapporten nämner bara Matrigma, Alva och Aon |
| shl-test | Ingen bild i frontmatter | Artikelbild "På bordet" behövs | Ny sida |
| logiska-tester | SHL i tabellen | Står utan länk i försteget. Länken till shl-test läggs till i släppet 19 jan | a2:s anteckning |
| map-test-personlighetstest | `<Personlighetsprov />` borttaget | Hjältens knapp får då ingen mottagare och visas inte | Skissen ersätter provblocket med en länk |
| logiska-tester | Låst FAQ: "Assessio kallar Matrigma ett problemlösningstest" | SEO-agenterna avgör om raden ska stå kvar | C:s faktakontroll strök "problemlösningstest" som namn på Matrigma |

### Täckning, matrigma-test

| Sökord | Var |
|---|---|
| matrigma test, matrigma, assessio | title, H1, svar först, rubrik, tabell, brödtext |
| matrigma test gratis, gratis matrigma test | brödtext (provets avsnitt) |
| adaptive matrigma, adaptiv matrigma, adaptive matrigma test | rubrik, tabell, brödtext |
| adaptive matrigma test gratis | brödtext ("öva på adaptive Matrigma gratis") |
| assessio test, assessio test gratis | rubrik, brödtext ("öva gratis inför ett Assessio test") |
| assessio matrigma, assessio matrigma test, assessio matrigma test gratis | brödtext ("Assessio Matrigma") |
| matrigma test öva, matrigma test öva gratis | seoTitle, brödtext ("öva inför ett Matrigma test") |
| matrigma test facit | rubrik ("med facit"), brödtext ("Matrigma test facit") |
| matrigma test exempel | rubrik ("Tio Matrigma-exempel") |
| matrigma test 12 minuter gratis | brödtext ("Matrigma test på 12 minuter", i samma stycke som gratis) |
| matrigma övningar | brödtext ("Matrigma-övningarna") |
| matrigma test fusk | FAQ ("fuska på Matrigma") |
| free matrigma test, matrigma practice test | brödtext, i en mening om att Assessio inte erbjuder något sådant |
| problemlösningstest matrigma | ej täckt. Faktakontrollen strök "problemlösningstest" som namn. Svar först säger "problemlösningsförmåga" |

### Täckning, logiska-tester

| Sökord | Var |
|---|---|
| logiktest, logiska tester, gratis logiktest, logiktest gratis | title, H1, svar först, rubrik, brödtext |
| logiska tester vid rekrytering, logiktest rekrytering | title, H1, rubrik ("Logiktest vid rekrytering") |
| logiskt tänkande, logiskt tänkande test, logiskt tänkande test gratis | rubrik, brödtext |
| logiktest övning, logiktest övning gratis | brödtext |
| logiska tester gratis, gratis logiska tester, träna på logiska tester (gratis), öva på logiska tester gratis, logiska tester vid rekrytering gratis | brödtext |
| logiskt test, problemlösningstest | brödtext, FAQ |
| logiktest arbetsintervju | brödtext ("logiktest på arbetsintervjun") |
| logik test, logik test övning, logik test gratis | ej skrivet. Felstavning av logiktest |
| logic exam, logic test practice, logical ability test, logic test free | ej täckt. Engelska, passar inte i svensk löptext |
| provsimulering logiktest | ej täckt. Sidan har ingen simulering. Slutkortet (uppmaning 2) gäller hela testen på tid |

### Täckning, alva-labs-logiktest

| Sökord | Var |
|---|---|
| alva labs, alva labs logiktest, alva logiktest | title, H1, svar först, rubrik, brödtext |
| alva labs test, alva test | svar först, brödtext |
| logiktest alva labs, logiktest alva | samma ord i omvänd ordning, i rubrik och brödtext |
| alva logiktest gratis, gratis alva test, alva test gratis, alva labs test gratis, alva labs logiktest öva (gratis) | seoTitle, brödtext (provets avsnitt) |
| alva labs logiktest resultat | seoTitle, rubrik, brödtext |
| alva labs test exempel | rubrik ("Tre ritade exempel") |
| alva labs facit | brödtext |
| alva labs logic test, alva logical test practice | ej täckt, engelska |
| alva logik test | ej skrivet, felstavning |
| alva labs ab | ej täckt. Bolagsformen är inte belagd i våra källor |

### Täckning, aon-cut-e-test

| Sökord | Var |
|---|---|
| aon test, aon test gratis, aon tester gratis | title, svar först, rubrik, brödtext |
| aon assessment | brödtext ("Aon Assessment Sweden") |
| adept 15, adept 15 test | title, svar först, rubrik, tabell, brödtext |
| deduktiv slutledningsförmåga aon | rubrik, brödtext ("deduktiv slutledningsförmåga som Aon mäter") |
| lokförare test | rubrik ("Testet för lokförare"), brödtext ("lokförartest") |
| maptq tester | ej täckt. MapTQ finns inte i Aons material och ströks av faktakontrollen |

### Täckning, cubiks-logiks-test

| Sökord | Var |
|---|---|
| logiks, logiks test, cubiks, cubiks test, talogy | title, H1, svar först, rubrik, tabell, brödtext |
| talogy test | brödtext |
| cubiksonline | ej täckt. Namnet finns inte i de Talogy-källor vi har läst |

### Täckning, shl-test

| Sökord | Var |
|---|---|
| shl test | title, H1, rubrik, brödtext ("gratis SHL test") |

### Täckning, map-test-personlighetstest (varsam)

| Sökord | Var |
|---|---|
| map test | title, H1, rubrik, brödtext |
| map test gratis | rubrik ("Går det att göra MAP-testet gratis?") |
| map personlighetstest | title, svar först ("MAP är Assessios personlighetstest") |
| map test exempel, map personlighetstest exempel | seoTitle ("med exempel"), rubrik ("Exempel på påståenden i MAP-stil") |
