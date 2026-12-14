# SEO-avstämning 14 december: titeltestet, gallerisystemet och yrkesexemplen

Skriven 2026-12-14 av SEO-strategen på ägarens begäran. Bygger på `docs/plan-serp-karnord-2026-12.md` (gällande ordning och besluten 14 dec kväll), `docs/analys-yrkessidor-2026-12-14.md` och `docs/analys-logiska-tester-2026-12-14.md`. Ingen produktkod är ändrad.

**Underlag**

- Search Console, 90 dagar (14 sep till 12 dec) och 28 dagar (15 nov till 12 dec), per fråga och sida. Dagsdata 24 nov till 13 dec för två generiska brevfrågor.
- Veckoserier för /personligt-brev-exempel/student, /cv-exempel/larare, /personligt-brev-exempel/larare och /cv-mallar/larare.
- Live-HTML för /personligt-brev-exempel/student och /cv-exempel/larare, hämtade en gång var 14 dec.
- Källkoden på grenen: `verktyg/rekryteringstester/layout.tsx`, `src/lib/seo/cv-kluster.ts`, `personligt-brev-exempel/[yrke]/exempel-data.ts`, artiklarnas frontmatter och länkar.
- Skissen `docs/design/skiss-gallerisystem-2026-12-14.html`.
- Webbsökning för konkurrenterna. **Den körs från USA** och visar inte det svenska sökresultatet. Den användes bara för att se vilka sidor som finns, inte deras plats.
- Skript utanför git: `avst/a1.mjs` till `a3.mjs` i sessionens scratchpad.

Search Console döljer sällsynta frågor. Tal per fråga visar bara den synliga delen.

---

## 1. Titeltestet på /verktyg/rekryteringstester

### 1.1 Vilka frågor sidorna delar i dag

Hubbens titel i dag: "Rekryteringstester: öva logik, I-provet och mer gratis" (55 tecken). logiska-tester har seoTitle "Logiska tester vid rekrytering: logiktest och gratis övning".

Hubben visades för 111 synliga frågor på 90 dagar, 2 094 visningar och 2 klick (sidans 71 klick kom nästan alla från dolda frågor). 59 frågor visar båda sidorna. Det som spelar roll:

| Fråga (90 d) | logiska-tester | Hubben | Vem vinner i dag |
|---|---|---|---|
| logiska tester gratis | 923 visn, 4 klick, plats 10,0 | 29, plats 29 | logiska-tester |
| logiktest gratis | 608, 2 klick, 9,8 | 45, plats 42 | logiska-tester |
| gratis logiktest | 414, 1 klick, 12,2 (19,8 senaste två veckorna) | 60, plats 47 | logiska-tester |
| logiskt test gratis | 347, 11,5 | 35, plats 32 | logiska-tester |
| rekryteringstester öva gratis | 333, 5 klick, 7,4 | 16, plats 8,0 | båda på sida 1, logiska-tester har klicken |
| rekryteringstester öva | 64, 11,8 | 39, **2 klick**, plats 10,5 | hubben |
| **begåvningstest gratis** | **276, 0 klick, plats 18,8** | 133, 0 klick, plats 44 | logiska-tester |
| rekryteringstester | 18, plats 69 | **643, plats 27** | hubben (arbetspsykologiska-tester 126, plats 31) |
| rekryteringstest | 55, plats 83 | **171, plats 23** | hubben |
| numeriskt test gratis | 10 | 107, plats 28 | numeriskt-test-guide, plats 23 |
| tester vid rekrytering | 24 | 89, plats 85 | arbetspsykologiska-tester, plats 39 |

Hubben har bara 327 visningar på frågor med "logi" i, och ligger på plats 29 till 73 på alla. logiska-tester har cirka 4 000 visningar och 17 klick på gratisorden.

### 1.2 Vilken sida passar avsikten för gratisorden

Den som söker "gratis logiktest" vill göra ett test, inte läsa en guide. Konkurrenterna som vinner (jobcannon, iprep, easy-quizzz) har testet som huvudsak. När hubben får ett spelbart prov (tidigast 7 jan) passar den avsikten bättre än en guide på 5 000 ord.

Men Google har redan valt logiska-tester för hela gratisfamiljen, och den sidan har också ett prov inbäddat. En titel med "logiktest" på hubben skulle ge två sidor med samma ord i titeln, där den ena ligger på plats 10 och den andra på 45. Det är exakt mönstret från yrkessidorna, där Google bytte sida 9 till 43 gånger per fråga och ingen av dem kom till sida 1.

### 1.3 Är samordnarens ändring rätt?

**Halvrätt.**

- **Rätt:** "logiktest" ska inte stå i hubbens titel nu. logiska-tester är under avläsning (18 till 22 dec) och står för klicken på gratisorden. Hubben vinner nästan inget på titeln, eftersom den ligger på plats 42 till 47. Mitt tidigare förslag tog för lätt på det.
- **Rätt:** hubben ska sikta på rekryteringstester och rekryteringstest. Där är den redan vår bästa sida, och där finns volymen.
- **Fel i underlaget:** "begåvningstest gratis" är inte hubbens ord i dag. logiska-tester ligger bättre (18,8 mot 44) och har dubbelt så många visningar. Ändå är det rätt att ge ordet till hubben, av två skäl: logiska-tester har 0 klick på det, så det finns inget att förlora, och ordet står inte i logiska-testers titel. Men det ska sägas som ett medvetet byte, inte som att hubben redan äger det.
- **Saknas:** titeln är inte hubbens flaskhals. Den innehåller redan "Rekryteringstester", "öva" och "gratis" och står ändå på plats 27. Det som flyttar hubben är provet först på sidan, serverrenderat, och fler länkar med ankartexten "rekryteringstester". Två ord ska hubben inte jaga: "tester vid rekrytering" (arbetspsykologiska-tester) och "numeriskt test gratis" (numeriskt-test-guide).

### 1.4 Rekommendation

**Titel, ord för ord (56 tecken):**

> Rekryteringstester och begåvningstest: öva gratis online

**Description (149 tecken):**

> Öva på rekryteringstester gratis: gör ett begåvningstest direkt på sidan utan konto och se nivå och andel rätt. Matris, verbalt, numeriskt med flera.

Den nya titeln tappar "I-provet". Hubben hade 1 visning på "i-provet gratis" på 90 dagar, och /artiklar/i-prov äger ordet.

**Ordägarskap:**

| Sida | Äger |
|---|---|
| /verktyg/rekryteringstester | rekryteringstester, rekryteringstest, rekrytering tester, öva på rekryteringstester, rekryteringstester online, gratis rekryteringstest, begåvningstest gratis, begåvningstest |
| /artiklar/logiska-tester | logiska tester, logiskt test, alla gratisord med logik eller logiktest, inklusive "gratis logiktest", rekryteringstester öva gratis (plats 7,4, 5 klick) |
| /artiklar/arbetspsykologiska-tester | arbetspsykologiska tester, tester vid rekrytering, tester rekrytering |
| /artiklar/numeriskt-test-guide | numeriskt test, numeriskt test gratis |

**Villkor för att pröva "gratis logiktest" på hubben 9 feb.** Alla tre måste vara uppfyllda:

1. Hubben är i topp 20 på "begåvningstest gratis" eller "rekryteringstester".
2. logiska-tester ligger fortfarande sämre än plats 15 på "gratis logiktest" (i dag 19,8 de senaste två veckorna).
3. logiska-tester har klarat backningsregeln.

Bytet görs då i första hand utan titeländring: en H2 på hubben ("Gratis logiktest: gör provet direkt") som tillägg, och en mening på logiska-tester med länken "gör ett gratis logiktest direkt" till hubben. Det är så man lämnar över ett ord mellan två egna sidor. Två titlar med samma ord gör det inte.

**När:** titeln byts cirka 14 dagar efter att provet gått live på hubben, med ägarens ja. Avläsning 14 och 28 dagar efter bytet. Backning om hubbens klick faller mer än 30 % på 14 dagar eller om logiska-tester tappar plats på sina gratisord.

---

## 2. Skissen av gallerisystemet: hur varje del hjälper SEO

Skissen följer analysen nästan punkt för punkt. Här är det som gör nytta, förklarat utan facktermer, och sedan det som måste rättas innan bygget.

### 2.1 Delarna och vad de gör för Google

1. **Yrkeskortens rubrik "CV för undersköterska".** Texten i en länk är det starkaste sättet att tala om för Google vad sidan bakom handlar om. I dag säger länkarna bara "Undersköterska". Med "CV för {yrke}" och "Personligt brev {yrke}" säger 89 + 89 länkar samma sak som folk söker på.

2. **Branscher med antal ("Vård och omsorg (17)").** Varje bransch blir en H2 och länkar till sin kategorisida. Google förstår då att kategorisidan äger "cv vård" och att yrkessidan äger "cv undersköterska". I dag vinner kategorisidan /cv-exempel/kategori/vard fler dagar på "undersköterska cv" än yrkessidan. Antalet visar besökaren att det finns mycket att välja på, och konkurrenterna gör likadant.

3. **Alla länkar i serverns HTML.** Google läser sidan som den kommer från servern. Står alla 89 yrken som vanliga länkar där, hittar och följer Google dem varje gång. I dag får varje yrkessida länkar från 1 till 3 sidor, och flera har inte genomsökts sedan september.

4. **Sökfältet.** Det är till för besökaren, inte för Google, och det är rätt så. Det filtrerar bara listan som redan finns, så inget göms. Det gör att fler hittar sitt yrke och stannar, vilket Google ser som att sidan svarar på frågan.

5. **H1-formlerna.** H1 är sidans huvudrubrik, och i dag står bara "Undersköterska" eller "Lärare". Med "CV för undersköterska: exempel och mall" och "Personligt brev för undersköterska: exempel" står frågan i rubriken, som hos jobseeker och cvkungen. Hubbarnas H1 "CV-exempel för 89 yrken" och "Personligt brev exempel för 89 yrken" bär huvudorden.

6. **Exemplet som text plus en riktig bild.** Texten låter Google läsa varje ord i exemplet. Bilden (webp ritad av PDF-motorn, alt "CV-exempel undersköterska") ger oss en plats i bildsöket och i bildkarusellen, där konkurrenterna syns och vi inte gör det. I dag har 92 av 92 bilder i CV-hubben tom alt-text.

7. **Mallarna på yrkessidan.** "CV-mall för undersköterska" blir en H2 med sex mallar synliga. Då kan sidan svara på "cv mall {yrke}" utan en egen mallsida, och vi slipper att två sidor slåss om samma fråga (i dag 213 sådana par). Det är också sidans köpknapp.

8. **Det inflyttade innehållet från mallsidan.** Rekryterarens tips, kompetenser, termer och system, utbildningsvägar och arbetsgivare, varje block med yrket i rubriken. Det är det som gör sidan djupare än konkurrenternas och som ska följa med när /cv-mallar/{yrke} slås ihop med 301. Utan det tappar vi det mallsidan rankar på.

9. **Förtroenderaden "Granskad av … · Senast uppdaterad …".** Google väger in vem som står bakom råd om jobb och pengar. Konkurrenterna visar namn och datum. Datumet måste vara sidans riktiga ändringsdatum och samma som i schemat, annars är det värt mindre än ingenting.

10. **Brödsmulan Hem › CV-exempel › Vård och omsorg › Undersköterska.** Den visar Google hur sidorna hänger ihop och syns som adressrad i sökresultatet. Den går inte längre via /exempel, som får noindex.

11. **Schema (Article, FAQPage, BreadcrumbList).** Article med bild och datum talar om vad sidan är och när den ändrades. BreadcrumbList ger brödsmulan i resultatet. FAQPage ger sedan 2023 inga utfällbara frågor i Google för vanliga sajter, men frågorna är fortfarande lätta för Google och AI-översikter att citera. Product och HowTo tas bort, och det är rätt: det finns ingen produkt per yrke och HowTo visas inte längre.

12. **Växeln CV / Personligt brev.** Två egna adresser för samma person, länkade åt båda hållen. Google ser att CV-sidan och brevsidan hör ihop men gör olika jobb. Det minskar att brevsidor visas för CV-frågor och tvärtom, vilket händer i dag ("lärare personligt brev" visar CV-sidan på plats 38).

13. **Grannyrkena (sex i samma bransch).** Varje yrkessida länkar till sex andra med yrket i länktexten. Det sprider styrka till svansen och hjälper Google att hitta sidor som sällan genomsöks.

### 2.2 Risker och det som måste ändras före bygget

| # | Risk | Ändring |
|---|---|---|
| 1 | **Växelns länk har `?mall=koppar` i adressen** (skissen visar `/personligt-brev-exempel/underskoterska?mall=…`). En sådan länk i HTML:en gör att Google hittar och genomsöker 40 varianter per sida, 7 000 adresser totalt | Länken i serverns HTML ska vara ren. Mallen förs över vid klick med JavaScript (lägg på parametern i klickögonblicket eller spara i sessionStorage). Ingen `<a href>` med `?mall=` någonstans |
| 2 | **Mallbyte på plats** med replaceState | Bra att adressen inte laddar om. Kanonisk adress utan parameter. Servern läser **inte** `?mall=`: sidan CDN-cachas ett dygn, och läser servern parametern blir sidan dynamisk och långsam. Parametern tillämpas först i webbläsaren |
| 3 | **Layoutskift** när mallen byts eller när `?mall=` tillämpas efter inläsning | Exemplet ska stå i en ram med fast A4-proportion, så att höjden inte ändras när mallen byts. Första visningen är alltid standardmallen. Mallbilderna har width och height (skissen har det) |
| 4 | **Filtren på /cv-mallar** (Gratis, Word, Foto, En spalt, familjerna) är länkar. Pekar de på `?filter=…` blir det tunna kopior av /cv-mallar | Bara Word, Foto och Enkla är riktiga sidor (de finns redan). Övriga filter är knappar som filtrerar på sidan, eller länkar till ett ankare. Ingen ny indexerbar adress utan egen sökavsikt |
| 5 | **Sökfältet utan JavaScript** "skickar formuläret till hubbens lista". Blir det `/cv-exempel?q=sköt` skapas sökresultatsidor som Google kan indexera | Formuläret pekar på ankaret `#yrken`, eller så får `?q=` noindex och kanonisk till hubben. Hellre det första |
| 6 | **Klientrenderade delar döljer text** | Exemplet, rekryterarens kommentarer, de inflyttade blocken och FAQ ska stå i serverns HTML. Panelen "Visa alla 40" och bladet får laddas i webbläsaren, eftersom de bara innehåller mallnamn. Branscherna som är "stängda" på hubben ska finnas i HTML:en som länkar, inte laddas vid klick |
| 7 | **"Visa alla 40" och miniatyrerna** | Ingen egen adress, så ingen tunn sida. Men 40 miniatyrer med alt-text på 178 sidor gör sidorna lika och spär ut bildsöket. Panelens miniatyrer har tom alt (skissen gör rätt) och laddas lat. Bara exemplets bild har alt med yrket |
| 8 | **Yrkeskortets bild** är HTML i skissen (`yk-bildfil hidden`) | Bygg den som riktig `<img>` i serverns HTML, webp 800 × 500, alt "CV-exempel {yrke}" respektive "Personligt brev exempel {yrke}", och lägg den i bildsajtkartan. Ingen CSS-bakgrund |
| 9 | **Synonymer på kortet** ("även vårdbiträde") | Bara synonymer som inte har en egen sida. vardbitrade har en egen sida med 12 klick. Står det som synonym till undersköterska säger vi åt Google att de är samma sak, och då slåss de mer |
| 10 | **Antalen i H1 och H2** ("89 yrken", "(17)") | Läses ur datan. Efter sammanslagningen av hemtjänst och kundtjänst blir det 87 |
| 11 | **Förtroenderaden** | Granskaren måste vara en riktig person med en sida (/authors/…). Datumet ska följa `dateModified`, och sajtkartans `lastModified` ska vara samma datum, inte byggdatumet |
| 12 | **LCP på mobil** | Det största elementet över vecket ska vara H1 eller exemplets text, inte en bild. Ingen förladdning av mallbilder. Mäts med `scripts/perf-inloggat.ts`-mönstret mot budgeten för publika sidor |
| 13 | **"Använd mallen"-länkarna** går till /verktyg/skapa-cv/start och /skapa-brev/start med parametrar | De sidorna är noindex och ska förbli det. Inget mer behövs |
| 14 | **Saknas i skissen:** norska sökningar | /cv-exempel/larare visas för "cv lærer" (167 visningar, plats 48 till 52). När den norska sajten byggs ska yrkessidorna ha hreflang mellan språken, så att Google visar rätt sida för rätt land |
| 15 | **Saknas i skissen:** text på hubbarna | Skissen visar "Ett helt CV att läsa" som stubbe. Den texten och FAQ måste finnas innan hubbarna går live, annars blir hubben en sida med bara kort |

---

## 3. Hur exemplen ska ranka på "personligt brev {yrke}" och "cv exempel {yrke}"

### 3.1 /personligt-brev-exempel/student

**Läget**

| | Värde |
|---|---|
| 90 dagar | 1 231 visningar, 1 klick, plats 32 |
| 28 dagar | 418 visningar, 0 klick, plats 29,6 |
| Title i dag | "Personligt Brev Exempel Student - Sommarjobb & Extrajobb \| Jobbcoach.ai" (75 tecken, kapas) |
| H1 | "Student" |
| Description | 155 tecken, säger "ATS-optimerat" |
| Innehåll | 2 951 ord, 11 av 12 bilder utan alt, Article + FAQPage + HowTo + BreadcrumbList |
| Exemplet | Emma, ekonomistudent, söker **sommarjobb** som säljare |
| Interna länkar | 11 från artiklar, oftast "Personligt brev för student" |

**Det viktigaste fyndet: sidan har aldrig rankat på "student".** Nästan alla visningar kom från de breda frågorna "personligt brev exempel" (232 visningar, plats 30) och "exempel på personligt brev" (184, plats 38). Där åt den av hubben. "personligt brev student" gav 1 visning på 90 dagar, och då på plats 64.

**Den 7 december slutade Google visa studentsidan för de breda frågorna.** Visningarna föll från cirka 20 om dagen till 1 till 5. Sedan dess visas bara hubben /personligt-brev-exempel för "personligt brev exempel", på plats 18 till 31. Kannibaliseringen har alltså löst sig av sig själv, åt rätt håll. Studentsidan ska inte försöka ta tillbaka de orden. Hubben ska ha dem.

**Sidan krockar också med tre egna sidor:**

- /personligt-brev-exempel/sommarjobb, på "personligt brev sommarjobb": sommarjobb plats 24, student plats 29. Studentbrevet är ett sommarjobbsbrev.
- /personligt-brev-exempel/gymnasieelev och kategorisidan /personligt-brev-exempel/kategori/student, på "ungdom"-orden.
- artiklarna personligt-brev-utan-erfarenhet och personligt-brev-exempel-situationer, på "utan erfarenhet" och "praktik".

**Konkurrenten:** jobseeker.com/sv/personligt-brev/exempel/student finns och lyfter studier och föreningsliv. Universitetens karriärsidor (LTU, SU) har exempel som PDF.

**Planen**

| | |
|---|---|
| Ord sidan äger | personligt brev student, personligt brev studenter, personligt brev extrajobb, extrajobb student |
| Ord sidan lämnar | personligt brev exempel (hubben), sommarjobb (/sommarjobb), ungdom och första jobbet (/gymnasieelev), utan erfarenhet (artikeln), praktik (situationsartikeln) |
| Title (55) | `Personligt brev student: exempel och tips för extrajobb` |
| H1 (36) | `Personligt brev för student: exempel` |
| Description (157) | `Personligt brev för student som söker extrajobb vid sidan av studierna: färdigt exempel med rekryterarens kommentarer och tips om hur kurser blir erfarenhet.` |
| Exemplet skrivs om | Samma Emma, men ett **extrajobb vid sidan av studierna** (helger och kvällar i butik eller café) i stället för sommarjobb. Det skiljer sidan från /sommarjobb. Samma persona som /cv-exempel/student (exempel-paritet) |
| Tillförs | En bild av brevet med alt "Personligt brev exempel student". Ett kort block "Så får du ihop studier och extrajobb i brevet" med tillgänglighet per vecka och hur kurser blir erfarenhet. 4 till 6 FAQ om student och extrajobb ("Ska jag skriva hur många timmar jag kan jobba?", "Räknas föreningsuppdrag som erfarenhet?"). Förtroenderaden |
| Tas bort | HowTo-schemat, "ATS-optimerat" ur description och ingress |
| Länkar ut | Upp till hubben med "fler exempel på personligt brev". Till /sommarjobb med "personligt brev för sommarjobb". Till /gymnasieelev med "personligt brev för gymnasieelev". Till artikeln om utan erfarenhet |
| Länkar in | Ankartexten i de 11 artiklarna ändras till "personligt brev för student" där den säger "student" eller "unga". Länk från cv-exempel-student-nyexaminerad och soka-sommarjobb med "personligt brev för student". /sommarjobb och /gymnasieelev länkar tillbaka med "personligt brev för student" |
| Slås ihop | Inget. /sommarjobb, /gymnasieelev och /student gör olika jobb när exemplen är olika. Prövas igen 9 feb: om /sommarjobb och /student fortfarande visas för samma frågor slås sommarjobb ihop in i student, eller tvärtom, efter vilken som har flest visningar på sina egna ord |
| 30 %-regeln | Gäller inte. Sidan har 1 klick på 90 dagar |

**Förväntad effekt.** Liten i visningar. Vi räknar med 100 till 250 visningar i månaden på student- och extrajobbsorden och en plats på sida 1 för "personligt brev student" (sökvolymen kontrolleras i Semrush). Den större vinsten är indirekt: hubben slipper konkurrens på "personligt brev exempel", och de tre närliggande sidorna får var sitt ord. **Avläsning** 14 och 28 dagar efter att ändringen gått live, och i helhetsavläsningen 23 feb.

### 3.2 /cv-exempel/larare

**Läget**

| | Värde |
|---|---|
| 90 dagar | 701 visningar, **6 klick**, plats 25,4 |
| 28 dagar | 316 visningar, 2 klick, plats 16,4 |
| Trend | 101 visningar veckan 7 dec mot 28 till 50 i september. Platsen gick från 37 till 12–19 när piloten gick live 17 nov |
| Title i dag | "CV för lärare: exempel och mall att fylla i" (43), pilotens formel |
| H1 | "Lärare" |
| Description | 136 tecken |
| Innehåll | 4 008 ord, 4 av 8 bilder utan alt, mallblocket från piloten med 16 H4 |
| Interna länkar från artiklar | **1**, från cv-exempel-yrken, som ska slås ihop med 301 |

**Frågorna (90 d):**

| Fråga | Visn | Bästa egna sida | Andra egna sidor |
|---|---:|---|---|
| cv lärare | 66 | cv-exempel/larare, 12,9 | cv-mallar/larare 26, brev/larare 35 |
| lärare cv | 62 | cv-exempel/larare, 12,8 | brev/larare 40 visn på plats 64 |
| lärare cv exempel | 29 | cv-exempel/larare, 13,6 | kategori/utbildning 18 visn |
| cv mall lärare | 23 | cv-exempel/larare, 15,3 | cv-mallar/larare |
| lärare personligt brev | 114 | brev/larare, 19,4 | **cv-exempel/larare 68 visn, plats 38** |
| cv grundskollärare | 40+ | cv-mallar/grundskollarare, 12,1 | brev/larare, cv-exempel/larare |
| cv lærer, lærer cv (norska) | 167 | cv-exempel/larare, 48–52 | – |

Kannibaliseringen här är tre sorter: CV-sidan visas för brevfrågor och brevsidan för CV-frågor, grundskollärare och lärare delar frågorna, och kategorisidan Utbildning tar en del av "lärare cv exempel".

**Konkurrenten:** jobseeker.com/sv/cv/exempel/larare, H1 "Lärare: CV-exempel & skrivhjälp", med författare och datum (uppdaterad 10 juli 2026), bra och dåligt exempel på arbetslivserfarenhet och en bild av CV:t. cvkungen och cv.se syntes inte för lärare i vår sökning, men den kördes från USA.

**Planen**

| | |
|---|---|
| Ord sidan äger | cv lärare, lärare cv, cv exempel lärare, cv mall lärare |
| Ord sidan lämnar | lärare personligt brev (/personligt-brev-exempel/larare), cv grundskollärare (/cv-exempel/grundskollarare), cv förskollärare (/cv-exempel/forskollarare), cv utbildning (kategorisidan) |
| Title | **Ändras inte.** "CV för lärare: exempel och mall att fylla i" är redan målformeln, och sidan har 6 klick |
| H1 (31) | `CV för lärare: exempel och mall`. Byts i omgången för sidor med minst 5 klick, 14 dagar efter de övriga, med 30 %-regeln |
| Description (157) | `CV för lärare med legitimation, ämnen och årskurser överst. Färdigt exempel med rekryterarens kommentarer, välj mall och ladda ner gratis som PDF eller Word.` Byts samtidigt med H1 |
| Tillförs | Bild av CV:t, alt "CV-exempel lärare", i Article och bildsajtkartan. Förtroenderaden. Mallremsan med sex mallar synliga i stället för tre länkar till /cv-mallar/prova. Ett block "Termer och system för lärare": lärarlegitimation och behörighet, Lgr22 och Gy11, IUP och extra anpassningar, lärplattformar som Unikum, Vklass och SchoolSoft. Ett block "Utbildningsvägar till lärare": lärarprogrammet, KPU och VAL. Faktan kontrolleras mot Skolverket och UHR innan publicering |
| Kortas | Pilotens mallblock har två listor med H4 som överlappar ("Vad rekryterare letar efter" och "Det här ska synas i CV:t", 16 H4). De blir ett block, "Det här letar rekryteraren efter hos en lärare", enligt skissen. Sidan går från cirka 4 000 till cirka 3 000 ord utan att något unikt försvinner |
| Rättas | "Var jobben finns för grundskollärare" blir "Var jobben för lärare finns" med Jobbkartans lärarsiffror, eller får en mening om att siffrorna gäller grundskollärare |
| Tas bort | HowTo-schemat |
| Länkar ut | Växeln till /personligt-brev-exempel/larare. "CV för grundskollärare", "CV för förskollärare" och "CV för specialpedagog" bland grannyrkena. Kategorisidan i brödsmulan |
| Länkar in | När cv-exempel-yrken slås ihop försvinner sidans enda artikellänk. Ersätts av minst tre: utbildning-i-cv ("CV för lärare" vid avsnittet om legitimation), fardigheter-kompetenser-cv och cv-profil-sammanfattning (ett lärarexempel med länken "CV-exempel för lärare"). /cv-exempel/grundskollarare och /forskollarare länkar med "CV för lärare". /personligt-brev-exempel/larare har redan länken |
| Slås ihop | /cv-mallar/larare är redan omdirigerad (piloten 17 nov). /cv-mallar/grundskollarare går till /cv-exempel/grundskollarare i ordinarie omgång. Lärare och grundskollärare behålls som två sidor: "cv grundskollärare" har egna visningar och egen ägare |

**Förväntad effekt.** Sidan har gått från plats 37 till 16 sedan piloten. Med H1, bild, förtroenderad och tre nya länkar är målet topp 10 på "cv lärare" och "lärare cv" till 23 feb, och 10 till 25 klick i månaden (i dag 2 till 3). Att brevfrågorna slutar visa CV-sidan ska synas som att /personligt-brev-exempel/larare tar "lärare personligt brev" ensam. **Avläsning** 14 och 28 dagar efter att H1 bytts, mätt mot de andra pilotsidorna samma dagar, och 23 feb.

### 3.3 Mallen för alla 89 + 89 sidor

**Genereras i kod, samma för alla**

| Del | CV-sidan | Brevsidan |
|---|---|---|
| Title | `CV för {yrke}: exempel och mall att fylla i`, reserv `CV för {yrke}: exempel och mall` | `Personligt brev {yrke}: exempel och tips`, reserv `Personligt brev {yrke}: exempel` |
| H1 | `CV för {yrke}: exempel och mall` | `Personligt brev för {yrke}: exempel` |
| Description | Mall med yrket i första halvan och en plats för en konkret detalj ur datan (110 till 158 tecken, kontrolleras i test) | Samma |
| Bild och alt | Webp ur PDF-motorn, `CV-exempel {yrke}` | `Personligt brev exempel {yrke}` |
| Schema | Article (image, author, dateModified), FAQPage, BreadcrumbList. Inget Product, inget HowTo | Samma |
| Brödsmula | Hem › CV-exempel › {kategori} › {yrke} | Hem › Personligt brev exempel › {kategori} › {yrke} |
| Mallremsan | Sex mallar, Linne och Björk först, ärliga etiketter, "Visa alla 40" | Samma, brevmallar |
| Växeln | Ren länk till brevsidan | Ren länk till CV-sidan |
| Grannyrken | Sex i samma kategori, sorterade efter visningar, ankartext `CV för {yrke}` | Ankartext `Personligt brev {yrke}` |
| Förtroenderad | Granskare och riktigt datum | Samma |
| Sajtkarta | Sidans riktiga datum och bilden | Samma |
| Kanonisk | Adressen utan parametrar | Samma |

**Skrivs per yrke (data, inte kod)**

| Del | Finns i dag? |
|---|---|
| Hjältens mening (vem exemplet är för, en konkret detalj) | Nej, skrivs för alla 178 |
| Detaljen i description | Kan tas ur befintlig data (system, certifikat), kontrolleras per yrke |
| Exemplet och rekryterarens kommentarer | Ja |
| Rekryterarens tips, kompetenser, termer, utbildning, arbetsgivare (CV-sidan) | Ja för 69 yrken i `yrkesmall-content.ts`. **20 yrken saknar det och måste skrivas** |
| FAQ, 4 till 8 frågor om just yrket | Delvis. Allmänna mallfrågor byts mot yrkesfrågor |
| Synonymer för kortet | Nej. Bara yrken utan egen sida |
| En mening som skiljer närliggande yrken (kock mot köksbiträde, barnskötare mot förskollärare, lärare mot grundskollärare) | Nej, skrivs för paren i analysen 4.3 |
| Kategori | Ja |

**Situationssidorna är ett undantag.** student, sommarjobb, gymnasieelev och liknande är inte yrken. De får titeln med ett tillägg som säger situationen ("… för extrajobb", "… för första jobbet") och måste ha exempel som skiljer sig åt, annars slåss de som i 3.1.

**Ordning**

1. Vecka 51: alt-text, sajtkartans datum, stadare i sajtkartan. Det är redan beslutat.
2. Vecka 1: brevsidornas titel, H1 och description i kod för de 75 sidor som har färre än 5 klick, studentsidan med dem. CV-sidornas H1 för alla utom de 21 sidor som har minst 5 klick.
3. Vecka 3: de 21 sidorna med minst 5 klick, bland dem /cv-exempel/larare.
4. Vecka 3 till 6: den nya yrkessidan enligt skissen. CV-sidorna först, brevsidorna när /personligt-brev-mallar finns.
5. 20 yrken får sitt yrkesinnehåll skrivet innan deras /cv-mallar-sida slås ihop.

**Förväntad effekt för hela mallen** (samma mål som i analysen av yrkessidorna):

- Andelen visningar på yrkesfrågor som ligger på plats 1 till 10 går från cirka 25 % till 50 % till 23 feb.
- Klick från yrkesfrågor går från 16 på 90 dagar till 200 i månaden.
- Färre än 5 sidbyten på 28 dagar för de 20 största yrkesfrågorna.

**Avläsning:** 14 och 28 dagar efter varje steg, med `gsc-yrke-pilot.mjs`, och helheten 23 feb.

---

## 4. Det ägaren behöver avgöra

1. **Hubbens titel.** "Rekryteringstester och begåvningstest: öva gratis online" byts cirka 14 dagar efter att provet gått live. Kräver ägarens ja.
2. **Studentbrevet skrivs om** från sommarjobb till extrajobb. Det är text per yrke och går till copywritern, med samma persona i CV och brev.
3. **Granskaren på förtroenderaden:** vem står där, och finns en författarsida?
