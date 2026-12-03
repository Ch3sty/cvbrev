# Beslut om innehållsplanen december 2026 till februari 2027

Saas-lead, 2026-12-03. Underlag: SEO-strategens genomgång `docs/rapporter/analys-seo-innehall-2026-12-03` och förslag `docs/plan-innehall-2026-12-03.md` (P1 till P11), samt två besked från ägaren samma dag: testsidorna får inte riskeras ("jag vill inte riskera att förstöra dem"), och testfilmerna är redan publicerade på YouTube. Planen är uppdaterad efter det här beslutet och är den enda som gäller. Det här dokumentet säger vad som avgjordes och varför.

Prioritet enligt ägaren: konvertering, sedan fler användare, sist fler besökare. Testerna är kärnan.

## 1. Det viktigaste

1. **Testsidorna skyddas.** Allt som planen gör på en testsida är tillägg. Ingen text, rubrik eller titel som finns i dag ändras, sidorna tas i omgångar, och varje sida har en regel för när tillägget tas bort igen. Reglerna står i avsnitt 2.
2. **Kontosteget är värt mer än hela innehållsplanen.** Allt i planen som ska ge konton ger tillsammans 4 till 8 konton i månaden (bedömning, räknat på 3,65 konton per 100 sessioner). Veckan 23 till 29 november gav 17 nya konton mot omkring 32 i en vanlig vecka i samma fönster, på nästan lika många klick. Avläsningen 8 december går därför före varje post nedan, och visar den att tappet står kvar går kontosteget före allt innehåll i byggkön.
3. **Innehållet går dit pengarna kommer ifrån.** Testsidorna tar plats 1 och 2 i ordningen (P1 och P3). Det som bara ger besökare görs litet och sist (P5), och det som saknar belagd efterfrågan görs som en del av en testsida i stället för som egen sida (P6).
4. **Lön per yrke byggs inte.** P7 stryks som pilot. Det unika i förslaget prövas i februari som utbyggnad av yrkeskartan på de yrkessidor som redan finns, om avläsningen 12 januari bär det.
5. **Yrkesparen A13 flyttas från 7 till 11 december till efter 12 januari.** Det är ett eget tidigare beslut som jag ändrar på ny data: kärnuppdateringen tog mallade och allmänna sidor, yrkespiloten läses 12 januari, och veckan före julregeln används bättre på testsidorna.
6. **Sitemapen talar inte om för Google att sidor har uppdaterats.** `src/app/sitemap.ts` sätter `lastModified` till artikelns `date` och läser aldrig `updated`, som 143 av 154 artiklar har. Det rättas först, i P2.

## 2. Skyddsregler för testsidorna

Testsidorna ger 56 procent av klicken, 70 procent av kontona och 9 av 13 köp. De här reglerna gäller allt som planen lägger på en testsida: passet i P1, U8 och V1, datablocket, faktablocket och filmlänkarna.

1. **Bara tillägg.** Inget som finns på sidan i dag skrivs om, flyttas eller tas bort. Det gäller brödtext, rubriker, FAQ, länkar, `title`, `seoTitle`, description och snabbsvaret. Ändringen i filen får bara bestå av tillagda rader.
2. **Vad som läggs till:** en löst uppgift i den form som söks, som ett nytt avsnitt efter de exempel som redan finns. Jag läste de sex sidorna i passet: alla har redan ett snabbsvar, och det står kvar som det är. Inget nytt snabbsvar skrivs.
3. **Provet flyttas inte.** Fem av sex sidor har redan provet högt upp (rad 43 till 70), och hjälteknappen leder redan till provet för sidans testtyp. En flytt ger alltså lite och ändrar sidans ordning, så den görs inte. En sida saknar prov, arbetspsykologiska-tester. Där läggs ett prov till som nytt block efter den nya uppgiften, och det är den enda sidan där det prövas.
4. **Inga titelprov i den här planen.** Varken deduktivt-sidans titel eller hubbens titel ändras. Om siffrorna 9 mars talar för ett titelprov läggs det fram då, för en sida i taget.
5. **Matrigma- och Alva-sidorna ingår inte i passet.** matrigma-test får det som redan är beslutat (U8) och datablocket, enligt samma regler. alva-labs-logiktest rörs inte alls före huvudavläsningen 9 februari.
6. **Omgångar.** Passet tas i tre omgångar med en avläsning emellan. Nästa omgång går bara om ingen sida i den förra har backats. Den minst trafikerade sidan går först, den största sist.
7. **En ändring per sida och fyra veckor.** Ska en sida få flera tillägg läggs de in samtidigt, så att sidan rörs en gång.
8. **Grinden.** SEO-diffen körs före varje publicering och ska visa Fel 0 utan nya undantag: inga rubriker, FAQ, länkar eller metadata får saknas, och ordantalet får inte sjunka.
9. **Backningsregel per sida.** 14 dagar efter ändringen jämförs sidan med de 14 dagarna före, och med testklustrets orörda sidor samma dagar, så att julen eller en ny uppdatering från Google inte läses som vårt fel.
   - Sidan backas om klicken har fallit 30 procent eller mer jämfört med de orörda sidorna.
   - På sidor med färre än 30 klick på 14 dagar är klicken för få att läsa. Där backas sidan om visningarna har fallit 30 procent jämfört med de orörda sidorna, eller om positionen på sidans huvudfråga är mer än tre platser sämre.
   - Backning betyder att tillägget tas bort samma dag. Eftersom inget annat har ändrats är sidan då exakt som före.
   - Avläsningen görs en gång till efter 28 dagar.

## 3. Beslut per post

| Post | Beslut | Storlek | När | Ändring mot SEO:s förslag |
|---|---|---|---|---|
| P1 Testsidornas pass | **Kör**, som tillägg i tre omgångar | M | 11 dec, 7 till 9 jan, 25 till 29 jan | skyddsreglerna; deduktivt först; ingen flytt av provet, inget nytt snabbsvar, inga titelprov; rotation ur passet |
| P2 Fem sidor in i indexet | **Kör**, med annat innehåll | S | 3 till 4 dec | länkarna finns redan; i stället rättas sitemapens datum och IndexNow körs |
| P3 Datablocket "Så gick det på provet" | **Kör**, skiss först, i två omgångar | S till M | skiss 11 dec, två sidor 8 jan, tre sidor 25 till 29 jan | matrigma-test och hubben först efter att två mindre sidor har gått bra |
| P4 Sommarjobb, lön efter ålder | **Kör** | S | senast 11 dec | oförändrat, plus årlig kontroll |
| P5 Timlönstabellen | **Kör nedskuret**, sist | S, högst en halv dag | 18 till 24 jan | flyttad från vecka 49; bara tabell och en mening; inget mer i Räkna ut efter den |
| P6 Tester i platsannonserna | **Kör nedskuret**: ingen egen sida, ingen månadskörning | S | räkning i julveckorna, publicering 25 till 29 jan | från M och ny sida till ett faktablock; egen sida prövas 9 mar |
| P7 Lön per yrke, tio sidor | **Stryks** som pilot | 0 nu | beslut 12 jan om yrkeskartan byggs ut (M, tidigast 15 feb) | från L och tio nya sidor till ett villkorat tillägg på befintliga sidor |
| P8 Intervju- och brevsidorna | **Kör nedskuret**: en sida | S | beslut 15 dec, publicering 1 till 7 feb | fyra av fem sidor väntar på 9 feb |
| P9 Kompetensklustret, nio till fem | **Kör**, om ägaren säger ja | M | 15 till 28 feb | läggs i ett samlat 301-beslut med M8 |
| P10 Testfilmerna i artiklarna | **Kör** som länk med miniatyr | S | 8 till 9 dec (Matrigma, logiktest), efter 9 feb (Alva) | beroendet var fel: filmerna är publicerade; länk i stället för inbäddning; tre filmer |
| P11 Två funktioner som avsnitt | **Kör** | S | 20 till 24 jan | efter avläsningen 19 jan, inte före |
| A13 Yrkesparen (redan beslutat) | **Väntar på 12 jan** | M | tidigast 1 feb | flyttad från 7 till 11 dec |
| Hubbens titelprov (redan beslutat) | **Utgår ur planen** | | prövas 9 mar | skyddsregel 4 |
| Fynd a, intervjuartiklarnas knapp | **Kör** | S | 9 till 11 dec | nytt |
| Fynd b, kampanjveckans konton | **Väntar på 8 dec** | läsning | 4 och 8 dec | nytt |

### P1. Testsidornas pass: kör, som tillägg
Planens viktigaste post, och den som ägaren är mest rädd om. Skyddsreglerna i avsnitt 2 gäller ord för ord.

- **Omgång 1, senast 11 december: deduktivt-induktivt-test.** 1 710 visningar på plats 6,8 och 15 klick, alltså sidan med minst att förlora. Ett nytt avsnitt med en löst villkorskedja och en löst syllogism. Avläses 4 januari.
- **Omgång 2, 7 till 9 januari:** talserier, ordforstaelse-test och aon-cut-e-test, om omgång 1 inte har backats. En löst uppgift per sida. Tabellen med lokförarmodulerna hålls utanför aon-sidan till 9 februari (beslut 10 november). Avläses 23 januari.
- **Omgång 3, 25 till 29 januari:** logiska-tester och arbetspsykologiska-tester, om omgång 2 inte har backats. logiska-tester får den lösta uppgiften och datablocket (P3) samtidigt. arbetspsykologiska-tester får den lösta uppgiften, ett prov och faktablocket ur annonserna (P6) samtidigt. Avläses 12 februari.
- **rotation-test-guide ingår inte.** Sidan skrevs om 22 november och är yngre än sitt mätfönster. Den läses 19 januari.

**Effekten blir mindre än SEO räknade med, och det är priset för skyddet.** SEO:s 60 till 120 klick förutsatte nya snabbsvar och bättre snippets. Deduktivt-sidans problem är CTR (0,9 procent på plats 6,8), och det löses inte av en löst uppgift. Min bedömning med enbart tillägg: 30 till 70 klick och 1 till 2 konton i månaden. Jag tar den lägre effekten: sidorna bär intäkten, och ett titelprov kan läggas fram 9 mars med siffror, för en sida i taget.

### P2. Fem sidor in i indexet: kör, med annat innehåll
SEO föreslog nya textlänkar. Jag läste koden: länkarna finns redan (soka-jobb-via-mail och uppfoljning-efter-intervju länkar till Sökta tjänster sedan 22 november, personligt-brev-mall-gratis till cv-och-personligt-brev-samma-mall, skapa-cv-med-ai till online-cv-byggare-gratis, och cv-profil-sammanfattning har länkar från fler än tio sidor). Alla fem adresserna står också i sitemapen. Fler länkar löser alltså inte problemet.

Det som görs:
1. **Sitemapens datum rättas.** `lastModified` ska läsa `updated ?? date`. I dag får en artikel som skrevs om 17 november datumet 2025-04-20. Opus, med test.
2. **IndexNow körs** (`scripts/indexnow.ts`) efter rättningen och efter varje publicering framåt. Bing ger 5,4 konton per 100 sessioner på testsidorna.
3. **En länk läggs till:** uppfoljning-efter-intervju saknar länk till aktivitetsrapporten.
4. **Ägaren begär indexering** för de fem adresserna.
5. **Stoppregel för cv-profil-sammanfattning:** sidan har stått som upptäckt men inte indexerad sedan april, trots omskrivningen i september. Är den inte indexerad 12 januari läggs den i 301-paketet i februari (mål /artiklar/skriva-cv-guide, SEO bekräftar målet).

Mätning: URL-inspektion 17 december och 12 januari.

### P3. Datablocket "Så gick det på provet": kör, skiss först
Det tydligaste svaret på ägarens fråga om unik information: ingen annan har utfallet av 811 matrisprov. Underlaget finns redan (`prov_utfall`, ägarens beslut 9 november, inga personuppgifter), och blocket hamnar på de sidor som ger köp.

Villkor:
- **Skyddsreglerna gäller.** Blocket är ett tillägg och ändrar ingenting som står på sidan.
- **Skiss före bygge.** Blocket visar data och följer regeln att data visas som bild: ett huvudtal och fördelningen 0 till 5 rätt som en liten figur, aldrig en rad med flera siffror i löptext. Art directorn ritar i artefakt, saas-lead godkänner, ägaren får länken i rapporten.
- **Provet står kvar först.** Blocket ligger efter sidans prov, aldrig ovanför. Knappen under blocket leder till samma prov.
- **Sant ord för ord.** Tabellen saknar id och en person kan göra tre prov per dygn. Det heter därför "811 avslutade prov", aldrig "811 personer". Bara prov med dagens antal frågor räknas (som percentilraden gör), och frågebankens version står i metodraden om versionerna skiljer sig.
- **Siffrorna läses en gång vid bygget** till en json med datum, och uppdateras varje kvartal. Ingen läsning mot databasen vid sidvisning.
- **Två omgångar.** 8 januari: matrislogik-test-guide och logiktest-exempel-med-losningar. 25 till 29 januari, om ingen av dem har backats: matrigma-test och /verktyg/rekryteringstester, samt logiska-tester i sitt pass. Vår bästa sida får alltså blocket först när det har stått två veckor på två mindre sidor.

Mätning: 5 februari (de två första sidorna, CTR och provstarter), 26 februari (de tre senare) och 9 mars (AI-hänvisare). Effekt enligt SEO (bedömning): 20 till 40 klick och 1 till 2 konton i månaden. Avläsningen 12 januari av de publika proven görs på data till och med 7 januari, eftersom blocket ändrar inflödet från 8 januari.

### P4. Sommarjobb, lön efter ålder och avtal: kör
Liten insats, rätt i tid (ansökningstoppen är januari till mars), och sidan gav 2 konton på 13 klick. Varje belopp kontrolleras mot avtalet eller kommunens egen sida, med källa och datum på raden; det som inte går att belägga skrivs inte. Tabellen skrivs som JSX. Avtalens nivåer ändras under våren, så varje rad säger till och med när beloppet gäller, och sidan läggs till i årskontrollen i januari tillsammans med Räkna ut. Publiceras senast 11 december. Mätning 12 januari och 9 februari.

### P5. Timlönstabellen: kör nedskuret och sist
Värdet är verkligt för besökaren: 6 431 visningar och 102 frågor som en tabell besvarar direkt. Men Räkna ut har gett 0 konton, och den som frågar vad 180 kr i timmen blir i månaden söker inte ett rekryteringstest. Posten får därför inte gå före något som ger konton.

- Bara tabellen 140 till 260 kr i steg om 10 kr och en mening om varför 165, 167 och 174 timmar ger olika svar. Tabellen räknas med kalkylatorns egen funktion, så att sidan och tabellen aldrig säger olika.
- Högst en halv dag. Inga nya avsnitt, ingen ny säljyta.
- 18 till 24 januari, efter testsidornas omgång 2.
- Mäts bara på klick, 28 dagar efter. Inget kontomål.
- **Stoppregel:** det här är det sista som görs i Räkna ut tills hubben har gett ett konto. Årsrevisionen i januari gäller som vanligt.

### P6. Tester i platsannonserna: kör nedskuret
Som egen sida med månadskörning bär förslaget inte: ingen sökefterfrågan, löpande handarbete varje månad, och talen per leverantör och yrkesområde är för små för att röra sig meningsfullt månad för månad (Matrigma 14 annonser, SHL 1). Dessutom är andelen av alla annonser ett golv. Som huvudtal skulle "227 av 41 948" läsas som att tester är ovanliga, vilket är fel bild och motarbetar det vi säljer.

Det som är värt något är jämförelsen: vilka leverantörer och vilka yrkesområden som nämns oftast. Den görs så här:
- En räkning mot JobTech i julveckorna (ingen last på vår databas), sparad som json med datum. Villkoren för annonsdatan kontrolleras innan något publiceras.
- Resultatet publiceras som ett faktablock i arbetspsykologiska-tester i passets omgång 3, i samma form som datablocket i P3 (art directorn ritar varianten i samma skiss). Leverantörens rad länkar till sin testsida.
- Huvudtalet är rangordningen mellan leverantörer och områden. Andelen av alla annonser står i metodraden, med förklaringen att många arbetsgivare skickar testet först efter ansökan.
- Räknas om varje kvartal tillsammans med P3.
- **Egen sida prövas 9 mars**, och bara om blocket har gett AI-hänvisare eller länkar, eller om frågor om hur vanliga testerna är har börjat synas i Search Console.

### P7. Lön och läge per yrke: stryks som pilot
Stor insats, obelagd efterfrågan, ett sökresultat som ägs av SCB, Ledigajobb och arbetsgivarna själva, och läsare som inte köper: övriga artiklar, Räkna ut och rekryterarsidorna har gett 0 konton på 434 sessioner. Tio nya sidor efter samma mall är dessutom det kärnuppdateringen just straffade. Februari används till testsidorna och till det huvudavläsningen 9 februari visar.

Det unika i förslaget kastas inte: hur stor del av annonserna som kräver körkort eller erfarenhet, och hur många jobb som finns i länet. Det kan läggas i yrkeskartan på de 15 yrkessidor där kartan redan står, och ger då varje exempelsida egen data i stället för nya adresser. Det avgörs 12 januari:
- **Villkor:** yrkespiloten från 17 november visar att yrkessidor med egen substans växer i visningar.
- **Storlek om det körs:** M, skiss först (data som bild), bygge tidigast 15 februari, siffror med datum och kvartalsvis omräkning.
- Förstudien i julveckorna utgår.

### P8. Intervju- och brevsidorna: kör nedskuret
Intervjuklustret har gett 1 konto på 1 044 sessioner. Fem sidor är för mycket arbete för besökare som inte blir konton. En sida tas:

- **styrkor-svagheter-intervju**, 1 till 7 februari, om läget 15 december visar att sidan inte har tagit sig tillbaka själv. Har den det rörs den inte. Innehållet är SEO:s förslag: rekryterarens bedömning av varje exempelsvar med intervjuprovets betygsgrund. Det är också den sida där intervjuprovet står, och efter ändringen av knappen (fynd a) den intervjusida som har störst chans att ge konton.
- **De fyra andra** (personligt-brev-avslutning-exempel, soka-jobb-via-mail, arbetsgivarintyg-tjanstgoringsbetyg, uppfoljning-efter-intervju) väntar på 9 februari och tas bara om knappändringen har visat att intervjuläsare blir konton.

### P9. Kompetensklustret från nio sidor till fem: kör, om ägaren säger ja
Fyra sidor slås ihop med 301 och fem blir kvar. (Rapporten skriver "nio till tre" på ett ställe; planens räkning är den rätta.) Vinsten är liten i konton men det är rätt riktning efter kärnuppdateringen: färre och bättre sidor. Läggs fram för ägaren som ett samlat 301-beslut tillsammans med M8, som redan väntar, och med cv-profil-sammanfattning om den är oindexerad 12 januari. Genomförs 15 till 28 februari, efter huvudavläsningen. Mätning fyra veckor efter.

### P10. Testfilmerna i testartiklarna: kör som länk med miniatyr
**Rättat:** planens beroende "ägarens godkännande av filmerna" var fel. Ägaren har redan publicerat filmerna på YouTube: Matrigma 30 november (dUN19zF5p5E), Alva 1 december (v3tbxW0omfE) och den allmänna logiktestfilmen 2 december (VtAciYMgj5s). Det som står öppet är hur filmerna visas i artiklarna. En inbäddning från YouTube är en tredje part och rör integritetspolicyn, och den frågan är ägarens.

Två alternativ:
- **A. Inbäddning som laddas först efter klick.** Besökaren stannar på sidan. YouTube kontaktas när hon trycker på spela, och det behöver stå i policyn. Lydelsen är ägarens och ändras inte av någon agent.
- **B. Länk med miniatyr.** En bild av filmen med spelmärke, som öppnar YouTube i en ny flik. Bilden ligger på vår egen domän och ingenting hämtas från YouTube när sidan visas. Ingen policyändring.

**Jag förordar B, och B byggs om ägaren inte säger annat.** Skälen:
1. B kräver ingenting av ägaren och ingen ny tredje part, så filmerna kommer i bruk nu i stället för efter en policyrunda.
2. Det inbäddningen skulle ge i sök är litet. Google visar videoträffar för sidor där filmen är huvudinnehållet, och i en artikel är den ett komplement (bedömning). Filmens egen sida på YouTube kan synas i videoresultaten oavsett.
3. Vi vet inte om läsarna vill se filmerna. Länken mäter det till nästan ingen kostnad. Trycker minst 5 procent av sidans besökare på länken under 28 dagar är inbäddningen värd en policyändring, och då läggs frågan fram för ägaren med siffran.

Villkor för B:
- Länken är ett tillägg enligt skyddsreglerna. Den ligger efter sidans lösta uppgifter, aldrig ovanför provet, och öppnas i en ny flik så att vår sida står kvar.
- Ingen VideoObject-märkning så länge filmen inte spelas på sidan. Märkningen ska beskriva det som finns på sidan.
- En händelse per klick med sida och film, så att andelen går att läsa.
- Blocket byggs i samma form som produktfilmens ram (`ArtikelFilm`). Ingen skiss.
- Filmens beskrivning på YouTube länkar redan eller ska länka till artikeln och provet. Det är ägarens konto; raden står i avsnitt 10.

Var och när:
- **matrigma-test:** Matrigma-filmen, i samma ändring som U8 den 8 till 9 december. Sidan rörs en gång.
- **logiska-tester:** logiktestfilmen, i samma ändring som V1-länkarna den 8 till 9 december.
- **alva-labs-logiktest:** Alva-filmen efter huvudavläsningen 9 februari, där Alvas kontotakt mäts. Sidan rörs inte före dess.

Mätning: 28 dagar efter, andel av sidans besökare som trycker, och backningsregeln som för övriga tillägg. Filmernas egna siffror efter en vecka läses 7 till 9 december enligt kanalguiden.

### P11. Två funktioner som avsnitt: kör, efter 19 januari
skriva-personligt-brev-guide är målsida för huvudordet "personligt brev" och läses 19 januari. Avsnittet "Svara på kraven i annonsen" läggs därför in efter den avläsningen, 20 till 24 januari. Avsnittet i ats-vanligt-cv går samma vecka. Båda beskriver produkten och skrivs mot produktfacit.

## 4. Takten

**Ja** till att sex till tio sidor i månaden står kvar och att uppdateringar med egen substans räknas in. Tre skärpningar:

1. **Egen substans är kravet för att räknas, också för nya sidor:** egen data, egna lösta uppgifter, ett prov eller en tabell med källa. Länkar, snippetändringar och indexeringsbegäran räknas inte.
2. **Kvoten fylls aldrig.** En månad får landa under sex. December landar på fyra (figursidan, Matrigma, deduktivt, sommarjobb) eftersom julregeln ger två veckor och yrkesparen flyttas. Det är ett val, inte ett avsteg.
3. **Minst hälften av månadens sidor ligger i testklustret** så länge testerna ger mer än hälften av kontona.

Skälet är kärnuppdateringen: de elva sidor som föll 70 till 95 procent var allmänna råd, och det som växte hade egna uppgifter och källor. Sidantal är inget mål. Konton från sök är målet.

## 5. De två fynden

### a) Intervjuartiklarnas knapp: ändras 9 till 11 december
Läst i koden (`src/components/publikt/innehall/artikel-kluster.ts`): hjälteknappen i hela intervjuklustret heter "Träna intervjufrågor" och går till /verktyg/jobbcoachen, där besökaren måste skapa konto innan hon får ett enda svar. Intervjuprovet, som ger en bedömning utan konto, ligger längre ned i fem artiklar (rad 309 av 575 i styrkor-svagheter-intervju) och startades 2 gånger på 28 dagar. Knappen leder alltså bort från det enda på sidan som går att prova.

**Beslut:** i de fem artiklar som har intervjuprovet (styrkor-svagheter-intervju, kompetensbaserad-intervju-star-metoden, videointervju-tips, intervjufragor-underskoterska, intervjufragor-sjukskoterska) leder hjälteknappen till provet på samma sida, på samma sätt som testartiklarnas knapp leder till provet. Övriga intervjuartiklar behåller knappen till Jobbcoachen tills vidare.

- Knapptexten skrivs av copywritern. Ingen skiss: samma knapp, samma komponent, nytt mål.
- Opus bygger (S). Släpps 9 till 11 december, efter avläsningen 8 december, så att kontostegets siffror per provtyp inte störs.
- **Mål:** minst 20 startade intervjuprov och minst 2 konton via intervjuprovet på 28 dagar. Utgångsläge: 2 starter, 0 konton.
- **Avläsning:** en första blick 19 januari, beslut 9 februari (julen ligger i fönstret).
- **Stoppregel 9 februari:** under 10 starter, och intervjuklustret får inget mer eget arbete. Knappen pekas då om till testprovet, och de fyra väntande sidorna i P8 stryks.
- **Ingen dom över /verktyg/jobbcoachen.** Sidan fick sin nuvarande form 22 november och är yngre än sitt mätfönster. Den läses 12 januari.

### b) Kampanjveckans konton och Black Week: väntar på 8 december
Ingen slutsats dras nu. Det här är vad som går att säga, och vad som inte går:

- **Fallet är från omkring 32 till 17, inte från 46 till 17.** Fönstret 4 november till 1 december hade 128 nya konton. Veckan 16 till 22 november (46) låg över snittet; övriga dagar i fönstret ger omkring 32 i veckan.
- **Tre saker gick live inom 48 timmar före och under veckan:** de publika proven i ny form med ett öppet facit före konto och ombyggd registrering (21 november), alla publika sidor i ny form (22 november), och kampanjpriset på provkorten och vid kontosteget (23 november). Kärnuppdateringen pågick till 24 november. Orsakerna går inte att skilja åt på veckosiffran.
- **Veckan efter kampanjen är provet.** Kampanjpriset försvann 1 december, de nya proven står kvar. Är kontona tillbaka på 30 eller fler veckan 30 november till 6 december var det kampanjpriset. Ligger de kvar kring 17 är det de nya proven eller registreringen.
- **Black Week säger ingenting om priset 99 kr.** Vi får omkring 1,3 köp i veckan (13 på tio veckor), och 7 av 10 köp görs inom tre timmar efter att kontot skapats. En vecka med hälften så många nya konton ger väntat 0,7 köp. Noll köp ligger inom slumpen. Det som saknades den veckan var nya konton, inte rätt pris. De två köpen 30 november kom båda från nya konton samma dag, från testartiklar, vilket är samma mönster som alltid.

**Det som görs:**
1. **4 december, bara läsning:** registreringsfel per dag och inloggningssätt sedan 14 november (`signup_failed` med skäl, `signup_started` mot `signup_completed`). Registreringen byggdes om 21 november och kördes den gången inte med ett nytt konto i klicktestet. Finns ett fel som hindrar registrering lagas det samma dag, vilket regeln för kontosteget tillåter. Utformningen rörs inte.
2. **8 december, i den avläsning som redan är satt:** de fyra siffrorna i avsnitt 9, och beslut enligt den här regeln:
   - Kontona tillbaka: orsaken var kampanjpriset. Regel för nästa kampanj: kampanjpris visas inte på provkort eller vid kontosteget, bara inne i appen och på prisytorna. Ingen ändring nu.
   - Kontona kvar på låg nivå och färre går från spärr till konto: de publika proven från 21 november är orsaken. Det är kontosteget, och det går in i beslutet V3 samma dag (förslag i artefakt 9 till 16 december enligt gällande plan) och före alla P-poster i byggkön.
   - Färre startar provet från lika många besök: orsaken ligger på de publika sidorna (provets startskärm från 21 till 22 november). Samma prioritet.
3. **Black Week** läses som planerat: 7 december för sig, 18 december baslinjen utan kampanjköp, 23 och 30 december andra dragningen, 5 januari en hel faktureringsmånad. Ingen ny kampanj planeras före dess. Priser är ägarens beslut och ingen prisändring föreslås.
4. **Kampanjveckan används inte som utgångsläge** för något mål i planen.

## 6. Krockar som lösts

| Krock | Lösning |
|---|---|
| Veckonumren i SEO:s tabell stämmer inte: 2026 har vecka 53, och vecka 1 är 4 till 10 januari | Ordningen nedan anges med datum |
| Passet skulle skriva nya snabbsvar och flytta provet, ägaren vill inte riskera sidorna | Bara tillägg; snabbsvar och prov står där de står (avsnitt 2) |
| matrigma-test skulle få U8, datablock och film var för sig | Två ändringar: U8 med filmlänken 8 till 9 dec, datablocket 25 till 29 jan |
| logiska-tester skulle få V1, film, datablock och pass var för sig | Två ändringar: V1 med filmlänken 8 till 9 dec, uppgiften med datablocket 25 till 29 jan |
| Hubbens titelprov (beslut 10 nov) och deduktivt-sidans titelprov | Utgår ur planen; läggs fram 9 mar om siffrorna talar för det |
| P10 väntade på ett godkännande som redan är gjort | Filmerna är publicerade; öppet är bara formen, och länken kräver inget |
| P11 ändrar skriva-personligt-brev-guide före avläsningen 19 jan av huvudordet | P11 efter 19 jan |
| Alva-filmen före huvudavläsningen 9 feb, där Alvas kontotakt mäts | Efter 9 feb |
| rotation-test-guide i passet, omskriven 22 nov | Ur passet, läses 19 jan |
| A13 (sex mallade sidor) före yrkespilotens avläsning 12 jan | Flyttad till efter 12 jan |
| Datablocket ändrar inflödet till provet 8 jan, avläsningen av de publika proven är 12 jan | Avläsningen görs på data till och med 7 jan |
| Knappändringen i intervjuartiklarna och avläsningen av kontosteget 8 dec | Släpps efter avläsningen |
| aon-cut-e-test i passet och lokförartabellen som väntar på 9 feb | Passet görs utan tabellen |
| P9 skriven som nio till fem i planen och nio till tre i rapporten | Fem gäller |
| Julregeln | Sista publicering 14 dec; inget publikt ändras 15 dec till 3 jan, inte heller komponenter, utom rättningar av fel och backningar |

Avläsningarna 15 december är flera samma dag (läget efter kärnuppdateringen, landningen utan fråga, ordinarie läge per köpare). De läses var för sig och skrivs i samma rapport.

## 7. Vem bygger vad

| Arbete | Vem | Skiss först |
|---|---|---|
| Artiklar och tillägg (P1, P4, P8, P11, V2, U8, A13) | Opus skriver enligt artikelflödet, SEO-strategen granskar mot skyddsreglerna | Nej |
| Sitemapens datum, IndexNow, länken (P2) | Opus | Nej |
| Datablocket (P3) och faktablocket ur annonserna (P6) | Art directorn ritar båda varianterna i en artefakt, saas-lead godkänner mot villkoren i P3, Opus bygger | **Ja** |
| Räkningen mot JobTech (P6) | Opus, skript efter Jobbkartans mönster | Nej |
| Timlönstabellen (P5) | Opus, i kalkylatorsidans befintliga form | Nej |
| Hjälteknappen i intervjuartiklarna (fynd a) | Copywritern skriver knapptexten, Opus bygger | Nej, ingen ny yta |
| Filmlänken med miniatyr (P10) | Opus, i produktfilmens befintliga ram | Nej |
| Inbäddning av film, om ägaren väljer A | Ägaren skriver policyns lydelse, sedan Opus | Nej |
| Yrkeskartans utbyggnad, om den beslutas 12 jan | Art directorn, sedan Opus | **Ja** |
| Kontosteget, om 8 dec kräver det (V3) | Art directorn och copywritern i artefakt, Opus bygger | **Ja** |
| Avläsningar och backningsregeln | SEO-strategen (sök), saas-lead med säljansvarig (konto och köp) | |

Datorn tål en byggande agent åt gången. Ordningen i avsnitt 8 är därför också kön: det som står först i en vecka görs först.

## 8. Ordningen vecka för vecka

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

## 9. Siffror som saknas och läses 8 december

Jag har inte hämtat dem i dag (ingen last, och två av dem är yngre än sitt fönster). De behövs för beslutet om fynd b och för målet i fynd a.

1. **Nya konton per dag 14 november till 7 december** (`admin_daily_metrics`, som redan samlas varje natt). Avgör om kontona kom tillbaka när kampanjen tog slut.
2. **`signup_gate_shown`, `signup_started` och `signup_completed` per dag och provtyp** i fyra fönster: 14 till 20 nov, 21 till 22 nov, 23 till 29 nov och 30 nov till 7 dec, samt `signup_failed` med skäl. Skiljer kampanjpriset från de nya proven och från ett fel i registreringen. Det är samma underlag som K7, med två fönster till.
3. **`sample_started` och `sample_completed` per dag** i samma fönster. Visar om färre började provet eller om färre gick från provet till konto.
4. **`article_cta_clicked` i intervjuklustret sedan 15 november**, per mål (Jobbcoachen, testkortet) och per artikel. Ger utgångsläget för knappen i de fem artiklarna och svaret på vad testkortet från 15 november har gett.

## 10. Det som bara ägaren gör

1. **Nu:** begära indexering i Search Console för /artiklar/aktivitetsrapport-arbetsformedlingen, /artiklar/cv-och-personligt-brev-samma-mall, /verktyg/sokta-tjanster, /artiklar/online-cv-byggare-gratis och /artiklar/cv-profil-sammanfattning. Helst efter att sitemapens datum är rättat och driftsatt.
2. **Före 8 december, bara om han vill ha det annorlunda:** filmerna läggs in som länk med miniatyr (alternativ B). Vill han ha inbäddning (alternativ A) behövs hans lydelse i integritetspolicyn först. Utan besked byggs B.
3. **På YouTube:** se till att beskrivningen till de tre filmerna länkar till rätt artikel och till provet (matrigma-test, alva-labs-logiktest, logiska-tester).
4. **Före 9 februari:** ja eller nej till ett samlat 301-paket: M8 (fyra brevguider till en, väntar sedan tidigare), kompetensklustret (fyra sidor in i två) och cv-profil-sammanfattning om den fortfarande är oindexerad 12 januari. Min rekommendation är ja till alla tre. Inget görs under julen.
5. **Push** av grenen `docs/innehallsplan-2026-12`.

Inget i beslutet rör priser eller utskick, och ingen juridisk text ändras. Datablocket kräver ingen ändring i integritetspolicyn: `prov_utfall` saknar personuppgifter och blocket visar bara summor.
