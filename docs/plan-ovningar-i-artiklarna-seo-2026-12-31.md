# Övningarna i testartiklarna: SEO- och innehållsplan

Skriven 2026-12-31 av seo-expert. Gäller tio artiklar: deduktivt-induktivt-test, numeriskt-test-guide, i-prov, arbetspsykologiska-tester, rotation-test-guide, aon-cut-e-test, cubiks-logiks-test, logiska-tester, shl-test och verbalt-test-guide. Den tekniska delen (komponenter, serverrendering, tester) skrivs separat och slås ihop med den här planen.

Märkning: **mätt** (våra data), **Google** (Googles dokumentation eller sökteam), **etablerat** (bred samsyn), **bedömning** (vårt omdöme). Radnummer gäller `content/artiklar/<slug>.mdx` på origin/main den 31 december 2026 (HEAD 032face09). Kontrollera att radnumren stämmer innan första ändringen. Har filen ändrats sedan dess gäller texten, inte numret.

Underlag: skissen `.tarn-tmp/ex/ov5.html` med `data4.js` och `prov.js`, underlaget per testtyp i `.tarn-tmp/ex/underlag/`, `docs/rapporter/data/keyword-planner-2026-12/sokordskarta.csv`, `docs/rapporter/omtag-v3-sokord-per-sida-2026-12-28.md`, `docs/rapporter/data/baslinje-omtag-2026-12-28/andringar-i-fonstret.md`, konkurrentanalysen 2026-12-21, Search Console 1 oktober till 29 december 2026 och en hämtning per livesida den 31 december.

---

## 0. Grundregeln som allt annat vilar på

**Innehållet byter form, inte innehåll.** Varje mening som i dag beskriver en uppgiftstyp står kvar ordagrant. Det som flyttar in i övningsytan är bara själva exemplen, alltså fråga, alternativ, rätt svar och lösning. Allt detta står i serverns HTML för varje övning, även för dem som inte visas.

Konkreta följder:

1. **Kortens brödtext är dagens text.** Ett textkort under ytan börjar med det stycke som i dag beskriver typen, ordagrant. Tre steg och vanligaste fällan läggs till efter stycket. Kortet ersätter inte stycket.
2. **H2 rörs inte.** Text och id är desamma. Innehållsförteckningen visar bara H2 (`filterH2Headings` i `page.tsx`), så den blir oförändrad.
3. **H3 som beskriver en typ behåller text och id.** H3 som bara numrerar ett exempel ("Syllogism 2") tas bort. Inget i `content/` eller `src/` länkar till dem (mätt, grep 2026-12-31).
4. **Ingen övningstext hämtas vid tryck.** Övning 2 till n och alla lösningar ligger i HTML och döljs med `hidden="until-found"` eller en klass med `display:none`. `details` går också bra. Text som ritas av `createRoot` eller hämtas vid tryck underkänns (se 5.1).
5. **Ingen ny strukturerad data.** Inga Quiz-, FAQ- eller HowTo-märkningar för övningarna.
6. **Titlar, beskrivningar, adresser och kanoniska adresser rörs inte** (se avsnitt 4). Enda undantaget är `updated`, som sätts till deploydagen, eftersom innehållet faktiskt ändras.
7. **Inga tal utan kod bakom.** Antal uppgifter läses ur `BANK_PER_TYP` i `src/lib/tester/bankbredd.ts` och skrivs aldrig in för hand. Gratis eller Premium står alltid utskrivet (se 2.0).

### Vad Google har sagt (källor)

- **Google:** innehåll som kräver en användarhandling (klick, svep, skrivning) för att *laddas* läses inte. Det står i dokumentationen om mobile-first-indexering, https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing. Innehåll som redan finns i HTML men visas i flikar eller dragspel har Googles sökteam (Mueller, Illyes) sagt att man väger fullt sedan mobile-first. Vi har inte läst om sidan i dag.
- **Google:** strukturerad data ger ingen rankingfördel i sig, https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data.
- **Bedömning:** dold text som går att öppna och som är sidans eget svar på frågan är samma mönster som dagens `VisaLosning` och `details`. Risken är alltså inte ny.

---

## 1. Beslut och tidsplan

### Svaret

**Alla tio går ut i januari, i två steg med en vecka emellan.** Vi väntar inte till 2 februari med de sju. Det ändrar mitt förra besked.

| Steg | Sidor | Senast i produktion | Villkor för nästa steg |
|---|---|---|---|
| 1 | deduktivt-induktivt-test, numeriskt-test-guide, i-prov | torsdag 7 januari 2027 (gränsen 8 januari står kvar) | Kontrollistan (avsnitt 5) grön i produktion, och 48 timmar utan fel |
| 2 | arbetspsykologiska-tester, rotation-test-guide, aon-cut-e-test, cubiks-logiks-test, logiska-tester, shl-test, verbalt-test-guide | torsdag 14 januari 2027 | Samma lista för de sju |
| 3 | Provets nya utseende i de nio testartiklar som inte ingår | onsdag 3 februari 2027, efter avläsningen | Ingen tydlig skillnad till de tios nackdel, se 1.3 |

### 1.1 Varför jag inte längre vill vänta till 2 februari

Det förra beskedet byggde på att de sju var en ren kontrollgrupp till de tre. Det håller inte, av tre skäl.

1. **Avläsningen är redan grumlad (mätt).** Ägaren beslöt 30 december att avläsningen 2 februari "får stå tillbaka", och sex av de sju fick ändringar samma dag: aon-cut-e-test, deduktivt-induktivt-test, shl-test, rotation-test-guide, verbalt-test-guide och cubiks-logiks-test (`andringar-i-fonstret.md`). Ingen av dem är längre oförändrad sedan baslinjen 28 december.
2. **Jämförelsen skulle inte gå att läsa (bedömning).** Tre sidor mot sju, med 1 300, 499 och 582 visningar på tre månader (mätt, Search Console), ger inte en skillnad som går att skilja från brus på tre veckor. Vi skulle vänta en månad på en siffra vi ändå inte kan lita på.
3. **Det kostar att vänta (bedömning med mekanism).** Kärnuppdateringarna har legat ungefär två till fyra månader isär (etablerat). Nästa kan alltså komma från mitten av februari. Ändrade sidor behöver vara genomsökta och omvärderade innan dess. Väntan till 3 februari ger kanske två veckor före en uppdatering, start 14 januari ger fem eller fler. De sju är dessutom just de sidor ägaren kallar svåra att hitta i, och "öva/gratis"-intentionen står för cirka 36 procent av klustrets visningar (strategigranskningen 2026-12-27). Formen möter den bättre.

### 1.2 Vad det kostar att ta de sju i januari, och hur vi tar bort kostnaden

| Kostnad | Hur stor | Åtgärd |
|---|---|---|
| Ett fel i bygget slår mot tio sidor i stället för tre | Den verkliga risken. Mekanismen är teknisk: text som saknas i HTML, layoutskift, trasiga ankare | Steg 1 är en teknisk försökssida. De sju går först när kontrollistan är grön i produktion och URL-inspektionen visar sista övningens lösning i den renderade HTML:en för alla tre |
| Ingen kontrollgrupp inom de tio | Liten, se 1.1 punkt 2 | Kontrollgruppen blir i stället de nio testartiklarna med prov som inte ändras (1.3), plus /cv-exempel och /personligt-brev-exempel |
| Mer arbete på en gång | Ägarens prioritering | Ingen |

### 1.3 Provet "Prova själv"

Komponenten finns i 18 artiklar och på /verktyg/rekryteringstester (mätt: `<ArtikelProv` i content och `rekryteringstester/page.tsx`). Det nya utseendet styrs med en prop och går bara ut i de nio av de tio som har prov (arbetspsykologiska-tester har inget). Till 3 februari behåller de nio andra det gamla utseendet:

alva-labs-logiktest, krav-for-att-bli-polis, logiktest-exempel-med-losningar, logiskt-test-figurer, matrigma-test, matrislogik-test-guide, ordforstaelse-test, stanine-testresultat, talserier. /verktyg/rekryteringstester behåller också det gamla.

Skäl: de nio fick liknande ändringar 30 december men har inga textlistor att ersätta. De blir den bästa jämförelsegrupp vi kan få (nio mot tio sidor av samma typ). Bedömning: provets utseende i sig flyttar knappast placeringen, eftersom första uppgiften är serverrenderad i båda formerna. Men det är det enda sättet att kunna säga något den 2 februari.

**Provets frågor:** skissen (`prov.js`) har nya första uppgifter (till exempel "Fyra kollegor" i stället för "Fyra bilar"). För SEO spelar valet ingen roll så länge första uppgiften är serverrenderad. Byts uppgifterna ska det stå i `andringar-i-fonstret.md`. Det avgör testansvarig, inte ägaren.

### 1.4 Mätning och vad vi gör om det går fel

- **Search Console (mätt, skript):** placering och visningar per sökord för sökorden i 2.x e, per sida. Sju dagars glidande medel, tio sidor mot de nio kontrollsidorna. Avläsning 21 januari (tekniskt, bara att inget rasat), 2 februari och 16 februari.
- **PostHog:** `example_task_answered`, `bridge_clicked` och `sample_started` per sidvisning och sida. Läs av tidigast 14 dagar efter respektive steg. Baslinje: `docs/rapporter/data/baslinje-ovningskort-2026-12-29.csv`.
- **Om det går fel:** vi backar inte (ägarens regel). Tekniska fel rättas samma dag: text som saknas i HTML, layoutskift, ankare och händelser. Faller de tio mer än kontrollgruppen till 16 februari (mer än 3 placeringar i snitt på sidans fem största sökord, medan kontrollgruppen ligger still) lägger vi tillbaka mer brödtext och undersöker sidan med URL-inspektionen. Vi river inte ytan.

---

## 2. Per artikel

### 2.0 Gemensamt för alla tio

**Ytans placering.** Ytan ligger en gång per sida, direkt efter inledningsstycket under den H2 som i dag har exemplen. Textkorten (H3) ligger under ytan. Har exemplen i dag legat utspridda under flera H2, som hos leverantörssidorna, står ytan under den första av dem och varje avsnitt får länken "Gör övningen" som öppnar sin övning.

**Övningens innehåll i HTML.** Fråga, underlag (text, tabell eller figur), alla alternativ, rätt svar, förklaring av varje fel alternativ och lösningen i steg. Brädets ritning får laddas sent, men texten får inte vänta på brädet.

**Rubriker i ytan.** Övningens namn i ytan är inte ett rubrikelement (som `Ovning.tsx`, V10). Rubrikerna är H2 och korten.

**Kortet "Vill du öva mer?"** högst en gång per sida, efter korten. Inget pris och inget Premium före första H2. Texten, kontrollerad mot `src/lib/tester/v4/gratis.ts` och `src/lib/traning/gratisniva.ts` (grundnivaTestPerDag = 1):

> **Gratis med konto:** Nivåkollen, en gång per testtyp. Ett test på grundnivå om dagen.
> **Med Premium:** Träna, som följer din nivå och förklarar efter varje svar. De svårare nivåerna. Övningsproven.

Skissens "Övningsprovet mot klockan" får stå kvar i Premiumraden. Det gäller Premiums övningsprov, inte smakprovet eller ytan. Ytan och smakprovet nämner aldrig tid, klocka eller tidsgräns.

**Antal uppgifter.** Ett tal får bara stå om det läses ur `BANK_PER_TYP` vid bygget. Värden 2026-12-31: matris 900, figurer 900, deduktiv 758, talserier 900, spatial 2 045, ordforrad 900, verbalt 900, numeriskt 900. Talet beskriver hela banken. Det ska alltid följas av vad som är gratis. Mall: "Banken har {BANK_PER_TYP.deduktiv} deduktiva uppgifter. Grundnivån gör du gratis med konto, ett test om dagen. Avancerad och expert ingår i Premium." Säg aldrig "flest", "störst" eller att frågorna kommer ur riktiga prov.

**Meningar som pekar på det gamla.** Meningar som säger "öppna lösningen", "nedan" eller "Visa lösning" skrivs om enligt varje sida nedan. Inga andra meningar ändras.

**Vikttak.** gzip-storlek av serverns HTML, mätt 2026-12-31 med en hämtning per sida. Tak: +20 procent, högst 90 kB. Överskrids taket ska det dokumenteras i `scripts/seo-baslinje/` med skäl, som 30 december.

| Sida | gzip i dag | Tak |
|---|---|---|
| deduktivt-induktivt-test | 51,1 kB | 61,4 kB |
| numeriskt-test-guide | 44,2 kB | 53,0 kB |
| i-prov | 82,5 kB | 90,0 kB |
| arbetspsykologiska-tester | 41,9 kB | 50,3 kB |
| rotation-test-guide | 71,0 kB | 85,2 kB |
| aon-cut-e-test | 56,7 kB | 68,1 kB |
| cubiks-logiks-test | 38,6 kB | 46,3 kB |
| logiska-tester | 50,0 kB | 60,0 kB |
| shl-test | 42,1 kB | 50,5 kB |
| verbalt-test-guide | 42,2 kB | 50,6 kB |

**Kontroll per sida:** `example_task_answered` med `slug` och övningens id, och "Gör övningen" ger ett mätbart klick (samma händelse som i dag, med `kalla: 'kort'`). Inga nya händelsenamn utan att baslinjen uppdateras.

---

### 2.1 deduktivt-induktivt-test

**a. Exempel som tas bort**

| Rubrik | Rader |
|---|---|
| H3 Syllogism 1, 2 och 3 med lösningar | 124 till 183 |
| Villkorskedja: nivårad, fråga, alternativ, lösning | 195 till 210 |
| Ordningsuppgift: nivårad, fråga, alternativ, lösning, meningen före kortet och `<Ovning id="ded-ordna" />` | 216 till 233 |
| Sanningssägare och lögnare: nivårad, fråga, alternativ, lösning | 239 till 252 |
| Tabellpussel: nivårad, fråga, alternativ, lösning, meningen före kortet och `<Ovning id="ded-para" />` | 258 till 274 |
| Det som inte kan stämma: nivårad, fråga, alternativ, lösning | 280 till 293 |

Rad 51 till 55 (`<Ovning id="induktiv-u1">`) står kvar, eftersom den hör till den induktiva H2:n.

**b. Ytan:** 6 övningar, ur skissen (`data4.js`, L[0]): 1 Syllogism med alla och några (`dt-slutsats`), 2 Villkorskedja (`dt-kedja`), 3 Ordningsuppgift (`ded-ordna`, samma bräde som dagens kort), 4 Sanningssägare och lögnare (`dt-ljug`), 5 Tabellpussel (`ded-para`), 6 Det som inte kan stämma (`dt-mote`). De två korten ded-ordna och ded-para flyttar alltså in i ytan och står inte kvar som egna kort. Ytan står under H2 "Fem format i deduktiva test", efter rad 187.

**c. Rubrikträdet**

| Före | Efter |
|---|---|
| H2 Deduktiv slutledning: reglerna är givna `#deduktiv-logik-reglerna-ar-givna` | oförändrad |
| H2 Induktiv slutledning: du hittar regeln `#induktiv-logik-du-hittar-regeln-sjalv` | oförändrad |
| H2 Fem deduktiva uppgifter, gratis och utan konto | oförändrad (provet) |
| H2 Syllogismer: alla, några och inga `#tre-deduktiva-uppgifter-med-losning` | oförändrad |
| H3 Syllogism 1 `#syllogism-1`, H3 Syllogism 2, H3 Syllogism 3 | H3 **Syllogism: alla, några och inga** `[#syllogism-1]` (kort, sist under H2:n). Syllogism 2 och 3 utgår |
| H2 Fem format i deduktiva test `#fem-format-i-deduktiva-test-med-ett-lost-exempel-var` | oförändrad, ytan direkt under inledningen |
| H3 Villkorskedja `#villkorskedja` | kort, samma text och id |
| H3 Ordningsuppgift `#ordningsuppgift` | kort, samma |
| H3 Sanningssägare och lögnare `#sanningssagare-och-lognare` | kort, samma |
| H3 Tabellpussel `#tabellpussel` | kort, samma |
| H3 Det som inte kan stämma `#det-som-inte-kan-stamma` | kort, samma |
| H2 Vilka leverantörer använder deduktiva test? och resten | oförändrat |

**d. Ordagrant kvar:** rad 114, 116, 118, 122 (syllogismstyckena). Kortens brödtext: rad 193 (Villkorskedja), 214 (Ordningsuppgift), 237 (Sanningssägare), 256 (Tabellpussel) och 278 (Det som inte kan stämma), följt av stegen och fällan ur `data4.js`.

Omskrivningar:
- Rad 120, sista meningen. Före: "Det är så de tre uppgifterna nedan är lösta." Efter: "Det är så syllogismen i övningarna nedan är löst."
- Rad 187, andra meningen. Före: "Här är ett löst exempel på vart och ett." Efter: "Här finns en övning på vart och ett, och lösningen visas när du har svarat." Resten av raden står kvar.
- Rad 189 ersätts av: "Läs först regeln, svara sedan i rutan innan du tittar på lösningen. Det är när du själv har valt fel som fällan fastnar i minnet."

Kortet Syllogism, nytt (stegen och fällan ur `data4.js`, L[0] övning 1):
> "Alla" går att kedja. "Några" betyder minst en, kanske alla. "Inga" utesluter helt, men bara det som nämns.

**e. Sökord:** deduktiv (1 300), syllogismer (720, 0 visningar i Search Console), induktiv (590), deduktiv slutledningsförmåga (390, placering 9,7 till 21,0), induktiv slutledningsförmåga (260), deduktiv slutledningsförmåga test (90), deduktiv slutledningsförmåga test gratis (30) och deduktiv slutledningsförmåga facit (30). Allt utom "facit" finns på sidan (mätt, grep). **Facit:** lägg ordet i ytans inledning, se nedan. **Syllogismer:** sidan saknar visningar trots att H2:n finns. Bedömning: den intentionen är skolans (definition plus exempel), så kortet "Syllogism" ska ha en egen mening med exemplet i klartext:
> Ett exempel: alla undersköterskor på avdelningen har delegering, och några med delegering är timanställda. Följer det att några undersköterskor är timanställda? Nej, inte med säkerhet. De timanställda kan vara helt andra personer.

Ytans inledning (ersätter skissens), med facit:
> Här är syllogismen och de fem andra formaten, en övning på varje. Du svarar som i testet: lägger i ordning, parar ihop eller väljer. Tryck på Svara så ser du facit, och brädet går igenom lösningen steg för steg. Uppgifterna är våra egna och finns inte i våra test.

Nej till: "inductive reasoning test" och "deductive reasoning svenska". Engelska ord tvingas inte in, de finns redan i naturlig form på rad 47.

**f. Konkurrenterna** (underlag `deduktivt_research.md`, läst 30 december):
1. JobTestPrep och AssessmentDay har hela SHL-liknande prov med tid. Det har vi i Premium, men det syns inte. Kortet "Vill du öva mer?" täcker det.
2. Vi hittade ingen svensk övning där man placerar svaret själv (läst i källa, kan ha missat någon). Det syns nu i ytan, men får inte påstås som "enda".
3. Bankens storlek syns inte. Lägg en mening efter korten: "Banken har {BANK_PER_TYP.deduktiv} deduktiva uppgifter i fem former. Grundnivån gör du gratis med konto, ett test om dagen."

**g. Tak:** 61,4 kB gzip. Kontrollsida: logiktest-exempel-med-losningar.

---

### 2.2 numeriskt-test-guide

**a. Exempel som tas bort:** rad 92 till 151. Det är stycket "De svåraste uppgifterna…", H3 Procentuell förändring, H3 Andel av helhet, H3 Flera steg med nivårad, fråga, alternativ och lösning, och meningen på rad 151.

**Står kvar:** tabellen (rad 41 till 78), styckena på rad 80 till 88, `<NumeriskOvning id="num-bibliotek" />` (rad 90, diagrammet, redan ett svarbart kort) och hela H2 "Var fällorna sitter" med `num-regioner`.

**b. Ytan:** 5 övningar ur skissen (L[1]): Procentuell förändring (`nt-1`), Andel av helhet (`nt-2`), Medelvärde (`nt-3`), Förhållande (`nt-4`) och Flera steg (`nt-5`). Ytan står efter `num-bibliotek` (rad 90). Diagramavläsning har redan sitt kort, num-bibliotek, och flyttas inte.

**c. Rubrikträdet**

| Före | Efter |
|---|---|
| H2 Fem numeriska uppgifter, gratis och utan konto `#vad-numeriska-tester-faktiskt-mater` | oförändrad |
| H2 De fem räkneoperationerna som återkommer `#de-vanligaste-uppgiftstyperna` | oförändrad |
| H3 Procentuell förändring `#procentuell-forandring` | kort, samma text och id |
| H3 Andel av helhet `#andel-av-helhet` | kort, samma |
| (ingen) | H3 Medelvärde `#medelvarde` (nytt kort) |
| (ingen) | H3 Förhållande `#forhallande` (nytt kort) |
| H3 Flera steg `#flera-steg` | kort, samma |
| H2 Var fällorna sitter `#var-fallorna-sitter` och resten | oförändrat |

**d. Ordagrant kvar:** rad 39, 80, 82, 84, 86 och 88. Styckena på rad 80 till 86 blir brödtext i korten: det fetstilta ordet blir kortets H3, och resten av stycket står ordagrant som första mening. Rad 88 (Diagram) står kvar som stycke ovanför num-bibliotek. Korten Flera steg och Medelvärde får också första meningen ur det borttagna stycket på rad 92: "De svåraste uppgifterna kombinerar två operationer, till exempel en andel och sedan en förändring av andelen. Gör ett steg i taget och skriv ned mellanresultatet."

Ytans inledning (ny, med "numerisk förmåga" och "med svar"):
> Här räknar du själv, en övning på varje operation. Det är så ett test i numerisk förmåga ser ut: du ställer in en stapel, fyller i, skriver eller pekar ut. Varje övning har svar och uträkning steg för steg, och talen lyses upp i tabellen. Uppgifterna är våra egna och finns inte i våra test.

**e. Sökord:** numeriskt (140), numeriskt test gratis (40, placering 23,9 till 44,2), numeriskt test (30), numerisk förmåga (30, finns inte på sidan i dag), numerisk test med svar (10), numeriska tester öva (128 visningar) och numeriskt test exempel (10). "Numerisk förmåga" och "med svar" täcks av ytans inledning ovan. Nej till de engelska (numerical test, numeracy reasoning), som saknar svensk intention vi kan svara på bättre än engelska sidor.

**f. Konkurrenterna** (`numeriskt_research.md`):
1. SHL:s interaktiva prov låter dig ställa in staplar och fylla i tabeller. Det gör ytan nu, men får inte kallas "SHL:s format". Skriv "som i interaktiva numeriska test".
2. Leverantörerna anpassar svårigheten. Det gör inte vi, och det ska inte antydas.
3. Bankens storlek syns inte: "Banken har {BANK_PER_TYP.numeriskt} numeriska frågor med sex sätt att svara. Grundnivån gör du gratis med konto, ett test om dagen."

**g. Tak:** 53,0 kB gzip. Kontrollsida: stanine-testresultat.

---

### 2.3 i-prov

**a. Exempel som tas bort**

| Rubrik | Rader |
|---|---|
| 1. Synonymer: OrdUppgift och lösning | 155 till 166 |
| 2. Pappersvikning: SpatialUppgift och lösning (rad 172 `VikningExempel` står kvar) | 174 till 187 |
| 3. Talserier: övningskortet `ts-art-iprov` | 193 till 203 |
| 4. Motsatsord: OrdUppgift och lösning | 209 till 220 |
| 5. Tärningar: meningen på rad 230, SpatialUppgift kub, rad 247, TarningsUppgift kub2 och lösningar (rad 228 `TarningExempel` står kvar) | 230 till 262 |
| 6. Pappersvikning med klipp: SpatialUppgift och lösning | 268 till 281 |

**b. Ytan:** 6 övningar ur skissen (L[2]), en per deltest i provets ordning. Tärningsövningen är tvåtärningsformen `sp-art-iprov-kub2` (beslut 2026-12-30). Ytan står efter rad 149.

**c. Rubrikträdet:** alla H2 oförändrade (I-provet i siffror, Mönstringens tester, Sex uppgifter som i I-provet gratis, Så har det gått på smakprovet, De sex deltesterna `#de-sex-deltesterna-i-i-provet`, och resten). H3 1. Synonymer `#1-synonymer`, 2. Pappersvikning `#2-pappersvikning`, 3. Talserier `#3-talserier`, 4. Motsatsord `#4-motsatsord`, 5. Tärningar `#5-tarningar` och 6. Pappersvikning med klipp `#6-pappersvikning-med-klipp` blir kort med samma text och id. Skissen tappar id:na, och det ska rättas.

**d. Ordagrant kvar, och det viktigaste på den här sidan:** rad 145, 147 och korten med hela deltestbeskrivningen: rad 153, 170, 191, 207, 224 plus 226, och 266. Skissen ersatte dem med en mening var, vilket tar bort cirka 370 ord unik information om själva provet (mätt i skissen). Den informationen svarar på sökningar som "hur ser provet ut" och "i provet" och får inte försvinna. Stegen och fällan ur `data4.js` läggs efter stycket. `VikningExempel` står i kortet Pappersvikning och `TarningExempel` i kortet Tärningar, i serverns HTML.

Omskrivning, rad 149. Före: "…I pappersvikningen och tärningarna visar lösningen rörelsen steg för steg." Efter: "Uppgifterna här är våra egna, en för varje deltest. De finns varken i provet eller i våra tester, så facit avslöjar inget du möter när du övar. Svara i rutan, så visar lösningen rörelsen steg för steg i pappersvikningen och tärningarna."

**e. Sökord:** mönstring test (320), mönstring test online (170), iq test mönstring (140), i provet (140, placering 12,6 till 40,2), mönstring iq test (110), i test mönstring (110), försvarsmakten test (50) och intelligenstest mönstring (50). Alla finns på sidan (mätt). Övningarna ändrar inte täckningen, och inga nya ord läggs in. Nej till "iq test mönstring 9" som egen formulering, eftersom skalan redan finns under H2 Skalan 1 till 9.

**f. Konkurrenterna** (`talserier_research.md`, `ordforrad_research.md`):
1. logiktester.se har 12 fria uppgifter i I-provets form och en hel simulering. Vi har 6 i smakprovet och 6 i ytan. Inga nya påståenden.
2. Plikt- och prövningsverkets egna övningar (två per kategori) är länkade på rad 145. Det räcker.
3. Övningsprovet med de sex deltesten finns i Premium. Kortet "Vill du öva mer?" ska nämna det, så som skissen gör.

**g. Tak:** 90,0 kB gzip. Sidan är redan tyngst. Att rita bort SpatialFacit ur korten och bara ha lösningen i ytan ska hålla den under taket. Kontrollsida: krav-for-att-bli-polis.

---

### 2.4 arbetspsykologiska-tester

Sidan har inget prov. Ytan blir sidans enda ställe att göra något, och "arbetspsykologiska test gratis" (110) och "arbetspsykologiska tester exempel" (110, placering 7,5 till 30,9) är två av de största sökorden. Här finns mest att vinna på att man kan svara.

**a. Exempel som tas bort** (fråga och lösningsblock): Matriser rad 32 till 39, Deduktiv 47 till 57, Numeriskt 63 till 70, Verbalt 76 till 85, Talserier 91 till 98, Spatial 104 till 111, Ordförståelse 117 till 124. **Står kvar:** Personlighetstest rad 128 till 141, men lösningsblocket (rad 132 till 137) blir synlig text utan `details`, eftersom det inte finns något rätt svar att dölja. Situationsbedömning rad 143 till 147 står kvar oförändrad.

**b. Ytan:** 7 övningar, ett per förmågetest, ur dagens exempel med samma fråga och samma lösning. Testansvarig kontrollerar alternativen och felförklaringarna innan de byggs:

| # | Typ | Fråga (dagens text) | Alternativ | Rätt | Fel alternativ, förklaring |
|---|---|---|---|---|---|
| 1 | Matriser | rad 32 | A 5, B 6, C 7, D 8 | B | A: bara ökningen åt höger är räknad från fel ruta. C och D: ökningen är räknad två gånger |
| 2 | Deduktiv | rad 47 | A och B som i dag, C "Det går inte att avgöra" | A | B vänder på första regeln. C: kedjan går hela vägen, så det går att avgöra |
| 3 | Numeriskt | rad 63 | A Nord, B Syd, C Lika mycket | A | B: Syd ökade mest i kronor, inte i procent. C: 30 och 16 procent är inte lika |
| 4 | Verbalt | rad 76 till 78 | Sant, Falskt, Går ej att avgöra | Går ej att avgöra | Sant och Falskt: texten säger bara vardagar och nämner inte helger |
| 5 | Talserier | rad 91 | A 116, B 156, C 158, D 160 | C | A: skillnaden har inte fördubblats. B: plus 2 har glömts. D: talet är dubblat utan regel |
| 6 | Spatial | rad 104 | Uppåt, Nedåt, Åt vänster, Åt höger | Nedåt | Åt höger är utgångsläget. Åt vänster är ett kvarts varv moturs. Uppåt är ett halvt varv |
| 7 | Ordförståelse | rad 117 | A till E som i dag | B | C, ytlig, är motsatsen. A, D och E hör till samma sammanhang men betyder något annat |

Matris 1 och spatial 6 kan ritas på brädet om testansvarig vill. Texten i frågan ska stå kvar ordagrant även då. Ytan står under H2 "Testtyperna, med ett kort exempel var", efter rad 28.

**c. Rubrikträdet:** H2 oförändrade. H3 Matriser, Deduktiv slutledning, Numeriskt resonemang, Verbalt resonemang, Talserier, Spatial förmåga, Ordförståelse, Personlighetstest och Situationsbedömning (SJT) står kvar med samma text och id, som kort i den ordningen. Personlighetstest och SJT är kort utan "Gör övningen".

**d. Ordagrant kvar:** rad 22, 26 och 28 (med omskrivningen nedan). Kortens brödtext: rad 41 och 43 (Matriser), 59 (Deduktiv), 72 (Numeriskt), 87 (Verbalt), 100 (Talserier), 113 (Spatial) och 126 (Ord), alla med länken till typens sida. Personlighetstest: rad 130, 135, 139 och 141. SJT: 145 och 147.

Omskrivning, rad 28, sista meningen. Före: "Varje typ har en egen sida med ett prov du kan göra direkt." Efter: "Svara i rutan nedan, en uppgift per typ. Varje typ har också en egen sida med ett prov du kan göra direkt."

Tre steg och fällan i korten skrivs inte här. Sidan är en översikt, och korten länkar redan till typens sida, där stegen finns. Kortet = H3, dagens stycke, typens länk och "Gör övningen".

**e. Sökord:** arbetspsykologiska tester (390), psykometriska test (210), arbetspsykologiska test gratis (110), arbetspsykologiska tester exempel (110) och psykometriska tester exempel (40). Alla finns (mätt). Ytan gör "gratis" och "exempel" sanna på ett nytt sätt, och inget behöver läggas till. Nej till "psychometric" och "psychometric test" (210 och 140), engelsk intention som engelska sidor möter bättre.

**f. Konkurrenterna** (konkurrentanalysen 2026-12-21): sökresultatet är mest arbetsgivarsidor (Clevry, Randstad, Adda, TNG). Vi är kandidatens sida. Bedömning: att gå tillbaka till runt plats 20 är inte troligt, och sidan har gett få klick (28 på två veckor). Ytan är ändå rätt här, eftersom den möter "gratis" och "exempel". Inget att lägga till om konkurrenter.

**g. Tak:** 50,3 kB gzip. Kontrollsida: personlighetstest-jobb-guide (inget prov, ingen ändring).

---

### 2.5 rotation-test-guide

**a. Exempel som tas bort**

| Rubrik | Rader |
|---|---|
| Vikning ut: SpatialUppgift och lösning | 97 till 109 |
| Vikning ihop: SpatialUppgift och lösning | 113 till 125 |
| Tärningar: SpatialUppgift och lösning | 131 till 143 |
| Kroppar: övningskorten kropp-fran-framsidan och kropp-vriden | 149 och 153 (korten flyttar in i ytan) |
| H3 Tärningen: nivårad, fråga, alternativ och lösning | 157 till 172 |
| H3 Vridningen: nivårad, fråga, alternativ och lösning | 176 till 189 |
| Meningen på rad 191 | 191 (flyttar till ytans inledning) |

**Står kvar:** tabellen rad 49 till 91, `VikningExempel` rad 95, `TarningExempel` rad 129 och hela H2 "Fällan: rotation mot spegling" med `rotation-u1` (rad 193 till 211). Övningen illustrerar just det avsnittet.

**b. Ytan:** 7 övningar: 1 Pappersvikning, vik upp (`sp-art-u1-vik`), 2 Pappersvikning, vik ihop (`sp-art-u1-ihop`), 3 Tärningar (`sp-art-u1-kub`), 4 Motstående sidor (dagens H3 Tärningen, med `TarningVand` i lösningen), 5 Kroppen från framsidan (`kropp-fran-framsidan`), 6 Kroppen vriden (`kropp-vriden`), 7 Vridningen (dagens text). Ytan står efter tabellen (rad 91).

**c. Rubrikträdet:** H2 oförändrade (Vad betyder hög spatial förmåga?, Prova fem spatiala uppgifter, Uppgiftstyperna `#vanliga-uppgiftstyper-du-kan-mota`, Fällan `#den-vanligaste-fallan-rotation-mot-spegling`, Så tränar du, Yrken som kräver spatial förmåga, och resten).

| Före | Efter |
|---|---|
| (ingen H3 för vikning, spegling, kroppar) | H3 Pappersvikning `#pappersvikning`, H3 Spegling `#spegling`, H3 Kroppar av kuber `#kroppar-av-kuber` (nya kort) |
| H3 Tärningen `#tarningen` | kort med samma text och id |
| H3 Vridningen `#vridningen` | kort med samma text och id |

Ordning under ytan: Pappersvikning, Tärningen, Spegling, Kroppar av kuber, Vridningen.

**d. Ordagrant kvar, som kortens brödtext:** Pappersvikning rad 93 och 111 med `VikningExempel`. Tärningen rad 127 med `TarningExempel`. Spegling rad 145. Kroppar av kuber rad 147 och 151. Vridningen får ny brödtext:
> Vridningen prövar samma sak utan bild: du håller en riktning i huvudet och lägger ihop varven. Ett kvarts varv åt höger och ett halvt varv blir tre kvarts varv, oavsett i vilken ordning du tar dem.

Omskrivning, rad 47, sista meningen. Före: "Öppna lösningarna längre ned så viks papperet upp steg för steg, och tärningen vrids tills du ser varför rätt svar stämmer." Efter: "Svara i rutan längre ned, så viks papperet upp steg för steg och tärningen vrids tills du ser varför rätt svar stämmer."

Ytans inledning: "Uppgifterna på sidan är våra egna och finns inte i våra test, så facit här avslöjar inget du möter när du övar." (dagens rad 191, ordagrant).

**e. Sökord:** spatial förmåga (1 300, placering 10,1 till 34,0), vad är spatial förmåga (90, 1,0 till 43,0), spatial förmåga test (90), spatialt tänkande (90), spatial förmåga test gratis (20) och rumsuppfattning test (10). Alla finns. Bedömning: tappet på "vad är spatial förmåga" handlar om definitionen överst (H2 1), inte om övningarna. Rör inte den H2:n i det här arbetet.

**f. Konkurrenterna** (`kroppar_research.md`): Neurobics har 12 klossfigurer gratis, tre test per dag. JobTestPrep har fler uppgifter. Vi har fler sorter och en förklaring som utgår från ditt svar (läst i källa, tre sidor jämförda). Det syns i ytan. Lägg till efter korten: "Banken har {BANK_PER_TYP.spatial} spatiala uppgifter i flera sorter, från pappersvikning till kroppar av kuber. Grundnivån gör du gratis med konto, ett test om dagen."

**g. Tak:** 85,2 kB gzip. Kontrollsida: logiskt-test-figurer.

---

### 2.6 aon-cut-e-test

Exemplen hör hemma i varsitt modulavsnitt. Avsnitten är sidans struktur och står kvar. Här blir det inga nya kort. H2-avsnitten är korten, och varje avsnitt får "Gör övningen".

**a. Exempel som tas bort:** scales numerical rad 111 till 117 (exemplet och lösningen, databladet rad 89 till 110 står kvar), scales ix rad 133 till 147 (textexemplet och `aon-u1`), switchChallenge rad 163 till 169 och gapChallenge rad 175 till 192.

**b. Ytan:** 4 övningar med samma fråga och lösning som i dag: 1 Scales numerical (påståendet om Centrum och Hamnen; Sant, Falskt, Kan inte avgöra; databladet visas i övningen), 2 Scales ix (`aon-u1`, figurerna), 3 switchChallenge (tre koder, rätt 3-1-4-2), 4 gapChallenge (rutnätet och A till D). Textexemplet i ix-format (rad 133 till 139) blir lösningstexten till övning 2. Ytan står under H2 "Scales numerical", direkt efter databladet (rad 110).

**c. Rubrikträdet:** oförändrat. H2 Scales numerical `#scales-numerical-sant-falskt-eller-kan-inte-avgora`, Scales verbal, De induktiva modulerna `#scales-ix-clx-och-cls-de-induktiva-modulerna`, Deduktiv slutledning i Aon med H3 switchChallenge och H3 gapChallenge med samma text och id.

**d. Ordagrant kvar:** rad 87, 119, 121, 131, 149, 153, 155, 159, 161, 173 och 194. Efter rad 121, 131, 161 och 173 läggs en rad: "Gör övningen", som öppnar sin övning.

**Rättelse, rad 71.** Före: "Våra egna uppgifter, med Aons korta tidsgräns. Inget konto." Efter: "Våra egna uppgifter. Inget konto och ingen klocka." Skäl: smakprovet har ingen tid (mätt: ingen timer i `src/components/artiklar/prov/`). Meningen är alltså fel i dag, och ett påstående som inte stämmer är ett förtroendeproblem.

**e. Sökord:** aon test (590, placering 11,3 till 56,1), aon assessment (210), aon test gratis (140), deduktiv slutledningsförmåga aon (90), lokförare test (50) och aon tester gratis (50). Alla utom "maptq" finns. **Nej till "maptq tester" (110):** vi har ingen källa för vad det avser, och vi skriver inte om ett test vi inte kan belägga.

**f. Konkurrenterna** (konkurrentanalysen 2026-12-21): engelska sajter med spelbara moduler (gapchallenge.com, cogniprep, JobTestPrep) och logiktester.se:s Aonsida. Vi är bättre i text och var sämre i övningsform. Ytan ger nu en spelbar uppgift per modul. Vi har inga switch- och gapuppgifter i banken (`numeriskt_research.md`: "Aons svarssätt finns inte i vår bank"), så inget får antyda att man kan öva vidare på dem hos oss.

**g. Tak:** 68,1 kB gzip (från 56,7 kB, som redan är ett dokumenterat undantag). Kontrollsida: matrigma-test.

---

### 2.7 cubiks-logiks-test

**a. Exempel som tas bort:** verbala delen rad 56 till 62, numeriska delen rad 70 till 76, abstrakta delen rad 84 till 90.

**b. Ytan:** 3 övningar med samma fråga och lösning: 1 Verbalt (Elin; Stämmer, Stämmer inte, Går inte att avgöra), 2 Numeriskt (A 13 %, B 15 %, C 60 %), 3 Abstrakt (pricken; alternativ: övre vänstra, övre högra, nedre högra, nedre vänstra; rätt: nedre vänstra). Övning 3 ritas som figurserie om brädet finns, annars som text. Ytan står under H2 "Den verbala delen", efter rad 54.

**c. Rubrikträdet:** oförändrat. H2 Den verbala delen `#den-verbala-delen-med-ett-lost-exempel`, Den numeriska delen `#den-numeriska-delen-med-ett-lost-exempel` och Den abstrakta delen `#den-abstrakta-delen-med-ett-lost-exempel`. Id:na säger "med ett löst exempel", och det stämmer fortfarande, eftersom lösningen finns i ytan.

**d. Ordagrant kvar:** rad 54, 64, 68, 78, 82 och 92. "Gör övningen" efter rad 64, 78 och 92.

Omskrivning, rad 42, sista meningen. Före: "Verbala och abstrakta uppgifter finns som lösta exempel längre ned." Efter: "Verbala och abstrakta uppgifter kan du svara på längre ned, med lösningen efter svaret."

**e. Sökord:** logiks (720), logiks test (260), cubiks (170), talogy (90), cubiks test (50) och talogy test (50). Alla finns. Nej till "cubiksonline" (50), som är navigering till testplattformen.

**f. Konkurrenterna:** Talogy har en egen övningssida med exempel per nivå (rad 44, länkad). JobTestPrep anger tider per del. Vi har dem i tabellen. Inget nytt behövs.

**g. Tak:** 46,3 kB gzip. Kontrollsida: alva-labs-logiktest.

---

### 2.8 logiska-tester

**a. Exempel som tas bort:** de tre uppgifterna med lösningar, rad 145 till 167.

**b. Ytan:** 3 övningar med samma fråga och lösning: 1 Talserie 81, 27, 9, 3, ? (A 0, B 1, C 3, D 9; rätt B. A har räknat minus 3. C upprepar sista talet. D har gått baklänges.) 2 Omar och intyget (A "Omar gick inte kursen", B "Omar gick kursen", C "Det går inte att avgöra"; rätt A. B strider mot regeln. C: ett nej går att följa bakåt.) 3 Tulpanerna (Sant, Falskt, Går inte att avgöra; rätt Går inte att avgöra). Ytan står efter rad 143.

**c. Rubrikträdet:** oförändrat. H2 Logiskt tänkande `#logiskt-tankande`, H3 Vad forskningen säger om övning `#kan-man-ova-sig-till-ett-battre-resultat`.

**d. Ordagrant kvar:** rad 141 och rad 169 ("Lägg märke till vad uppgift 2 och 3 har gemensamt…", som nu syftar på övning 2 och 3 i ytan och därför står efter den).

Omskrivning, rad 143. Före: "Här är tre korta uppgifter, ett litet logiskt tänkande test gratis. Lös dem innan du öppnar lösningen." Efter: "Här är tre korta uppgifter, ett litet logiskt tänkande test gratis. Svara i rutan, så ser du lösningen direkt." Första meningen är ordagrann och bär sökorden "logiskt tänkande test" (110) och "logiskt tänkande test gratis" (50).

**e. Sökord:** logiktest (880), logiska tester (260), logiktest gratis (210), logiktest övning (210), logiskt tänkande (210), logiska tester gratis (170) och logiskt tänkande test (110). Alla finns (mätt). Nej till "logic exam" och "logical ability test".

**f. Konkurrenterna** (konkurrentanalysen): logiktester.se har hela provsimuleringar utan konto. Vi har smakprovet och nu ytan. Ingen ändring utöver ytan. Säljytan ska inte bli större.

**g. Tak:** 60,0 kB gzip. Kontrollsida: logiktest-exempel-med-losningar.

---

### 2.9 shl-test

**a. Exempel som tas bort:** induktivt rad 74 till 80, numeriskt rad 115 till 121 (tabellen rad 88 till 113 står kvar som underlag), deduktivt rad 131 till 137, och `<Ovning id="ded-schema" />` rad 141 (flyttar in i ytan).

**b. Ytan:** 4 övningar med samma fråga och lösning: 1 Induktivt (B3, D6, G12, K24; A till F), 2 Numeriskt (andelen kvinnor i IT; A till E; tabellen visas i övningen), 3 Deduktivt (Farid; A till D), 4 Schemauppgiften (`ded-schema`, brädet). Ytan står under H2 "Det induktiva deltestet", efter rad 72.

**c. Rubrikträdet:** oförändrat (SHL Verify i siffror, Fem deduktiva uppgifter gratis, Det induktiva deltestet, Det numeriska deltestet, Det deduktiva deltestet, Det som gör SHL annorlunda, OPQ, Vanliga frågor).

**d. Ordagrant kvar:** rad 70, 72, 82, 86, 88, 123, 127, 129, 139 och 143. "Gör övningen" efter rad 82, 123 och 139 (rad 139 öppnar övning 4).

**e. Sökord:** shl test (140) är sidans enda med volym. Det finns. Nej till "talent central test" och "opq tests" som egna formuleringar. OPQ har sin H2.

**f. Konkurrenterna:** JobTestPrep har hela SHL-liknande prov med tid (`deduktivt_research.md`). Det har vi i Premium, och kortet "Vill du öva mer?" nämner det. Inga påståenden om att våra uppgifter liknar SHL:s skarpa, eftersom vi inte har sett dem (läst i källa: SHL:s uppgifter är skyddade, rad 60).

**g. Tak:** 50,5 kB gzip. Kontrollsida: matrislogik-test-guide.

---

### 2.10 verbalt-test-guide

**a. Exempel som tas bort:** H3 Starka ord, nivårad, text, påstående, alternativ och lösning, rad 105 till 121. H3 Åsikt och fakta, samma, rad 125 till 139. Meningen på rad 141. `VerbalOvning id="verb-replokal"` (rad 91) står kvar under arbetsordningen, eftersom den är en hel text med tre påståenden och illustrerar just det stycket.

**b. Ytan:** 3 övningar: 1 Starka ord (dagens), 2 Åsikt och fakta (dagens), 3 Samband och orsak (ny, testansvarig kontrollerar):
> Texten: "Kundtjänsten fick en ny chef i mars. Under våren kortades väntetiden i telefon från åtta till fyra minuter."
> Påstående: "Väntetiden blev kortare tack vare den nya chefen."
> Alternativ: Sant, Falskt, Går ej att avgöra. Rätt: Går ej att avgöra.
> Lösning: Texten säger att två saker hände samma vår, inte att den ena ledde till den andra. Sant: att det hände samtidigt räcker inte som orsak. Falskt: texten säger inte heller att chefen saknade betydelse.

Ytan står under H2 "Den vanligaste fällan: din egen kunskap", efter rad 101.

**c. Rubrikträdet:** H2 oförändrade. H3 Starka ord `#starka-ord` och H3 Åsikt och fakta `#asikt-och-fakta` blir kort med samma text och id. Nytt kort: H3 Samband och orsak `#samband-och-orsak`.

**d. Ordagrant kvar:** rad 95, 97, 99 och 101. Kortens brödtext (ny):
- Starka ord: "Alla, alltid, aldrig, bäst och enbart är ofta starkare än texten. Hitta ordet i påståendet och se om texten säger lika mycket."
- Åsikt och fakta: "En åsikt i texten gör inte påståendet sant. Fråga dig vem som säger det och om texten bara återger en bedömning."
- Samband och orsak: "Att två saker hände samtidigt betyder inte att den ena orsakade den andra. Leta efter orden på grund av, ledde till eller därför."

Ytans inledning (ersätter rad 141): "Uppgifterna är skrivna för den här sidan och finns inte i våra test. Svara i rutan så ser du vilken mening i texten som avgör."

**e. Sökord:** verbalt (260), verbal förmåga (40, finns inte i dag), verbal förmåga test (40, placering 18,6 till 55,6), läsförståelse test (50) och verbalt test (20). Lägg "verbal förmåga" i en befintlig mening där det är sant. Efter rad 29, sista meningen, lägg till: "Det är din verbala förmåga i arbetet som prövas, inte hur många ord du kan." Nej till "meningskomplettering" (40), som är en annan uppgiftstyp vi inte har.

**f. Konkurrenterna** (`verbalt_research.md`): PracticeAptitudeTests (685 frågor) och JobTestPrep (över tusen) har fler engelska uppgifter. Vi hittade ingen svensk sida med lika många verbala uppgifter (läst i källa, kan ha missat någon). Lägg efter korten: "Banken har {BANK_PER_TYP.verbalt} verbala påståenden till egna texter. Grundnivån gör du gratis med konto, ett test om dagen."

**g. Tak:** 50,6 kB gzip. Kontrollsida: ordforstaelse-test.

---

## 3. Navigeringen

**Mål:** läsaren hittar en typ i förteckningen eller korten, gör övningen och kommer tillbaka.

**Dator (från 1 000 px):**
1. Innehållsförteckningen i sidospalten (`ib-sido` i `ArtikelRam.tsx`) visar H2 som i dag. Ytan går över spaltens bredd (1 120 px). När ytan är i bild döljs förteckningen med `visibility:hidden` och en kort tona, och den kommer tillbaka när ytan har passerat. Den finns kvar i DOM:en hela tiden. Den får aldrig ligga ovanpå ytan.
2. Ytan har en rad med övningarnas namn och nummer överst ("Övning 3 av 6"). Raden består av knappar (`<button>`), inte länkar, så att inga nya ankare skapas.
3. "Gör övningen" i ett kort är en riktig länk, `<a href="#ovning-3">`. Utan JS hoppar den till ytan, där övningen står i HTML. Med JS öppnas rätt övning och sidan rullar till ytans överkant.
4. Under domen i ytan finns "Läs om {typ}", en länk till kortets id (till exempel `#villkorskedja`), så att läsaren kommer tillbaka till texten.
5. En adress med `#ovning-N` öppnar övning N när sidan laddas. Ytans höjd är fast (den högsta övningens höjd, satt från serverns data), så att bytet inte flyttar något nedanför.

**Telefon (under 1 000 px):**
1. Förteckningen är som i dag.
2. Ytan i full bredd med fråga och underlag ovanför brädet, en övning i taget. Namnraden rullar i sidled och har inte fast position.
3. Inga fasta eller flytande element från ytan. Inget som täcker innehållet (Google: påträngande interstitialer, https://developers.google.com/search/docs/appearance/page-experience).
4. Korten står i en spalt.

**Id:n:** ytan `id="ovningar"`, övningarna `id="ovning-1"` till `ovning-n`. Kontrollera att inget H2- eller H3-id på sidan redan heter så.

---

## 4. Titlar och beskrivningar

**Rör dem inte.** Inget i datan talar för det. Tappet syns i placering, inte i klickfrekvens (konkurrentanalysen 2026-12-21, mätt). Varje title och description har kontrollerats mot den nya formen och stämmer fortfarande:

| Sida | Påståendet i beskrivningen | Stämmer efter |
|---|---|---|
| deduktivt-induktivt-test | "fem deduktiva format med lösning" | Ja, i ytan |
| numeriskt-test-guide | "de vanligaste uppgiftstyperna lösta steg för steg" | Ja |
| i-prov | "Gör sex uppgifter gratis, se deltesterna" | Ja |
| arbetspsykologiska-tester | "testtyperna med ett löst exempel var" | Ja |
| rotation-test-guide | "här ser du vikningen och tärningen lösas steg för steg" | Ja |
| aon-cut-e-test, cubiks-logiks-test, shl-test, logiska-tester, verbalt-test-guide | lösta exempel och uppgifter att öva på | Ja |

Enda fältet som ändras är `updated`, som sätts till deploydagen. Sajtkartans lastModified följer.

---

## 5. Kontrollista för slutgranskningen

Varje punkt går att köra som skript eller läsa av. "Före" är dagens live-HTML, som sparas innan push (`docs/rapporter/data/baslinje-ovningar-2027-01/<slug>.html`).

1. **Varje övning i HTML.** För varje sida och övning: frågan, varje alternativ, rätt svars text och lösningens första mening finns i serverns HTML (curl, ingen JS). Skriptet läser övningarnas data och söker i HTML:en. Krav: 100 procent.
2. **Inga gamla lösningsknappar.** `grep -c "<VisaLosning\|Visa lösning</summary>"` i de tio MDX-filerna ger 0, utom personlighetsexemplet, som inte har någon knapp.
3. **H2 oförändrade.** Listan av (text, id) för h2 före och efter är identisk, och innehållsförteckningen likaså.
4. **H3-id.** Varje H3-id som avsnitt 2 säger ska finnas, finns. De som utgår är exakt de som står i 2.x c.
5. **Ordagranna meningar.** Ett skript med meningarna som står som "Ordagrant kvar" i 2.x d (radnumren läses i filen före ändringen) hittar varje mening i HTML:en efter.
6. **Ordmängd.** Ord i `<main>` efter, dold text medräknad, är minst 95 procent av före. Undantag: deduktivt-induktivt-test, numeriskt-test-guide och i-prov, där skissens övningar ersätter de gamla, minst 85 procent.
7. **Strukturerad data.** JSON-LD är identisk före och efter, utom dateModified.
8. **Vikt.** gzip av HTML under taket i 2.0.
9. **Inget laddas vid tryck.** Spela in nätverket i Playwright: brädenas JS-bitar hämtas inte förrän ytan närmar sig bilden eller vid första tryck. Inget `fetch` för övningstext.
10. **Layout.** Lighthouse mobil, tre körningar per sida, median. CLS högst 0,01 både med och utan `#ovning-4` i adressen. LCP högst 100 ms sämre än före.
11. **Tid och tal.** Ytan och provet innehåller inte orden "klocka", "tidsgräns" eller "på tid" (Premiumraden undantagen), och rad 71 i aon-cut-e-test är rättad. Inga bankantal i MDX eller ytans text är inskrivna för hand (`grep -E "\b(758|900|2 ?045)\b"` i de tio MDX ger 0). Talen kommer ur `BANK_PER_TYP`.
12. **Händelser och diff.** `example_task_answered` kommer med slug och övnings-id, och "Gör övningen" ger sin händelse. `scripts/seo-diff-artiklar.ts` ger Fel 0, med varje undantag dokumenterat. Efter deploy visar URL-inspektionens live-test sista övningens lösning i den renderade HTML:en, för tre sidor per steg.

---

## 6. Risker, det jag inte kunde kontrollera och ägarens frågor

**Risker**
- **Text som bara ritas av klienten (hög påverkan).** Skissen ritar ytan med `createRoot`. Görs bygget likadant försvinner övningarna för Google. Punkt 1 och 12 i kontrollistan fångar det.
- **Fast höjd mot olika övningar (medel).** Om ytans höjd följer övningen blir det layoutskift vid laddning med `#ovning-N`. Punkt 10 fångar det.
- **Fler säljytor (låg till medel).** Kortet "Vill du öva mer?" plus provet kan ge fler uppmaningar än i dag. Krav: antalet länkar till konto, priser och Premium per sida ökar inte. Räkna före och efter.
- **Kärnuppdatering mitt i (okänd).** Kommer en kärnuppdatering i januari eller februari går effekten inte att skilja ut. Då läser vi av mot kontrollgruppen och väntar.

**Kunde inte kontrollera**
- Svenska sökresultat i dag. Jag har inte läst om SERP för sökorden. Konkurrentbilden är från 21 och 30 december.
- Om id:n för H3 har länkar utifrån. Search Console visar inga ankare.
- Om `bankbredd.test.ts` är grönt i dag (inte kört). Talen ovan är läsningen av konstanten.
- Fältdata för Core Web Vitals per adress. Trafiken är troligen för liten för CrUX. Därför används labbvärden.
- Att de nya och omgjorda övningarna har exakt ett rätt svar. Det granskar testansvarig: arbetspsykologiska 1 till 7, logiska 1 och 2, verbalt 3, cubiks 3.
- Googles sida om mobile-first är inte omläst i dag.

**Frågor som bara ägaren kan avgöra**
1. Får provets nya utseende vänta till 3 februari i de nio artiklar som inte har textlistor, så att vi har något att jämföra med? (Rekommendation: ja.)

Inget annat i planen kräver ägaren. Rättelsen på aon-cut-e-test rad 71 är en sakfelsrättelse, och den rör inte villkor, datalagring eller priser.
