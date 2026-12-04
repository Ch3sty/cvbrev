# Innehållsplan december 2026 till februari 2027

**Läget 2026-12-04, efter ägarens besked kvällen 3 dec.** Ägaren bestämde att P1 (testsidornas tillägg), P3 (datablocket) och sitemap-rättningen i P2 skulle byggas i ett svep, utan skiss och utan omgångar, och att sammanslagningarna skulle köras direkt om SEO höll med. Det som står nedan om omgångar, skiss och januari för de posterna gäller därför inte längre. Live sedan natten mot 4 dec:
- **Sammanslagningarna** (7072d1c5): tre brevguider in i skriva-personligt-brev-guide och kompetensklustret från nio sidor till sex. Underlag, omdirigeringar och backningsregler i `docs/plan-301-paket-2026-12-03.md`. cv-profil-sammanfattning väntar till 12 jan. M8 och P9 är därmed gjorda.
- **Svepet** (e3abc855): sitemapens lastModified läser `updated`, länken till aktivitetsrapporten, "Så gick det på provet" på matrigma-test, logiska-tester, matrislogik-test-guide, logiktest-exempel-med-losningar och hubben (804 avslutade matrisprov), och en löst uppgift på deduktivt-induktivt-test, talserier, ordforstaelse-test, aon-cut-e-test, logiska-tester och arbetspsykologiska-tester (som också fick provet).
- **Skyddsreglerna gäller fortfarande:** tilläggen är bara tillagda rader, en commit per sida, och backningsregeln minus 30 procent klick på 14 dagar läses per sida 18 dec. Alla sidor gick ut samma dag, så jämförelsen görs mot testklustrets orörda sidor (alva-labs-logiktest är den rena kontrollen; matrigma-test fick bara datablocket).
- **Filmerna:** SEO håller med om länk med miniatyr, ingen VideoObject utan spelare, logiktestfilmen bara från logiska-tester tills avläsningen 7 dec. Byggs 8 till 9 dec som planerat.
- **Kvar ur planen:** P4 sommarjobbslönen (senast 11 dec), filmlänkarna, intervjuartiklarnas knapp (9 till 11 dec), P5, P6 som faktablock, P8 en sida, P11.

**Beslutad av saas-lead 2026-12-03.** Planen är en: SEO-strategens förslag från samma dag med saas-leads ändringar inarbetade. Varje ändring mot förslaget står som "Ändrat av saas-lead" vid posten, och skälen står i `docs/beslut-innehall-saas-lead-2026-12-03.md`. Två besked från ägaren samma dag är inarbetade: testsidorna får inte riskeras (skyddsreglerna i avsnitt 3), och testfilmerna är redan publicerade på YouTube (P10).

Skriven 2026-12-03 av SEO-strategen efter genomgången `docs/rapporter/analys-seo-innehall-2026-12-03` (html och md). Ägarens fråga: vilket innehåll skapar verkligt värde, unik eller användbar information, eller nytta för webbappen. Planen svarar med en rangordnad lista där varje post motiverar sitt värde med data, och en lista över spår som prövats och förkastats.

Underlag: Search Console via API till och med 2026-12-01 (s28 = 4 nov till 1 dec, s90 = 3 sep till 1 dec), PostHog sedan 22 sep, Supabase och Stripe sedan 22 sep, räkningar i produktionsdatabasen (bara head:true), URL-inspektion och sökresultatskontroller 3 dec. Visningar (v), klick (k) och position (p) är ur Search Console. Står det **bedömning** finns inget belägg i vår data, och vi har inga externa sökvolymer.

## 1. Vad datan säger om innehåll

1. **Det som är vårt eget vinner.** Kärnuppdateringen 14 november lyfte testsidorna (egna uppgifter, egna lösningar, källor till leverantörerna) och tog 70 till 95 procent av visningarna från elva allmänna artiklar. Nya sidor ska ha något som inte finns på andra sajter: egen data, egna uppgifter, ett prov, en tabell med källa.
2. **Testerna ger pengarna.** 56 procent av klicken, 70 procent av kontona med känd landning och 9 av 13 nya köp. Testsidor ger 3,65 konton per 100 sessioner, övriga artiklar 0,38, intervjusidor 0,10.
3. **Förbättring slår nyproduktion i december och januari.** Testsidorna ligger på plats 6 till 14 med 2 till 4 procent CTR. Ett steg upp på de fem största är värt mer än fem nya sidor.
4. **Kontosteget väger tyngre än innehållet** (saas-lead). Posterna nedan ger tillsammans 4 till 8 konton i månaden enligt bedömningarna. Veckan 23 till 29 november gav 17 nya konton mot omkring 32 i en vanlig vecka, på nästan lika många klick. Avläsningen 8 december går före allt i planen, och visar den att tappet står kvar går kontosteget före alla poster i byggkön.

Prioritetsordningen följer ägarens regel: konvertering, sedan fler användare, sist fler besökare. Testerna är kärnan.

## 2. Redan beslutat, och var det står

| Post | Status 3 dec | Kommentar |
|---|---|---|
| Januarikön: Cubiks, uppsägningsbrev, intervjufrågor undersköterska och sjuksköterska, videointervju | **Live sedan 14 nov** | Gjordes i svepet A6 till A12. Står inte kvar i kön. |
| M1 (mallartiklarna till /cv-mallar) | **Gjort 17 nov** med 308 i CV-svepet | Avläses 14 dec (/verktyg/cv-mallar ur index) och 12 jan. |
| V2 /artiklar/logiskt-test-figurer | 8 till 11 dec, efter avläsningen 7 dec | Oförändrat. "logiskt test figurer förklaring" 413 v p 10 utan klick (16 mån). |
| A13 yrkesparen vvs-montör, byggnadsarbetare, frisör | **Ändrat av saas-lead: väntar på 12 jan, tidigast 1 feb** | Var 7 till 11 dec. Sex sidor efter mall publiceras inte före yrkespilotens avläsning, och veckan före julregeln går till testsidorna. Paritetsregeln gäller. Inga par finns i koden i dag. |
| U8 Matrigma (Assessio) och V1 länkarna | 8 till 9 dec, efter 7 dec | Matrigma-sidan är vår bästa sida (181 k, 22 konton, 2 köp på 28 dagar). Går först i december. **Tillägg av saas-lead:** görs som tillägg enligt skyddsreglerna, och filmlänkarna (P10) läggs in i samma ändring. |
| N4 /artiklar/shl-test | januari, när G+-provet finns | Oförändrat. "shl" har 0 visningar hos oss; sökresultatet är tunt (Jobcannon, automatgenererade sidor). |
| M8 (fyra brevguider till en) | ägarens beslut | **Ändrat av saas-lead:** läggs fram i ett samlat 301-paket med P9. Inga 301 under julen. |
| Hubbens titelprov (/verktyg/rekryteringstester) | **Ändrat av saas-lead: utgår ur planen** | Var tidigast efter 18 dec. Inga titlar på testsidorna ändras i den här planen (skyddsregel 4). Läggs fram 9 mar om siffrorna talar för det. |
| Huvudorden steg 2 (gallerierna) | 1 till 3 dec | Avläses 19 jan. |
| Kontosteget | avläses 8 dec | Rörs inte. Fel som hindrar registrering lagas (se avsnitt 4, fynd b). |
| Julregeln | sista publicering 14 dec | Gäller hela planen. **Förtydligat av saas-lead:** inget publikt ändras 15 dec till 3 jan, inte heller komponenter, utom rättningar av fel och backningar. |

### Takten

Sex till tio sidor i månaden står kvar, och en uppdatering som tillför egen substans räknas in. **Beslutat av saas-lead med tre skärpningar:**

1. Egen substans är kravet för att räknas, också för nya sidor: egen data, egna lösta uppgifter, ett prov eller en tabell med källa. Länkar, snippetändringar och indexeringsbegäran räknas inte.
2. Kvoten fylls aldrig. En månad får landa under sex. December landar på fyra (figursidan, Matrigma, deduktivt, sommarjobb), eftersom julregeln ger två veckor och yrkesparen flyttas.
3. Minst hälften av månadens sidor ligger i testklustret så länge testerna ger mer än hälften av kontona.

Skälet är kärnuppdateringen: de elva sidor som föll var allmänna råd. Sidantal är inget mål, konton från sök är målet.

## 3. Posterna, i beslutad ordning

### Skyddsregler för testsidorna (ägarens besked 3 dec, beslutade av saas-lead)

Ägaren: "jag vill inte riskera att förstöra dem". Reglerna gäller allt som planen lägger på en testsida: passet i P1, U8 och V1, datablocket, faktablocket och filmlänkarna.

1. **Bara tillägg.** Inget som finns på sidan i dag skrivs om, flyttas eller tas bort. Det gäller brödtext, rubriker, FAQ, länkar, `title`, `seoTitle`, description och snabbsvaret. Ändringen i filen får bara bestå av tillagda rader.
2. **Vad som läggs till:** en löst uppgift i den form som söks, som ett nytt avsnitt efter de exempel som redan finns. Alla sex sidor i passet har redan ett snabbsvar, och det står kvar som det är.
3. **Provet flyttas inte.** Fem av sex sidor har redan provet högt upp, och hjälteknappen leder redan till provet för sidans testtyp. arbetspsykologiska-tester saknar prov och får ett som nytt block efter den nya uppgiften. Det är den enda sidan där det prövas.
4. **Inga titelprov i den här planen.** Läggs fram 9 mar om siffrorna talar för det, för en sida i taget.
5. **Matrigma- och Alva-sidorna ingår inte i passet.** matrigma-test får U8 och datablocket enligt samma regler. alva-labs-logiktest rörs inte före 9 feb.
6. **Omgångar.** Nästa omgång går bara om ingen sida i den förra har backats. Minst trafikerade sidan först, den största sist.
7. **En ändring per sida och fyra veckor.** Flera tillägg på samma sida läggs in samtidigt.
8. **Grinden.** SEO-diffen ska visa Fel 0 utan nya undantag före varje publicering.
9. **Backningsregel per sida.** 14 dagar efter mot 14 dagar före, jämfört med testklustrets orörda sidor samma dagar. Sidan backas om klicken har fallit 30 procent eller mer jämfört med de orörda. På sidor med färre än 30 klick på 14 dagar gäller i stället visningarna (minus 30 procent jämfört med de orörda) eller positionen på huvudfrågan (mer än tre platser sämre). Backning betyder att tillägget tas bort samma dag; sidan är då exakt som före. Avläsning en gång till efter 28 dagar.

### P1. Testsidornas pass: KÖR, som tillägg i tre omgångar
- **Typ:** tillägg på befintliga sidor, sex sidor i tre omgångar.
- **Sidor och belägg (s28):** deduktivt-induktivt-test 1 710 v p 6,8 och 15 k (CTR 0,9 %, hälften av klustrets snitt); arbetspsykologiska-tester 2 125 v p 13,7 ("arbetspsykologiska tester" 209 v p 37,7 på 90 dagar); logiska-tester 5 028 v p 11,7; talserier 1 129 v p 7,5 ("talserier" 436 v p 9,7, 2 k); ordforstaelse-test 944 v p 8,1; aon-cut-e-test 1 435 v p 6,0.
- **Vad besökaren får:** en löst uppgift till per sida i den form som söks (deduktivt: villkorskedjor och syllogismer, enligt genomgången 19 nov).
- **Ändrat av saas-lead efter ägarens besked:** SEO föreslog också nya snabbsvar och provet högre upp. Snabbsvaren finns redan och rörs inte, provet flyttas inte, och inga titlar ändras. Skyddsreglerna ovan gäller.
- **Koppling:** provet utan konto, Nivåkollen, Premium. Testsidorna ger 3,65 konton per 100 sessioner.
- **Omgångar:**
  - Omgång 1, senast 11 dec: deduktivt-induktivt-test (minst att förlora, 15 klick). Avläses 4 jan.
  - Omgång 2, 7 till 9 jan, om omgång 1 inte har backats: talserier, ordforstaelse-test, aon-cut-e-test. Tabellen med lokförarmodulerna hålls utanför aon-sidan till 9 feb (beslut 10 nov). Avläses 23 jan.
  - Omgång 3, 25 till 29 jan, om omgång 2 inte har backats: logiska-tester (uppgiften och datablocket ur P3 samtidigt) och arbetspsykologiska-tester (uppgiften, ett prov och faktablocket ur P6 samtidigt). Avläses 12 feb.
- **Struket ur passet (saas-lead):** rotation-test-guide. Sidan skrevs om 22 nov och är yngre än sitt mätfönster. Läses 19 jan.
- **Insats:** M. **Effekt (saas-leads bedömning med enbart tillägg):** 30 till 70 klick och 1 till 2 konton i månaden. SEO:s 60 till 120 klick förutsatte nya snabbsvar och bättre snippets.
- **Mätdatum:** backningsregeln efter 14 dagar, 28 dagar efter varje omgång, och huvudavläsningen 9 feb.

### P2. Fem sidor in i indexet: KÖR, med annat innehåll
- **Typ:** teknisk åtgärd.
- **Belägg:** URL-inspektion 3 dec. aktivitetsrapport-arbetsformedlingen och /verktyg/sokta-tjanster: upptäckta, inte indexerade. cv-och-personligt-brev-samma-mall och online-cv-byggare-gratis: okända för Google. cv-profil-sammanfattning: upptäckt men inte indexerad sedan april (R1 i Q4-planen).
- **Vad besökaren får:** sidorna finns, men går inte att hitta. Sökta tjänster är gratis för alla och den enda funktion som löser en plikt (aktivitetsrapporten).
- **Ändrat av saas-lead:** de textlänkar SEO föreslog finns redan i koden, och alla fem adresserna står i sitemapen. I stället görs det här:
  1. `src/app/sitemap.ts` sätter i dag `lastModified` till artikelns `date` och läser aldrig `updated`, som 143 av 154 artiklar har. Rättas till `updated ?? date`, med test. Opus.
  2. IndexNow (`scripts/indexnow.ts`) körs efter rättningen och efter varje publicering framåt.
  3. En länk läggs till: uppfoljning-efter-intervju saknar länk till aktivitetsrapporten.
  4. Ägaren begär indexering för de fem adresserna, helst efter att rättningen är driftsatt.
  5. Stoppregel: är cv-profil-sammanfattning inte indexerad 12 jan läggs den i 301-paketet i februari.
- **Insats:** S. **När:** 3 till 4 dec. **Mätdatum:** URL-inspektion 17 dec och 12 jan. **Krockar:** inga.

### P3. "Så gick det på provet": provets utfall som datablock: KÖR, skiss först
- **Typ:** ny komponent på befintliga sidor, ingen ny sida.
- **Underlag (räknat 3 dec):** `prov_utfall` har 970 avslutade publika prov, varav 811 matris. Övriga typer: talserier 44, figurserier 19, spatial 17, deduktivt 14, numeriskt 13, ordförråd 9, verbalt 7. Tabellen har bara dag, testtyp, antal rätt, antal frågor och version: inget id, ingen IP.
- **Vad besökaren får:** något ingen annan har: hur det faktiskt går på provet. Fördelningen 0 till 5 rätt, och vad det betyder för den som ska göra Matrigma eller Alva. Det är också ett citerbart faktum för AI-sök, där testsidorna redan ger konton (4 av 5 konton med AI-hänvisare landade på testsidor).
- **Koppling:** "Gör samma prov" direkt under blocket.
- **Villkor (saas-lead):**
  - Skiss före bygge. Art directorn ritar i artefakt (samma skiss tar faktablocket i P6), saas-lead godkänner, ägaren får länken. Data visas som bild: ett huvudtal och fördelningen som en liten figur, aldrig flera siffror i en rad löptext.
  - Skyddsreglerna gäller: blocket är ett tillägg. Provet står kvar först på sidan, och blocket ligger efter provet, aldrig ovanför.
  - Det heter "811 avslutade prov", aldrig "811 personer": tabellen saknar id och en person kan göra tre prov per dygn. Bara prov med dagens antal frågor räknas, och versionen står i metodraden om versionerna skiljer sig.
- **Var (ändrat av saas-lead):** två omgångar enligt skyddsreglerna. 8 jan: matrislogik-test-guide och logiktest-exempel-med-losningar. 25 till 29 jan, om ingen av dem har backats: matrigma-test och /verktyg/rekryteringstester, samt logiska-tester i passets omgång 3. Fler testtyper först när en typ har minst 200 prov, samma gräns som percentilraden.
- **Regler:** siffrorna läses vid byggtid ur en json med datum och antal (inte live mot databasen). Uppdateras kvartalsvis.
- **Policy:** ingen ändring behövs. `prov_utfall` innehåller inga personuppgifter, och blocket visar bara summor. Det står i blocket hur siffran är räknad.
- **Insats:** S till M. **Effekt (bedömning):** 20 till 40 klick och 1 till 2 konton i månaden.
- **När:** skiss godkänd senast 11 dec, bygge på gren 14 till 18 dec, live 8 jan och 25 till 29 jan. **Mätdatum:** 5 feb (de två första sidorna, CTR och provstarter), 26 feb (de tre senare) och 9 mar (AI-hänvisare).
- **Krockar:** matrigma-test rörs två gånger: U8 med filmlänken 8 till 9 dec, blocket 25 till 29 jan. Hubbens titelprov utgår ur planen. Avläsningen 12 jan av de publika proven görs på data till och med 7 jan. SEO-diffen körs; blocket ändrar inga rubriker som rankar.

### P4. Sommarjobb: lön efter ålder och avtal: KÖR
- **Typ:** uppdatering av /artiklar/soka-sommarjobb (ny H2 och tabell).
- **Belägg:** 85 frågor om sommarjobb med 610 v på 28 dagar, varav ett tjugotal om lön per ålder ("sommarjobb lön 16 år", "hur mycket tjänar en 15 åring på sommarjobb", "lön sommarjobb 13 år") på plats 24 till 60. Sidan gav 13 klick och 2 konton på 28 dagar, och ansökningstoppen är januari till mars. Sökresultatet: Ledigajobb, SEB och kommunernas egna sidor; ingen samlar lönen per avtal och ålder i en tabell (bedömning efter kontroll 3 dec).
- **Vad besökaren får:** en tabell med ungdomslön per ålder för de vanligaste avtalen (Handels detaljhandel, kommunernas feriejobb, hotell och restaurang), varje rad med källa och datum, och skattegränsen från Skatteverket.
- **Koppling:** CV-mallarna och brevexemplen för sommarjobb.
- **Insats:** S. Varje belopp kontrolleras mot avtalet eller kommunens egen sida när det skrivs; en siffra som inte går att belägga skrivs inte. Tabellen skrivs som JSX.
- **Tillägg av saas-lead:** varje rad säger till och med när beloppet gäller, och sidan läggs till i årskontrollen i januari tillsammans med Räkna ut.
- **När:** senast 11 dec. **Mätdatum:** 12 jan och 9 feb. **Krockar:** julregeln.

### Fynd a. Intervjuartiklarnas knapp leder till intervjuprovet: KÖR (saas-lead)
- **Belägg:** hjälteknappen i intervjuklustret går till /verktyg/jobbcoachen: 58 klickare på 28 dagar, 0 konton. Intervjuprovet ligger längre ned i fem artiklar och startades 2 gånger.
- **Beslut:** i de fem artiklar som har intervjuprovet (styrkor-svagheter-intervju, kompetensbaserad-intervju-star-metoden, videointervju-tips, intervjufragor-underskoterska, intervjufragor-sjukskoterska) leder hjälteknappen till provet på samma sida. Övriga intervjuartiklar behåller knappen till Jobbcoachen tills vidare.
- **Vem:** copywritern skriver knapptexten, Opus bygger (`src/components/publikt/innehall/artikel-kluster.ts`). Ingen skiss, ingen ny yta.
- **Insats:** S. **När:** 9 till 11 dec, efter avläsningen 8 dec.
- **Mål:** minst 20 startade intervjuprov och minst 2 konton via intervjuprovet på 28 dagar (utgångsläge 2 och 0).
- **Mätdatum:** första blick 19 jan, beslut 9 feb. **Stoppregel:** under 10 starter 9 feb, och knappen pekas om till testprovet, intervjuklustret får inget mer eget arbete och de väntande sidorna i P8 stryks.
- /verktyg/jobbcoachen fick sin nuvarande form 22 nov och bedöms inte nu. Läses 12 jan.

### P6. Rekryteringstester i platsannonserna: KÖR NEDSKURET
- **Ändrat av saas-lead:** ingen egen sida och ingen månadskörning. En räkning, publicerad som faktablock i arbetspsykologiska-tester.
- **Underlag:** Arbetsförmedlingens JobSearch-API, som Jobbkartan redan använder utan nyckel. Kontroll 3 dec: 41 948 annonser, varav 227 nämner arbetspsykologiska tester, 57 "Alva Labs", 41 logiktest, 34 personlighetstest, 14 Matrigma, 5 Assessio och 1 SHL. API:t har stats per yrkesområde och region.
- **Varför nedskuret:** ingen belagd sökefterfrågan ("hur vanligt" och "statistik" om tester har noll visningar hos oss), talen per leverantör och område är för små för att röra sig meningsfullt per månad, och andelen av alla annonser är ett golv som läst som huvudtal ger fel bild av hur vanliga testerna är.
- **Vad besökaren får:** vilka leverantörer och yrkesområden som nämns oftast i annonserna just nu, med metod och datum. Andelen av alla annonser står i metodraden, med förklaringen att många arbetsgivare skickar testet först efter ansökan.
- **Koppling:** varje leverantör länkar till sin testsida och provet.
- **Insats:** S (skript efter Jobbkartans mönster, en körning). Villkoren för annonsdatan kontrolleras innan något publiceras. Blockets form ritas i samma skiss som P3.
- **När:** räkningen i julveckorna, publicering med arbetspsykologiska-tester i passets omgång 3, 25 till 29 jan. Räknas om varje kvartal med P3.
- **Mätdatum:** 9 mar. Egen sida (/artiklar/rekryteringstester-i-platsannonser) prövas då, och bara om blocket har gett AI-hänvisare eller länkar eller om frågor om hur vanliga testerna är syns i Search Console.

### P5. Timlön till månadslön som tabell: KÖR NEDSKURET, SIST
- **Typ:** uppdatering av /rakna-ut/timlon-till-manadslon.
- **Belägg (s28):** 6 431 v på plats 8,7 och 10 k (0,16 %). 102 frågor, många med belopp: "180 kr i timmen månadslön" 90 v p 6,6, "160 kr i timmen månadslön" 30 v, "170 kr i timmen månadslön" 28 v. Sökresultatet är fullt av kalkylatorer (Omni, Spiris, Ordio, Ledigajobb); de som räknar med olika timtal förklarar sällan varför.
- **Vad besökaren får:** svaret utan att räkna: en tabell 140 till 260 kr i timmen i steg om 10 kronor, månadslön vid heltid enligt kalkylatorns standard, och en mening om varför 165, 167 och 174 timmar ger olika svar.
- **Koppling:** ingen till köp (Räkna ut har gett 0 konton). Värdet är besökare.
- **Ändrat av saas-lead:** flyttad från vecka 49 till 18 till 24 jan, efter testsidornas omgång 2. Bara tabellen och meningen, räknad med kalkylatorns egen funktion. Högst en halv dag, inga nya avsnitt, ingen ny säljyta. Inget kontomål. **Stoppregel:** det sista som görs i Räkna ut tills hubben har gett ett konto (årsrevisionen i januari gäller som vanligt).
- **Insats:** S. **Effekt (bedömning):** 50 till 100 klick i månaden. **Mätdatum:** 28 dagar efter, bara klick.

### P11. Två nya funktioner som avsnitt, inte artiklar: KÖR
- "Granska ditt CV själv: de sju delarna" blir en H2 i ats-vanligt-cv ("cv analys" 36 v p 6, "cv granskning" 26 v p 60). "Svara på kraven i annonsen" blir en H2 i skriva-personligt-brev-guide. Ingen efterfrågan räcker för egna sidor, och båda sidorna finns redan. Skrivs mot produktfacit. S.
- **Ändrat av saas-lead:** 20 till 24 jan, efter avläsningen 19 jan. skriva-personligt-brev-guide är målsida för huvudordet "personligt brev" och ändras inte före den avläsningen.

### P8. Intervju- och brevsidorna efter kärnuppdateringen: KÖR NEDSKURET
- **Belägg:** styrkor-svagheter-intervju 109 till 55 k (f28 till s28), toppfrågan från plats 1 till 2 till 10 till 20; personligt-brev-avslutning-exempel 15 till 3; soka-jobb-via-mail 11 till 3; arbetsgivarintyg-tjanstgoringsbetyg 1 163 v p 27; uppfoljning-efter-intervju.
- **Koppling:** svag. Intervjuklustret gav 1 konto på 1 044 sessioner.
- **Ändrat av saas-lead:** en sida i stället för fem. styrkor-svagheter-intervju får rekryterarens bedömning av varje exempelsvar med intervjuprovets betygsgrund, 1 till 7 feb, om läget 15 dec visar att sidan inte har tagit sig tillbaka själv. Har den det rörs den inte. De fyra andra väntar på 9 feb och tas bara om knappändringen (fynd a) har visat att intervjuläsare blir konton.
- **Insats:** S. **Mätdatum:** beslut 15 dec, avläsning 28 dagar efter publicering.

### P10. Testfilmerna in i testartiklarna: KÖR som länk med miniatyr
- **Rättat efter ägarens besked:** beroendet "ägarens godkännande av filmerna" var fel. Filmerna är publicerade på YouTube: Matrigma 30 nov (dUN19zF5p5E), Alva 1 dec (v3tbxW0omfE) och den allmänna logiktestfilmen 2 dec (VtAciYMgj5s). Det som står öppet är formen i artiklarna. En inbäddning från YouTube är en tredje part och rör integritetspolicyn, och den frågan är ägarens. Lydelsen i policyn ändras inte av någon agent.
- **Två alternativ:** A, inbäddning som laddas först efter klick (kräver ägarens lydelse i policyn). B, länk med miniatyr: en bild av filmen med spelmärke som öppnar YouTube i en ny flik, med bilden på vår egen domän och ingenting hämtat från YouTube när sidan visas (ingen policyändring).
- **Saas-lead förordar B, och B byggs om ägaren inte säger annat.** B kräver ingenting av ägaren, inbäddningens värde i sök är litet när filmen inte är sidans huvudinnehåll (**bedömning**), och länken mäter om läsarna vill se filmerna. Trycker minst 5 procent av sidans besökare på länken under 28 dagar läggs inbäddningen fram för ägaren med siffran.
- **Villkor för B:** tillägg enligt skyddsreglerna; efter sidans lösta uppgifter, aldrig ovanför provet; ny flik; ingen VideoObject-märkning så länge filmen inte spelas på sidan; en händelse per klick med sida och film; blocket i produktfilmens befintliga ram (`ArtikelFilm`), ingen skiss.
- **Var och när:** Matrigma-filmen i matrigma-test i samma ändring som U8, 8 till 9 dec. Logiktestfilmen i logiska-tester i samma ändring som V1, 8 till 9 dec. Alva-filmen i alva-labs-logiktest efter huvudavläsningen 9 feb.
- **Belägg:** matrigma-test har 5 378 v på 28 dagar.
- **Insats:** S. **Mätdatum:** 28 dagar efter (andel som trycker), backningsregeln efter 14 dagar. Filmernas egna siffror efter en vecka läses 7 till 9 dec enligt kanalguiden.

### P9. Kompetensklustret från nio sidor till fem: KÖR om ägaren säger ja
- **Typ:** sammanslagning med 301. Fyra sidor slås ihop, fem blir kvar.
- **Belägg (s28):** 109 frågor med "kompetens", 4 964 v, 18 k, plats 26,8. Nio sidor delar orden ("kompetenser" 775 v på 90 dagar fördelat på olika-kompetenser-typer p 53 och vilka-kompetenser-har-jag p 68).
- **Förslag:** vad-ar-kompetenser-guide blir definitionssidan (2 247 v p 18,5, bäst placerad på "vad betyder kompetenser" p 14,5) och tar emot olika-kompetenser-typer och mjuka-harda-kompetenser. fardigheter-kompetenser-cv blir CV-sidan och tar emot kompetenser-cv-guide och fardigheter-cv-exempel. Kvar som de är: exempel-pa-kompetenser-lista (p 8,3), vilka-kompetenser-har-jag (p 10,6) och sociala-kompetenser (p 8,3, rörs inte).
- **Ändring mot Q4-planen:** M4 pekade på olika-kompetenser-typer som mål. Datan i dag säger vad-ar-kompetenser-guide.
- **Koppling:** CV-mallarna och CV-analysen; svag konvertering (CV-artiklar 0,56 per 100 sessioner).
- **Ändrat av saas-lead:** läggs fram för ägaren som ett samlat 301-paket med M8 och, om den är oindexerad 12 jan, cv-profil-sammanfattning. Genomförs 15 till 28 feb, efter huvudavläsningen.
- **Insats:** M. **Kräver:** ägarens ja (301), inte under julen. **Mätdatum:** fyra veckor efter.

### P7. Lön och läge per yrke, pilot på tio yrken: STRUKEN som pilot
- **Förslaget:** tio nya sidor under /jobbkartan/yrke/[yrke] med SCB:s lön per riksområde, lediga jobb i länet och andel annonser som kräver körkort eller erfarenhet. Insats L.
- **Varför struken (saas-lead):** efterfrågan är obelagd, sökresultatet ägs av SCB, Ledigajobb och arbetsgivarna, läsarna köper inte (övriga artiklar, Räkna ut och rekryterarsidorna har gett 0 konton på 434 sessioner), och tio sidor efter samma mall är det kärnuppdateringen straffade. Förstudien i julveckorna utgår.
- **Det som finns kvar:** det unika i förslaget (krav i annonserna, lediga jobb per län) kan läggas i yrkeskartan på de 15 yrkessidor där kartan redan står. Beslut 12 jan, och bara om yrkespiloten från 17 nov visar att yrkessidor med egen substans växer i visningar. Storlek då: M, skiss först, bygge tidigast 15 feb, siffror med datum och kvartalsvis omräkning. Kompetensfälten i annonserna är oftast tomma och används inte.

## 4. Fynd b: kampanjveckans konton och Black Week

Veckan 23 till 29 nov gav 17 nya konton mot 46 veckan före, på 423 mot 450 klick. Black Week gav 0 köp till 99 kr, Cyber Monday 2 köp till 49 kr. **Saas-leads beslut: ingen slutsats före 8 dec.**

- Fallet är från omkring 32 i veckan till 17. Veckan med 46 låg över snittet i fönstret.
- Tre ändringar gick live inom 48 timmar: de publika proven i ny form med öppet facit före konto och ombyggd registrering (21 nov), alla publika sidor i ny form (22 nov), kampanjpriset på provkorten och vid kontosteget (23 nov). De går inte att skilja åt på veckosiffran.
- Black Week säger ingenting om priset: med omkring 1,3 köp i veckan och hälften så många nya konton är väntat utfall 0,7 köp.
- **4 dec, bara läsning:** registreringsfelen per dag och inloggningssätt sedan 14 nov. Ett fel som hindrar registrering lagas samma dag. Utformningen rörs inte.
- **8 dec:** nya konton per dag, spärr till konto och provstarter i fönstren 14 till 20 nov, 21 till 22 nov, 23 till 29 nov och 30 nov till 7 dec. Är kontona tillbaka efter kampanjen var det kampanjpriset, och nästa kampanj visar inte priset på provkort eller vid kontosteget. Ligger de kvar går frågan in i beslutet om kontosteget (V3) och före alla poster i den här planen.
- Kampanjveckan används inte som utgångsläge för något mål.

## 5. Ordning per vecka

**Ändrat av saas-lead:** veckorna anges med datum (2026 har vecka 53, och vecka 1 är 4 till 10 jan), och ordningen inom en vecka är också byggkön, eftersom datorn tål en byggande agent åt gången.

| Vecka | Datum | Görs och publiceras | Avläsningar och beslut |
|---|---|---|---|
| 49 | 3 till 4 dec | P2: sitemapens datum, IndexNow, länken, ägarens indexeringsbegäran. Skissen för P3 och P6 beställs. deduktivt (P1 omgång 1) och sommarjobbslönen (P4) börjar skrivas. Filmlänkens block byggs. | 4 dec: registreringsfelen, bara läsning |
| 50 | 7 till 13 dec | U8 med Matrigma-filmens länk, V1 med logiktestfilmens länk (8 till 9 dec). V2 figursidan. deduktivt och sommarjobbslönen live senast 11 dec. Hjälteknappen i fem intervjuartiklar (9 till 11 dec). Skissen godkänd senast 11 dec. | 7 dec: SEO:s avläsning, Black Week för sig. 8 dec: kontosteget, fynd b, V3 och V4 |
| 51 | 14 till 20 dec | 14 dec sista publicering. Datablocket byggs på gren, släpps inte. | 14 dec: /verktyg/cv-mallar ur index. 15 dec: läget efter kärnuppdateringen, beslut om styrkor-svagheter. 17 dec: URL-inspektion. 18 dec: baslinjen. 19 dec: Jobbsökets stoppregel |
| 52 och 53 | 21 dec till 3 jan | Ingen publicering. Räkningen mot JobTech (P6). Omgång 2 skrivs på gren. | 23 dec: backningsregeln för U8 och V1. 23 och 30 dec: andra dragningen. 30 dec: stoppregeln för steg 3 |
| 1 | 4 till 10 jan | Omgång 2 (7 till 9 jan): talserier, ordforstaelse-test, aon-cut-e-test. Datablocket live 8 jan på två sidor. | 4 jan: backningsregeln för deduktivt, avgör om omgång 2 går. 5 jan: en faktureringsmånad |
| 2 | 11 till 17 jan | N4 SHL om G+-provet finns. | 12 jan: CV-huvudord, stilsidor, yrkespiloten, publika proven, /verktyg/jobbcoachen. Beslut om A13, yrkeskartan och cv-profil-sammanfattning |
| 3 | 18 till 24 jan | Timlönstabellen (P5). P11, båda avsnitten, efter 19 jan. | 19 jan: huvudordens målsidor, rotation-test-guide, första blick på intervjuknappen. 22 till 23 jan: backningsregeln för omgång 2 och datablockets två sidor, avgör omgång 3 |
| 4 | 25 till 31 jan | Omgång 3 (25 till 29 jan): logiska-tester med uppgift och datablock, arbetspsykologiska-tester med uppgift, prov och faktablock (P6). Datablocket på matrigma-test och hubben. | |
| 5 | 1 till 7 feb | styrkor-svagheter-intervju (P8) om 15 dec sa ja. A13 yrkesparen om 12 jan sa ja. Yrkeskartans skiss om 12 jan sa ja. | 5 feb: datablockets två första sidor efter 28 dagar |
| 6 | 8 till 14 feb | Alva-filmens länk efter avläsningen. | 9 feb: huvudavläsningen. Beslut om intervjuknappen, resten av P8, N5 och mars månads sidor. 12 feb: backningsregeln för omgång 3 |
| 7 och 8 | 15 till 28 feb | 301-paketet om ägaren sagt ja: M8, kompetensklustret (P9), cv-profil-sammanfattning. Yrkeskartans utbyggnad om den beslutats. | 26 feb: datablockets tre senare sidor |
| | 9 mar | | Köp från testsidorna, AI-hänvisare för datablocket, egen sida för P6 eller inte, titelprov eller inte, inbäddning av film eller inte |

Avläsningar som redan är satta och inte föregrips: 7 och 8 dec (Alva, kontosteget, nya sidor, CV-byggaren), 14 dec (/verktyg/cv-mallar ur index), 15 dec (landningen utan fråga, ordinarie läge), 18 dec (baslinjen), 12 jan (CV-huvudord, stilsidor, yrkespiloten), 19 jan (huvudordens målsidor), 9 feb (huvudavläsningen), 9 mar (köp från testsidorna).

## 6. Vem bygger vad

| Arbete | Vem | Skiss först |
|---|---|---|
| Artiklar och tillägg (P1, P4, P8, P11, V2, U8, A13) | Opus skriver enligt artikelflödet, SEO-strategen granskar mot skyddsreglerna | Nej |
| Sitemapens datum, IndexNow, länken (P2) | Opus | Nej |
| Datablocket (P3) och faktablocket ur annonserna (P6) | Art directorn ritar båda i en artefakt, saas-lead godkänner, Opus bygger | **Ja** |
| Räkningen mot JobTech (P6) | Opus | Nej |
| Timlönstabellen (P5) | Opus, i kalkylatorsidans befintliga form | Nej |
| Hjälteknappen i intervjuartiklarna (fynd a) | Copywritern skriver knapptexten, Opus bygger | Nej |
| Filmlänken med miniatyr (P10) | Opus, i produktfilmens befintliga ram | Nej |
| Inbäddning av film, om ägaren väljer A | Ägaren skriver policyns lydelse, sedan Opus | Nej |
| Yrkeskartans utbyggnad, om den beslutas 12 jan | Art directorn, sedan Opus | **Ja** |
| Kontosteget, om 8 dec kräver det (V3) | Art directorn och copywritern i artefakt, Opus bygger | **Ja** |

## 7. Prövat och förkastat

| Spår | Varför inte |
|---|---|
| Lön och läge per yrke som tio nya sidor (P7) | Struket av saas-lead 3 dec, se P7. Det unika prövas som utbyggnad av yrkeskartan, beslut 12 jan. |
| Egen sida med månadskörning om tester i platsannonserna (P6) | Nedskuret av saas-lead 3 dec till ett faktablock. Egen sida prövas 9 mar. |
| Egen indexerbar sida "gratis logiktest" | "gratis logiktest" 226 v p 22, "logiktest gratis" 221 v p 16, "begåvningstest gratis" 210 v p 28 (90 dagar) finns, men ett titelprov på hubben (prövas 9 mar) gäller samma ord, och provet står redan på hubben och i varje testartikel. En sida till skulle konkurrera med hubben. |
| Statistik ur inloggade användares testresultat | 730 avslutade test totalt, 439 sedan 1 nov, utspritt på fem testtyper och tre nivåer: för få per cell. Det är dessutom personuppgifter, och policyn säger inget om publicerad statistik. Prövas igen vid 2 000 avslutade per testtyp, och då med en lydelse till ägaren. |
| Data ur Sökta tjänster, intervjuprovet, personlighetsprovet och jobbmatchningen | 40 sökta tjänster, 6 intervjuprov, 14 personlighetsprov, 5 matchningssammanfattningar. För lite för att säga något. |
| "Vad arbetsgivare efterfrågar per yrke" ur annonsernas kompetensfält | Fälten för kompetenser i JobTech är oftast tomma (kontrollerat på en undersköterskeannons 3 dec). Körkort och erfarenhet finns; kompetenser skulle kräva egen textanalys av annonserna. |
| Fler intervjuartiklar utöver de beslutade | 0,10 konton per 100 sessioner, och kärnuppdateringen tog just allmänna intervjuråd. En befintlig sida förbättras i stället (P8). |
| Nya-funktioner-artiklarna "Öva på intervjufrågor hemma" och "Svara på kraven" som egna sidor | Noll visningar på vinklarna, och intervju konverterar inte. Tas som avsnitt (P11). |
| Ny omskrivning av cover-letter-sverige | Sökresultatet för "cover letter svenska" är engelskspråkigt (Örebro universitet, KI, The Local). Vi svarar på svenska till en läsare som söker på engelska. Ingen ny insats. |
| Ny sida eller omskrivning om bakgrundskontroll | 2 480 v p 39 på 28 dagar, men sökresultatet domineras av en leverantör av bakgrundskontroller och vi har redan två sidor. Inget köpvärde. |
| Innehåll om appen Testklar | Appen finns inte i Play Butik än. Tas upp när den är publik. |
| Nya Insikter för rekryterare | 11 klick och 0 konton på 28 dagar. Beslutet att vänta på volym står kvar. |
| Fler yrkessidor för CV och brev utöver beslutade par | 168 frågor delas redan av tvillingsidor (CV-klustret 17 nov), och kärnuppdateringen straffar mallade sidor. Yrkespiloten avläses 12 jan, och de beslutade paren (A13) väntar på samma avläsning. |

## 8. Det som bara ägaren gör

- Indexeringsbegäran i Search Console för de fem sidorna i P2 (nu, helst efter att sitemapens datum är driftsatt).
- Filmerna (P10): länk med miniatyr byggs 8 till 9 dec utan att något krävs av ägaren. Vill han ha inbäddning i stället behövs hans lydelse i integritetspolicyn först.
- På YouTube: beskrivningen till de tre filmerna länkar till rätt artikel och till provet.
- Ja eller nej före 9 feb till ett samlat 301-paket: M8, kompetensklustret (P9) och cv-profil-sammanfattning om den är oindexerad 12 jan. Saas-lead rekommenderar ja till alla tre.
