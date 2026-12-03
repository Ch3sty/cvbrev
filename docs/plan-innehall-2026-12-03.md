# Innehållsplan december 2026 till februari 2027

Skriven 2026-12-03 av SEO-strategen efter genomgången `docs/rapporter/analys-seo-innehall-2026-12-03` (html och md). Ägarens fråga: vilket innehåll skapar verkligt värde, unik eller användbar information, eller nytta för webbappen. Den här planen svarar med en rangordnad lista där varje förslag motiverar sitt värde med data, och en lista över spår som prövats och förkastats.

Underlag: Search Console via API till och med 2026-12-01 (s28 = 4 nov till 1 dec, s90 = 3 sep till 1 dec), PostHog sedan 22 sep, Supabase och Stripe sedan 22 sep, räkningar i produktionsdatabasen (bara head:true), URL-inspektion och sökresultatskontroller 3 dec. Visningar (v), klick (k) och position (p) är ur Search Console. Står det **bedömning** finns inget belägg i vår data, och vi har inga externa sökvolymer.

## 1. Vad datan säger om innehåll

1. **Det som är vårt eget vinner.** Kärnuppdateringen 14 november lyfte testsidorna (egna uppgifter, egna lösningar, källor till leverantörerna) och tog 70 till 95 procent av visningarna från elva allmänna artiklar. Nya sidor ska ha något som inte finns på andra sajter: egen data, egna uppgifter, ett prov, en tabell med källa.
2. **Testerna ger pengarna.** 56 procent av klicken, 70 procent av kontona med känd landning och 9 av 13 nya köp. Testsidor ger 3,65 konton per 100 sessioner, övriga artiklar 0,38, intervjusidor 0,10.
3. **Förbättring slår nyproduktion i december och januari.** Testsidorna ligger på plats 6 till 14 med 2 till 4 procent CTR. Ett steg upp på de fem största är värt mer än fem nya sidor.

Prioritetsordningen följer ägarens regel: konvertering, sedan fler användare, sist fler besökare. Testerna är kärnan.

## 2. Redan beslutat, och var det står

| Post | Status 3 dec | Kommentar |
|---|---|---|
| Januarikön: Cubiks, uppsägningsbrev, intervjufrågor undersköterska och sjuksköterska, videointervju | **Live sedan 14 nov** | Gjordes i svepet A6 till A12. Står inte kvar i kön. |
| M1 (mallartiklarna till /cv-mallar) | **Gjort 17 nov** med 308 i CV-svepet | Avläses 14 dec (/verktyg/cv-mallar ur index) och 12 jan. |
| V2 /artiklar/logiskt-test-figurer | 8 till 11 dec, efter avläsningen 7 dec | Oförändrat. "logiskt test figurer förklaring" 413 v p 10 utan klick (16 mån). |
| A13 yrkesparen vvs-montör, byggnadsarbetare, frisör | 7 till 11 dec | Oförändrat, paritetsregeln gäller. Inga par finns i koden i dag. |
| U8 Matrigma (Assessio) och V1 länkarna | efter 7 dec | Matrigma-sidan är vår bästa sida (181 k, 22 konton, 2 köp på 28 dagar). Går först i december. |
| N4 /artiklar/shl-test | januari, när G+-provet finns | Oförändrat. "shl" har 0 visningar hos oss; sökresultatet är tunt (Jobcannon, automatgenererade sidor). |
| M8 (fyra brevguider till en) | ägarens beslut | Oförändrat. Inga 301 under julen. |
| Huvudorden steg 2 (gallerierna) | 1 till 3 dec | Avläses 19 jan. |
| Kontosteget | avläses 8 dec | Rörs inte. |
| Julregeln | sista publicering 14 dec | Gäller hela planen. |

**Takten sex till tio nya sidor i månaden står kvar, med ett tillägg:** en uppdatering som tillför egen substans (egen data, egna lösta uppgifter, ett prov) räknas in i takten, och kvoten fylls aldrig med allmänna artiklar. Skälet är kärnuppdateringen: de elva sidor som föll var just allmänna råd. December har sju nya sidor ur den beslutade kön (figursidan och tre yrkespar) och behöver inga fler.

## 3. Förslagen, i rangordning

### P1. Testsidornas januaripass
- **Typ:** uppdatering av befintliga sidor, sju sidor.
- **Sidor och belägg (s28):** deduktivt-induktivt-test 1 710 v p 6,8 och 15 k (CTR 0,9 %, hälften av klustrets snitt); arbetspsykologiska-tester 2 125 v p 13,7 ("arbetspsykologiska tester" 209 v p 37,7 på 90 dagar); logiska-tester 5 028 v p 11,7; talserier 1 129 v p 7,5 ("talserier" 436 v p 9,7, 2 k); ordforstaelse-test 944 v p 8,1; aon-cut-e-test 1 435 v p 6,0; rotation-test-guide (spatial förmåga, 614 v och 1 k, föll ur resultaten 14 nov).
- **Vad besökaren får:** en löst uppgift till per sida i den form som söks (deduktivt: villkorskedjor och syllogismer, enligt genomgången 19 nov), ett snabbsvar som besvarar huvudfrågan i första stycket, och provet för rätt testtyp högt upp.
- **Koppling:** provet utan konto, Nivåkollen, Premium. Testsidorna ger 3,65 konton per 100 sessioner.
- **Insats:** M (två till tre dagar för sju sidor).
- **Effekt (bedömning):** 60 till 120 klick och 2 till 4 konton i månaden.
- **Mätdatum:** 28 dagar efter publicering, och huvudavläsningen 9 feb.
- **Beroenden och krockar:** testklustrets titlar rörs inte i december (beslut H). Ett titelbyte per sida och fönster. rotation-test-guide väntar till läget efter kärnuppdateringen 15 dec. logiska-tester och arbetspsykologiska-tester väntar på avläsningen 7 dec (V1).

### P2. Fem sidor in i indexet
- **Typ:** teknisk åtgärd och interna länkar.
- **Belägg:** URL-inspektion 3 dec. aktivitetsrapport-arbetsformedlingen och /verktyg/sokta-tjanster: upptäckta, inte indexerade. cv-och-personligt-brev-samma-mall och online-cv-byggare-gratis: okända för Google. cv-profil-sammanfattning: upptäckt men inte indexerad sedan april (R1 i Q4-planen).
- **Vad besökaren får:** sidorna finns, men går inte att hitta. Sökta tjänster är gratis för alla och den enda funktion som löser en plikt (aktivitetsrapporten).
- **Koppling:** Sökta tjänster och konton; CV-byggaren.
- **Åtgärd:** ägaren begär indexering. SEO lägger textlänkar från sidor som rankar och hämtas ofta: soka-jobb-via-mail och uppfoljning-efter-intervju till aktivitetsrapporten och Sökta tjänster; personligt-brev-mall-gratis och /cv-mallar till cv-och-personligt-brev-samma-mall; skapa-cv-med-ai till online-cv-byggare-gratis.
- **Insats:** S. **Mätdatum:** URL-inspektion 17 dec. **Krockar:** inga.

### P3. "Så gick det på provet": provets utfall som datablock
- **Typ:** ny komponent på befintliga sidor, ingen ny sida.
- **Underlag (räknat 3 dec):** `prov_utfall` har 970 avslutade publika prov, varav 811 matris. Övriga typer: talserier 44, figurserier 19, spatial 17, deduktivt 14, numeriskt 13, ordförråd 9, verbalt 7. Tabellen har bara dag, testtyp, antal rätt, antal frågor och version: inget id, ingen IP.
- **Vad besökaren får:** något ingen annan har: hur det faktiskt går för dem som gör provet. "Av 811 som gjort matrisprovet klarade X procent alla fem", fördelningen 0 till 5 rätt, och vad det betyder för den som ska göra Matrigma eller Alva. Det är också ett citerbart faktum för AI-sök, där testsidorna redan ger konton (4 av 5 konton med AI-hänvisare landade på testsidor).
- **Koppling:** "Gör samma prov" direkt under blocket.
- **Var:** matrigma-test, logiska-tester, matrislogik-test-guide, logiktest-exempel-med-losningar och /verktyg/rekryteringstester. Fler testtyper först när en typ har minst 200 prov, samma gräns som percentilraden.
- **Regler:** siffrorna läses vid byggtid ur en uppdaterad json (inte live mot databasen), med datum och antal. Uppdateras kvartalsvis.
- **Policy:** ingen ändring behövs. prov_utfall innehåller inga personuppgifter, och blocket visar bara aggregat. Det står i blocket hur siffran är räknad.
- **Insats:** S till M. **Effekt (bedömning):** 20 till 40 klick och 1 till 2 konton i månaden. **Mätdatum:** publicering 8 jan, avläsning 5 feb (CTR på de fem sidorna) och 9 mar (AI-hänvisare).
- **Krockar:** testklustrets titlar rörs inte; blocket ändrar inga rubriker som rankar. SEO-diffen körs.

### P4. Sommarjobb: lön efter ålder och avtal
- **Typ:** uppdatering av /artiklar/soka-sommarjobb (ny H2 och tabell).
- **Belägg:** 85 frågor om sommarjobb med 610 v på 28 dagar, varav ett tjugotal om lön per ålder ("sommarjobb lön 16 år", "hur mycket tjänar en 15 åring på sommarjobb", "lön sommarjobb 13 år") på plats 24 till 60. Sidan gav 13 klick och 2 konton på 28 dagar, och ansökningstoppen är januari till mars. Sökresultatet: Ledigajobb, SEB och kommunernas egna sidor; ingen samlar lönen per avtal och ålder i en tabell (bedömning efter kontroll 3 dec).
- **Vad besökaren får:** en tabell med ungdomslön per ålder för de vanligaste avtalen (Handels detaljhandel, kommunernas feriejobb, hotell och restaurang), varje rad med källa och datum, och skattegränsen för 2026 från Skatteverket.
- **Koppling:** CV-mallarna och brevexemplen för sommarjobb.
- **Insats:** S. Varje belopp kontrolleras mot avtalet eller kommunens egen sida när det skrivs; en siffra som inte går att belägga skrivs inte.
- **Mätdatum:** 12 jan och 9 feb. **Krockar:** julregeln, publiceras senast 14 dec.

### P5. Timlön till månadslön som tabell
- **Typ:** uppdatering av /rakna-ut/timlon-till-manadslon.
- **Belägg (s28):** 6 431 v på plats 8,7 och 10 k (0,16 %). 102 frågor, många med belopp: "180 kr i timmen månadslön" 90 v p 6,6, "160 kr i timmen månadslön" 30 v, "170 kr i timmen månadslön" 28 v. Sökresultatet är fullt av kalkylatorer (Omni, Spiris, Ordio, Ledigajobb); de som räknar med olika timtal förklarar sällan varför.
- **Vad besökaren får:** svaret utan att räkna: en tabell 140 till 260 kr i timmen i steg om 10 kronor, månadslön vid heltid enligt kalkylatorns standard, och en mening om varför 165, 167 och 174 timmar ger olika svar.
- **Koppling:** ingen till köp (Räkna ut har gett 0 konton på 54 sessioner). Värdet är besökare och en sida som länkar vidare till löneförhandling.
- **Insats:** S (komponent, SEO-diff). **Effekt (bedömning):** 50 till 100 klick i månaden. **Mätdatum:** 28 dagar efter.
- **Krockar:** inga; kampanjfrysen är över.

### P6. Rekryteringstester i platsannonserna (ny datasida, uppdateras varje månad)
- **Arbetsnamn och URL:** "Hur vanliga är rekryteringstester? Vi räknar i Platsbankens annonser", /artiklar/rekryteringstester-i-platsannonser.
- **Typ:** ny datasida med eget insamlingsskript.
- **Underlag:** Arbetsförmedlingens JobSearch-API, som Jobbkartan redan använder utan nyckel. Kontroll 3 dec: 41 948 annonser, varav 227 nämner arbetspsykologiska tester, 57 "Alva Labs", 41 logiktest, 34 personlighetstest, 14 Matrigma, 5 Assessio och 1 SHL. API:t har stats per yrkesområde och region.
- **Vad besökaren får:** något som inte finns någon annanstans: hur ofta arbetsgivare säger i annonsen att tester ingår, per leverantör, yrkesområde och månad. Det är ett golv: många skickar testet först efter ansökan, och det står på sidan.
- **Koppling:** varje leverantör länkar till sin testsida och provet. Underlaget kan senare bli en Insikt för rekryterare.
- **Belägg för efterfrågan:** inget. "hur vanligt" och "statistik" om tester har noll visningar hos oss. Värdet är länkar, citeringar i AI-svar och internlänkar, inte sökvolym. Därför ligger förslaget på plats 6 och inte högre.
- **Insats:** M (skript som Jobbkartans, en sida, månadsvis körning för hand eftersom cronerna är fulla). Villkoren för annonsdatan kontrolleras i förstudien innan något publiceras.
- **Mätdatum:** publicering januari, avläsning 9 mar: hänvisande domäner (Search Console Länkar, ägarens konto), AI-hänvisare, klick.
- **Krockar:** ingen sida äger ämnet i dag. arbetspsykologiska-tester länkar hit med en mening.

### P7. Lön och läge per yrke, pilot på tio yrken
- **Arbetsnamn och URL:** "Undersköterska: lön, jobb och vad arbetsgivarna kräver", /jobbkartan/yrke/[yrke].
- **Typ:** nya verktygs- och datasidor, pilot.
- **Underlag:** Jobbkartan har redan SCB-data per yrke (lön per riksområde, anställda per län och år, kön; `scripts/jobbkartan/hamta-data.mjs`) men bara en sida i indexet (/jobbkartan, 80 v på 90 dagar). JobTech ger antal lediga jobb nu och strukturerade krav per annons (körkort, erfarenhet; fälten finns, kontrollerat 3 dec). Kompetensfälten i annonserna är oftast tomma och används inte.
- **Belägg:** vi syns inte på lön per yrke i dag. Sökresultatet för "undersköterska lön" har SCB:s lönesök, Ledigajobb, kommuner och regioner (kontroll 3 dec). Efterfrågan är **bedömning**.
- **Vad besökaren får:** lönen där man bor, inte bara riket, hur många jobb som finns nu i länet, hur stor del av annonserna som kräver körkort eller erfarenhet, och vägen vidare till CV- och brevexemplet för samma yrke.
- **Koppling:** CV- och brevexemplen (paritetsregeln) och jobbmatchningen.
- **Yrken (bedömning efter exempeltrafik):** undersköterska, sjuksköterska, säljare, lagerarbetare, förskollärare, kock, elektriker, ekonomiassistent, barnskötare, kundtjänst.
- **Insats:** L. **Effekt (bedömning):** 30 till 150 klick i månaden efter tre månader, bred osäkerhet.
- **Mätdatum:** 9 mar och 6 apr. Stoppregel: en sida under 100 visningar på åtta veckor får noindex och viks in i yrkessidan.
- **Krockar:** yrkeskartan ligger redan på 15 yrkessidor (CV och brev); pilotsidan tar lönefrågan och yrkessidan behåller CV-frågan, länkat åt båda håll. Kärnuppdateringen straffar mallade sidor, därför tio sidor med egen inledning per yrke och inte hundra. Februari, efter att P1 och P3 är ute.

### P8. Intervju- och brevsidorna tillbaka efter kärnuppdateringen
- **Typ:** uppdatering, fem sidor.
- **Belägg:** styrkor-svagheter-intervju 109 till 55 k (f28 till s28), toppfrågan från plats 1 till 2 till 10 till 20; personligt-brev-avslutning-exempel 15 till 3; soka-jobb-via-mail 11 till 3; arbetsgivarintyg-tjanstgoringsbetyg 1 163 v p 27; uppfoljning-efter-intervju.
- **Vad besökaren får:** det som saknades när Google valde bort sidorna: något eget. För styrkor och svagheter rekryterarens bedömning av varje exempelsvar med intervjuprovets betygsgrund; för arbetsgivarintyget det officiella underlaget med källa och datum; för avslutningarna exempel per situation i stället för allmänna fraser.
- **Koppling:** svag. Intervjuklustret gav 1 konto på 1 044 sessioner. Det här är besökare, inte konton, och rangordnas därefter.
- **Insats:** M. **Mätdatum:** beslut 15 dec, publicering januari, avläsning 28 dagar efter.
- **Fynd till saas-lead (inte innehåll):** intervjuartiklarnas knapp går till /verktyg/jobbcoachen: 58 klickare på 28 dagar, inga konton. Intervjuprovet finns i fem artiklar men startades två gånger.

### P9. Kompetensklustret från nio sidor till fem
- **Typ:** sammanslagning med 301.
- **Belägg (s28):** 109 frågor med "kompetens", 4 964 v, 18 k, plats 26,8. Nio sidor delar orden ("kompetenser" 775 v på 90 dagar fördelat på olika-kompetenser-typer p 53 och vilka-kompetenser-har-jag p 68).
- **Förslag:** vad-ar-kompetenser-guide blir definitionssidan (2 247 v p 18,5, bäst placerad på "vad betyder kompetenser" p 14,5) och tar emot olika-kompetenser-typer och mjuka-harda-kompetenser. fardigheter-kompetenser-cv blir CV-sidan och tar emot kompetenser-cv-guide och fardigheter-cv-exempel. Kvar som de är: exempel-pa-kompetenser-lista (p 8,3), vilka-kompetenser-har-jag (p 10,6) och sociala-kompetenser (p 8,3, rörs inte).
- **Ändring mot Q4-planen:** M4 pekade på olika-kompetenser-typer som mål. Datan i dag säger vad-ar-kompetenser-guide.
- **Koppling:** CV-mallarna och CV-analysen; svag konvertering (CV-artiklar 0,56 per 100 sessioner).
- **Insats:** M. **Kräver:** ägarens ja (301), inte under julen. **Mätdatum:** fyra veckor efter.

### P10. Testfilmerna in i testartiklarna
- **Typ:** uppdatering när filmerna är publicerade.
- **Vad:** Matrigma-filmen in i matrigma-test, Alva-filmen i alva-labs-logiktest, med VideoObject och länk från filmens beskrivning till artikeln och provet. Produktfilmen ligger redan i fyra artiklar.
- **Belägg:** matrigma-test har 5 378 v på 28 dagar. Att filmen syns i videoresultaten är **bedömning**.
- **Insats:** S per film. **Beroende:** ägarens godkännande av filmerna. **Mätdatum:** 28 dagar efter.

### P11. Två nya funktioner som avsnitt, inte artiklar
- "Granska ditt CV själv: de sju delarna" blir en H2 i ats-vanligt-cv ("cv analys" 36 v p 6, "cv granskning" 26 v p 60). "Svara på kraven i annonsen" blir en H2 i skriva-personligt-brev-guide. Ingen efterfrågan räcker för egna sidor, och båda sidorna finns redan. S. Januari.

## 4. Ordning per vecka

| Vecka | Publiceras eller görs | Ur planen |
|---|---|---|
| 49 (3 till 6 dec) | Indexeringsbegäran, länkar in (P2); timlönstabellen (P5) | P2, P5 |
| 50 (7 till 13 dec) | U8 Matrigma, V1, V2 figursidan, A13 yrkesparen; sommarjobbslönen (P4) senast 14 dec | beslutat, P4 |
| 51 (14 till 20 dec) | 15 dec läget efter kärnuppdateringen; 18 dec baslinjen; datablocket byggs (P3) | P3, P8 beslut |
| 52 och 1 | Ingen publicering. Skript för testbarometern (P6), förstudie lön per yrke (P7) | P6, P7 |
| 2 (5 till 11 jan) | Datablocket live 8 jan (P3); testsidornas pass del 1: deduktivt, talserier, ordförståelse, aon (P1) | P1, P3 |
| 3 till 4 | Testsidornas pass del 2: logiska-tester, arbetspsykologiska, rotation (P1); SHL om G+-provet finns; P11 | P1, N4, P11 |
| 4 till 5 | Testbarometern publiceras (P6); intervju- och brevsidorna (P8) | P6, P8 |
| 6 till 8 (feb) | Kompetensklustret (P9, ägarens ja); pilot lön per yrke (P7); filmerna när de finns (P10) | P7, P9, P10 |

Avläsningar som redan är satta och inte föregrips: 7 och 8 dec (Alva, kontosteget, nya sidor, CV-byggaren), 14 dec (/verktyg/cv-mallar ur index), 18 dec (baslinjen), 12 jan (CV-huvudord, stilsidor, yrkespiloten), 19 jan (huvudordens målsidor), 9 feb (huvudavläsningen), 9 mar (köp från testsidorna).

## 5. Prövat och förkastat

| Spår | Varför inte |
|---|---|
| Egen indexerbar sida "gratis logiktest" | "gratis logiktest" 226 v p 22, "logiktest gratis" 221 v p 16, "begåvningstest gratis" 210 v p 28 (90 dagar) finns, men hubbens titelprov efter 18 dec gäller samma ord, och provet står redan på hubben och i varje testartikel. En sida till skulle konkurrera med hubben. |
| Statistik ur inloggade användares testresultat | 730 avslutade test totalt, 439 sedan 1 nov, utspritt på fem testtyper och tre nivåer: för få per cell. Det är dessutom personuppgifter, och policyn säger inget om publicerad statistik. Prövas igen vid 2 000 avslutade per testtyp, och då med en lydelse till ägaren. |
| Data ur Sökta tjänster, intervjuprovet, personlighetsprovet och jobbmatchningen | 40 sökta tjänster, 6 intervjuprov, 14 personlighetsprov, 5 matchningssammanfattningar. För lite för att säga något. |
| "Vad arbetsgivare efterfrågar per yrke" ur annonsernas kompetensfält | Fälten för kompetenser i JobTech är oftast tomma (kontrollerat på en undersköterskeannons 3 dec). Körkort och erfarenhet finns och används i P7; kompetenser skulle kräva egen textanalys av annonserna. |
| Fler intervjuartiklar utöver de beslutade | 0,10 konton per 100 sessioner, och kärnuppdateringen tog just allmänna intervjuråd. Befintliga sidor förbättras i stället (P8). |
| Nya-funktioner-artiklarna "Öva på intervjufrågor hemma" och "Svara på kraven" som egna sidor | Noll visningar på vinklarna, och intervju konverterar inte. Tas som avsnitt (P11). |
| Ny omskrivning av cover-letter-sverige | Sökresultatet för "cover letter svenska" är engelskspråkigt (Örebro universitet, KI, The Local). Vi svarar på svenska till en läsare som söker på engelska. Ingen ny insats. |
| Ny sida eller omskrivning om bakgrundskontroll | 2 480 v p 39 på 28 dagar, men sökresultatet domineras av en leverantör av bakgrundskontroller och vi har redan två sidor. Inget köpvärde. |
| Innehåll om appen Testklar | Appen finns inte i Play Butik än. Tas upp när den är publik. |
| Nya Insikter för rekryterare | 11 klick och 0 konton på 28 dagar. Beslutet att vänta på volym står kvar. |
| Fler yrkessidor för CV och brev utöver beslutade par | 168 frågor delas redan av tvillingsidor (CV-klustret 17 nov), och kärnuppdateringen straffar mallade sidor. Yrkespiloten avläses 12 jan. |

## 6. Det som bara ägaren gör

- Indexeringsbegäran i Search Console för de fem sidorna i P2 (vecka 49).
- Ja eller nej till 301 i kompetensklustret (P9) före februari.
- Godkännande av testfilmerna innan de bäddas in (P10).
