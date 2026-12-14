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

## 4. Det ägaren behöver avgöra (besvarat 14 dec, se avsnitt 5)

1. **Hubbens titel.** "Rekryteringstester och begåvningstest: öva gratis online" byts cirka 14 dagar efter att provet gått live. Kräver ägarens ja.
2. **Studentbrevet skrivs om** från sommarjobb till extrajobb. Det är text per yrke och går till copywritern, med samma persona i CV och brev.
3. **Granskaren på förtroenderaden:** vem står där, och finns en författarsida?

---

## 5. Verifiering av svepet (2026-12-14, sent)

Ägarens beslut för svepet:

- Allt byggs i ett svep, med upp till tre Opus-agenter, och SEO gör slutkontrollen före push.
- Alla /cv-mallar/{yrke} slås ihop med 301 på en gång.
- De 21 sidorna med klick byter titel samtidigt som de övriga.
- Synonymerna slås ihop.
- Brevet får en gratis nedladdning per konto.
- Studentbrevet skrivs om.
- Jobbansökan, figursidan, matrislogik och en artikel om Alva Labs personlighetstest ingår.
- Hreflang och bakåtlänkar utgår.

Avsnitt 3.3 och 4 ovan gäller med de rättelser som står här.

**Underlag:** Search Console 90 dagar (14 sep till 12 dec, per fråga och sida och per sida), koden på grenen (`next.config.ts`, `src/app/sitemap.ts`, `src/lib/authors.ts`, `src/lib/blog.ts`, `src/lib/jobbkartan/*`, `cv-mallar/yrkesmall-content.ts`, `exempel-data.ts`), docs/qa/faktagranskning-2026-11 och `docs/beslut-innehall-saas-lead-2026-12-03.md`. Skriptet ligger i scratchpad (`avst/b1.mjs`).

### 5.0 Två saker som stoppar svepet om de inte löses först

1. **Julregeln.** `docs/beslut-innehall-saas-lead-2026-12-03.md` säger:
   > Sista publicering 14 dec; inget publikt ändras 15 dec till 3 jan, inte heller komponenter, utom rättningar av fel och backningar.

   Svepet bryter mot den. Antingen upphäver ägaren regeln uttryckligen, eller så pushas svepet tidigast 4 jan. **Min rekommendation är push måndag 4 januari:**
   - Avläsningen av logiska-tester (18 till 22 dec) blir då ostörd.
   - 69 omdirigeringar och 178 nya yrkessidor går inte live när ingen bevakar dem.
   - Bygget kan pågå under julen på grenen.
2. **Granskaren kan inte vara en av författarna i `authors.ts`.** Se 5.6.

### 5.1 Motsvarande sammanslagning för personliga brev

**Redan klart:** de 32 gamla /artiklar/personligt-brev-{yrke}-adresserna är 301 till yrkessidorna och har 0 visningar på 90 dagar. Det enda att göra är att städa två dubbletter i `next.config.ts` (lakare och kurator står två gånger).

**Slås ihop med 301:**

| Från | Till | Belägg (90 d) | Vart innehållet tar vägen |
|---|---|---|---|
| /artiklar/personligt-brev-exempel-generella | /personligt-brev-exempel | 899 visn, 0 klick, pos 44. Delar 51 frågor med yrkesbreven och vinner 2 | Det allmänna brevet blir hubbens avsnitt "Ett allmänt personligt brev att utgå från" |
| /artiklar/personligt-brev-jobbansokan | /personligt-brev-exempel | 1 796 visn, 0 klick. Toppfrågorna är brevexempel ("personligt brev exempel" pos 18,7, "bra personligt brev exempel" 16,7, "ansökningsbrev exempel" 15,5) | Exemplen går till hubben. "Personligt brev" och "skriva personligt brev" (pos 25 till 26) går som tillägg till skriva-personligt-brev-guide, som äger de orden. Ansökan som helhet går till nya /artiklar/jobbansokan |
| /artiklar/fardiga-personliga-brev (**nytt förslag**) | /personligt-brev-exempel | 0 visningar på 90 dagar trots 4 533 ord, alltså troligen inte indexerad. Gör samma jobb som hubben | De tre färdiga breven och "vilka stycken du kan behålla" går till hubbens avsnitt med det allmänna brevet |
| /artiklar/personligt-brev-mall-gratis | /personligt-brev-mallar | 395 visn, 0 klick (redan beslutat) | Strukturen i fyra delar, enligt plan D |
| /personligt-brev-exempel/hemtjanst | /personligt-brev-exempel/**hemtjanstpersonal** | hemtjanstpersonal 428 visn, 4 klick, pos 9,2 mot hemtjanst 287 visn, 1 klick, pos 11,2. På "hemtjänst personligt brev": 9,4 mot 11,7 | Brevet med bäst text behålls. Titel och H1 säger "hemtjänst". **Analysen 4.3 föreslog /hemtjanst. Datan säger tvärtom, så den rättas här** |
| /cv-exempel/hemtjanst, /cv-mallar/hemtjanst, /cv-mallar/hemtjanstpersonal | /cv-exempel/hemtjanstpersonal | cv: 175 mot 111 visn. Paritet med brevet | Ett hopp direkt, ingen kedja via /cv-exempel/hemtjanst |
| /personligt-brev-exempel/kundtjanst | /personligt-brev-exempel/**kundtjanstmedarbetare** | 196 visn, 2 klick, pos 7,5 mot 69 visn, 0 klick, pos 12,9 | Samma rättelse av analysen: medarbetarsidan behålls |
| /cv-exempel/kundtjanst, /cv-mallar/kundtjanst, /cv-mallar/kundtjanstmedarbetare | /cv-exempel/kundtjanstmedarbetare | cv: 205 mot 70 visn | Ett hopp |
| /cv-exempel/stadare (och /cv-mallar/stadare om den finns) | /cv-exempel/lokalvardare | Brevet för städare är redan 301 till lokalvårdare. CV för städare har 74 visn och lokalvårdare 209. Exempel-paritet kräver samma persona | Posten `stadare` i brevdatan tas bort |

**Differentieras, ingen 301:**

| Sida | Skäl (90 d) | Åtgärd |
|---|---|---|
| /artiklar/personligt-brev-butik | 1 840 visn, **42 klick**, skyddad. Äger "personligt brev matbutik" (pos 6) och "personligt brev ica" (pos 4,5) | Rörs bara genom tillägg: länkarna "personligt brev för butiksbiträde", "personligt brev för butikssäljare" och "CV för butiksbiträde". Den visas för "butiksbiträde cv", och länken lämnar över ordet |
| /artiklar/personligt-brev-folkhogskola | 543 visn, **36 klick**, pos 6,2, skyddad | Orörd, utom en länk från utbildningsartikeln |
| /artiklar/personligt-brev-utbildning | 405 visn, 6 klick, skyddad | Äger högskola och YH. Tillägg: en länk till folkhögskoleartikeln |
| /artiklar/personligt-brev-exempel-situationer | 322 visn, 0 klick, pos 18,7 | **Plan C6 rättas.** Titeln ska inte ta "utan erfarenhet" och "spontanansökan", som har egna artiklar (personligt-brev-utan-erfarenhet och personligt-brev-spontanansokan, 63 visn på "spontanansökan mall"). Ny seoTitle mot det sidan ensam har: praktik, intern ansökan och karriärbyte. Avsnittet om att söka utbildning länkar till utbildningsartikeln |
| /personligt-brev-exempel/aldreboende och /underskoterska | aldreboende 1 002 visn, **9 klick**, vinner "personligt brev undersköterska" (pos 11,4) | Enligt analysen 4.3: aldreboende tar "äldreboende" och "äldrevård" i titel och H1, underskoterska får formeln. 30 %-regeln gäller |
| /student, /sommarjobb, /gymnasieelev | Delar "personligt brev sommarjobb" och "ungdom" | Enligt 3.1: student tar extrajobb, sommarjobb tar sommarjobb, gymnasieelev tar första jobbet. Länkar åt alla håll |
| Yrkespar | butikssaljare och saljare (203 delade visningar), barnskotare och forskollarare (166), lagerarbetare med lagerchef och terminalarbetare (92 och 61), ingenjor och civilingenjor (50, civilingenjör syns även på "projektledare personligt brev" pos 24), sjukskoterska, specialistsjukskoterska och underskoterska (57 till 63), vardbitrade, boendestod och hemtjanstpersonal | Titel och H1 med det egna yrket, en mening som skiljer dem åt, och en länk med grannyrket i ankartexten. Ingen sammanslagning, för det är olika jobb |
| /personligt-brev-exempel/kategori/* | kategori/utbildning visas för "lärare personligt brev" (pos 79) | Kategorisidorna tar branschorden, och yrkena länkas med "Personligt brev {yrke}" |

### 5.2 Nedkortningarna

| Förslag | Vad texten rankar på i dag | Beslut |
|---|---|---|
| /cv-mallar från cirka 5 900 till 1 200–1 800 ord | 1 603 visn, 5 klick, pos 24,5. 686 av 1 299 synliga visningar är huvudorden. Svansen gäller mallens form: "cv mallen" 92, "mall för cv" 75, "cv mall exempel" 44, "ladda ner", "pdf", "2026", "enkel". **Ingen synlig fråga hänger på de cirka 70 yrkesrubrikerna**, som är merparten av orden | **Ändras.** Yrkesblocket försvinner som text och blir länkar, eftersom innehållet flyttar till yrkessidorna där det rankar. Guidetexten om att välja mall står kvar i sin helhet om den är unik (uppskattat 1 800 till 2 500 ord). Inget tak i ord: målet är att inget unikt stryks |
| FAQ från 21 till 8–10 | Alla 21 handlar om mallar | **Ändras till 12–14 på sidan.** Inga frågor raderas. "Behöver jag foto?" flyttar till /cv-mallar/foto, "Kan jag använda Words egna mallar?" till /cv-mallar/word, "Hur lång ska mitt CV vara?" till hur-skriver-man-cv. Dubbletter slås ihop ("redigera senare" och "byta mall"). FAQPage-schemat följer |
| /cv-exempel/larare från cirka 4 000 till 3 000 | 701 visn, 6 klick | **Ändras.** Det är min egen siffra från avsnitt 3.2, och den stryks. Bara de två överlappande listorna med 16 H4 slås ihop. Varje unik uppgift står kvar, och ordantalet blir det det blir. Samma regel gäller alla yrkessidor |
| cv-exempel-yrken till /cv-exempel | 388 visn, 0 klick, pos 55. Toppfrågan "cv exempel" (pos 49) är hubbens ord | **Bekräftas.** Rådet per bransch flyttar till kategorisidorna och till hubbens bransch-H2. 3 286 ord, så kategorisidorna får det mesta |
| personligt-brev-exempel-generella till hubben | se 5.1 | **Bekräftas** |
| personligt-brev-jobbansokan till hubben | se 5.1 | **Bekräftas, med uppdelning** i hubben, skriva-personligt-brev-guide och jobbansökningssidan. Inget av de 3 321 orden stryks utan att vara prövat mot målsidan |
| skriva-cv-guide till hur-skriver-man-cv | 2 834 visn, 0 klick, pos 56. Enda starka frågan är "vilken är den bästa sidan för att skapa ett cv?" (84 visn, pos 7,4). hur-skriver-man-cv: 712 visn, 2 klick, pos 29 | **Bekräftas.** Taket 4 500 ord (3 419 + 3 855 ord i dag) gör att det unika ryms. Avsnittet som svarar på "bästa sidan för att skapa ett cv" flyttas ordagrant |

**Hubben för brev får mer text än 1 200–1 800 ord.** Det allmänna brevet och de tre färdiga breven är själva produkten för den som söker "personligt brev exempel". Riktvärdet är 2 000–3 000 ord efter galleriet. Allt som inte är exempel går till guiderna.

### 5.3 Skrivjobbet per yrke och Jobbkartan

**Det som får sidorna att ranka är strukturen, inte mer text.** Sidorna har redan 2 700 till 4 000 ord och egen text per yrke (analysen avsnitt 1). Det som fattas är en sida per fråga, en H1 med frågan, en bild och länkar. Skrivjobbet ska därför vara mindre och mer exakt än i 3.3:

| Del | 3.3 sa | Nu |
|---|---|---|
| Hjältemening | 178 | **178, kvar.** En mening, kort, med en detalj ur exemplet. Kan skrivas ur `seoIntro` |
| FAQ | 4–8 per yrke | **4 per CV-sida och 3 per brevsida, bara om de är unika.** 1 000 mallade frågor över 178 sidor är det mönster Googles uppdateringar för massproducerat innehåll slår mot. Har ett yrke inget eget att fråga om får det färre. Befintliga yrkesfrågor i datan används först |
| Synonymer | alla | Bara yrken utan egen sida (5.1) |
| Yrkesinnehåll | 20 yrken | **15 saknar det** i `yrkesmall-content.ts`: aldreboende, civilingenjor, gymnasieelev, loneadministrator, vaktmastare, socionom, stodpedagog, chauffor, it-tekniker, telefonforsaljare, diskare, snickare, elektriker, vaktare och stadare. stadare slås ihop (5.1), så det blir **14** |

**Jobbkartan som källa och länkmål.**

- **Hur den fungerar i dag:** /jobbkartan är en enda adress. Vyerna ligger i `#vy-…`, så Google ser bara en sida. Yrkessidorna kopplas till SSYK i `src/lib/jobbkartan/yrkesKoppling.ts`, som är handverifierad men bara har **15 av 89 yrken**. Datan finns för 429 SSYK-koder i `public/jobbkartan/data/yrke` (anställda per län, kön och lön per region från SCB) plus Arbetsförmedlingens annonser.
- **Kopplingen utökas.** Varje yrke med en entydig SSYK-kod kopplas, enligt filens regel "hellre färre sidor med rätt data än fel data", med vitest som i dag. Uppskattningsvis 60 till 70 av 87.
- **Ett serverrenderat block per yrke:** "Så många arbetar som {plural} i Sverige", största länen, andel kvinnor och män, medellön när yrket är en enda kod, och antal lediga jobb. Källraden ska vara synlig: "Källa: SCB (yrkesregistret, lönestrukturstatistiken) och Arbetsförmedlingen, hämtat {datum}". Det är unik och sann text per yrke som inte behöver skrivas för hand, och konkurrenterna har den inte.
- **Ankartext från yrkessidan:** "Lediga jobb och lön för {plural} på Jobbkartan". Länken går till hashvyn som i dag.
- **Tillbaka från /jobbkartan:** en serverrenderad lista "CV och personligt brev per yrke" med länkarna "CV för {yrke}" (i dag länkar sidan bara till /cv-exempel). Listan läggs efter kartan som tillägg.
- **Schema:** inget nytt på yrkessidorna. Synlig text och källrad räcker, och Occupation-schemat ger inget utökat resultat som vi kan räkna med. På /jobbkartan kan ett `Dataset`-schema med SCB och Arbetsförmedlingen som källa läggas till som tillägg, efter att licenserna kontrollerats.

**Externa källor för yrkesfakta.** Varje påstående om legitimation, utbildning, certifikat eller lag ska ha en sådan källa, enligt faktagranskningen i november:

- Socialstyrelsen: legitimationer och undersköterskans skyddade yrkestitel.
- Skolverket: lärarlegitimation, läroplaner.
- UHR: utbildningar och behörighet.
- Myndigheten för yrkeshögskolan.
- Arbetsförmedlingen: yrkesbeskrivningar och yrkesprognoser.
- SCB: SSYK och lön.
- Arbetsmiljöverket: truck, heta arbeten, arbetsmiljöutbildningar.
- Transportstyrelsen: körkortsbehörighet och YKB.
- Elsäkerhetsverket: auktorisation.
- Polismyndigheten och länsstyrelsen för bevakningsyrken.
- Fackförbund och branschorgan bara som komplement, aldrig som enda källa för krav.

### 5.4 Personlighetstestet

| Rättelse | Rör den sidor som rankar? | Så görs den säkert |
|---|---|---|
| "Profilen mot sex kravprofiler" under Hela testet stämmer inte (`page.tsx` rad 462) | /verktyg/personlighetstest har 201 visn och 10 klick, men raden står i trappan och inte i title, H1 eller H2. Ingen synlig fråga hänger på den | **Bygg funktionen**, alltså kravprofilerna i resultatet för hela testet (`kravUtfall` på samma `BigFiveScores`). Då blir raden sann utan textändring, och det är ett tillägg i produkten. Hinns det inte i svepet tas raden bort ur trappan: ett felaktigt löfte är ett fel, och fel får rättas trots tilläggsregeln |
| Tiderna 10 och 25 min mot uppmätt cirka 6 och 12 | Samma sida. Talen läses ur `testConfig.ts` och syns i trappan och FAQ | Sätt 7 och 15 minuter i konfigurationen, avrundat uppåt. Det är en rättning av fel. Inga rubriker ändras |
| "Stabilitet" i provet mot "Känslomässig särbarhet" i hela testet | Ingen sökning hos oss på något av orden. Provet är publikt, hela testet är inloggat och indexeras inte | **Namnet blir "Känslomässig stabilitet"**, som tal där högt betyder lugn (100 minus särbarhet), i hela testet och i det nya Big Five-avsnittet. Provets kortform "Stabilitet" står kvar, så ingen publik text skrivs om. "Känslomässig stabilitet" är den vedertagna svenska benämningen på den vända skalan, och den förklarar sig själv. Särbarhet låter som en brist. Big Five-avsnittet nämner Neuroticism inom parentes en gång för sökordet |
| 13 tankstreck i `interviewTips` (`insights.ts`) | Nej, texten är inloggad | Rättas fritt. Det måste göras innan ett kort ur hela testet visas som exempel på den publika sidan (avsnitt 4.4 i personlighetsplanen) |

### 5.5 Logikklustret i svepet

| Del | Krock? | Beslut |
|---|---|---|
| logiska-tester | Rörs inte. Avläsning 18 till 22 dec | Ingen ändring i svepet. Inga nya länkar till eller från sidan förrän efter 5 jan, utom länk 10 i personlighetsplanen, som väntar |
| matrislogik-test-guide | Rankar på plats 45 till 60 och har gett 0 klick i fyra veckor (56 klick på 90 dagar, nästan alla i oktober). Delar inga huvudord med logiska-tester | **Kan gå live i svepet.** Titeln får inte innehålla "logiska tester", "logiktest", "gratis" eller "matrigma" |
| Figursidan /artiklar/logiskt-test-figurer | Tar "logiskt test figurer" från logiska-tester (pos 13) och exempelsidan. `src/lib/blog.ts` saknar datumspärr, så filen publiceras när den pushas | **Byggs i svepet. Går live med svepet om pushen sker 4 jan eller senare** (5.0). Om pushen sker före 23 dec hålls filen utanför. Den länkas från logiska-tester först efter avläsningen 5 jan |
| Provet på hubben (väg a) | Hubben ligger på plats 42 till 47 på gratisorden och tar inga klick från logiska-tester. Allt är tillägg | **I svepet**, med ny description |
| Hubbens titel | Hubben är en testsida med 71 klick | **Det enda som väntar: 14 dagar efter pushen,** som en egen commit. Hubbens klick kommer nästan bara från dolda frågor, och om titel och prov byts samma dag går det inte att avgöra vad som orsakade en förändring. Det är mitt beslut enligt ägarens punkt 2 |
| Alva Labs personlighetstest (ny artikel) | alva-labs-logiktest har 356 klick | **I svepet.** Logikartikeln får bara en tillagd länk i avsnittet "Personlighetstestet i samma utskick". Stoppregel −30 % på 14 dagar |

### 5.6 Granskaren

- **Fynd:** `src/lib/authors.ts` rad 2 säger ordagrant:
  > Alla författare är fiktiva personer skapade för E-E-A-T SEO-optimering

  Helena Andersson, Johan Lindberg och Linda Eriksson har författarsidor (/authors/[slug], i sajtkartan) och tilldelas varje artikel automatiskt med en hash (`getAuthorForArticle`). De står i artikelns byline och i Article-schemat som Person med påhittade meriter ("Certifierad karriärcoach", "Senior rekryteringskonsult"). Det gäller alla 153 artiklar, fast frontmattern säger "Teamet på jobbcoach.ai".
- **Rekommendation: ingen av dem står som granskare.** "Granskad av {namn}" är ett påstående om att en människa med de meriterna har kontrollerat sidan. Det har inte hänt, och personen finns inte.
  - Det strider mot faktagranskningen i november, som bytte ut påhittade uppgifter mot sanna (till exempel Northvolt och Skanska).
  - Det strider mot Googles riktlinjer om vilseledande uppgifter om upphovspersoner. Upptäcks det kostar det förtroende på hela domänen, inte bara på yrkessidorna.
- **I stället:**
  - Raden blir "Granskad av redaktionen på jobbcoach.ai · Senast uppdaterad {datum}", med länk till en sida eller ett avsnitt på /om-oss som beskriver hur exemplen granskas (rekryterarens perspektiv, källor, faktagranskning).
  - Vill ägaren ha ett namn ska det vara en verklig person som har granskat, med sitt riktiga namn och sin riktiga roll.
  - I schemat är `author` organisationen jobbcoach.ai.
- **Det befintliga problemet i artiklarna** är större än yrkessidorna. Byline och schema med fiktiva personer bör bytas till organisationen i samma svep. Det är ingen SEO-risk att ta bort dem: /authors-sidorna har ingen trafik att tala om (1 visning på 90 dagar i underlaget). /authors/* får 301 till /om-oss.

**Det här kräver ägarens beslut innan spår B bygger förtroenderaden.**

### 5.7 Annat som är oklart eller fel i planerna

1. **/personligt-brev-exempel/stadare ska inte in i sajtkartan** (plan, Gällande ordning, Fas 0). Adressen är 301 till lokalvardare (`next.config.ts` rad 490). Analysen såg "okänd för Google", vilket är rätt för en omdirigerad adress. Raden stryks ur planen.
2. **Omdirigeringen av /cv-mallar/{yrke} får inte vara ett jokertecken.** /cv-mallar/enkla, /foto, /word och /prova ska stå kvar. Alla 77 /cv-mallar-sidor med visningar har en motsvarande /cv-exempel-sida, så listan blir explicit, med ett hopp och utan kedjor (5.1).
3. **Backning per sida måste gå** när 21 titlar med klick byts samtidigt. Titlarna genereras i kod, så det behövs en lista för undantag per slug (gammal titel och gammal H1) som en backning kan slå på för en enskild sida utan att röra de andra.
4. **Brevets gratisnedladdning kräver en migrering:** en räknare per konto, som `free_cv_exports_used`, skyddad på samma sätt. Det är prodmigrering, och det stående ja:t från november gällde under ägarens frånvaro. Ägarens ja behövs för just den här. Samtidigt ska alla texter som säger "nedladdning ingår i Premium" för brev ändras: /priser, gratis-copy, paket-copy, betalväggarna, /verktyg/personligt-brev, startflödet och ett tiotal artiklar. Brevvisarens "Gratis, även som Word." blir sann och står kvar. Artiklar som rankar ändras bara i den meningen som är fel.
5. **Pilotens avläsning 12 jan försvinner** när alla 301:or går samtidigt. Det är ägarens beslut. Det vi tappar är en kontrollgrupp. Mätningen i stället: före och efter för hela gruppen mot sajtens icke berörda sidor, 14 och 28 dagar efter pushen.
6. **Jobbansökningsklustret:** planen sa att volymen för stödsidorna skulle kontrolleras i Semrush. Utan det byggs i svepet bara pillarsidan, mejlexemplet på soka-jobb-via-mail (tillägg) och de stödsidor som redan finns. Inga nya stödsidor på gissad volym.
7. **Arbetsytan och produktionen:** tre agenter samtidigt får inte köra var sin `next build` eller dev-server i samma kopia, och ingen testlast får gå mot produktion. Under bygget kör varje agent bara tsc och berörda vitest. Build, full vitest, klicktest och prestanda körs en gång i slutkontrollen.
8. **Antalen i H1** ("89 yrken") blir 87 efter sammanslagningarna och ska läsas ur datan.
9. **De skyddade sidorna i svepet:** alva-labs-logiktest, matrigma-test, map-test-personlighetstest, styrkor-svagheter-intervju, personligt-brev-butik, personligt-brev-folkhogskola, soka-jobb-via-mail, motivationsbrev-exempel och uppsagningsbrev-mall får bara tillagda meningar. Diffen ska bara visa tillagda rader.

---

## 6. Arbetslistan för svepet

Tre spår för tre Opus-agenter. Varje fil ägs av ett spår. Där två spår behöver samma fil skriver bara ägaren, och de andra lämnar sina rader i en egen modul som ägaren importerar.

**Gemensamma regler**

- Gren `feat/svep-serp-2026-12` från main. Varje spår committar bara sina filer.
- Svenska facktermer och inga tankstreck i text.
- Produktfacit (faktagranskningen 2026-11) gäller för allt som sägs om produkten.
- Under bygget bara tsc och berörd vitest.
- Ingen push. SEO gör slutkontrollen.

### Spår A: gallerierna och hubbarna

**Äger:** `src/components/galleri/*` (ny), `src/app/(public)/cv-mallar/page.tsx` och `components/*` utom stilsidorna, `src/app/(public)/personligt-brev-mallar/*` (ny), `src/app/(public)/cv-exempel/page.tsx` och `kategori/*`, `src/app/(public)/personligt-brev-exempel/page.tsx` och `kategori/*`, `src/app/(public)/exempel/*`, `src/lib/seo/redirects-svep-a.ts` och `src/lib/seo/sajtkarta-svep-a.ts` (nya), samt skriptet för yrkeskortens bilder.

1. Komponentkitet enligt skissen: mallkort, yrkeskort med webp-bild och alt, branschchip, sökfält (formuläret till `#yrken`, ingen `?q=`) och filter (Word, Foto och Enkla som länkar, övriga som knappar). Klart först, eftersom spår B använder det.
2. /exempel får noindex, follow och lämnar sajtkartan. Brödsmulorna går via kategorin.
3. /cv-mallar: galleriet först, ItemList över de 40 designmallarna, yrkesblocket som länkar "CV för {yrke}", guidetexten kvar, FAQ 12–14 (5.2). Frågorna som flyttar lämnas till spår C (artiklar) eller till stilsidornas ägare (spår A).
4. /personligt-brev-mallar enligt den godkända skissen, plus 301 från personligt-brev-mall-gratis via `redirects-svep-a.ts`.
5. Hubbarna /cv-exempel och /personligt-brev-exempel:
   - Kort, branscher som H2 med antal ur datan, alla länkar i serverns HTML, alt-text.
   - "Ett helt CV att läsa".
   - Brevhubbens avsnitt med det allmänna brevet och de tre färdiga breven (5.1). Texten skriver spår A ur källfilerna. Filerna raderar spår C.
6. Kategorisidorna: titel per bransch, en kort text och en länk "CV för {yrke}" per yrke, och rådet per bransch från cv-exempel-yrken.
7. Lämnar till spår C en lista över de frågor och stycken som ska flytta till artiklar.

### Spår B: yrkessidorna

**Äger:** `src/app/(public)/cv-exempel/[yrke]/*`, `src/app/(public)/personligt-brev-exempel/[yrke]/*` (även `exempel-data.ts`), `src/app/(public)/cv-mallar/[yrke]/*`, `yrkesmall-content.ts`, `yrkesmall-data.ts`, `pilot-slugs.ts`, `src/lib/seo/cv-kluster.ts` (och en ny brevmotsvarighet), `src/lib/jobbkartan/yrkesKoppling.ts`, `src/components/jobbkartan/YrkesKarta.tsx`, **`next.config.ts`** och **`src/app/sitemap.ts`**, samt skriptet för exemplens bilder ur PDF-motorn.

1. `next.config.ts` importerar `redirects-svep-a/b/c.ts` och `sitemap.ts` importerar `sajtkarta-svep-a/b/c.ts`. Det görs först, så att de andra spåren kan skriva i sina moduler.
2. Titel, H1 och description i kod för alla 178 sidor (avsnitt 3.3), med undantagslista per slug för backning (5.7 punkt 3). Situationssidorna får sitt tillägg i titeln.
3. Sidans nya ordning enligt skissen:
   - mallremsan med sex mallar och "Visa alla 40";
   - växeln som ren länk, utan `?mall=`, och mallbytet utan att servern läser parametern;
   - exemplet i en ram med fast A4-proportion;
   - bilden (webp, alt) i Article och i sajtkartan;
   - förtroenderaden enligt 5.6, när ägaren beslutat;
   - schemat Article, FAQPage och BreadcrumbList, utan Product och HowTo;
   - brödsmulan via kategorin;
   - sex grannyrken.
4. Det unika från /cv-mallar/{yrke} flyttar in, utan dubbletter och utan nedkortning (5.2). De 14 yrkena som saknar innehåll skrivs med källor (5.3).
5. Hjältemening ×178. FAQ 4 per CV-sida och 3 per brevsida där de är unika. Synonymer. Meningar som skiljer yrkesparen åt (5.1).
6. Studentbrevet skrivs om till extrajobb, med samma persona som /cv-exempel/student.
7. Jobbkartan: kopplingen utökas till alla entydiga SSYK-koder, med vitest. Datablocket med källrad och ankartexten "Lediga jobb och lön för {plural} på Jobbkartan".
8. Omdirigeringar i `redirects-svep-b.ts`:
   - alla /cv-mallar/{yrke} till /cv-exempel/{yrke}, som en explicit lista utan enkla, foto, word och prova;
   - hemtjänst, kundtjänst och städare enligt 5.1, ett hopp var;
   - dubbletterna lakare och kurator städas.
9. Sajtkartan:
   - riktig `lastModified` ur `publicerad.ts`;
   - bilderna;
   - inga omdirigerade adresser (stadare, hemtjanst, kundtjanst, /exempel).

### Spår C: brev, tester och artiklar

**Äger:** `content/artiklar/*` (alla .mdx, även länkar som pekas om åt spår A och B), `src/app/api/letters/download/*`, `src/lib/quota/*`, `src/app/dashboard/mina-brev/*`, `src/components/brev3/*`, `src/components/paywall/*`, `src/lib/plans/*`, `src/components/pricing/*`, `src/app/(public)/priser/*`, `src/app/(public)/verktyg/personligt-brev/*`, `src/app/(public)/skapa-brev/*`, `src/app/(public)/verktyg/personlighetstest/*`, `src/lib/personlighet/*`, `src/lib/personalityTest/*`, `src/components/personalityTest/*`, `src/app/(public)/verktyg/rekryteringstester/*`, `src/app/(public)/jobbkartan/*`, `src/lib/authors.ts` och artikelns byline, `src/lib/seo/redirects-svep-c.ts` och `sajtkarta-svep-c.ts`, samt migreringen.

1. **Brevets nedladdning:**
   - migrering med räknare per konto (ägarens ja);
   - rutten, klienterna och kvotraden;
   - mätningen (`export_blockerad` även när klienten spärrar);
   - alla texter enligt 5.7 punkt 4.
2. **Personlighetstestet:**
   - tilläggen 4.2 till 4.8;
   - kravprofilerna i hela testets resultat;
   - tiderna 7 och 15 minuter;
   - "Känslomässig stabilitet";
   - tankstrecken bort;
   - de tolv länkarna, med 4.5 och länk 10 undantagna (5.5).
3. **Rekryteringstester:** provet på hubben (väg a) som tillägg och ny description. Titeln väntar 14 dagar.
4. **Artiklarna:**
   - Sammanslagningarna: skriva-cv-guide till hur-skriver-man-cv; generella, jobbansokan och fardiga-personliga-brev raderas efter att spår A flyttat innehållet; cv-exempel-yrken raderas. Allt med 301 i `redirects-svep-c.ts`.
   - Alla länkar till omdirigerade adresser pekas om, med ankartexterna i 3.1, 3.2 och 5.1.
   - Tilläggen på personligt-brev-butik, utbildning och folkhogskola.
   - Situationsartikelns nya seoTitle.
   - sprak-i-cv: titel och nivåtabell.
   - Tre artiklar länkar till /cv-exempel/larare (3.2).
5. **Nya sidor:**
   - Pillarsidan /artiklar/jobbansokan med innehållet från personligt-brev-jobbansokan.
   - Mejlexemplet som tillägg på soka-jobb-via-mail.
   - Alva Labs personlighetstest.
   - Figursidan.
   - matrislogik-test-guide byggs om.
   Datumvillkoret för figursidan står i 5.5.
6. **Författarna:** byline och schema till organisationen, och /authors/* får 301 till /om-oss, när ägaren beslutat (5.6).
7. **/jobbkartan:** listan "CV och personligt brev per yrke" som tillägg.

### Ordning mellan spåren

1. B steg 1 (importerna) och A steg 1 (kitet) först, samma dag.
2. Sedan parallellt.
3. A steg 5 före C steg 4 för de artiklar som går in i hubbarna.
4. C:s länkomskrivning sist, när alla omdirigeringar finns i modulerna.

### SEO:s checklista före push

1. **Grindar:**
   - Ägarens ja på julregeln (eller datum 4 jan), på migreringen och på granskarraden.
   - Search Console-utdrag för 90 dagar sparat före push, som nollpunkt.
2. **Omdirigeringar:**
   - Varje gammal adress ger 301 i ett hopp till rätt mål, utan kedjor.
   - /cv-mallar/enkla, /foto, /word och /prova svarar 200.
   - Ingen intern länk pekar på en omdirigerad adress (grep i content och src).
3. **Indexering:**
   - /exempel och alla start- och prova-sidor är noindex.
   - Kanonisk adress utan parametrar.
   - Ingen `<a href>` med `?mall=` eller `?q=` i serverns HTML.
   - Sajtkartan innehåller bara 200-sidor med riktig lastmod och bilder.
4. **On-page på alla 178 yrkessidor och hubbarna:**
   - Title högst 60 tecken, description 110 till 158.
   - H1 enligt formeln, en H1 per sida.
   - Alt-text på bilder med innehåll, tom alt på mallminiatyrerna.
   - Antalen ur datan.
5. **Schema:**
   - Article med image och dateModified, FAQPage och BreadcrumbList validerar.
   - Inget Product och inget HowTo på yrkessidorna.
   - Ingen fiktiv Person som author eller granskare.
6. **Innehåll:**
   - Serverns HTML innehåller exemplet, kommentarerna, de inflyttade blocken, FAQ och alla yrkeslänkar.
   - Inga dubbletter mellan CV- och brevsidan för samma yrke.
   - Inga tankstreck.
   - Texterna om brevets nedladdning säger samma sak överallt.
7. **Skyddade sidor:** diffen mot main visar bara tillagda rader. logiska-tester är orörd.
8. **SEO-diffen** som vid publikt omgång 3: Fel 0.
9. **Kvalitet:** tsc, full vitest och build en gång. Klicktest som ny användare i riktig webbläsare på Pixel 7 och desktop: galleri, yrkessida, mallbyte, växel och brevnedladdning gratis och Premium.
10. **Prestanda:** LCP inom budgeten för publika sidor och CLS 0 på hubben och en yrkessida, mobil.
11. **Efter push:**
    - Gles kontroll i produktion (Vercels säkerhetskontroll).
    - Begär indexering av hubbarna och tio yrkessidor.
    - Avläsning 14 och 28 dagar efter, och backning per sida vid −30 % klick på 14 dagar.
