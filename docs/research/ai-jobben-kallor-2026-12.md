# Källdossier: AI och jobben (artikelserie jan till feb 2027)

Sammanställd 2026-12-10 för de fem artiklarna i docs/plan-ai-jobben-2026-12.md. Ingen artikeltext.

## Så läser du dossiern

- Varje källa är öppnad i original (webbsida eller nedladdad PDF lästa med pdftotext, Excel och SCB:s API lästa direkt). Citat är ordagranna på originalspråk med sid- eller avsnittsangivelse. "PDF-sida" betyder sidan i filen när tryckt sidnummer inte gick att läsa ut.
- Allt som inte setts i originaltext står under **Ej verifierat** för respektive källa och samlat sist. Sökmotorsnuttar och andrahandsreferat räknas inte som belägg.
- Markeringar: **Egen part: AI-bolag om AI** (Anthropic, OpenAI, Microsoft, Amodei, Huang) och **Intresseorganisation** (Saco, Almega, Akavia, LO). Konsultbolag och banker med kommersiellt intresse (McKinsey, Goldman Sachs) är markerade i sina poster.
- Ordet är "exponerad", aldrig "hotad". Exponering är inte ersättning, vilket flera av källorna själva skriver (ILO WP 140, Microsoft, McKinsey, OpenAI).

## Rättelser mot beställningen (viktiga för skribenterna)

1. **Uppsala i artikel 4:s description.** "Studier från Stanford och Uppsala visar en tuffare start i AI-exponerade yrken" håller bara delvis. Uppsalakällan är Tillväxtanalys Rapport 2026:17 "Strukturomvandlingen och AI" (Nordström Skans och Sokolow Romin, Uppsala universitet), och den mäter AI-exponerade *utbildningar och företag*, inte yrken, och fastställer inget orsakssamband. Den svenska studien om unga i AI-exponerade *yrken* är Lodefalk m.fl. från Örebro universitet. Se avsnitt 2 och planens villkor.
2. **Titeln är "Strukturomvandlingen och AI"** (bestämd form), Tillväxtanalys Rapport 2026:17, 30 september 2026.
3. **Microsofts pappers titel** är "Working with AI: Measuring the Applicability of Generative AI to Occupations" (v7, 23 okt 2026, NeurIPS 2026). "Measuring the Occupational Implications" förekommer bara i Microsofts blogg.
4. **Canaries-siffran har ändrats mellan revisioner:** 13 procent (aug 2025), 16 procent (senare 2025), 19 procent (revision 12 aug 2026). Saco och Lodefalk återger 16, Almega 13. Använd 19 procent med datum, eller ange vilken version som avses.
5. **Humlum och Vestergaard** heter i senaste versionen (13 mars 2026) "Still Waters, Rapid Currents: Early Labor Market Transformation under Generative AI". NBER w33777 är den äldre titeln "Large Language Models, Small Labor Market Effects".
6. **Amodei:** "hälften av nybörjarjobben inom kontorsyrken" och "10 till 20 procents arbetslöshet" är Axios återgivning, inte ett direktcitat. Skriv "sade han till Axios", inte citattecken runt meningen.
7. **Nya utgåvor sedan beställningen:** WEF Future of Jobs Report 2027 (dec 2026), METR-rapport 20 nov 2026, Anthropic "Working with AI" (23 nov 2026), Yale-trackern 1 dec 2026, AF:s yrkesbarometer 2026-2 (metod daterad 7 dec 2026).
8. **AF:s automatiseringsrapport** är Analys 2020:5 av Fredrik Mörtberg, 2020-06-22. Den används inte i dagens karriärvägledning (se avsnitt 1).

## Innehåll

1. Svenska myndigheter: Arbetsförmedlingen och SCB
2. Svenska rapporter: Tillväxtanalys, Lodefalk m.fl., IFN, Saco, Almega, Akavia, LO
3. Forskning om exponering och effekter: ILO, Stanford, Yale, Humlum och Vestergaard, Amodei med motröster
4. AI-bolagens egna mätningar: Anthropic, Microsoft, OpenAI
5. Trender och prognoser: METR, Epoch AI, Stanford AI Index, WEF, IMF, McKinsey, Goldman Sachs
6. Kontraster
7. Samlad lista: Ej verifierat
8. Källräkning

## 1. Svenska myndigheter: Arbetsförmedlingen och SCB

### Arbetsförmedlingen: Automatiseringen på den svenska arbetsmarknaden (Analys 2020:5)
- **Fullständig titel:** Automatiseringen på den svenska arbetsmarknaden. Arbetsförmedlingen analys 2020:5.
- **Utgivare:** Arbetsförmedlingen (myndighet).
- **Författare:** Fredrik Mörtberg.
- **Datum/version:** 2020-06-22, diarienummer Af-2020/0032 7026. Webbsidan anger inget datum; PDF:en ligger kvar med filstämpel från februari 2024 (omlagd, inte omarbetad).
- **URL:** https://arbetsformedlingen.se/statistik/yrkes--och-kompetensanalyser/automatiseringen-pa-den-svenska-arbetsmarknaden (PDF: https://arbetsformedlingen.se/download/18.5adf6e0818d401a1f5720db/1707834846991/automatisering-svenska-arbetsmarknaden.pdf)
- **Vad den mäter och metod:** Rapporten skattar hur stor andel av arbetade timmar per yrke som automatiseras fram till 2030 och hur många nya jobb samhällstrender ger. Den bygger på McKinsey Global Institutes modell (O*NET, amerikansk SOC) översatt till SSYK fyrsiffernivå via ISCO, med AF:s egna justeringar på SSYK2-nivå efter intervjuer med yrkeskunniga.
- **Begränsningar:** Gjord före ChatGPT (2020) och mäter automatisering i bred mening (robotar, mjukvara), inte generativ AI. Amerikanska yrken antas utföras som svenska, vilket rapporten själv kallar en svaghet. Resultatet redovisas bara grovt (tre grader på SSYK2-nivå i bilaga 1), inte per fyrsiffrigt yrke. Andelen timmar är inte antal förlorade jobb.
- **Nyckelfynd:**
  - 21 procent av arbetade timmar automatiseras på tio år, drygt en miljon jobb, samtidigt som 1,3 miljoner nya jobb väntas till 2030. "Uppskattningen är att 21 procent av dagens arbetade timmar i Sverige automatiseras kommande tio år, vilket motsvarar drygt en miljon jobb. Samtidigt förväntas automatisering och ett antal samhällstrender leda till 1,3 miljoner nya jobb fram till år 2030." (s. 4)
  - Högre automatiseringsgrad: maskin- och processoperatörer samt montörer; lägre: omsorg och fördjupad högskolekompetens. "Yrkesgrupper som förväntas automatiseras i högre grad är exempelvis maskin- och processoperatörer samt montörer. Lägre grad är det för bland annat omsorgsyrken och yrken som ställer krav på fördjupad högskolekompetens inom exempelvis teknik och it." (s. 4)
  - Prognosen låg till grund för AF:s karriärvägledningsverktyg 2020. "Denna prognos ligger till grund för det karriärvägledningsverktyg som finns på www.arbetsformedlingen.se. Syftet är att ge en personaliserad vägledning." (s. 4, fotnot 1)
  - Bilaga 1, "Högre grad" (6 SSYK2-grupper): Finmekaniska, grafiska och konsthantverksyrken; Metallhantverks- och reparatörsyrken; Process- och maskinoperatörer; Andra kontors- och kundserviceyrken; Montörer; Kontorsassistenter och sekreterare. (s. 10)
  - Bilaga 1, "Lägre grad" (8 SSYK2-grupper): "Yrken med krav på fördjupad högskolekompetens inom hälso- och sjukvård", "Städyrken", "Omsorgsyrken", fördjupad högskolekompetens inom naturvetenskap och teknik, inom juridik, kultur och socialt arbete, inom ekonomi och förvaltning, "Chefer inom utbildning" och fördjupad högskolekompetens inom utbildning. Övriga grupper, bland dem "Yrken med krav på fördjupad högskolekompetens inom IT", har "Måttlig grad". (s. 10 och 11)
  - Antal jobb som försvinner går inte att räkna ut ur modellen. "Exakt hur många jobb som försvinner genom denna strukturomvandling går inte att veta då beräkningen avser hur stor andel av ett visst yrkes arbetstimmar som är automatiseringsbara." (s. 6)
  - Prognosen görs på 429 yrken. "Prognosen görs på SSYK fyrsiffernivå (totalt 429 yrken), avser år 2030" (s. 12)
  - Metodens svaghet enligt AF själv. "Det här medför en viss svaghet i modellen, då yrken antas utföras på samma sätt i Sverige som USA." (s. 13)
- **Ej verifierat:** Att rapporten kallas "Analys 2020:5" på webbsidan (står bara i PDF:en: "#Arbetsförmedlingen analys 2020:5"). Värden per fyrsiffrigt yrke: publiceras inte i rapporten.

### Kontroll: används automatiseringsprognosen i AF:s karriärvägledning i dag?
- **Utgivare:** Arbetsförmedlingen, tjänsten "Hitta yrken" under "Vilket yrke passar dig?".
- **URL:** https://arbetsformedlingen.se/for-arbetssokande/vilket-yrke-passar-dig/hitta-yrken och https://arbetsformedlingen.se/for-arbetssokande/vilket-yrke-passar-dig
- **Datum:** kontrollerat 2026-12-10.
- **Metod för kontrollen:** Sidorna är en Angular-app, så jag läste både den serverade HTML:en och appens JavaScript-paket (/etjanst/yrkesvagledning/main-E3DI5X3V.js, 1,5 MB) och sökte efter "automatiser", "automation", "AI", "risk" och "prognos".
- **Svar:** Nej, inget i dagens karriärvägledning visar automatiseringsprognosen från 2020. 
  - Varje yrke i Hitta yrken har sju flikar, enligt appens rutter: om, arbetsuppgifter, lön, jobbmöjligheter, förmågor, utbildning, liknande yrken (`/yrkesgrupper/${slug}/om`, `/arbetsuppgifter`, `/lon`, `/jobbmojligheter`, `/formagor`, `/utbildning`, `/liknande-yrken`). Ingen flik om automatisering.
  - Ordet "automatiser" förekommer inte i appens kod (enda träff på "automation" är yrkesnamnet "Automationstekniker").
  - Fliken jobbmöjligheter bygger på yrkesbarometern, enligt appens egen text: "Möjligheterna till arbete presenteras i tre kategorier: små, medelstora samt stora möjligheter till arbete. Förutom en nulägesbild ges även en prognos över hur efterfrågan på arbetskraft inom yrket förväntas utvecklas på fem års sikt. Bedömningarna uppdateras två gånger per år."
  - Sidan säger i dag ordagrant (driftmeddelande på samtliga vägledningssidor): "Försenad uppdatering av yrkesprognoser i Hitta yrken" och "På grund av ett tekniskt problem har jobbmöjligheterna för respektive yrke inte kunnat uppdateras utifrån den senaste prognosen, som blev klar nu i december. Vi arbetar med att uppdatera informationen så snart som möjligt."
  - Ingångssidan beskriver tjänsterna så: "Lär dig mer om olika yrken Få koll på olika yrken, arbetsuppgifter, lön och hur framtidsutsikterna ser ut." och "Upptäck andra yrken Få AI-baserade förslag på yrken som passar dig och där arbetsgivare efterfrågar din kompetens." AI används alltså som matchningsverktyg, inte som mått på yrkets exponering.
  - Rapporten från 2020 ligger däremot kvar oförändrad under Statistik, med påståendet att den ligger till grund för karriärvägledningsverktyget (s. 4, fotnot 1).
- **Slutsats för skribenterna:** Det är belagt att AF:s karriärvägledning i dag inte visar någon automatiserings- eller AI-bedömning per yrke, och att AF:s senaste automatiseringsprognos per yrke är från 2020 (före generativ AI). Formulera det som "AF:s yrkesvägledning visar jobbchanser nu och om fem år, men inget mått på AI-exponering", inte som att AF "missar" något.
- **Ej verifierat:** Om API:t bakom Hitta yrken (arbetsformedlingen.se/rest/hittayrkenapi, apier.arbetsformedlingen.se/for-karriarvagledning/v1) innehåller automatiseringsfält som inte visas. När automatiseringsprognosen togs bort ur vägledningen.

### Arbetsförmedlingen: Yrkesbarometern, december 2026 (omgång 2026-2)
- **Fullständig titel:** Arbetsförmedlingens yrkesbarometer 2026 december (Excel), med "Beskrivning av metoden för Arbetsförmedlingens yrkesbarometer".
- **Utgivare:** Arbetsförmedlingen, enheten Prognos.
- **Författare:** Ej angivet (enheten Prognos).
- **Datum/version:** Metodbeskrivningen daterad 2026-12-07. Datafilen: omgång "2026-2". Tidigare filer på samma sida: 2026 juni, 2025 september, 2025 mars, 2024 september, 2024 april.
- **URL:** https://arbetsformedlingen.se/statistik/yrkes--och-kompetensanalyser/yrkesbarometer . Data: https://arbetsformedlingen.se/download/18.55970b371a1ed20fe8d1f73/1796797880838/arbetsformedlingens-yrkesbarometer-2026-december.xlsx . Metod: https://arbetsformedlingen.se/download/18.2a41ff5018dcf02917129cd/1796797499906/metodbeskrivning-yrkesbarometern.pdf
- **Vad den mäter och metod:** En nulägesbedömning av möjligheter till arbete (stora, medelstora, små) och rekryteringssituation (brist, paradox, balans, överskott) per yrke och län, plus en prognos om efterfrågan på fem års sikt (öka, vara oförändrad, minska). Nuläget bygger främst på AF:s arbetsgivarenkät om misslyckade rekryteringar (gräns 15 procent), SCB:s register och AF:s statistik; prognosen på branschprognoser i Raps, Konjunkturinstitutets långtidsscenario och SCB:s befolkningsprognos, och allt granskas kvalitativt före publicering.
- **Begränsningar:** Prognosen är en relativ jämförelse mellan sysselsättning och befolkning i arbetsför ålder, inte en prognos om AI. Många yrken saknar bedömning ("På grund av begränsat underlag görs ingen bedömning för yrket."). YB-yrken motsvarar inte alltid en SSYK4-grupp. Länsbedömningar lånar ibland från större områden.
- **Nyckelfynd (egen räkning ur Excel-filen, flik "Yrkesbarometer", rader med lan_namn "Nationellt"):**
  - Definition av femårsprognosen: "Yrkesprognoserna i yrkesbarometern beskriver om efterfrågan på arbetskraft förväntas öka, vara oförändrad eller minska på fem års sikt." (metod s. 4) Uppdatering: "Yrkesbarometern uppdateras två gånger per år, i juni och december." (metod s. 1)
  - Gränsen för brist: "Om andelen rekryteringsförsök som misslyckats är större än eller lika med 15 procent bedöms det finnas rekryteringssvårigheter inom yrket." (metod s. 2)
  - 455 YB-yrken på nationell nivå, varav 220 har bedömning (196 olika SSYK4-koder) och 235 saknar bedömning. Fördelning: stora möjligheter 95, medelstora 86, små 39. Rekryteringssituation: brist 69, paradox 26, balans 86, överskott 39. Femårsprognos: öka 81, oförändrad 129, minska 10. (Excel, egen räkning)
  - 51 yrken har både stora möjligheter nu och ökande efterfrågan om fem år, bland dem grundutbildade sjuksköterskor (2221), specialistläkare (2211), tandläkare (2260), installations- och serviceelektriker (7411), betongarbetare (7113), kockar (5120), personliga assistenter (5343). Exempel på textfält: "Nationellt bedöms möjligheterna till arbete som mjukvaru- och systemutvecklare vara medelstora. På fem års sikt förväntas efterfrågan vara oförändrad." (Excel, rad för 2512)
  - Nationellt "minska" om fem år: CNC- och maskinoperatörer inom metall, fordonsmontörer, maskinoperatörer inom kemi och läkemedel, livsmedel och plast, processoperatörer inom metall, förskollärare, grundlärare i fritidshem, grundlärare F till 6, modersmålslärare. Små möjligheter nu har bland andra administratörer, ekonomiassistenter, kundtjänstpersonal, receptionister, supporttekniker inom IT, grafiska formgivare, journalister och marknadsanalytiker. (Excel)
  - Ordet "AI" förekommer inte i någon av filens textbeskrivningar. 78 YB-yrken har på någon nivå (nationell eller län) en förklaring om automatisering, i två fasta formuleringar: "På fem års sikt förväntas efterfrågan minska jämfört med idag, delvis till följd av teknisk utveckling och automatisering." (t.ex. kundtjänstpersonal, redovisningsekonomer, revisorer, controllrar, journalister, grafiska formgivare, lager- och terminalpersonal) respektive "...öka jämfört med idag, delvis till följd av ökat behov av kompetenser som krävs för teknisk utveckling och automatisering." (t.ex. IT-säkerhetsspecialister, systemanalytiker och IT-arkitekter, civilingenjörer inom elkraft) (Excel; metod s. 4, fotnot 10)
- **Ej verifierat:** Om den nya omgången redan syns i Hitta yrken (AF skriver att den inte gör det). Länsvärden i detalj.

### Arbetsförmedlingen: Arbetsmarknadsutsikterna våren 2026 (Analys 2026:07)
- **Fullständig titel:** Arbetsmarknadsutsikterna våren 2026. Utvecklingen på arbetsmarknaden 2026-2027.
- **Utgivare:** Arbetsförmedlingen, Analysavdelningen.
- **Författare:** Analysavdelningen (förord av prognoschef Lars Lindvall).
- **Datum/version:** 2026-06-16, Af-2026/0055 7419.
- **URL:** https://arbetsformedlingen.se/download/18.7e15201e19e42865f1b3546/1781533279047/arbetsmarknadsutsikterna-varen-2026.pdf
- **Vad den mäter och metod:** Prognos för sysselsättning och arbetslöshet 2026 och 2027. Bygger på statistik till och med 11 juni 2026 och arbetsgivarundersökningen LOR (med SCB).
- **Begränsningar:** AI behandlas i förbigående, med hänvisning till andras studier. Höstens utgåva 2026 har inte lästs.
- **Nyckelfynd:**
  - AF:s första uttryckliga skrivning om AI och nyexaminerade. "Vissa studier tyder på att AI:s inträde på arbetsmarknaden kan påverka jobbmöjligheterna för nyexaminerade inom vissa yrken negativt." Fotnoten hänvisar till Lodefalk m.fl. (2026), "Same Storm, Different Boats". (PDF-sida 31, fotnot 34)
  - Osäkerheten i sig kan dämpa anställningar. "Men det finns också en stor osäkerhet om AI:s eventuella påverkan på arbetsmarknaden i sig, som tillsammans med en stor osäkerhet i övrigt, kan bidra till mer avvaktande anställningsplaner." (PDF-sida 31)
  - Risk för unga. "Det finns därmed en risk för att ungdomar som avslutat gymnasiet eller är nyexaminerade från högskolan får svårare att få sitt första jobb och arbetslivserfarenhet, vilket kan få negativa effekter även på längre sikt." (PDF-sida 31)
  - Lågkonjunkturen nämns först. "Den utdragna lågkonjunkturen och svaga sysselsättningstillväxten (se avsnitt 3.3) har påverkat branscher i den privata tjänstenäringen, där det är vanligt med ingångsjobb för exempelvis ungdomar." (PDF-sida 31)
  - Omställning. "Den snabba tekniska utvecklingen och inträdet av artificiell intelligens (AI) på arbetsmarknaden innebär möjligheter men också förändrade arbetsuppgifter och kompetenskrav" (PDF-sida 40)
- **Ej verifierat:** Arbetsmarknadsutsikterna hösten 2026 (inte öppnad). Tryckta sidnummer (angivet som PDF-sida).

### Arbetsförmedlingen: Omvärldsrapport 2023 (Analys 2023:5)
- **Fullständig titel:** Omvärldsrapport 2023. Demografi, teknikutveckling och arbetsmarknadspolitik.
- **Utgivare:** Arbetsförmedlingen.
- **Författare:** Fredrik Larsson, Henrik Björk, Linda Svedmark, Marcus Löwing.
- **Datum/version:** 2023-04-13, Af-2023/0002 2536.
- **URL:** https://arbetsformedlingen.se/download/18.338ccf6518736d6e5e51afd/1681367445470/omvarldsrapport-2023.pdf
- **Vad den mäter och metod:** Omvärldsanalys av demografi, teknik och politik. Kvalitativ genomgång av andras studier, inga egna AI-skattningar.
- **Begränsningar:** Skriven ett halvår efter ChatGPT; inga siffror om AI per yrke.
- **Nyckelfynd:**
  - AI kan nå högutbildade. "Artificiell intelligens spås kunna prägla en allt bredare uppsättning av yrken framöver, där jobb med fler högutbildade i större utsträckning än idag tros kunna påverkas av tekniken." (PDF-sida 23, avsnitt 3.2)
  - Substitut eller komplement är öppet. "I vilken omfattning högutbildad arbetskraft påverkas av produkter likt denna beror dock på förmågan hos artificiell intelligens att kunna ta sig an arbetsuppgifter av komplex och analytisk karaktär, och huruvida tekniken kommer att fungera som substitut eller komplement till mänsklig arbetskraft." (avsnitt 3.2)
  - Sociala förmågor svåra att automatisera. "många arbetsuppgifter som kräver social och kommunikativ kompetens är svåra att automatisera bort" (avsnitt 3.2)
- **Övriga AF-texter 2023 till 2026 (sedda i sökresultat, inte lästa):** Långsiktig yrkesområdesanalys 2023 för administration, ekonomi och juridik; kultur, media och design; data och IT. "Var finns jobben? Och var finns arbetskraften?" (2025). Förs upp under Ej verifierat.
- **Ej verifierat:** Innehållet i de långsiktiga yrkesområdesanalyserna 2023 och i "Var finns jobben?" 2025.

### SCB: Yrkesregistret och lönestrukturstatistiken (SSYK 2012, fyrsiffrig nivå)
- **Fullständig titel:** (1) "Anställda i riket efter yrke (4-siffrig SSYK 2012), arbetsställets sektortillhörighet och kön. Baserat på BAS. År 2020 - 2024", tabell-id YREG50BAS i AM0208E. (2) "Genomsnittlig månadslön och lönespridning efter sektor, yrke (SSYK 2012) och kön. År 2023 - 2025", tabell-id LoneSpridSektYrk4AN i AM0110A.
- **Utgivare:** SCB (yrkesregistret); lönetabellen anger källa "Medlingsinstitutet" (lönestrukturstatistiken produceras av SCB på uppdrag av Medlingsinstitutet).
- **Författare:** Ej tillämpligt.
- **Datum/version:** YREG50BAS uppdaterad 2026-01-16, senaste år 2024. LoneSpridSektYrk4AN uppdaterad 2026-06-16, senaste år 2025.
- **URL:** API-metadata: https://api.scb.se/OV0104/v1/doris/sv/ssd/AM/AM0208/AM0208E/YREG50BAS och https://api.scb.se/OV0104/v1/doris/sv/ssd/AM/AM0110/AM0110A/LoneSpridSektYrk4AN . Statistikdatabasen: https://www.statistikdatabasen.scb.se (ämne Arbetsmarknad).
- **Vad den mäter och metod:** Yrkesregistret ger antal anställda per fyrsiffrig SSYK 2012 (430 koder inklusive okänt yrke) per sektor och kön, baserat på BAS (registerbaserad arbetsmarknadsstatistik). Lönestrukturstatistiken ger genomsnittlig månadslön, median och percentiler (10, 25, 75, 90) med 95 procents konfidensintervall per fyrsiffrig SSYK, sektor och kön.
- **Begränsningar:** Seriebrott: BAS-tabellerna börjar 2020 och de äldre RAMS-tabellerna (YREG50N, 16 till 64 år) slutar 2021; jobbcoachs datagrund (data/ai-jobben/METOD.md) beskriver dessutom ändringar 2023. Yrkesregistret ligger cirka två år efter. Lön för små yrken kan saknas eller ha breda intervall.
- **Nyckelfynd:**
  - Exempelvärde, anställda: SSYK 2512 "Mjukvaru- och systemutvecklare m.fl.", samtliga sektorer, 2024: 110 698. (API-svar, YREG50BAS)
  - Exempelvärde, lön: SSYK 2512, samtliga sektorer, båda könen, 2025: månadslön 55 500 kr, medianlön 53 500 kr. (API-svar, LoneSpridSektYrk4AN; källfält "Medlingsinstitutet")
  - Medianlönens definition i tabellen: "50 procent av de anställda har lika eller lägre lön än måttet visar." (API-kommentar)
  - Systertabeller med ålder: YREG51BAS (utbildningsnivå, ålder, kön) och LonYrkeAlder4AN (lön efter ålder), användbara för artikeln om nyexaminerade.
- **Ej verifierat:** Att TAB4428 (som datagrunden i data/ai-jobben/METOD.md hänvisar till) är samma tabell som YREG50BAS i den nya Statistikdatabasen; summerat över län bör det ge samma tal, men det är inte kontrollerat här.

## 2. Svenska rapporter


Granskat 2026-12-10. Alla citat är hämtade ordagrant ur originalen: PDF:erna är omvandlade med pdftotext, och Uppsala universitets nyhetssida och TT:s pressmeddelande är lästa direkt. Avstavningar och mellanslag som uppstått vid textutdraget (till exempel "AI -användning") är rättade. Inga ord är ändrade. Sidangivelserna följer den tryckta sidnumreringen i respektive PDF.

### Saco: Mitt i skiftet
- **Fullständig titel:** Mitt i skiftet. En lägesbild av effekterna av AI på arbetsmarknaden
- **Utgivare:** Saco (Sveriges akademikers centralorganisation). **Intresseorganisation** (fackförbundens centralorganisation för akademiker)
- **Författare:** Gilbert Fontana
- **Datum/version:** 2026. PDF:en anger ingen månad. Referenslistan innehåller källor från februari 2026 (Riksbankens företagsundersökning), så rapporten kom efter det. URL:en ligger i mappen "2026/mitt-i-skiftet".
- **URL:** https://www.saco.se/globalassets/bilder-video-och-dokument/sacos-rapporter/2026/mitt-i-skiftet/sacorapport-mitt-i-skiftet.pdf
- **Vad den mäter och metod:** Rapporten sammanställer forskning och delar upp svenska anställda i tre grupper (låg exponering, hög exponering med låg komplementaritet, hög exponering med hög komplementaritet). Indelningen kombinerar Feltens m.fl. (2021) AI-exponeringsindex med Pizzinellis m.fl. (2023) mått på komplementaritet, översätter dem till SSYK 2012 och kopplar dem till SCB:s yrkesregister.
- **Begränsningar:** Rapporten är deskriptiv och gör ingen egen effektskattning av sysselsättningen. Båda indexen bygger på amerikanska O*NET-data, och rapporten skriver själv att måtten "i regel potentiell snarare än faktisk exponering" fångar och "bör tolkas med viss försiktighet" (s. 9, fotnot 7). Den använder Felten, inte DAIOE som LO och Lodefalk m.fl., så andelarna kan inte jämföras rakt av med deras.
- **Nyckelfynd:**
  - Knappt 58 procent av de anställda arbetar i yrken med relativt hög AI-exponering och cirka 42 procent i yrken med låg. "Andelen anställda i yrken med låg AI-exponering uppgår till cirka 42 procent. Samtidigt återfinns en majoritet, knappt 58 procent, i yrken med relativt hög AI-exponering." (s. 11)
  - Den höga exponeringen fördelar sig på 26 procent med låg komplementaritet och 32 procent med hög. "Av dessa arbetar ungefär 26 procent i yrken med hög exponering och låg komplementaritet, medan nästan 32 procent finns i yrken med både hög exponering och hög komplementaritet." (s. 11)
  - Kvinnor arbetar oftare än män i exponerade yrken, 65 mot knappt 53 procent. "Kvinnor arbetar i högre utsträckning än män i yrken med relativt hög AI-exponering, ungefär 65 procent jämfört med knappt 53 procent för män." (s. 11)
  - Exponeringen är högst i finans och försäkring samt information och kommunikation, där många yrken också har låg komplementaritet. Lägst är den i jordbruk, hotell och restaurang samt bygg. "Inom exempelvis finans- och försäkringsverksamhet och information- och kommunikation är AI-exponering som störst." (s. 13)
  - Enklare tjänstemannayrken pekas ut som särskilt exponerade för automatisering. "Enklare tjänstemannayrken, som exempelvis ekonomiassistenter och kundtjänstpersonal, tenderar att vara relativt högt exponerade mot AI och samtidigt ha en relativt låg grad av potentiell AI-komplementaritet." (s. 10)
  - Rapporten återger Lodefalk m.fl.: minus 5,5 procent för 22 till 25-åringar i exponerade yrken. "Nedgången uppgick till 5,5 procent i början av 2025 jämfört med yrken med lägre AI-exponering." (s. 8)
  - Sacos samlade slutsats är att AI främst förändrar arbetsuppgifter. "Sammantaget tyder resultaten på att AI främst förändrar arbetsuppgifter och kompetenskrav snarare än att leda till omfattande negativa sysselsättningseffekter" (s. 3)
  - Varning om de unga: "Om företagen enbart har ambitionen att automatisera arbetsuppgifter finns det en risk att det uppstår rekryteringssvårigheter på längre sikt genom att urholka tillflödet av framtida erfarna arbetstagare." (s. 15)
- **Ej verifierat:** Exakt utgivningsmånad. Pressbevakningen anger augusti 2026, men det har vi inte sett i originalet. Sacos eventuella pressmeddelande och politiska förslag utanför PDF:en är inte lästa.

### Almega: Tre år med AI
- **Fullständig titel:** Tre år med AI – vad har hänt med jobben? Titeln är tagen ur Almegas pressmeddelande på TT, eftersom omslaget i PDF:en är en bild. Filnamnet är "Tre-ar-med-AI-Vad-har-hant-med-jobben-4-maj-2026.pdf".
- **Utgivare:** Almega (Tjänsteföretagens arbetsgivarorganisation). **Intresseorganisation** (arbetsgivare)
- **Författare:** Patrick Joyce, chefekonom
- **Datum/version:** Förordet är daterat "Stockholm i maj 2026", och filnamnet anger 4 maj 2026. Pressmeddelandet kom 13 maj 2026.
- **URL:** https://www.almega.se/app/uploads/2026/05/Tre-ar-med-AI-Vad-har-hant-med-jobben-4-maj-2026.pdf (pressmeddelande: https://via.tt.se/pressmeddelande/4379825/tre-ar-med-ai-jobben-kvar-spelplanen-forandrad?lang=sv)
- **Vad den mäter och metod:** Rapporten är en litteraturöversikt över frilansplattformar, USA, Storbritannien och Norden, kompletterad med Eurostat-, SCB- och fackliga enkätsiffror om AI-användning. Den gör också en egen genomgång av produktion och sysselsättning 2019 till 2025 i fyra högt exponerade branscher med SCB-data.
- **Begränsningar:** Rapporten gör ingen egen kausal analys. Branschgenomgången jämför bara utveckling före och efter 2022, och rapporten skriver själv att produktivitetslyftet i information och kommunikation delvis "kan vara en återhämtningseffekt" (s. 20). Avslutningen innehåller arbetsgivarpolitiska förslag om sänkta arbetsgivaravgifter.
- **Nyckelfynd:**
  - År 2025 använde 35 procent av svenska företag AI, och bland företag med minst 250 anställda var andelen 72 procent. "År 2025 använde 35 procent av de svenska företagen någon form av AI i sin verksamhet. Andelen AI-användare har mer än tredubblats på två år. AI-användningen är högre inom större företag. Bland företagen med minst 250 anställda använde 72 procent AI (Eurostat, 2026)." (s. 6)
  - Oron är lägre i Sverige än i USA, där bara en av sju svenskar oroar sig. "Bara en av sju svenskar är oroliga för att AI kommer att minska antalet jobb" (s. 4)
  - Två av tre svenska jobb räknas som högt eller medelhögt exponerade. "Studier visar att två av tre svenska jobb är högt eller medelhögt exponerade mot AI (Gardberg med flera 2024 och Engberg, Görg med flera 2024)." (s. 10)
  - I finans och försäkring är 84 procent av yrkena högt exponerade, och ändå har antalet sysselsatta ökat med drygt 6 procent sedan 2022. "Sedan 2022 har antalet sysselsatta inom finans- och försäkringsbranschen ökat med drygt sex procent medan produktionen har minskat med drygt två procent." (s. 18)
  - I information och kommunikation har produktionen ökat med 20,1 procent sedan 2022 medan sysselsättningen bara ökat 1,1 procent. "Mellan 2022 och 2025 ökade produktionen i sektorn med 20,1 procent medan ökningen av antalet sysselsatta stannade på 1,1 procent." (s. 20)
  - Rapporten återger Lodefalk m.fl. med 5,5 procent för unga och plus 1,3 procent för personer över 50 år. "Inom yrken som var högt exponerade mot AI minskade sysselsättningen bland 22 till 25 åringar med 5,5 procent jämfört med lägre exponerade yrken hos samma arbetsgivare." (s. 17)
  - Slutsats om Norden: "I Norden har effekterna av AI på jobben varit små." (s. 21)
  - Förslag: "Arbetsgivaravgifterna sänks." (s. 22)
- **Ej verifierat:** Titeln ordagrant på omslaget, eftersom omslaget är en bild. Notera också att Almega återger Brynjolfsson m.fl. som "13 procent" (s. 15), medan Saco (s. 6) och Lodefalk m.fl. (s. 2) skriver 16 procent för samma studie. Siffran bör kontrolleras mot Brynjolfssons original innan den används.

### Almega: Jobb som ersätts av AI och jobb som kompletteras (april 2025) samt rapporten från januari 2025
- **Fullständig titel:** "Jobb som ersätts av AI och jobb som kompletteras". Titeln och dateringen april 2025 är bara bekräftade via Akavias referenslista (Akavia 2026, s. 40). Därutöver har vi läst en tidigare Almega-rapport från januari 2025, som på TT ligger med filnamnet "Generativ AI jan 2025.pdf". PDF:en visar ingen titeltext.
- **Utgivare:** Almega. **Intresseorganisation** (arbetsgivare)
- **Författare:** Patrick Joyce (januarirapporten: "Rapporten har skrivits av Almegas chefekonom Patrick Joyce.", Förord)
- **Datum/version:** Januarirapporten är daterad "Stockholm, januari 2025", och pressmeddelandet "Så får AI tjänstesektorn att lyfta" kom 17 januari 2025. Aprilrapporten har vi inte kunnat läsa i original.
- **URL:** januarirapporten https://via.tt.se/files/1965295/3752954/136322/sv (pressmeddelande https://via.tt.se/pressmeddelande/3752954). För aprilrapporten hittades ingen officiell Almega-URL. Den enda fulltexten ligger hos tredjepartssajten studylib.net, som svarade med felkod 429.
- **Vad den mäter och metod (januarirapporten):** Rapporten är en litteratursammanställning om AI, produktivitet och jobb i tjänstesektorn. Den kompletteras med intervjuer med sex av Almegas medlemsföretag.
- **Begränsningar:** Rapporten bygger på sekundärkällor och arbetsgivarnas egna bedömningar. Den skrevs före de svenska registerstudierna 2026.
- **Nyckelfynd (januarirapporten):**
  - 60 till 70 procent av de sysselsatta är exponerade, men bara 5 till 10 procent av dem kan ersättas. "Studier visar att 60 till 70 procent av de sysselsatta på arbetsmarknaden är exponerade mot AI, det vill säga att deras arbete delvis kan utföras av AI. Studierna tyder dock på att bara en mindre del av dessa – fem till tio procent i vissa studier, något högre i andra – kan ersättas av AI." (s. 4)
  - "Sysselsättningen har hittills inte minskat i de branscher som är mest exponerade mot AI" (s. 5)
  - "Inget av företagen räknar med att införandet av AI kommer att innebära att jobben blir färre inom företaget" (s. 5)
- **Ej verifierat:** Allt innehåll i aprilrapporten 2025, inklusive pressens uppgifter om "sju procent" och "300 000 jobb" och vilka yrken som pekas ut. Använd inte de siffrorna utan att först läsa originalet.

### Akavia: Från potential till praktik
- **Fullständig titel:** Från potential till praktik. Så formar AI framtidens arbetsliv (Rapport 2026)
- **Utgivare:** Akavia (fackförbund för ekonomer, jurister, samhällsvetare, it-akademiker, personalvetare och kommunikatörer). **Intresseorganisation** (fackförbund)
- **Författare:** Hanna Birath, sakkunnig. AI-indexet är framtaget av Nicolas Kipfer, statistiker.
- **Datum/version:** "Stockholm, januari 2026" (s. 4). Rapporten bygger på Akaviapanelen i maj 2025.
- **URL:** https://www.akavia.se/siteassets/04-om-akavia/rapporter/fran-potential-till-praktik.pdf
- **Vad den mäter och metod:** Rapporten mäter medlemmarnas AI-användning, kompetensutveckling, förväntningar och arbetsplatsernas AI-mognad med en webbenkät. Akaviapanelen genomfördes 13 till 26 maj 2025 med 3 845 svarande och 37 procents svarsfrekvens, viktat mot medlemskåren, och jämförs med 2023 och 2024.
- **Begränsningar:** Urvalet är bara Akavias medlemmar, alltså akademiker, och självrapporterat. Rapporten mäter attityder och användning, inte sysselsättningsutfall. Svarsfrekvensen var 37 procent.
- **Nyckelfynd:**
  - Ungefär varannan använder AI regelbundet, mot 13 procent 2023. "I årets undersökning uppger ungefär varannan att de regelbundet använder AI i arbetet. Det är en ökning från 13 procent 2023." (s. 5)
  - Det är stor skillnad mellan yrkesgrupper: 84 procent av kommunikatörerna och 36 procent av juristerna. "Medan 84 procent av kommunikatörerna använder AI dagligen eller varje vecka är motsvarande andel bland juristerna 36 procent." (s. 5)
  - Privat sektor ligger på 61 procent, kommunal på 45 och statlig på 26. "Bland yrkesverksamma akademiker i privat sektor uppger 61 procent att de är regelbundna användare." (s. 5)
  - Implementeringen drivs av individer, inte av organisationen. "Bara 2 procent uppger att AI genomsyrar hela organisationen medan 37 procent svarar att det primärt är enstaka personer i organisationen som använder AI." (s. 5)
  - 84 procent tror att AI påverkar de egna arbetsuppgifterna inom tre år, men bara 8 procent tror att de får mindre att göra. "Hela 84 procent av de svarande i undersökningen tror att AI kommer att påverka de egna arbetsuppgifterna inom de närmaste tre åren." och "Bara 8 procent tror att de kommer att få mindre att göra." (s. 34)
  - De unga är mer oroliga. "Värt att notera är att betydligt fler i gruppen under 29 år tror att den egna yrkesrollen blir mindre relevant." (s. 35)
  - En tredjedel av cheferna väntar sig färre medarbetare. "Ungefär en tredjedel av cheferna tror att ökad AI-användning kommer att leda till att antalet medarbetare minskar." (s. 36)
  - De fackliga förtroendevalda hålls utanför. "bara 13 procent av de lokalt förtroendevalda som svarade på undersökningen har involverats när AI-lösningar har införts på arbetsplatsen." (s. 6)
- **Ej verifierat:** Akavias övriga AI-material 2025 och 2026, som pressmeddelanden och tidigare panelrapporter, har inte lästs i original.

### Tillväxtanalys och Uppsala universitet: Strukturomvandlingen och AI
- **Fullständig titel:** Strukturomvandlingen och AI. En realtidsanalys av produktivitet, dynamik och ungdomars arbetsmarknadsinträde. Rättelse: titeln är "Strukturomvandlingen", inte "Strukturomvandling", som Uppsala universitets nyhetsrubrik skriver.
- **Utgivare:** Tillväxtanalys (Myndigheten för tillväxtpolitiska utvärderingar och analyser), Rapport 2026:17, dnr 2026/48, i samverkan med Uppsala universitet. Statlig myndighet, ingen intresseorganisation.
- **Författare:** Oskar Nordström Skans och Leo Sokolow Romin, Nationalekonomiska institutionen vid Uppsala universitet. Projektledare är Magnus Gustavsson på Tillväxtanalys.
- **Datum/version:** Förordet är daterat "Östersund september 2026", och rapporten släpptes 30 september 2026. Den bygger på data till och med juni 2026. Den engelska forskningsversionen heter Nordström Skans och Sokolow Romin (2026), "Structural change and AI-exposed skills: Evidence from Swedish real-time administrative data", working paper vid Uppsala universitet.
- **URL:** https://www.tillvaxtanalys.se/download/18.23eb3b1c1a1f8a7378566fb5/1795446649314/Strukturomvandlingen%20och%20AI_FINAL0929.pdf (rapportsida: https://www.tillvaxtanalys.se/publikationer/rapport/rapportserien/strukturomvandligenochai.129145.html. Uppsala universitets nyhet: https://www.uu.se/institution/nationalekonomiska/nyheter/arkiv/2026-09-30-rapportslapp-strukturomvandling-och-ai)
- **Vad den mäter och metod:** Rapporten använder månatliga registerdata från Skatteverket 2019 till juni 2026, kopplade till utbildnings- och åldersregister, för att följa produktivitet, rörlighet och inkomster. AI-exponeringen bygger på Eloundou m.fl. (2024) och förs över från yrken till utbildningsgrupper och företag. Måttet är validerat mot SCB:s enkäter om AI-användning.
- **Begränsningar:** Analysen är uttryckligen beskrivande och "har inte ambitionen att belägga några orsakssamband" (s. 4). Exponeringen mäts per utbildning, inte per yrke, eftersom svenska yrkesdata "varken rapporteras löpande eller är heltäckande" (s. 14). Företagsanalyserna omfattar bara privatfinansierade företag med minst sex anställda. Rapporten nämner alternativa förklaringar som distansarbete och fler examinerade.
- **Nyckelfynd:**
  - Rapporten ser ingen bred strukturomvandling. "Resultaten visar inte någon bred och snabb strukturomvandling i den samlade ekonomin. Sysselsättningstillväxten i den AI-exponerade delen av ekonomin är fortsatt god." (s. 4)
  - Produktiviteten har vuxit snabbare i de mest exponerade företagen sedan 2023. "Produktiviteten mätt som prisjusterad försäljning per anställd har vuxit snabbare i de mest AI-exponerade företagen sedan 2023." (s. 4)
  - För de mest exponerade utbildningarna har inkomsten två år efter examen sjunkit med cirka 20 procent relativt de minst exponerade. "Inkomsterna två år efter examen har sjunkit med ungefär 20 procent för de mest exponerade utbildningarna relativt de minst exponerade. Utvecklingen startade under 2023 och har fortsatt därefter." (s. 4)
  - Andelen nyutexaminerade i AI-exponerade företag har minskat med 8 procentenheter från cirka 60 procent. "Sedan januari 2023 har den andelen fallit med 8 procentenheter, vilket är en ganska betydande nedgång från ungefär 60 procent i utgångsläget." (s. 29)
  - Inkomstnivån är ändå inte lägre, men trenden oroar. "Det som är oroande är den försämrade utvecklingen, inte inkomstnivåerna." (s. 4)
  - Jurister är ett undantag. "jurister som i de flesta exponeringsmått bedöms vara en utsatt grupp än så länge inte upplever något påtagligt inkomstfall." (s. 26)
  - För unga under 30 i allmänhet är bilden blandad. "Vad gäller ungdomar (yngre än 30) generellt är resultaten mer blandade." (s. 29)
  - Rapporten tar inte ställning till orsaken. "Men rapporten kan inte fastställa att AI har orsakat utvecklingen." (s. 4)
- **Ej verifierat:** Den engelska forskningsversionen hos Nordström Skans och Sokolow Romin har inte lästs.

**Uppsala-frågan.** Påståendet "Studier från Stanford och Uppsala visar en tuffare start i AI-exponerade yrken" kan bara delvis beläggas med en namngiven Uppsala-källa. Källan är Tillväxtanalys rapport 2026:17, skriven av Uppsalaforskarna Nordström Skans och Sokolow Romin. Den beskriver en sämre start för nyutexaminerade, med citatet "För nyutexaminerade är bilden mer bekymmersam." (s. 4). Påståendet behöver ändå rättas på tre punkter:
1. Uppsalastudien mäter AI-exponerade **utbildningar** och **företag**, inte yrken.
2. Den gäller nyutexaminerade från högskolan. För unga under 30 generellt är resultaten "mer blandade" (s. 29).
3. Den "visar" inget orsakssamband: "rapporten kan inte fastställa att AI har orsakat utvecklingen" (s. 4).

Studien om **yrken** och unga 22 till 25 år i Sverige kommer från **Örebro universitet** (Lodefalk m.fl. 2026), inte från Uppsala. Ingen IFAU-studie om AI och unga hittades. En hållbar formulering vore: "Studier från Stanford och Örebro visar en svagare utveckling för unga i AI-exponerade yrken, och en rapport från Uppsala universitet och Tillväxtanalys beskriver en tuffare start för nyutexaminerade från AI-exponerade utbildningar."

### Lodefalk m.fl.: Same Storm, Different Boats
- **Fullständig titel:** Same Storm, Different Boats: Generative AI and the Age Gradient in Hiring
- **Utgivare:** Örebro University School of Business, Working Paper 2/2026 (Economics), ISSN 1403-0586. Den finns också i Ratios working paper-serie (nr 388 enligt RePEc, ej läst).
- **Författare:** Magnus Lodefalk (Örebro universitet och Ratio), Lydia Löthman (Örebro universitet), Michael Koch (Aarhus universitet och Kiel Institut für Weltwirtschaft), Erik Engberg (Örebro universitet och Ratio)
- **Datum/version:** "This version: 16 March 2026." Senaste versionen anges finnas på ai-econlab.com/papers.
- **URL:** https://www.oru.se/globalassets/oru-sv/institutioner/hh/workingpapers/workingpapers2026/wp-2-2026.pdf
- **Vad den mäter och metod:** Studien använder 4,6 miljoner platsannonser från Platsbanken (januari 2020 till februari 2026) kopplade till DAIOE-indexet. Den utnyttjar att Riksbankens första räntehöjning i april 2022 kom sju månader före ChatGPT som tidstest. Sysselsättningen mäts med SCB:s månatliga AGI-registerdata för hela befolkningen i en difference-in-differences-design inom arbetsgivare, uppdelad på sex åldersgrupper.
- **Begränsningar:** Författarna skriver själva att förtrendstesterna förkastas för alla åldersgrupper, att arbetsgivarnas faktiska AI-användning inte observeras och att studien är observationell. LAS och turordningsregler kan delvis förklara åldersgradienten. Det är ett working paper som inte är referentgranskat.
- **Nyckelfynd:**
  - Sysselsättningen för 22 till 25-åringar i högst exponerade yrken föll med 5,5 procent till första halvåret 2025, medan den för personer över 50 år steg med 1,3 procent. "by 2025H1, employment of young workers in top-quartile AI-exposed occupations has fallen 5.5 per cent relative to less exposed occupations, while employment of workers over 50 has risen 1.3 per cent." (s. 6)
  - För 26 till 30-åringar var nedgången 4,9 procent, och den blir mindre med stigande ålder. "the 26–30 group declines by 4.9 per cent, with progressively smaller effects for older groups" (s. 6 till 7)
  - Genomsnittseffekten efter ChatGPT är liten. "The average post-ChatGPT coefficient for 22–25 year olds is modest (γˆ2 = −0.010, p < 0.01)" (s. 6)
  - Det breda raset i platsannonser följer räntan, inte AI. "The posting decline aligns with the Riksbank's rate hike rather than AI, and concentrates in non-teleworkable occupations." (s. 2)
  - Räntehöjningens koefficient är −0,127 och ChatGPT:s −0,062, som inte är signifikant. "(βˆ2 = −0.062, p = 0.11), while the Riksbank rate-hike interaction is precisely estimated (βˆ1 = −0.127, p < 0.01)" (s. 5)
  - Effekten är ungefär dubbelt så stor för unga kvinnor. "approximately twice as large for young women (γˆ2 = −0.016 vs −0.007)" (s. 7)
  - Huvudtolkningen är att AI ändrar vem som anställs, inte hur många. "generative AI reshapes hiring composition rather than aggregate demand, with the adjustment burden falling disproportionately on entry-level workers." (s. 1)
  - Förbehåll: "pre-trend tests reject for all age groups, and pre-period magnitudes are comparable to the average post-ChatGPT coefficient" (s. 8)
- **Ej verifierat:** Online-appendixet och eventuella senare versioner på ai-econlab.com och i Ratio WP 388. Den svenskspråkiga sammanfattningen på oru.se är inte läst.

### Lodefalk m.fl.: Same Storm, Different Boats, reviderad version (artiklarna citerar den sedan 2026-12-20)
- **Titel:** Same Storm, Different Boats: Generative AI and the Age Gradient Within Firms (ny undertitel; första versionen hette "...in Hiring")
- **Datum/version:** "This version: 30 September 2026." "Preprint submitted to Economics Letters", omskickad efter granskning (R1). Ej publicerad i tidskriften. Senaste versionen anges finnas på ai-econlab.com/research.
- **URL:** https://github.com/Magnus-L/canaries-sweden/raw/main/paper/main.pdf (länkad från magnuslodefalk.com som den reviderade versionen; appendix: .../paper/appendix.pdf). Läst i original 2026-12-20.
- **Vad den mäter:** 4,9 miljoner annonser i Platsbanken (jan 2020 till juni 2026) och SCB:s arbetsgivardeklarationer på individnivå (alla anställda). Arbetsgivarens exponering sätts från yrkena hos dess anställda 31 till 69 år i 2019 års yrkesregister (DAIOE, högsta kvartilen). Utfallet är kvoten mellan unga och äldre kollegor (31 till 69) hos samma arbetsgivare, Poisson. Rubrikskattningen jämför januari 2024 till juni 2025 med december 2022 till december 2023. 104 217 arbetsgivare.
- **Nyckelfynd:**
  - "From 2023 to 2024–25, the young-to-older employment ratio at ages 22 to 25 fell 3.9 per cent more at exposed employers, with separations rising and no significant change in hiring." (sammanfattningen; Tabell 1: −0,040, SE 0,010)
  - 26 till 30 år: också 3,9 procent (−0,040), men läses mot en stigande förtrend (s. 10).
  - Unga kvinnor −0,077 (7,4 procent), unga män −0,006 (ingen säkerställd förändring). "Among the young, women's ratio fell 7.4 per cent and men's did not detectably change."
  - Avgångarna bland de yngsta +3,0 procent, "imprecisely once clustered by industry"; anställningarna ingen signifikant förändring (s. 11). Över hälften av anställda under 25 hade tidsbegränsad anställning 2023; att en sådan inte förlängs registreras som avgång.
  - Äldre vinner, mer med åldern, 8,9 procent för 65 till 69 (s. 8).
  - Annonserna: "Job advertisements cannot separate monetary tightening from generative AI"; inom arbetsgivare faller annonser i exponerade yrken cirka 15 procent efter ChatGPT (s. 6 till 7, 12).
  - Tidpunkt: kvoten steg under räntehöjningarnas första månader, vände nedåt först efter ChatGPT och låg kvar under mer än ett år av sänkta räntor; "Timing alone does not exclude delayed monetary or other demand effects" (s. 10, 12).
  - Förbehåll: skattningarna beskriver sammansättningen hos befintliga arbetsgivare, inte total sysselsättning; dessa står för 92 procent av sysselsättningen (s. 12).
- **Ersätter:** siffrorna ovan ur första versionen (5,5, 4,9, 1,3 procent, "dubbelt så stor för unga kvinnor", "reshapes hiring composition", annonsraset följer räntan). Används inte längre i artiklarna.

### IFN: Exponering mot generativ AI i Sverige
- **Fullständig titel:** Exponering mot generativ AI i Sverige – en kartläggning
- **Utgivare:** Ekonomisk Debatt nr 6 2024, årgång 52. Författarna är verksamma vid IFN (Institutet för Näringslivsforskning), som publicerar PDF:en. IFN är ett privat forskningsinstitut som finansieras främst av näringslivsnära stiftelser. Det är ingen intresseorganisation, men finansieringen bör anges vid behov.
- **Författare:** Malin Gardberg, Fredrik Heyman, Martin Olsson, Joacim Tåg
- **Datum/version:** 2024 (nr 6)
- **URL:** https://ifn.se/media/1j4ddlcn/2024-gardberg-heyman-olsson-tåg-exponering-mot-generativ-ai-i-sverige-en-kartläggning.pdf
- **Vad den mäter och metod:** Artikeln mäter exponeringen mot generativ AI på individ-, företags- och regionnivå 2021. Den kopplar Feltens m.fl. (2023) yrkesmått, i percentiler 1 till 100, till SCB:s LISA- och FEK-register för omkring 4,9 miljoner anställda och omkring 40 000 företag, och analyserar dessutom jobbannonser.
- **Begränsningar:** Måttet är relativt (en rangordning) och anger inte hur stor andel av uppgifterna som kan automatiseras. Data gäller 2021, före ChatGPT, och studien mäter exponering, inte utfall.
- **Nyckelfynd:**
  - Nästan 25 procent av de anställda är mycket högt exponerade och cirka 65 procent åtminstone medelhögt. "nästan 25 procent av de anställda är mycket högt exponerade och att ca 65 procent av de anställda är åtminstone medelhögt exponerade mot generativ AI." (s. 19)
  - Måttet är relativt. "Detta mått ska inte tolkas som ett mått på hur många procent av arbetsuppgifterna som kan automatiseras med hjälp av teknologin." (s. 18, fotnot 5)
  - Högutbildade, högavlönade och kvinnor är mest exponerade. "På individnivå är exponeringsgraden särskilt hög bland högutbildade och högavlönade personer samt bland kvinnor." (s. 30)
  - De mest exponerade företagen är också de som investerar mest i AI-kompetens. "På företagsnivå är exponeringen störst bland redan produktiva, större företag med hög andel högutbildade anställda." (s. 30)
- **Ej verifierat:** IFN Working Paper 1534 (2025), "Pre-AI Sorting, Post-AI Inequality: Generative AI and the Gender Wage Gap". IFN:s sida svarade med felkod 403, så titeln är bara känd via sökresultat. Ingen IFN-studie om AI:s faktiska sysselsättningseffekter 2023 till 2026 hittades.

### LO: AI och arbetsmarknaden
- **Fullständig titel:** AI och arbetsmarknaden. Ett nytt mönster bland arbetare och tjänstemän
- **Utgivare:** LO (Landsorganisationen i Sverige). **Intresseorganisation** (fackförbund)
- **Författare:** Nima Farrahi, LO-ekonom
- **Datum/version:** Stockholm, september 2026. Rapporten är på fem sidor och har data till och med juli 2026.
- **URL:** https://www.lo.se/media/rpghhweg/ai-och-arbetsmarknaden.pdf
- **Vad den mäter och metod:** Rapporten kopplar Arbetsförmedlingens statistik över nyanmälda lediga jobb och inskrivna arbetslösa för 369 yrken (SSYK, fyrsiffrig nivå) till exponeringsmåttet DAIOE (Engberg m.fl. 2024). Yrkena delas in i kvartiler från K1 till K4 och i arbetar- och tjänstemannayrken.
- **Begränsningar:** Analysen är deskriptiv och använder november 2022 som brytpunkt, vilket enligt författaren inte ska läsas som en exakt tidpunkt. För 77 yrken saknas uppgift om antal anställda på grund av sekretess. Inskrivna arbetslösa är inte samma sak som arbetslöshet enligt AKU.
- **Nyckelfynd:**
  - Inskrivna arbetslösa tjänstemän har ökat med 45 procent och arbetare minskat med 6 procent mellan november 2022 och juli 2026. "Mellan november 2022 och juli 2026 har antalet inskrivna arbetslösa ökat med 45 procent bland tjänstemän och minskat med 6 procent bland arbetare." (s. 1)
  - Nyanmälda jobb har minskat med cirka 49 procent i tjänstemannayrken och 28 procent i arbetaryrken. "Mellan november 2022 och juli 2026 minskade antalet nyanmälda jobb med omkring 49 procent i tjänstemannayrken och 28 procent i arbetaryrken." (s. 2)
  - Tjänstemännens andel av de inskrivna arbetslösa har ökat från 24 till 33 procent. "tjänstemännens andel har ökat från 24 till 33 procent." (s. 2)
  - Mätmetod: "Analysen omfattar 369 yrken på fyrsiffrig SSYK-nivå." Yrkena delas "i fyra ungefär lika stora grupper, från kvartil 1 (K1) med lägst exponering till K4 med högst." K4 innehåller 92 tjänstemannayrken och inga arbetaryrken. (s. 2 till 3)
  - Bland tjänstemän har ökningen varit cirka 10 procent i K2, 41 procent i K3 och 47 procent i K4. "Sedan november 2022 har antalet inskrivna arbetslösa bland tjänstemän ökat med omkring 10 procent i K2, 41 procent i K3 och 47 procent i K4." (s. 4)
  - 68 procent av ökningen finns bland tjänstemän i K4. "Av den totala ökningen i de grupper där arbetslösheten stiger återfinns 68 procent bland tjänstemän i K4." (s. 3)
  - Författarens förbehåll om AI:s roll: "Det går däremot inte att avgöra vilken roll AI har spelat i utvecklingen. Genombrottet för generativ AI sammanfaller med en svagare konjunktur och forskningen ger hittills en blandad bild." (s. 4)
  - Förbehåll om måttet: "Hög exponering betyder alltså inte att ett yrke sannolikt kommer att automatiseras eller försvinna." (s. 2)
- **Ej verifierat:** Inget. Alla siffror ovan är lästa i originalet.


## 3. Forskning om exponering och effekter


Granskat 2026-12-10. Alla citat är kontrollerade mot originaltexten (PDF eller utgivarens webbsida) som jag själv har öppnat. Sidhänvisningar gäller den tryckta sidnumreringen i respektive PDF. Citat på originalspråk återges ordagrant, även där originalet innehåller tankstreck.

---

### ILO Working Paper 140 (2025): förfinat globalt exponeringsindex

- **Fullständig titel:** Generative AI and Jobs: A Refined Global Index of Occupational Exposure. ILO Working Paper 140.
- **Utgivare:** International Labour Organization (ILO), Genève, i samarbete med NASK-PIB (Polen). Licens CC BY 4.0. DOI: https://doi.org/10.54394/HETP0387
- **Författare:** Paweł Gmyrek, Janine Berg, Karol Kamiński, Filip Konopczyński, Agnieszka Ładna, Balint Nafradi, Konrad Rosłaniec, Marek Troszyński.
- **Datum/version:** Maj 2025 (PDF:ens försättsblad). Publiceringssidan anger 20 maj 2025. Ingen reviderad version av WP 140 hittad. Nyare ILO-material, se "Nyare ILO-utgåvor" nedan.
- **URL:** https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure (PDF: https://www.ilo.org/sites/default/files/2025-05/WP140_web.pdf)
- **Vad den mäter och metod:** Studien poängsätter hur stor del av varje arbetsuppgift i ISCO-08 som generativ AI tekniskt skulle kunna utföra (0 till 1), byggt på 52 558 bedömningar av 2 861 uppgifter från en enkät med 1 640 yrkesverksamma i Polen, expertrundor i Delphi-form och en AI-assistent som förutsäger poäng för ISCO-08:s uppgiftsbeskrivningar. Yrken på fyrsiffrig nivå delas sedan in i fyra exponeringsgradienter utifrån medelvärde och spridning i uppgiftspoängen, och andelarna av sysselsättningen räknas fram med ILO:s globala skattningsmodell.
- **Begränsningar:** Mäter teknisk potential, inte faktiska effekter (författarna säger det själva, se nedan). Alla uppgifter inom ett yrke väger lika mycket eftersom ISCO-08 saknar uppgifter om hur ofta eller hur viktig en uppgift är (fotnot 18, s. 38). Uppgiftsbedömningarna kommer från polska svarande och experter, och poängsättning är enligt författarna delvis subjektiv (s. 39). Skattningarna tar inte hänsyn till nya jobb eller framtida teknik och är en ögonblicksbild från början av 2025 (s. 45). Globala andelar bygger på imputering där fyrsiffriga data saknas.
- **Nyckelfynd:**
  - Gradienterna definieras så här i Table 5. Gradient 4 (μ ≥ 0,6 och μ − σ ≥ 0,5): "High and consistent GenAI exposure across tasks within the occupation. Most current tasks in these jobs have a high potential of automation, with little variability in task-level exposure." Gradient 3 (0,5 ≤ μ < 0,6 och μ + σ ≥ 0,5): "Above-moderate occupational exposure: even though some tasks remain less exposed, the overall potential of automation of the current tasks with GenAI is growing in these occupations." Gradient 2 (0,4 ≤ μ < 0,5 och μ + σ ≥ 0,5): "Moderate occupational AI exposure, with high task-level variability. These occupations include a mix of some tasks that are exposed to GenAI and others not at risk, making the impact uneven." Gradient 1 (μ < 0,4 och μ + σ ≥ 0,5): "Low overall GenAI exposure at the occupational level, but high variability across tasks. Some tasks within these occupations have an elevated automation potential, even if the occupation as a whole remains strongly reliant on tasks that have a low potential of automation." (s. 38, Table 5). Därutöver finns kategorierna "Minimal Exposure" och "Not Exposed" (s. 38).
  - Kortnamnen för gradienterna i löptexten: "(Low exposure, high task variability)", "(Moderate exposure, high task variability)", "(Significant exposure, high task variability)" och "(Highest exposure, low task variability)". Gradient 4 motsvarar enligt författarna det gamla begreppet automatiseringsrisk: "This gradient aligns closely with the notion of automation risk in our earlier classification system (Gmyrek et al., 2023)." (s. 37)
  - Exponering är inte detsamma som effekt på sysselsättningen: "It is important to stress that these new estimates reflect “exposure” to GenAI and not the actual impact on employment. As in 2023, the 2025 estimates represent the upper threshold of the percentage of employment that could be affected if GenAI technology were fully implemented." (s. 44, avsnitt 10)
  - Ungefär var fjärde sysselsatt i världen finns i ett exponerat yrke, och 3,3 procent i den högsta gradienten: "Globally, one in four workers are in an occupation with some GenAI exposure. 3.3% of global employment falls into the highest exposure category, albeit with significant differences between female (4.7%) and male employment (2.4%)." (s. 1, Abstract)
  - I höginkomstländer är 34 procent av sysselsättningen exponerad, i låginkomstländer 11 procent: "(11% of total employment in LICs vs 34% in HICs)" (s. 1). Utförligare: "High-Income Countries, where 34% of total employment falls within one of the four exposure gradients, with 17.3% in gradients 3 and 4." (s. 44)
  - Könsskillnaden är störst i rika länder. Globalt: män "3.1% in gradient 3 and 2.4% in the highest exposure gradient (gradient 4)", kvinnor "5.7% of female employment in gradient 3 and another 4.7% in gradient 4" (s. 43). I höginkomstländer: "28% of male employment is exposed, with only 3.5% in gradient 4, compared to 41% of female employment, with 14.4% in gradient 3 and 9.6% in gradient 4." (s. 44). I Europa och Centralasien: "39% of female employment falls into one of the four exposure gradients compared to 26% for men." (s. 44)
  - Kontorsyrken är fortsatt mest exponerade, men med lägre poäng än 2023: "Similar to our 2023 study, clerical occupations exhibit the highest levels of exposure, though with a decline in their mean scores due to a reassessment of certain task-level evaluations" och "Among the 13 occupations classified in gradient 4, the majority represent clerical roles, including data entry clerks, typists and word processing operators, accounting and bookkeeping clerks, and general office clerks." (s. 40, avsnitt 9). Högst medelvärde i Table A1 har 4132 Data Entry Clerks (0,7) (s. 48).
  - Förändring sedan 2023: gradient 4 omfattar 3,3 procent mot 2,3 procent i kategorin "automation" 2023, och gradient 1 till 3 sammanlagt 20,5 procent mot 29,2 procent: "The previous version attributed 2.3% of global employment to the “automation” category, one percentage point lower than the 3.3% assigned to gradient 4." och "The combined employment share for Gradients 1-3 for the world in the current analysis is 20.5%, 9 percentage points lower than combined shares of augmentation and “the big unknown” (29.2%) reported in 2023." (s. 44)
  - Omvandling snarare än ersättning är det troligaste: "As most occupations consist of tasks that require human input, transformation of jobs is the most likely impact of GenAI." (s. 1). Men författarna varnar också: "However, this does not mean that demand for these occupations will remain stable, as the efficiencies gained from introducing technology may mean that fewer workers are needed." (s. 44)
- **Data per ISCO-08 (fyrsiffrig nivå):** Yrkesvisa medelvärden och standardavvikelser finns i PDF:ens bilaga, "Table A1. ISCO-08 occupations by exposure gradient" (s. 48 och framåt). Uppgiftsnivå och yrkesnivå i maskinläsbart format finns i Gmyreks GitHub-förråd, som rapporten själv hänvisar till (not till Figure 16, s. 37: "task-level scores within the overall hierarchy of ISCO-08 are available here: https://pgmyrek.github.io/2025_GenAI_scores_ISCO08/"). Förrådet: https://github.com/pgmyrek/2025_GenAI_scores_ISCO08. Huvudfilen är Excel (.xlsx): https://raw.githubusercontent.com/pgmyrek/2025_GenAI_scores_ISCO08/main/Final_Scores_ISCO08_Gmyrek_et_al_2025.xlsx, en rad per uppgift (3 265 uppgifter, 427 fyrsiffriga yrken), med bland annat `ISCO_08`, `mean_score_2025`, `SD_2025`, `potential25` (gradient) och 2023 års värden. Dessutom `4digits_with_tasks.xlsx` och `output_data.json`. Variabelbeskrivning i DATA_DICTIONARY.md (senast ändrad 2026-10-12). README: "Exposure means technical potential. It is not a prediction of job loss." ILO:s egen publiceringssida listar bara PDF och EPUB, inga datafiler.
- **Ej verifierat:** Jag har inte öppnat Excel-filerna och kontrollerat innehållet rad för rad, bara README, datadokumentationen och fillistan via GitHubs API. GitHub-förrådet ligger under en personlig användare (pgmyrek), inte under ilo.org. Figurerna (Figure 16 till 20) är bilder och har inte kunnat läsas som text. Hur ISCO-08 översätts till svenska SSYK 2012 har jag inte kontrollerat i någon källa.

#### Nyare ILO-utgåvor (2026)

- **ILO Working Paper 166:** "Disruption without dividend? - How the digital divide and task differences split GenAI's global impact", Paweł Gmyrek, Mariana Viollaz, Hernan Winkler, publicerad 17 mars 2026. https://www.ilo.org/publications/disruption-without-dividend-how-digital-divide-and-task-differences-split (PDF: https://www.ilo.org/sites/default/files/2026-03/wp166_web.pdf). Ur sammanfattningen på ILO:s sida: "conventional occupational exposure measures systematically overestimate the impact of GenAI in developing countries by assuming uniform task content across economies." Ingen ny global indexversion som ersätter WP 140.
- **ILO-brief 17 april 2026:** "Workers' exposure to AI: What indicators tell us – and what they don't". ILO:s nyhetssida (https://www.ilo.org/resource/news/ilo-releases-new-brief-ai-exposure-measurement) skriver att måtten "should not be interpreted, on their own, as predictions of job losses or labour market outcomes" och att de "capture what AI could do, as a first step in the analysis, not what will happen in practice."
- **Ej verifierat:** PDF:en till WP 166 och själva briefen har jag inte läst, bara ILO:s publiceringssida respektive nyhetssida (läst via verktyg som sammanfattar sidan; citaten bör stämmas av mot sidan före publicering).

---

### ILO Working Paper 96 (2023): den första globala analysen

- **Fullständig titel:** Generative AI and jobs: A global analysis of potential effects on job quantity and quality. ILO Working Paper 96.
- **Utgivare:** International Labour Organization (ILO), Genève. CC BY 4.0. DOI: https://doi.org/10.54394/FHEM8239 (enligt PDF:ens rekommenderade referens).
- **Författare:** Paweł Gmyrek, Janine Berg, David Bescond.
- **Datum/version:** Augusti 2023. Ersatt i sak av WP 140 (2025), som uttryckligen uppdaterar indexet.
- **URL:** https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@dgreports/@inst/documents/publication/wcms_890761.pdf
- **Vad den mäter och metod:** GPT-4 användes för att poängsätta exponeringen för varje uppgift i ISCO-08, och yrken delades in i "automation potential", "augmentation potential", "the big unknown" och "not affected" utifrån medelvärde och spridning. Andelarna av sysselsättningen räknades fram med mikrodata för 59 länder och en global skattning för 141 länder.
- **Begränsningar:** Bygger på en språkmodells egen bedömning av uppgifterna, vilket 2025 års studie delvis reviderade (kontorsuppgifter fick "an overly optimistic assessment of full automation potential", WP 140 s. 40). Infrastruktur och kostnader ingår inte i talen.
- **Nyckelfynd:**
  - Bara kontorsarbete är högt exponerat: 24 procent av uppgifterna högt och 58 procent medelhögt exponerade. "only the broad occupation of clerical work is highly exposed to the technology with 24 per cent of clerical tasks considered highly exposed and an additional 58 percent with medium-level exposure." (s. 1, Abstract)
  - Förstärkning väger tyngre än automatisering: "the most important impact of the technology is likely to be of augmenting work – automating some tasks within an occupation while leaving time for other duties – as opposed to fully automating occupations." (s. 1)
  - 0,4 procent av sysselsättningen i låginkomstländer och 5,5 procent i höginkomstländer exponerad för automatisering: "In low-income countries, only 0.4 per cent of total employment is potentially exposed to automation effects, whereas in high-income countries the share rises to 5.5 percent." (s. 1; 5,5 procent härrör från mikrodata för 59 länder, s. 31)
  - Kvinnor mer än dubbelt så utsatta: "3.7 per cent of all female employment in the world is in jobs that are potentially automatable with generative AI technology, compared with only 1.4 per cent of male employment. In high-income countries, the share of potentially affected female jobs is 7.8 per cent, more than double the 2.9 per cent of male jobs for that income group." (s. 34)
  - Förstärkningspotential: "10.4 percent of employment in low-income countries and 13.4 percent of employment in high-income countries." (s. 1)
- **Ej verifierat:** DOI-länken har jag inte öppnat, bara sett i PDF:en. Siffran 2,3 procent global automatisering 2023 har jag sett i WP 140 (s. 44), inte letat upp i WP 96:s figurer.

---

### Canaries in the Coal Mine (Stanford Digital Economy Lab)

- **Fullständig titel:** Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of Artificial Intelligence.
- **Utgivare:** Stanford Digital Economy Lab (arbetsrapport, ej referentgranskad publikation).
- **Författare:** Erik Brynjolfsson, Bharat Chandar, Ruyu Chen.
- **Datum/version:** Senaste revision daterad augusti 2026 (Stanfords sida: "Revised August 12 2026"), med data till och med juni 2026. Första versionen kom i augusti 2025. Ingen senare revision listad per 2026-12-10.
- **URL:** https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/ (PDF: https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf)
- **Vad den mäter och metod:** Studien följer sysselsättningen för miljontals amerikanska anställda i ADP:s administrativa lönedata (månadsdata till juni 2026) och jämför åldersgrupper i yrken med olika AI-exponering, mätt med GPT-4-baserade betaskattningar (Eloundou m.fl. 2024) och Anthropic Economic Index. Resultaten redovisas som beskrivande skillnader i utveckling mellan exponeringskvintiler, inte som kausala skattningar.
- **Begränsningar:** Författarna betonar att det inte är orsakssamband: "We caution that this work does not estimate a causal impact of AI: these are descriptive facts" (s. 4). Skillnaden försvagas när man kontrollerar för utbildning, vissa skillnader i trend fanns före ChatGPT, och mönstret är tydligare i ADP-urvalet än i nationella enkäter (s. 1, 3 till 4). Bara amerikanska data. Ett av exponeringsmåtten (automatisering kontra kompletterande användning) bygger på Anthropics data om användningen av Claude, alltså data från ett AI-bolag. Grundlönen exkluderar bonus och provision (s. 21). Siffran för huvudfyndet har ändrats mellan versioner (13, 15, 16 och 19 procent beroende på mått och dataomgång).
- **Nyckelfynd:**
  - De sex fakta, ordagrant: "(1) no evidence of widespread, economy-wide job displacement from AI; (2) employment of young workers in AI-exposed occupations stands 19% below where it would be had it kept pace with that of their less-exposed peers, with no comparable gap for experienced workers; (3) the divergence has widened steadily since we first documented it in August 2025; (4) it operates primarily through reduced hiring rather than increased separations; (5) declines are concentrated in occupations where AI usage substitutes for human tasks, while complementary usage is associated with flat or rising employment; and (6) adjustment is occurring through employment rather than base compensation." (s. 3)
  - Sysselsättningen för 22 till 25-åringar i AI-exponerade yrken ligger 19 procent under den nivå den skulle ha haft om den hängt med mindre exponerade jämnåriga: "employment of young workers (ages 22–25) in AI-exposed occupations now stands 19% below where it would be had it kept pace with that of their less-exposed peers; experienced workers show no comparable gap." (s. 1, Abstract)
  - I nivåer: minus cirka 11 procent i de två mest exponerade kvintilerna, plus cirka 10 procent i de tre minst exponerade, november 2022 till juni 2026: "employment of 22–25-year-olds in the two most exposed quintiles fell about 11% between November 2022 and June 2026, while employment of the same age group in the three least-exposed quintiles grew about 10%." (s. 3) och "a divergence of 21 percentage points, or 19% relative to growth for the bottom three quintiles." (s. 11)
  - Tidigare siffror och varför de ändrats: "Earlier versions of this study headlined regression estimates adjusting for firm-level shocks (a 13% relative decline as of July 2025 data; 16% as of September 2025 data). We now emphasize the simpler descriptive divergence, which requires no modeling choices: by this same measure, the kept-pace shortfall was 15% at the July 2025 data vintage and has since widened to 19% as of June 2026." (s. 3)
  - Hela åldersgruppen 22 till 25 år låg ungefär stilla: "leaving total employment for 22–25-year-olds roughly flat (a 1.9% decline) over the period." (s. 11)
  - Automatisering kontra förstärkning: "Declines are concentrated in occupations where AI usage primarily substitutes for human tasks; where usage primarily complements workers, employment is flat or rising, especially for experienced workers." (s. 1). I regressionen: "For the youngest workers, only the automation coefficient is negative and statistically significant—about −0.10 per standard deviation for 22–25 year-olds—and it shrinks monotonically with age." (s. 19, avsnitt 2.5)
  - Datakälla: "Using a sample of high-frequency administrative payroll data from ADP covering millions of U.S. workers through June 2026" (s. 1)
  - Lönerna rör sig inte på samma sätt: "We find little difference in compensation trends by age or exposure quintile." (s. 21, avsnitt 2.6)
- **Ej verifierat:** Onlinebilagan (Online Appendix) har inte lästs separat utöver det som finns i PDF:en. Hur många anställda ADP-urvalet exakt omfattar i den senaste versionen har jag inte noterat. Den PDF som låg på den gamla adressen (uploads/2025/08/) var vid nedladdningen identisk med augusti 2026-versionen, så augusti 2025-originalet har jag inte kunnat läsa direkt; uppgifterna om tidigare siffror (13 och 16 procent) kommer från den nya versionens egen redogörelse.

---

### Yale Budget Lab: AI och arbetsmarknaden

- **Fullständig titel:** Evaluating the Impact of AI on the Labor Market: Current State of Affairs. Uppföljd av den löpande sidan "Tracking the Impact of AI on the Labor Market" och analysen "What We Do and Don't Know About How AI is Affecting the Labor Market".
- **Utgivare:** The Budget Lab at Yale (policyforskningsenhet vid Yale University).
- **Författare:** Grundrapporten: Martha Gimbel, Molly Kinder (Brookings Metro), Joshua Kendall, Maddie Lee. Analysen 7 maj 2026: Martha Gimbel, Joshua Kendall med flera (fullständig namnlista ej noterad).
- **Datum/version:** Grundrapport 1 oktober 2025 (alltså inte oktober i allmänhet utan den 1:a). Löpande tracker senast uppdaterad 1 december 2026. Därutöver bland annat "Labor Market AI Exposure: What Do We Know?" (19 februari 2026), "What We Do and Don't Know About How AI is Affecting the Labor Market" och "AI Is Probably Not (Yet) the Reason for Labor Market Weakening" (båda 7 maj 2026).
- **URL:** https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs ; https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market ; https://budgetlab.yale.edu/research/what-we-do-and-dont-know-about-how-ai-affecting-labor-market
- **Vad den mäter och metod:** Grundrapporten mäter hur snabbt yrkessammansättningen i USA förändrats sedan ChatGPT (november 2022) med ett dissimilaritetsindex enligt Duncan och Duncan på månatliga CPS-data, jämfört med datorernas och internets genombrott, och kontrollerar om andelen sysselsatta och arbetslösa i exponerade yrken förändrats. Analysen från maj 2026 lägger till syntetisk differens-i-differens (SDID) där exponerade yrken jämförs med en vägd kontrollgrupp av oexponerade yrken.
- **Begränsningar:** Bara amerikanska data. CPS-urvalet är litet för undergrupper som nyutexaminerade (rapporten varnar själv för små urval). Exponerings- och användningsmåtten kommer från OpenAI och Anthropic, alltså från AI-bolag, och användningsdatan gäller bara Claude. Ett genomsnitt över alla exponerade yrken kan dölja effekter som går åt olika håll.
- **Nyckelfynd:**
  - Huvudslutsatsen 1 oktober 2025: "Overall, our metrics indicate that the broader labor market has not experienced a discernible disruption since ChatGPT’s release 33 months ago, undercutting fears that AI automation is currently eroding the demand for cognitive labor across the economy." (avsnittet före "Is this Time Different?")
  - Nyckelpunkter samma rapport: "While the occupational mix is changing more quickly than it has in the past, it is not a large difference and predates the widespread introduction of AI in the workforce." och "Currently, measures of exposure, automation, and augmentation show no sign of being related to changes in employment or unemployment." (Key Takeaways)
  - Förändringstakten jämfört med internet: yrkesmixen 2002 skilde sig högst cirka 7 procentenheter från 1996, och AI-perioden ligger ungefär 1 procentenhet över: "The recent changes appear to be on a path only about 1 percentage point higher than it was at the turn of the 21st century with the adoption of the internet." (avsnitt "Is this Time Different? Changes in the Occupational Mix")
  - Andelen sysselsatta i låg, mellan och hög exponering stabil: "The share of workers in the lowest, middle, and highest occupational exposure groups stay stable at around 29%, 46% and 18%, respectively." (avsnitt "OpenAI's 'Exposure' Data")
  - Metoden ordagrant: "We adapt Duncan and Duncan’s methodology to construct a dissimilarity index of the change in the occupational mix over time using monthly CPS data." (Appendix)
  - Senaste läget, tracker uppdaterad 1 december 2026: "The occupational mix is not yet changing in ways that clearly align with the introduction of AI into the workforce." / "Measures of AI usage show no connection to changes in employment or unemployment." / "A synthetic differences-in-differences analysis of AI exposure does not yet clearly indicate an AI-related labor market footprint." (Key Takeaways)
  - SDID-analysen 7 maj 2026: "So far, this approach provides no clear evidence of AI effects on the labor market, but this could change quickly" (Key Takeaways). Arbetslösheten i exponerade yrken pekar uppåt men är inte signifikant: "roughly half a percentage point increase in the entire sample, and more for the 16-34 year old subsample—but both are statistically insignificant as of the first quarter of 2026." (avsnitt "Little Evidence Yet of Impacts")
  - Om vad exponering betyder: "AI exposure metrics are not necessarily indicative of a job at risk of automation, but rather a job whose tasks are especially likely to be affected by AI." (7 maj 2026, inledningen)
- **Ej verifierat:** Den interaktiva trackerns diagram och siffror (sidan renderar bara nyckelpunkterna som text). Månadsuppdateringarna mellan oktober 2025 och december 2026 har jag inte gått igenom en och en. Analysen "AI Is Probably Not (Yet) the Reason for Labor Market Weakening" har jag bara sett i listningen, inte läst. Utskriftsversionen (PDF) har jag inte öppnat; sidhänvisningar ges därför som avsnitt.

---

### Humlum och Vestergaard (danska registerdata)

- **Fullständig titel:** Nuvarande titel: Still Waters, Rapid Currents: Early Labor Market Transformation under Generative AI. Tidigare titel: Large Language Models, Small Labor Market Effects. NBER Working Paper 33777.
- **Utgivare:** National Bureau of Economic Research (NBER Working Paper 33777); även Becker Friedman Institute, University of Chicago (BFI Working Paper 2025-56).
- **Författare:** Anders Humlum (University of Chicago Booth och NBER), Emilie Vestergaard (Köpenhamns universitet).
- **Datum/version:** NBER-numret utfärdat maj 2025 (RePEc: "Date: 2025-05"). BFI-versionen daterad 9 maj 2025 (BFI-sidan: 15 april 2025). Reviderad och omdöpt version daterad 13 mars 2026 ("This paper was previously circulated under the title “Large Language Models, Small Labor Market Effects.”"). RePEc listar den nya titeln under nummer 33777.
- **URL:** https://www.nber.org/papers/w33777 ; senaste versionen på författarens webbplats: https://www.andershumlum.com/s/chatbots_260313.pdf ; tidig version: https://bfi.uchicago.edu/wp-content/uploads/2025/04/BFI_WP_2025-56-3.pdf
- **Vad den mäter och metod:** Två stora enkäter (slutet av 2023 och 2024, cirka 25 000 anställda på 7 000 arbetsplatser i 11 AI-exponerade yrken) gjorda med Danmarks Statistik kopplas till administrativa register över månadslön, registrerade timmar och yrke. Effekten skattas med differens-i-differens mellan användare och icke-användare före och efter ChatGPT, på både individ- och arbetsplatsnivå.
- **Begränsningar:** Data till december 2024 i senaste versionen, alltså två år efter ChatGPT och före senare modellgenerationer. Bara 11 yrken. Tidsbesparingen är självrapporterad. Danska förhållanden med kollektivavtal och lönebildning som skiljer sig från USA. Huvudsiffrorna har ändrats mellan versionerna (se nedan).
- **Nyckelfynd:**
  - Senaste versionen (13 mars 2026), effekt på lön och timmar: "we estimate precise null effects on earnings and recorded hours at both the worker and workplace levels, ruling out effects larger than 2% two years after the launch of ChatGPT." (s. 1, Abstract)
  - Konfidensintervall: "The confidence intervals of our dynamic difference-in-differences estimates rule out changes larger than 3%, and our pooled difference-in-differences estimates rule out effects larger than 2%." (s. 23, Figure 5)
  - Tidsbesparing, senaste versionen: "On average, adopters in our sample report savings of about 3% of their work hours." (s. 41, Appendix E). 85 procent lägger den sparade tiden på andra arbetsuppgifter: "the large majority (85%) of chatbot users reallocate saved time to other job tasks." (s. 41)
  - Det som rör sig är arbetets innehåll: "What moves is the structure of work: employers absorb AI through task reorganization—including new tasks in content generation, AI oversight, and AI integration—and adopters transition into higher-paying occupations where AI chatbots are more relevant, though still too few to move average earnings." (s. 1)
  - Tidig version (maj 2025) hade snävare intervall och en annan tidssiffra: "AI chatbots have had no significant impact on earnings or recorded hours in any occupation, with confidence intervals ruling out effects larger than 1%. Modest productivity gains (average time savings of 3%)" (BFI-versionen, s. 1). I samma versions löptext: "users report average time savings of 2.8% of work hours" (s. 2) och "only 3–7% of workers’ productivity gains are passed through to higher earnings" (s. 3 till 4).
  - Studien ställer sig uttryckligen mellan prognoserna: "with forecasts ranging from dramatic displacement within a few years (Amodei, 2025) to modest impacts over a decade (Acemoglu, 2025)." (s. 2, version mars 2026)
- **Ej verifierat:** NBER:s egen sida gick inte att läsa (NBER angav driftstörning), så NBER:s registrerade revisionsdatum är inte bekräftat; uppgiften om omdöpningen kommer från RePEc och från PDF:en på författarens webbplats. Om pass-through-siffran 3 till 7 procent finns kvar i mars 2026-versionen har jag inte kontrollerat. Brookings-artikeln av samma författare (2026) har jag bara sett referenslistan i, inte läst texten.

---

### Dario Amodei i Axios (maj 2025) och motröster

- **Fullständig titel:** Behind the Curtain: A white-collar bloodbath (sidans titel: "AI jobs danger: Sleepwalking into a white-collar bloodbath").
- **Utgivare:** Axios (kolumnen Behind the Curtain). Uttalandena är Dario Amodeis, vd för Anthropic. **Egen part: AI-bolag om AI.**
- **Författare:** Jim VandeHei, Mike Allen (intervju med Dario Amodei).
- **Datum/version:** 28 maj 2025.
- **URL:** https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic
- **Vad den mäter och metod:** Ingen mätning. En intervju där en AI-bolagschef ger en prognos, återgiven av Axios grundare.
- **Begränsningar:** Prognos från part med kommersiellt intresse i teknikens genomslag. Den mest citerade meningen är Axios egen sammanfattning av vad Amodei sa, inte ett direktcitat inom citattecken. Ingen metod eller datakälla redovisas för siffrorna.
- **Nyckelfynd:**
  - Hälften av nybörjarjobben inom kontorsyrken och 10 till 20 procents arbetslöshet inom ett till fem år. Observera att detta är Axios återgivning utan citattecken: "AI could wipe out half of all entry-level white-collar jobs — and spike unemployment to 10-20% in the next one to five years, Amodei told us in an interview from his San Francisco office."
  - Direktcitat från Amodei: "We, as the producers of this technology, have a duty and an obligation to be honest about what is coming," och "I don't think this is on people's radar."
  - Direktcitat, scenario: "Cancer is cured, the economy grows at 10% a year, the budget is balanced — and 20% of people don't have jobs."
  - Axios om vilka yrken det gäller: "the possible mass elimination of jobs across technology, finance, law, consulting and other white-collar professions, especially entry-level gigs."
  - **Motröst 1 (oberoende forskning), Yale Budget Lab 1 oktober 2025:** "While anxiety over the effects of AI on today’s labor market is widespread, our data suggests it remains largely speculative." (avsnitt "Summary", https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs)
  - **Motröst 2 (oberoende forskning), Humlum och Vestergaard, mars 2026:** nollresultat på lön och timmar, "ruling out effects larger than 2% two years after the launch of ChatGPT" (s. 1), och de ställer uttryckligen sin studie mot "dramatic displacement within a few years (Amodei, 2025)" (s. 2).
  - **Motröst 3, Jensen Huang, vd för Nvidia (också egen part: säljer chip till AI-bolag),** återgiven av Fortune (Beatrice Nolan, 11 juni 2025, https://fortune.com/2025/06/11/nvidia-jensen-huang-disagress-anthropic-ceo-dario-amodei-ai-jobs/): Huang sa att han "pretty much disagree[d] with almost everything" som Amodei säger, och: "Everybody’s jobs will be changed. Some jobs will be obsolete, but many jobs are going to be created … Whenever companies are more productive, they hire more people,"
- **Ej verifierat:** Inspelning eller utskrift av själva Axios-intervjun; därför går det inte att avgöra om Amodei sa "half" och "10-20%" ordagrant. Huangs citat är hämtat från Fortunes referat av en presskonferens på VivaTech i Paris, inte från en egen inspelning. Senare uttalanden av Amodei (2026) där han eventuellt reviderat prognosen har jag inte sökt upp.

---


## 4. AI-bolagens egna mätningar (egen part)


Granskat 2026-12-10. Alla citat är kopierade ur originalet (webbsidans HTML omvandlad till text, eller PDF via pdftotext). Sidangivelser för PDF avser PDF-filens sidnummer, inte tryckt sidnummer, om inget annat anges. Anthropics rapporter är webbsidor utan sidnummer; där anges kapitel eller rubrik.

Översikt över Anthropic Economic Index, alla rapporter från feb 2025 till dec 2026 enligt Anthropics egen lista (anthropic.com/research/team/economics, läst 2026-12-10):

| Nr | Titel | Publicerad | Andel förstärkning/automatisering (Claude.ai) |
|---|---|---|---|
| 1 | Introducing the Anthropic Economic Index (artikel: Which Economic Tasks are Performed with AI?) | 10 feb 2025 | 57 / 43 |
| 2 | Anthropic Economic Index: Insights from Claude 3.7 Sonnet | 27 mars 2025 | 57 förstärkning, i stort sett oförändrat |
| 3 | Anthropic Economic Index report: Uneven geographic and enterprise AI adoption | 15 sep 2025 | Automatisering större än förstärkning för första gången (49 % automatisering) |
| 4 | Anthropic Economic Index report: Economic primitives | 15 jan 2026 | 52 / 45 (data nov 2025) |
| 5 | Anthropic Economic Index report: Learning curves | 24 mars 2026 | Förstärkning "increased slightly", ingen exakt siffra i texten |
| 6 | Anthropic Economic Index report: Cadences | 26 juni 2026 | Ingen ny totalandel i texten; enkät kopplad till automatiseringsandel |

Ingen ny huvudrapport i serien efter 26 juni 2026 finns i listan per 2026-12-10. Efter juni finns landsrapporten om Kanada (14 juli 2026) samt fristående ekonomirapporter, bland annat "Working with AI" (23 nov 2026). Den närliggande rapporten "Labor market impacts of AI: A new measure and early evidence" (5 mars 2026) är inte en Economic Index-rapport men bygger på samma data och tas med nedan eftersom den innehåller nybörjarfyndet.

### Anthropic Economic Index 1 (feb 2025)
- **Fullständig titel:** Introducing the Anthropic Economic Index. Bakomliggande artikel: "Which Economic Tasks are Performed with AI? Evidence from Millions of Claude Conversations" (arXiv 2503.04761).
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI**
- **Författare:** Kunal Handa, Alex Tamkin, Miles McCain, Saffron Huang, Esin Durmus, Sarah Heck, Jared Mueller, Jerry Hong, Stuart Ritchie, Tim Belonax, Kevin K. Troy, Dario Amodei, Jared Kaplan, Jack Clark, Deep Ganguli (enligt arXiv).
- **Datum/version:** Webbsidan publicerad 10 feb 2025. arXiv v1 inskickad 11 feb 2025, ingen senare version.
- **URL:** https://www.anthropic.com/research/the-anthropic-economic-index , https://arxiv.org/abs/2503.04761
- **Vad den mäter och metod:** Rapporten mäter vilka arbetsuppgifter i den amerikanska O*NET-databasen som förekommer i ungefär en miljon anonymiserade samtal med Claude.ai (Free och Pro). Varje samtal klassas automatiskt av verktyget Clio till en O*NET-uppgift och till ett samarbetsmönster (automatisering eller förstärkning).
- **Begränsningar:** Bara Claude.ai Free och Pro, inte API eller företagskonton. Man vet inte om samtalet gällde arbete eller hur svaret användes. Kodning väntas vara överrepresenterad eftersom Claude marknadsförs för kod. Anthropic skriver själva att urvalet inte är representativt för AI-användning i stort.
- **Nyckelfynd:**
  - Förstärkning 57 %, automatisering 43 %. "Overall, we saw a slight lean towards augmentation, with 57% of tasks being augmented and 43% of tasks being automated." (avsnitt Results, "Automation versus augmentation")
  - Ungefär 36 % av yrkena har AI-användning i minst en fjärdedel av sina uppgifter, ungefär 4 % i minst tre fjärdedelar. "Over one-third of occupations (roughly 36%) see AI use in at least a quarter of their associated tasks, while approximately 4% of occupations use it across three-quarters of their associated tasks." (inledningens punktlista)
  - Data och matematik dominerar: 37,2 % av förfrågningarna. "37.2% of queries sent to Claude were in this category, covering tasks like software modification, code debugging, and network troubleshooting." (avsnitt Results, "Uses of AI by job type")
  - Inga hela yrken automatiserade i data. "there wasn't evidence in this dataset of jobs being entirely automated" (avsnitt Results, "Depth of AI use within occupations")
  - Användningen är störst i mellan- och höglöneyrken, lägre i de lägst och högst betalda. "AI use is more prevalent for tasks associated with mid-to-high wage occupations like computer programmers and data scientists, but is lower for both the lowest- and highest-paid roles." (inledningens punktlista)
  - Anthropic medger att automatisering kan vara förstärkning i praktiken. "Some of what appears in our data to be automation could, in fact, be augmentation" (avsnitt Caveats)
- **Ej verifierat:** Själva arXiv-PDF:en lästes inte; citaten kommer från Anthropics webbsida. Uppgiften att O*NET har "around 20,000" uppgifter (webbsidan) skiljer sig från "17,000 tasks" i rapport 2; ej utrett.

### Anthropic Economic Index 2 (mars 2025)
- **Fullständig titel:** Anthropic Economic Index: Insights from Claude 3.7 Sonnet
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI**
- **Författare:** Anges inte på sidan.
- **Datum/version:** Publicerad 27 mars 2025.
- **URL:** https://www.anthropic.com/news/anthropic-economic-index-insights-from-claude-sonnet-3-7
- **Vad den mäter och metod:** Samma mätning som rapport 1 upprepad på 1 miljon Claude.ai-samtal från de 11 dagarna efter lanseringen av Claude 3.7 Sonnet. Nytt är automatisering och förstärkning redovisat per uppgift och yrke samt en nedifrån-och-upp-taxonomi med 630 kategorier.
- **Begränsningar:** Kort mätperiod (11 dagar). Klassningsmodellen byttes från Claude 3.5 Sonnet till 3.7 Sonnet och filtreringen ändrades, vilket försvårar jämförelse med rapport 1.
- **Nyckelfynd:**
  - Förstärkningsandelen oförändrad på 57 %. "Our analysis shows the balance of augmentation and automation is essentially unchanged in our new data, with augmentation still comprising 57% of usage." (avsnitt "How does augmentation vs. automation vary by task and occupation?")
  - Lärande ökade från cirka 23 % till cirka 28 %. "we saw learning interactions, where the user asks Claude for information or explanation about different topics, rise from ~23% to ~28%." (samma avsnitt)
  - Ingen yrkeskategori där automatisering dominerar; samhälle och social service närmar sig 75 % förstärkning. "We don't see any occupational categories where automation dominates." (samma avsnitt)
  - Översättare och tolkar har bland de högsta andelarna direktiv användning. "tasks associated with Translators and Interpreters show among the highest amounts of directive behavior" (avsnitt "How does augmentation vs. automation vary by task and occupation?")
- **Ej verifierat:** Inget utöver ovan.

### Anthropic Economic Index 3 (sep 2025)
- **Fullständig titel:** Anthropic Economic Index report: Uneven geographic and enterprise AI adoption
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI**
- **Författare:** Ruth Appel, Peter McCrory, Alex Tamkin (huvudförfattare), Miles McCain, Tyler Neylon, Michael Stern.
- **Datum/version:** Publicerad 15 sep 2025. Data från Claude.ai augusti 2025 ("V3").
- **URL:** https://www.anthropic.com/research/anthropic-economic-index-september-2025-report
- **Vad den mäter och metod:** Rapporten följer upp användningen över tid, inför ett användningsindex per land och delstat (AUI) och analyserar för första gången företagens API-trafik. Samma integritetsskyddande klassning till O*NET-uppgifter och samarbetsmönster som tidigare.
- **Begränsningar:** Klassningsmodellen byttes till Claude Sonnet 4; med den gamla modellen blir automatiseringsandelen 45 % i stället för 49 % (fotnot 4). API-data visar bara Anthropics egna API-kunder.
- **Nyckelfynd:**
  - Direktiva samtal (hela uppgiften lämnas över) steg från 27 % till 39 %. "“Directive” conversations, where users delegate complete tasks to Claude, jumped from 27% to 39%." (inledning)
  - Första gången automatisering är större än förstärkning. "This is the first report where automation usage exceeds augmentation usage." (kapitel 1, "Directive automation is accelerating")
  - Automatiseringsandelen 49 % med ny klassningsmodell, 45 % med gammal. "we reran V3 data with Sonnet 3.7 and still found directive interactions rising significantly (though to a lower absolute level of 45% automation versus 49% with Sonnet 4)." (kapitel 1, fotnot 4)
  - I företagens API-trafik visar 77 % automatiseringsmönster och 12 % förstärkning. "In our data, 77% of API transcripts show automation patterns (especially full task delegation) versus just 12% for augmentation" (kapitel 3, "Automation vs. augmentation among API transcripts")
  - Länder med hög användning per invånare använder AI mer förstärkande. "Countries with higher Anthropic AI Usage Index tend to use Claude in a more collaborative manner (augmentation), rather than have it operate independently (automation)." (kapitel 2, figurtext)
  - Rapporten lyfter risken för nybörjare. "then more experienced workers could see rising demand and higher wages even as entry-level workers face worse labor market prospects." (Concluding remarks)
- **Ej verifierat:** De exakta siffrorna 49,1 % automatisering mot 47 % förstärkning förekommer i sökmotorsnuttar men syns inte i webbsidans text (de finns troligen i figur eller PDF). Använd "49 %" enligt fotnoten.

### Anthropic Economic Index 4 (jan 2026)
- **Fullständig titel:** Anthropic Economic Index report: Economic primitives
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI**
- **Författare:** Ruth Appel, Maxim Massenkoff, Peter McCrory (huvudförfattare), Miles McCain, Ryan Heller, Tyler Neylon, Alex Tamkin.
- **Datum/version:** Publicerad 15 jan 2026. Data från november 2025. Samma dag publicerades följeartikeln "Anthropic Economic Index: New building blocks for understanding AI use".
- **URL:** https://www.anthropic.com/research/anthropic-economic-index-january-2026-report
- **Vad den mäter och metod:** Rapporten inför fem nya "primitiver" (uppgiftens komplexitet, människans och AI:ns kunskapsnivå, arbete eller privat bruk, AI:ns självständighet, uppgiftens framgång) som Claude själv bedömer i anonymiserade samtal från Claude.ai och API. Måtten kombineras med O*NET och amerikansk utbildnings- och lönestatistik.
- **Begränsningar:** Måtten bygger på Claudes egna bedömningar och ska enligt rapporten inte tas som exakta. Omklassning av tidigare data ger något andra siffror för jan 2025 (56/41) än rapport 1 (57/43).
- **Nyckelfynd:**
  - Förstärkning tillbaka som störst: 52 % förstärkning, 45 % automatisering i nov 2025. "The share of conversations classified as augmented jumped 5pp to 52% and the share deemed automated fell 4pp to 45%." (kapitel 1)
  - Omräknad startpunkt jan 2025: 56 % förstärkning mot 41 % automatisering. "In January 2025, augmented use of Claude was dominant: 56% of conversations were classified as augmentation compared to 41% automated." (kapitel 1, "Augmentation is again dominant on Claude.ai")
  - Direktiv användning föll 7 procentenheter till 32 %, men trenden mot automatisering kvarstår. "the automation share was still elevated as compared to nearly one year ago when we first began tracking this measure, suggesting that the underlying trend is still toward greater automation" (kapitel 1)
  - I API-trafiken: tre fjärdedelar automatisering. "API usage is overwhelmingly work-related (74% vs. 46%) and directive (64% vs. 32%), with three-quarters of interactions classified as automation compared to less than half on Claude.ai" (kapitel 2)
  - 49 % av yrkena har sett AI-användning i minst en fjärdedel av uppgifterna. "Combining across reports, 49% of jobs have seen AI usage for at least a quarter of their tasks." (kapitel 4)
  - Nettoeffekten om AI-uppgifterna tas bort är urholkning av kvalifikationskraven (deskilling). "Overall, the net first-order impact is to deskill jobs, since AI removes tasks that require relatively higher levels of education." (kapitel 4)
  - Produktivitetsskattningen halveras när tillförlitligheten räknas in, från 1,8 till cirka 1,0 procentenheter per år. "Adjusting productivity estimates for task reliability roughly halves the implied gains, from 1.8 to about 1.0 percentage points of annual labor productivity growth over the next decade." (kapitel 4, ingress)
- **Ej verifierat:** PDF-versionen lästes inte; citaten är från webbsidan.

### Anthropic Economic Index 5 (mars 2026)
- **Fullständig titel:** Anthropic Economic Index report: Learning curves
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI**
- **Författare:** Maxim Massenkoff, Eva Lyubich, Peter McCrory (huvudförfattare), Ruth Appel, Ryan Heller.
- **Datum/version:** Publicerad 24 mars 2026 (rapportens egen citering anger 2026-03-24). Data 5 till 12 feb 2026.
- **URL:** https://www.anthropic.com/research/economic-index-march-2026-report
- **Vad den mäter och metod:** Rapporten upprepar primitiverna på 1 miljon samtal från Claude.ai och API och studerar modellval och hur användning skiljer mellan nya och erfarna användare. Erfarna användare definieras som de som registrerade sig minst sex månader före datauttaget.
- **Begränsningar:** Kort mätvecka som sammanföll med Super Bowl-reklam och skollov. Erfarenhetseffekten kan bero på självselektion och överlevnadsbias, vilket rapporten själv skriver.
- **Nyckelfynd:**
  - Förstärkningen ökade något på Claude.ai; automatiseringen minskade kraftigt i API-data. "Figure 1.3 shows that augmentation in Claude.ai increased slightly." (kapitel 1)
  - Cirka 49 % av yrkena har minst en fjärdedel av uppgifterna utförda med Claude, i stort sett oförändrat. "About 49% of jobs have seen at least a quarter of their tasks performed using Claude." (sammanfattning)
  - Kodning fortfarande störst: 35 % av samtalen på Claude.ai. "tasks associated with Computer and Mathematical occupations accounting for 35% of conversations on Claude.ai" (kapitel 1)
  - Erfarna användare lyckas oftare, cirka 10 % högre framgångsandel. "people in this higher-tenure group have a 10% higher success rate in their conversations" (sammanfattning)
  - Erfarna användare samarbetar mer och delegerar mindre. "we find that the most advanced users are more likely to iterate with Claude." (Discussion)
  - Kundtjänst pekas ut som exponerad via automatiserade API-flöden. "Claude was recorded doing a high share of their tasks in automated workflows, so these jobs may be more likely to change as AI diffuses." (kapitel 1, "Emergent automation patterns")
- **Ej verifierat:** Exakta andelar automatisering och förstärkning för feb 2026 finns bara i figur, inte i texten. Teamets lista anger 5 mars 2026 för rapporten, men rapportens egen sida och citering anger 24 mars 2026; använd 24 mars.

### Anthropic Economic Index 6 (juni 2026)
- **Fullständig titel:** Anthropic Economic Index report: Cadences
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI**
- **Författare:** Maxim Massenkoff, Eva Lyubich, Szymon Sacher, Zoe Hitzig, Shaoyi Zhang, Ryan Heller, Peter McCrory.
- **Datum/version:** Publicerad 26 juni 2026. Användningsdata våren 2026; enkät startad april 2026, kopplad till användning mitten av maj till början av juni.
- **URL:** https://www.anthropic.com/research/economic-index-june-2026-report
- **Vad den mäter och metod:** Rapporten mäter användning dag för dag och timme för timme, klassar vad samtalen resulterar i, och redovisar första resultaten från Anthropic Economic Index Survey. Enkätsvar från cirka 9 700 användare kopplas till upp till 20 slumpade sessioner per person.
- **Begränsningar:** Enkäten är inte representativ: "The Economic Index Survey is not representative of the general population." Svarande domineras av data- och chefsyrken och bara 12 % är kvinnor.
- **Nyckelfynd:**
  - Nybörjare i arbetslivet anser att AI kan göra störst del av deras arbete och oroar sig mest för att förlora jobbet. "Early-career workers report that AI can do the highest share of their work and express the most concern about job loss." (kapitel 3, ingress)
  - Personer med minst 15 års erfarenhet uppskattar AI:s andel cirka 10 procentenheter lägre än förstaårsanställda. "People with at least 15 years of experience put that share of tasks AI can do roughly 10 percentage points lower than those in their first year of work." (kapitel 3)
  - 10 % bedömer att de sannolikt förlorar jobbet inom ett år. "10% rated losing their own jobs as likely or very likely." (kapitel 3, "AI and jobs")
  - Störst oro gäller juniora kollegor: över en tredjedel anger över 60 % risk. "Respondents were especially worried about job loss for their junior colleagues, with over one third stating that the probability of a junior colleague losing their job in the next year was over 60%." (kapitel 3, "AI and jobs")
  - De som automatiserar mest är mest optimistiska om lön och jobbmöjligheter. "Across all six dimensions, people with a higher share of automated sessions feel more optimistic about the effect of AI on their job outcomes next year compared to those who use Claude more augmentatively." (kapitel 3)
  - Självrapporterade produktivitetsvinster: snabbhet 86 %, omfång 82 %, kvalitet 69 %. "large majorities of people report productivity gains in speed, scope, and quality of their work (86%, 82%, and 69%, respectively)" (kapitel 3)
- **Ej verifierat:** Ingen total andel automatisering eller förstärkning anges i texten. Påståendet att intervjuerna med 81 000 användare (dec 2025) visade oro koncentrerad till nybörjare kommer från en annan rapport ("What 81,000 people told us about the economics of AI", 22 april 2026) som inte lästes.

### Anthropic: Labor market impacts of AI (mars 2026)
- **Fullständig titel:** Labor market impacts of AI: A new measure and early evidence
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI**
- **Författare:** Maxim Massenkoff och Peter McCrory.
- **Datum/version:** Publicerad 5 mars 2026.
- **URL:** https://www.anthropic.com/research/labor-market-impacts
- **Vad den mäter och metod:** Rapporten inför måttet "observed exposure" som kombinerar teoretisk LLM-förmåga (Eloundou m.fl.) med faktisk automatiserad och arbetsrelaterad Claude-användning per yrke. Måttet kopplas till amerikansk arbetslöshets- och anställningsstatistik (Current Population Survey) i en difference-in-differences-analys.
- **Begränsningar:** Bara amerikanska data. Nybörjareffekten är "just barely statistically significant" och kan ha andra förklaringar, samt mätfel i enkätdata om jobbyten.
- **Nyckelfynd:**
  - Ingen systematisk ökning av arbetslösheten i de mest exponerade yrkena sedan slutet av 2022. "We find no systematic increase in unemployment for highly exposed workers since late 2022, though we find suggestive evidence that hiring of younger workers has slowed in exposed occupations" (Key findings)
  - Unga 22 till 25 år: 14 % lägre andel som får jobb i exponerade yrken efter ChatGPT, knappt signifikant, ingen effekt för äldre. "The averaged estimate in the post-ChatGPT era is a 14% drop in the job finding rate compared to that in 2022 in the exposed occupations, although this is just barely statistically significant. (There is no such decrease for workers older than 25.)" (avsnittet om unga arbetstagare, Figure 7)
  - Mest exponerade: programmerare 75 % täckning, kundtjänst, dataregistrerare 67 %. "Computer Programmers are at the top, with 75% coverage, followed by Customer Service Representatives" (avsnittet kring Figure 3)
  - De mest exponerade är oftare äldre, kvinnor, högutbildade och högavlönade, i snitt 47 % högre lön. "They earn 47% more, on average, and have higher levels of education." (avsnittet kring Figure 5)
- **Ej verifierat:** Appendix (arbetslöshet för unga) lästes inte.

### Anthropic: Working with AI (nov 2026)
- **Fullständig titel:** Working with AI
- **Utgivare:** Anthropic. **Egen part: AI-bolag om AI** (intervjupersonerna är dessutom Anthropics kunder)
- **Författare:** Nathan Wilmers, Maxim Massenkoff, Peter McCrory.
- **Datum/version:** Publicerad 23 nov 2026.
- **URL:** https://www.anthropic.com/research/working-with-ai
- **Vad den mäter och metod:** Kvalitativ studie med 66 intervjuer vid 58 amerikanska företag som är Anthropics företagskunder. Cirka 300 AI-tillämpningar kodades efter självrapporterat värde och grad av organisationsförändring.
- **Begränsningar:** Inte slumpmässigt eller systematiskt urval av företag; allt värde är självrapporterat; bara USA.
- **Nyckelfynd:**
  - Få uppsägningar men minskad rekrytering: två tredjedelar av företagen anställer färre på grund av AI. "People at two-thirds of the companies we spoke to reported reduced hiring due to AI: as one person put it, “We may not be firing, but we’re not hiring.”" (avsnitt Top-down automation)
  - Bara två företag hade sett AI ta bort en tjänst så att någon förlorade jobbet; tio anställde fler. "only two had seen AI automation fully eliminate a position and lead to someone losing their job." (avsnitt Top-down automation)
  - Exempel på att juniora roller väljs bort. "At one firm, for example, executives decided that junior analysts were no longer necessary because executives could complete their own SQL queries." (avsnitt How are businesses adapting to AI?)
- **Ej verifierat:** Inget utöver ovan.

### Microsoft Research: Working with AI
- **Fullständig titel:** Working with AI: Measuring the Applicability of Generative AI to Occupations. Obs: titeln "Working with AI: Measuring the Occupational Implications of Generative AI" används i Microsofts blogg (aug 2025) men inte på arXiv per v7; uppdraget angav den äldre titeln.
- **Utgivare:** Microsoft Research. **Egen part: AI-bolag om AI** (Microsoft säljer Copilot och data kommer från Bing Copilot). Accepterad till NeurIPS 2026 enligt arXiv-kommentaren.
- **Författare:** Kiran Tomlinson, Sonia Jaffe, Will Wang, Scott Counts, Siddharth Suri.
- **Datum/version:** arXiv 2507.07935. v1 10 juli 2025, v2 15 juli 2025, v3 22 juli 2025, v4 9 sep 2025, v5 17 okt 2025, v6 22 dec 2025, v7 23 okt 2026 (senaste, "50 pages; NeurIPS 2026"). Uppföljande blogginlägg 21 aug 2025.
- **URL:** https://arxiv.org/abs/2507.07935 ; blogg: https://www.microsoft.com/en-us/research/blog/applicability-vs-job-displacement-further-notes-on-our-recent-research-on-ai-and-occupations/
- **Vad den mäter och metod:** Studien klassar 200 000 anonymiserade Bing Copilot-samtal (jan till sep 2024) till O*NET:s arbetsaktiviteter, uppdelat på vad användaren vill göra och vad AI:n gör. Täckning, slutförandegrad och omfång vägs ihop till ett "AI applicability score" per yrke.
- **Begränsningar:** Data från 2024, en enda tjänst (Bing Copilot), bara chattbot. Pappret skriver: "our data on AI usage are from 2024; models have improved dramatically since then." (v7, s. 10). Måttet säger inget om sysselsättning eller lön.
- **Nyckelfynd:**
  - Högst poäng: tolkar och översättare 0,492, historiker 0,462, författare 0,454, säljare av tjänster 0,449, kundtjänst 0,408. "Interpreters and Translators 0.980 0.883 0.568 0.492" (v7, s. 40 i PDF, Table L.4; även Figure 3, s. 7)
  - Lägst poäng: bland annat muddringsoperatörer, brovakter, reningsverksoperatörer och pålkranförare med 0,000, städare 0,008, takläggare 0,009. "Dredge Operators 0.000 0.986 0.223 0.000" (v7, s. 41, Table L.5)
  - Yrkesgrupper i topp är data och matematik samt försäljning (0,29 respektive 0,26 i Table L.3); lägst är fysiska yrken. "The groups with the lowest scores include occupations that require physically working with people, operating machinery, and other manual labor." (v7, avsnitt 5.2, s. 7)
  - Svagt samband med lön. "we find only a weak relationship between AI applicability score and wage (employment-weighted r = 0.13" (v7, avsnitt 5.2, s. 9)
  - Pappret varnar uttryckligen för att läsa tillämpbarhet som jobbförlust. "It is tempting to conclude that occupations that have high AI action applicability score will be automated and thus experience job or wage loss, and that occupations with high user goal applicability score will be augmented and raise wages. This would be a mistake, as downstream consequences of new technologies are very hard to predict and can be counterintuitive" (v7, avsnitt 6 Discussion, s. 10). Motsvarande i v1: "This would be a mistake, as our data do not include the downstream business impacts of new technology" (v1, s. 19).
  - Effekter beror på affärsbeslut. "AI's effects on employment and wages will depend on hard-to-predict business decisions as well as the emergence of new types of work." (v7, s. 10)
  - Amerikanska BLS använder nu poängen. "Since our initial paper release, the BLS has begun using AI applicability scores as part of their AI exposure categories" (v7, fotnot 3, s. 9)
  - Bloggen (21 aug 2025) förtydligar: "Our data do not indicate, nor did we suggest, that certain jobs will be replaced by AI." samt "A job is far more than the collection of tasks that make it up." (blogginlägget, se Ej verifierat om läsmetod)
- **Ej verifierat:** Microsofts bloggsida blockerade direkt nedladdning ("We are currently experiencing high demand"). Bloggcitaten är hämtade via ett webbhämtningsverktyg som återgav meningarna ordagrant men sidan kunde inte läsas i sin helhet; kontrollera citaten manuellt mot sidan före publicering. Uttalanden av Tomlinson i The Register och Fortune lästes inte. Sökmotorsnuttar med gruppsiffror (försäljning 0,32, IT 0,30, vård 0,05) stämmer inte med v7 och kommer sannolikt från en äldre version; använd inte. Rankningen i v1 skiljer sig något från v7 (t.ex. flygvärdar högt i v1, plats 12 i v7).

### OpenAI: GPTs are GPTs
- **Fullständig titel:** arXiv: "GPTs are GPTs: An Early Look at the Labor Market Impact Potential of Large Language Models". Science: "GPTs are GPTs: Labor market impact potential of LLMs", Science 384(6702), s. 1306 till 1308, DOI 10.1126/science.adj0998.
- **Utgivare:** OpenAI (arbetspapper), publicerad i Science (AAAS). **Egen part: AI-bolag om AI** (två av fyra författare på OpenAI; Science-artikeln anger OpenAI, Centre for the Governance of AI och Wharton).
- **Författare:** Tyna Eloundou, Sam Manning, Pamela Mishkin, Daniel Rock.
- **Datum/version:** arXiv 2303.10130 v1 17 mars 2023, senaste v5 21 aug 2023. Science tryckt 21 juni 2024 (enligt Crossref; online 20 juni 2024).
- **URL:** https://arxiv.org/abs/2303.10130 ; https://doi.org/10.1126/science.adj0998
- **Vad den mäter och metod:** Studien bedömer hur exponerade O*NET-uppgifter är för LLM, det vill säga om tiden kan minska minst 50 % med bibehållen kvalitet. Bedömningen görs av mänskliga annotatörer och GPT-4 och aggregeras till yrken och sysselsättning i USA.
- **Begränsningar:** Exponering skiljer inte på förstärkning och ersättning, och säger inget om tidpunkt. Bara USA; bilder (vision) ingick inte. Science-versionen lästes inte, bara arXiv v5.
- **Nyckelfynd:**
  - Cirka 80 % av amerikanska arbetstagare har minst 10 % av uppgifterna exponerade; cirka 19 % har minst hälften. "around 80% of the U.S. workforce could have at least 10% of their work tasks affected by the introduction of LLMs, while approximately 19% of workers may see at least 50% of their tasks impacted." (abstract, s. 1)
  - Exponering skiljer inte på förstärkning och ersättning. "We define exposure as a proxy for potential economic impact without distinguishing between labor-augmenting or labor-displacing effects." (avsnitt 1, s. 2)
  - Teknisk möjlighet är inte samma sak som utfall. "technical feasibility does not guarantee labor productivity or automation outcomes." (s. 3)
  - Med bara själva språkmodellen: cirka 15 % av uppgifterna kan göras betydligt snabbare; med programvara ovanpå 47 till 56 %. "this share increases to between 47 and 56% of all tasks." (abstract, s. 1)
  - Enligt mänsklig bedömning har bara 3 % över hälften av uppgifterna exponerade utan extra programvara. "Human assessments suggest that only 3% of U.S. workers have over half of their tasks exposed to LLMs when considering existing language and code capabilities without additional software or modalities." (s. 3)
  - Mest exponerade enligt människor (mått α): tolkar och översättare 76,5 %, undersökningsledare 75,0 %, poeter och textförfattare 68,8 %. "Interpreters and Translators 76.5" (Table 4, s. 16)
  - Inga prognoser om tidpunkt. "We do not make predictions about the development or adoption timeline of such LLMs." (abstract, s. 1)
- **Ej verifierat:** Science-artikelns text (betalvägg). Titel, volym, sidor och datum är kontrollerade mot Crossref, inte mot science.org.

### OpenAI: GDPval
- **Fullständig titel:** Blogg: "Measuring the performance of our models on real-world tasks" (GDPval). Artikel: "GDPval: Evaluating AI Model Performance on Real-World Economically Valuable Tasks".
- **Utgivare:** OpenAI. **Egen part: AI-bolag om AI** (OpenAI testar sina egna och konkurrenters modeller)
- **Författare:** Tejal Patwardhan, Rachel Dias, Elizabeth Proehl, Grace Kim, Michele Wang, Olivia Watkins, Simón Posada Fishman, Marwan Aljubeh, Phoebe Thacker, Laurance Fauconnet, Natalie S. Kim, Patrick Chao, Samuel Miserendino, Gildas Chabot, David Li, Michael Sharman, Alexandra Barr, Amelia Glaese, Jerry Tworek.
- **Datum/version:** Blogg 25 sep 2025. arXiv 2510.04374 v1 5 okt 2025 (enda versionen).
- **URL:** https://openai.com/index/gdpval/ ; https://arxiv.org/abs/2510.04374
- **Vad den mäter och metod:** Ett test med 1 320 uppgifter (220 i den öppna guldmängden) från 44 kunskapsyrken i de nio branscher som bidrar mest till USA:s BNP, skrivna av yrkesverksamma med i snitt 14 års erfarenhet. Yrkesexperter jämför blint AI:ns leveranser med människans och anger om AI:n är bättre, lika bra eller sämre.
- **Begränsningar:** Engångsuppgifter utan dialog eller omarbetning, bara datorbaserat kunskapsarbete, inga fysiska uppgifter, 30 uppgifter per yrke. Tids- och kostnadsvinsten räknar inte in granskning och omarbete.
- **Nyckelfynd:**
  - Bästa modellen (Claude Opus 4.1) bedömdes lika bra eller bättre än experten i 47,6 % av uppgifterna. "47.6% of deliverables by Claude Opus 4.1 were graded as better than (wins) or as good as (ties) the human deliverable." (artikel, avsnitt 3.1, s. 6)
  - GPT-5 hade 39,0 % vinster eller oavgjort; GPT-4o 12,5 %. "gpt-5 39.0%" (artikel, Table 2, s. 13)
  - Cirka 100 gånger snabbare och billigare i ren körning, men inte i verklig drift. "these figures reflect pure model inference time and API billing rates, and therefore do not capture the human oversight, iteration, and integration steps required in real workplace settings" (blogg, avsnitt om resultat)
  - Med granskning och omarbete krymper vinsten till cirka 1,1 till 1,4 gånger för GPT-5. "When incorporating time to review and redo work, the payoff from using a model shrinks." (artikel, s. 13, Table 2)
  - OpenAI om jobben: "most jobs are more than just a collection of tasks that can be written down." (blogg, "The future of work and AI")
  - Begränsning enligt OpenAI: "Manual labor and physical tasks are not included in the current version." (artikel, avsnitt 5 Limitations, s. 9)
- **Ej verifierat:** Bloggen är internt motsägelsefull: "Performance has more than doubled from GPT‑4o ... to GPT‑5" och bildtexten "performance on GDPval tasks more than tripled in a year"; använd siffrorna i Table 2 i stället. Senare GDPval-resultat (t.ex. GPT-5.4 83,0 %, GPT-5.5 84,9 %, "GDPval v2") förekommer bara i sökmotorsnuttar från OpenAI:s modellanseringar och lästes inte i original.

### OpenAI: AI Jobs Transition Framework för EU
- **Fullständig titel:** The AI Jobs Transition Framework for the EU. Webbsida: "Mapping Europe's AI Workforce Opportunity".
- **Utgivare:** OpenAI Economic Research (publicerad under Global Affairs). **Egen part: AI-bolag om AI**
- **Författare:** Alex Martin Richmond.
- **Datum/version:** Juni 2026; webbsidan daterad 29 juni 2026. Bygger på det amerikanska ramverket från april 2026.
- **URL:** https://openai.com/index/mapping-ai-jobs-transition-eu/ ; https://cdn.openai.com/pdf/the-ai-jobs-transition-framework-for-the-eu.pdf
- **Vad den mäter och metod:** Rapporten delar in 2 609 ESCO-yrken i fyra grupper (kan växa med AI, högre automatiseringspotential, kommer att omorganiseras, mindre omedelbar förändring) utifrån teknisk exponering, behov av människa och efterfrågans priskänslighet. Andelarna vägs med modellerad Eurostat-sysselsättning för 2025 per medlemsland.
- **Begränsningar:** Sysselsättning per ESCO-yrke är modellerad inom ISCO-2-grupper, så landsskillnader speglar bara yrkessammansättning. Rapporten skriver att kategorierna inte är prognoser och inte mäter beredskap.
- **Nyckelfynd:**
  - EU totalt: 12 % kan växa med AI, 14 % högre automatiseringspotential, 27 % omorganiseras, 47 % mindre omedelbar förändring. "our EU analysis suggests that 12% of employment is in jobs that may grow with AI, 14% of employment is in jobs with higher automation potential, 27% is in jobs likely to reorganize, and 47% is in jobs with less immediate change." (Key takeaways 01, s. 3)
  - EU:s automatiseringsandel lägre än USA:s 18 %. "slightly lower than the 18% automation potential share we identified in the U.S." (Introduction, s. 4)
  - Sverige: 41 % mindre omedelbar förändring, 33 % omorganiseras, 16 % kan växa med AI, 10 % högre automatiseringspotential. "Sweden 41% 33% 16% 10%" (Table 2, s. 13 i PDF, tryckt s. 12; raden läst med pdftotext -raw)
  - Sverige bland länderna med störst andel som kan växa med AI. "Luxembourg, Sweden, and the Netherlands have the largest shares in occupations that may grow with AI" (Key takeaways 02, s. 3)
  - Inte prognoser. "These estimates should be read as a map of transition pressures, not as predictions of employment decline." (Introduction, s. 4)
  - Landsskillnader speglar yrkesstruktur. "These differences reflect different occupational structures, not national readiness" (Key takeaways 02, s. 3)
- **Ej verifierat:** Det finns ingen separat OpenAI-rapport om Sverige (sökning på openai.com 2026-12-10). Den amerikanska grundrapporten (april 2026) lästes inte. Sveriges siffror är avlästa ur en tabell vars layout bröts i textutdraget; raden återskapades med -raw och bör kontrolleras visuellt i PDF:en.


## 5. Trender och prognoser


Granskat 2026-12-10. Alla citat är kontrollerade mot originaltexten (PDF eller originalsidans HTML). Sidnummer avser tryckt sidnummer i rapporten om inget annat anges.

### METR: tidshorisont för AI-agenter (originalstudien)
- **Fullständig titel:** Measuring AI Ability to Complete Long Software Tasks (titeln i version 4; arXiv-numret 2503.14499 är detsamma som för mars 2025-versionen som hette "Measuring AI Ability to Complete Long Tasks")
- **Utgivare:** METR (Model Evaluation & Threat Research), förtryck på arXiv, "Preprint. Under review."
- **Författare:** Thomas Kwa, Ben West, Joel Becker, Amy Deng, Katharyn Garcia, Max Hasin, Sami Jawhar, Megan Kinniment, Nate Rush, Sydney Von Arx, Ryan Bloom, Thomas Broadley, Haoxing Du, Brian Goodrich, Nikola Jurkovic, Luke Harold Miles, Seraphina Nix, Tao Lin, Chris Painter, Neev Parikh, David Rein, Lucas Jun Koba Sato, Hjalmar Wijk, Daniel M. Ziegler, Elizabeth Barnes, Lawrence Chan
- **Datum/version:** först mars 2025; granskad version är arXiv:2503.14499v4, 10 juli 2026
- **URL:** https://arxiv.org/abs/2503.14499
- **Vad den mäter och metod:** Studien mäter hur långa uppgifter (räknat i den tid en mänsklig yrkesperson behöver) som AI-agenter klarar med 50 procents sannolikhet, den så kallade 50-procentiga tidshorisonten. Människor med relevant kompetens tidsattes på 170 uppgifter (HCAST, RE-Bench och SWAA), AI-agenter fick göra samma uppgifter och en logistisk modell anpassades per modell mot modellens lanseringsdatum.
- **Begränsningar:** Uppgifterna är programmering och AI-forskning, inte arbete i allmänhet. Författarna skriver själva att verkliga uppgifter sällan har automatisk bedömning och att resultaten kanske inte generaliseras. Prestationen är tydligt lägre på "messier" uppgifter. 50 procents säkerhet är långt ifrån den tillförlitlighet som krävs i de flesta jobb; 80-procentshorisonten är ungefär fem gånger kortare.
- **Nyckelfynd:**
  - Tidshorisonten har fördubblats ungefär var sjunde månad sedan 2019, med tecken på acceleration sedan 2024. "frontier AI time horizon has doubled approximately every seven months since 2019, though the trend may have accelerated since 2024." (Abstract, s. 1)
  - Modeller som o3 klarade uppgifter på omkring 110 minuter med 50 procents sannolikhet. "current frontier AI models such as o3 have a 50% time horizon of around 110 minutes." (Abstract, s. 1)
  - 80-procentshorisonten följer samma trend men är cirka fem gånger kortare. "(Figure 17) and find a similar trend, though horizons are roughly 5x shorter." (avsnitt 1, s. 2 till 3)
  - Med 2024 års modeller var fördubblingstiden 143 dagar; på SWE-bench Verified omkring 70 dagar. "the doubling time predicted by HCAST + SWAA + RE-bench using 2024 models is 143 days, the doubling time on SWE-bench Verified results is shorter—around 70 days." (avsnitt 4.1)
  - Författarnas egen reservation om extern giltighet. "Such differences cast doubt on whether the rapid performance improvements seen on this task suite (and other benchmarks) will generalize." (avsnitt 5, "Task distribution limitations")
  - Extrapolering: inom fem år kan många mjukvaruuppgifter som tar en månad automatiseras, om resultaten generaliseras. "If these results generalize to real-world software tasks, extrapolation of this trend predicts that within 5 years, AI systems will be capable of automating many software tasks that currently take humans a month." (Abstract, s. 1)
- **Ej verifierat:** Exakta sidnummer för avsnitt 4.1 och 5 i v4 (pdftotext gav inga tydliga sidbrytningar där). Ordalydelsen i v1 från mars 2025 är inte jämförd rad för rad med v4.

### METR: uppdateringarna 2026 (Time Horizon 1.1, TH2 och kvartalsrapporten)
- **Fullständig titel:** (a) "Task-Completion Time Horizons of Frontier AI Models" (löpande datasida). (b) "AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure" (blogg/rapport)
- **Utgivare:** METR
- **Författare:** (a) ej angivet. (b) Megan Kinniment, Manish Shetty, Brian Goodrich, Matt Putz, Spruce Bondera, Rowan Huang, Nikola Jurkovic, Jonathan Gabor, Oscar Sykes, Rif A. Saurous, Beth Barnes (författarlistan från WebFetch, inte kontrollerad i rå HTML)
- **Datum/version:** (a) uppgiftssvit Time Horizon 1.1 (METR-Horizon-v1.1); sidan anges enligt WebFetch "LAST UPDATED September 8, 2026" och "no longer actively updated". (b) 20 november 2026
- **URL:** (a) https://metr.org/time-horizons/ (b) https://metr.org/blog/2026-11-20-q4-2026-capability-update/
- **Vad den mäter och metod:** Samma tidshorisontmått som originalstudien, med en större uppgiftssvit (TH1.1) och från hösten 2026 en ny, svårare svit (TH2) med uppgifter upp till 200 timmar. Rapporten (b) samlar METR:s utvärderingar av publika modeller fram till Opus 5.5 och GPT-6 Astra och skattar en gemensam trend för TH1.1 och TH2.
- **Begränsningar:** METR skriver själva att datan är brusig, att tidsskattningarna för de längsta uppgifterna är "quite speculative" och att mätningar över 16 timmar var opålitliga med TH1.1. METR varnar för att deras containeriserade test kan överskatta verklig förmåga, eftersom liknande miljöer används vid träning. Konfidensintervallen för de bästa modellerna är mycket breda. METR samarbetar med AI-bolag (rapporten hänvisar till en egen bedömning hos Anthropic, oktober 2026).
- **Nyckelfynd:**
  - När måttet lanserades i mars 2025 låg bästa modellen på cirka en timme; inom ett år var TH1.1 mättad. "When time horizon was first released in March 2025, the best models had a measured time horizon of around 1 hour (Sonnet 3.7). Within a year, models had saturated the TH1.1 suite, which includes tasks up to 30 hours." (b, inledningen)
  - Fördubblingstid över TH1.1 och TH2: 3,61 månader (95 procents KI 2,08 till 4,94), cirka 110 dagar; tidigare TH1.1-trend 105 dagar. "time horizons are doubling roughly every 3.61 months (95% CI 2.08-4.94), or 110 days, see Figure 10 . This is similar to the previous TH1.1 doubling trend of 105 days." (b, avsnitt 3.C.1)
  - Naiv extrapolering ger 200 timmar i juli 2027. "naive extrapolation would imply that models reach a 50% time horizon equal to the longest score threshold on our task set (200 hours) in July 2027." (b, avsnitt 3.C.1)
  - Senaste modellerna, sammanslagen svit TH1.1 och TH2: GPT-6 Astra 40 timmar (13 till 2 645), Opus 5.5 39 timmar (12 till 1 253); med alternativa tidsskattningar 29 till 32 timmar. "GPT-6 Astra 40 h (13–2645) 29 h (14–946) 32 h (13–120) Opus 5.5 39 h (12–1253) 30 h (13–450) 29 h (12–111)" (b, tabell i bilaga om robusthet)
  - På den verifierbara delen av TH2 når publika toppmodeller upp till 27 timmar. "Current public frontier models have an estimated time horizon of up to 27 hours on the verifiable subset of our TH2 tasks." (b)
  - I datafilen för TH1.1 (a) har Claude Opus 4.6 (släppt 2026-02-05) en 50-procentshorisont på 718,8 minuter, cirka 12 timmar, och Claude Mythos Preview (early, 2026-04-07) 1 044,8 minuter, cirka 17,4 timmar (KI 508,9 till 3 304,3 minuter), alltså över gränsen där METR anger mätningen som opålitlig. "claude_mythos_preview_early_inspect":{"benchmark_name":"METR-Horizon-v1.1", ... "p50_horizon_length":{"ci_high":3304.261235,"ci_low":508.876789,"estimate":1044.780145} och "Measurements above 16 hrs are unreliable" (a, inbäddad data och diagramtext)
  - METR:s varning om överskattning. "We are increasingly concerned that our easy-to-run, containerized evals could overestimate real-world capabilities, due to similar RL environments becoming common in training." (b)
- **Ej verifierat:** Texterna "LAST UPDATED September 8, 2026" och "no longer actively updated" på datasidan (a) syns bara via WebFetch, inte i den nedladdade HTML-koden (troligen klientrenderat). Författarlistan för (b). Exakt avsnitts- eller bilagenummer för tabellen med 40 respektive 39 timmar. Uppgiften att GPT-5 har "around 2 hours and 17 minutes" (bara via WebFetch).

### Epoch AI: Trends in AI
- **Fullständig titel:** Trends in AI (datapanel)
- **Utgivare:** Epoch AI
- **Författare:** ej angivet på sidan
- **Datum/version:** "Updated Nov. 5, 2026"
- **URL:** https://epoch.ai/trends
- **Vad den mäter och metod:** Panelen sammanfattar Epochs databaser över träningsberäkning, kostnader, hårdvara och modellförmåga i form av årliga tillväxttakter med 90 procents konfidensintervall. Förmåga mäts med Epoch Capabilities Index (ECI), ett sammanvägt index över många benchmarks.
- **Begränsningar:** Måtten gäller insatser (beräkningskraft, kostnad) och benchmarkresultat, inte effekter på arbete eller sysselsättning. ECI är ett eget index vars poäng inte direkt motsvarar uppgifter i arbetslivet. Trender är skattade på frontmodeller och säger inget om spridning i företag.
- **Nyckelfynd:**
  - Träningsberäkningen för frontmodeller växer femfaldigt per år sedan 2020, en fördubbling var 5,2 månad. "Training compute for frontier language models has been growing at 5× per year since 2020. Training compute for frontier language models has been doubling every 5.2 months since 2020." (avsnittet Training compute)
  - Kostnaden för att träna frontmodeller ökar 3,5 gånger per år. "The cost to train frontier language models has increased by 3.5×/year since 2020." (Training cost)
  - Förmågeindexet ECI har stigit 14 poäng per år sedan resonerande modeller kom (90 procents KI +12 till +17). "The ECI frontier has advanced by 14 points per year since the introduction of reasoning models." (Model capabilities)
  - AI-chips prestanda per dollar ökar 49 procent per år sedan 2023. "AI chip performance per dollar has grown by 49% per year since 2023." (Hardware)
  - Samlad beräkningskraft i sålda AI-chips per kvartal växer 2,5 gånger per år. "The aggregate computing power of AI chips sold each quarter is growing at a rate of 2.5×/year." (New compute growth)
- **Ej verifierat:** Konfidensintervallet för träningsberäkning (4 till 6 gånger) och siffrorna för minnesbandbredd och energieffektivitet sågs bara via WebFetch. Ingen andra Epoch-sida öppnad.

### Stanford HAI AI Index 2026, kapitel 4: Economy
- **Fullständig titel:** Artificial Intelligence Index Report 2026, Chapter 4: Economy
- **Utgivare:** Stanford Institute for Human-Centered Artificial Intelligence (HAI)
- **Författare:** AI Index (styrgrupp och redaktion ej kontrollerade)
- **Datum/version:** 2026 års upplaga (2026 finns; utgivningsdatum ej kontrollerat i originalet)
- **URL:** https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf
- **Vad den mäter och metod:** Kapitlet sammanställer data om investeringar, företagens AI-användning, arbetsmarknad, produktivitet och robotar från externa källor (bland andra Quid, McKinsey, Lightcast, LinkedIn och forskningsstudier). Det är en sekundärsammanställning, inte egen primärforskning.
- **Begränsningar:** Mycket bygger på amerikanska data och på enkäter från konsultbolag (bland andra McKinseys). Sammanfattningen och brödtexten är inte helt samstämmiga: höjdpunkt 7 säger att sysselsättningen för unga mjukvaruutvecklare fallit nästan 20 procent "from 2024", brödtexten säger "from its 2022 peak". Produktivitetssiffrorna kommer från enskilda studier.
- **Nyckelfynd:**
  - Total AI-investering från företag 2025: 581,69 miljarder dollar, en ökning med 129,9 procent; privat investering 344,66 miljarder dollar, plus 127,5 procent. "In 2025, total investment reached $581.69 billion, marking a 129.9% increase from the previous year. Private investments represented the largest share of activity with $344.66 billion, up 127.5% from 2024." (s. 178)
  - 88 procent av tillfrågade organisationer använder AI, 70 procent generativ AI i minst en funktion, AI-agenter fortfarande ensiffrigt. "Organizational AI adoption continued to rise in 2025, up to 88% of surveyed organizations, though AI agent use remains early. Generative AI is now used in at least one business function at 70% of organizations" (höjdpunkt 5, s. 173)
  - Arbetsmarknadseffekterna syns ojämnt, främst bland de yngsta. "Employment for software developers ages 22 to 25 has fallen nearly 20% from 2024." (höjdpunkt 7, s. 173) Jämför brödtexten: "By September 2025, employment for software developers ages 22–25 had fallen close to 20% from its 2022 peak." (s. 221)
  - En tredjedel av organisationerna väntar sig att AI minskar personalstyrkan, men storskaliga förluster syns inte i sysselsättningsdata. "One-third of organizations expect AI to reduce their workforce in the coming year, even though large-scale job losses have not yet shown up in overall employment data. Almost half of organizations surveyed expected little to no change." (höjdpunkt 8, s. 173)
  - Produktivitetsvinster: 14 till 15 procent i kundtjänst, 26 procent i mjukvaruutveckling, 50 procent i marknadsföring. "Studies report gains of 14% to 15% in customer support, 26% in software development, and 50% in marketing output." (höjdpunkt 9, s. 174)
  - Generativ AI nådde 53 procents användning på tre år; USA hamnar på plats 24 med 28,3 procent. "Generative AI reached 53% adoption in three years, faster than the personal computer or the internet." och "the United States ranks 24th at 28.3%." (höjdpunkt 6, s. 173)
  - Europeiska företag: AI-användning höjde arbetsproduktiviteten med 4 procent. "A study of 12,000 European firms found that AI adoption boosted labor productivity by 4%, with training strengthening the outcome (Aldasoro et al., 2026)." (s. 220)
- **Ej verifierat:** Exakt utgivningsdatum och redaktörer. Övriga kapitel i rapporten (endast kapitel 4 läst). Sidnumren är räknade från PDF:ens tryckta sidnumrering (s. 171 till 174 kontrollerade, övriga härledda med samma förskjutning).

### WEF Future of Jobs Report 2025
- **Fullständig titel:** The Future of Jobs Report 2025
- **Utgivare:** World Economic Forum. **Intresseorganisation/konsultbolag med kommersiellt intresse** (medlemsorganisation för storföretag; bygger på arbetsgivarnas egna förväntningar)
- **Författare:** World Economic Forum (Centre for the New Economy and Society); enskilda namn ej kontrollerade
- **Datum/version:** januari 2025. **Nyare utgåva finns:** Future of Jobs Report 2027, december 2026 (se nästa post)
- **URL:** https://www3.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf
- **Vad den mäter och metod:** Rapporten bygger på en enkät till över 1 000 arbetsgivare med mer än 14 miljoner anställda i 22 branschkluster och 55 ekonomier om förväntningar för 2025 till 2030. Jobbsiffrorna är extrapoleringar av arbetsgivarnas förväntningar mot ILO:s sysselsättningsdata.
- **Begränsningar:** Det är förväntningar hos stora företag, inte observerade förändringar. Extrapoleringen avser 1,2 miljarder formella jobb, inte all sysselsättning. Siffrorna gäller alla makrotrender sammantaget, inte bara AI.
- **Nyckelfynd:**
  - 170 miljoner nya jobb (14 procent), 92 miljoner undanträngda (8 procent), netto 78 miljoner (7 procent) till 2030; omsättningen är 22 procent av dagens jobb. "This is expected to entail the creation of new jobs equivalent to 14% of today's total employment, amounting to 170 million jobs. However, this growth is expected to be offset by the displacement of the equivalent of 8% (or 92 million) of current jobs, resulting in net growth of 7% of total employment, or 78 million jobs." (Key findings, s. 5)
  - Basen är 1,2 miljarder formella jobb. "In the next five years, 170 million jobs are projected to be created and 92 million jobs to be displaced, constituting a structural labour market churn of 22% of the 1.2 billion formal jobs in the dataset being studied." (Figur 2.1, s. 18)
  - 39 procent av befintliga färdigheter väntas förändras eller bli inaktuella. "On average, workers can expect that two-fifths (39%) of their existing skill sets will be transformed or become outdated over the 2025-2030 period." (s. 6) Talet har sjunkit: "from 44% in 2023 and a high point of 57% in 2020" (s. 6)
  - 40 procent av arbetsgivarna räknar med att minska personalen där AI kan automatisera uppgifter. "Finally, half of employers plan to reorient their business in response to AI, two-thirds plan to hire talent with specific AI skills, while 40% anticipate reducing their workforce where AI can automate tasks." (s. 6)
  - Snabbast växande i procent: teknikroller. "Technology-related roles are the fastestgrowing jobs in percentage terms, including Big Data Specialists, Fintech Engineers, AI and Machine Learning Specialists and Software and Application Developers." (s. 6; listan i figur 2.2, s. 19)
  - Snabbast minskande: kontorsroller. "Clerical and Secretarial Workers – including Cashiers and Ticket Clerks, and Administrative Assistants and Executive Secretaries – are expected to see the largest decline in absolute numbers. Similarly, businesses expect the fastest-declining roles to include Postal Service Clerks, Bank Tellers and Data Entry Clerks." (s. 6) I figur 2.2 (s. 19) finns även Graphic Designers, Legal Secretaries och Telemarketers bland de snabbast minskande.
  - Av 100 arbetstagare behöver 59 utbildning till 2030; 11 väntas inte få den. "if the world's workforce was made up of 100 people, 59 would need training by 2030." (s. 6)
- **Ej verifierat:** Enskilda författarnamn. Procentvärdena per yrke i figur 2.2 (bara staplar, inga tal i textlagret).

### WEF Future of Jobs Report 2027 (ny utgåva)
- **Fullständig titel:** Future of Jobs Report 2027 (Insight Report)
- **Utgivare:** World Economic Forum. **Intresseorganisation/konsultbolag med kommersiellt intresse**
- **Författare:** förord av Sriram Gutta och Till Leopold; projektgrupp Marta Golin, Ximena Játiva, Ricky Li
- **Datum/version:** "INSIGHT REPORT DECEMBER 2026", sjätte upplagan; enkät fältad maj till september 2026
- **URL:** https://www3.weforum.org/docs/WEF_Future_of_Jobs_Report_2027.pdf
- **Vad den mäter och metod:** Enkät till mer än 1 500 arbetsgivare med över 24 miljoner anställda i 28 branscher och 55 ekonomier om förväntningar för 2027 till 2032. Samma metod som 2025, kompletterad med data från bland andra LinkedIn, Indeed, Coursera och NVIDIA.
- **Begränsningar:** Samma som 2025: förväntningar, inte utfall. Datapartner är delvis kommersiella aktörer med eget intresse i AI och kompetens (NVIDIA, Coursera). Perioden är förskjuten till 2032, så talen går inte att jämföra rakt av med 2025 års upplaga.
- **Nyckelfynd:**
  - 217 miljoner nya jobb, 128 miljoner undanträngda, netto 89 miljoner (6 procent) till 2032. "By 2032, employers expect about 217 million jobs to be created and 128 million to be displaced as a result of the five macrotrends, resulting in net growth of 89 million jobs (6% of today's total employment) by 2032." (Key findings, s. 6)
  - AI är största drivkraften för både nya och försvinnande jobb, med en liten nettoeffekt på +0,4 miljoner. "AI is also expected to be the single largest driver of both job creation and job displacement, resulting in a comparatively small, net positive change in the absolute number of jobs (+0.4 million) over the next five years" (s. 6)
  - 40 procent av kärnkompetenserna väntas förändras, i stort sett oförändrat mot 2025 (39 procent). "On average, employers expect 40% of workers' core skills to change within five years, which is broadly stable compared with results from the 2025 survey (39%)." (s. 7)
  - Även digitalt och kreativt arbete minskar. "Web developers, software testers and telemarketers also feature among the fastest-declining roles." (s. 6)
  - Personalminskning är inte huvudstrategin: 22 procent bromsar rekrytering, 18 procent minskar genom naturlig avgång, 17 procent genom uppsägningar. "Only approximately one in five employers foresee use of workforce contraction strategies over the next five years, including slower or reduced hiring for specific roles or functions (22%), and headcount reduction through attrition (18%) or downsizing (17%)." (s. 82)
  - Av 100 arbetstagare behöver 64 utbildning till 2032, 14 väntas inte få den. "If the world's workforce was made up of 100 people, 64 would need training by 2032 (compared with 59 in 2025)." (s. 7)
  - Sverigeprofil: 40 procent av kärnkompetenserna väntas förändras; generativ och agentisk AI rankas först av 58 procent. "Employers surveyed for Sweden anticipate that 40% of today's core skills will change by 2032, in line with 40% globally. Generative and agentic AI ranks first among the trends expected to impact growth, selected by 58%" (ekonomiprofil Sweden, s. 211)
- **Ej verifierat:** Pressmeddelandet daterat 3 december 2026 (WebFetch fick 403; datumet sågs bara i sökresultat). Antalet svenska respondenter. Fortsättningen på punkten "workplace AI deployment across 79% of" (texten bröts i PDF-utdraget).

### IMF: Gen-AI and the Future of Work (SDN/2024/001) och Georgievas blogg
- **Fullständig titel:** (a) Gen-AI: Artificial Intelligence and the Future of Work, IMF Staff Discussion Note SDN/2024/001. (b) "AI Will Transform the Global Economy. Let's Make Sure It Benefits Humanity."
- **Utgivare:** Internationella valutafonden (IMF)
- **Författare:** (a) Mauro Cazzaniga, Florence Jaumotte, Longji Li, Giovanni Melina, Augustus J. Panton, Carlo Pizzinelli, Emma J. Rockall, Marina Mendes Tavares. (b) Kristalina Georgieva
- **Datum/version:** (a) 14 januari 2024, DOI 10.5089/9798400262548.006. (b) 14 januari 2024
- **URL:** (a) https://www.imf.org/en/Publications/Staff-Discussion-Notes/Issues/2024/01/14/Gen-AI-Artificial-Intelligence-and-the-Future-of-Work-542379 (b) https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity
- **Vad den mäter och metod:** Studien mäter hur stor andel av sysselsättningen som är exponerad för AI utifrån yrkenas arbetsuppgifter och kombinerar exponering med ett mått på komplementaritet (om AI troligen kompletterar eller ersätter). Analysen görs per land och landgrupp och för olika grupper av arbetstagare.
- **Begränsningar:** Exponering betyder inte jobbförlust; det är en teoretisk överlappning mellan uppgifter och AI-förmåga per 2023. En Staff Discussion Note uttrycker författarnas syn, inte IMF:s officiella hållning. Bloggen och noten formulerar halveringen olika: bloggen talar om att hälften kan gynnas, noten om att hälften kan påverkas negativt.
- **Nyckelfynd:**
  - Nästan 40 procent av sysselsättningen globalt är exponerad. "Almost 40 percent of global employment is exposed to AI." (a, Executive Summary) och "almost 40 percent of global employment is exposed to AI." (b)
  - I avancerade ekonomier är omkring 60 procent av jobben exponerade. "In advanced economies, about 60 percent of jobs are exposed to AI." (a, Executive Summary) Bloggen: "about 60 percent of jobs may be impacted by AI." (b)
  - Tillväxtekonomier 40 procent, låginkomstländer 26 procent. "Overall exposure is 40 percent in emerging market economies and 26 percent in low-income countries." (a, Executive Summary)
  - Ungefär hälften av de exponerade jobben i avancerade ekonomier kan påverkas negativt, resten kan gynnas. Noten: "about half may be negatively affected by AI" och "the rest could benefit from enhanced productivity through AI integration." (a, Executive Summary, "Complementarity versus substitution") Bloggen: "Roughly half the exposed jobs may benefit from AI integration, enhancing productivity." och "For the other half, AI applications may execute key tasks currently performed by humans, which could lower labor demand, leading to lower wages and reduced hiring." (b)
- **Ej verifierat:** IMF:s PDF gick inte att ladda ned (Access Denied). Citaten från noten är hämtade ur IMF:s egen textversion (sdnea2024001.pdf.md på imf.org) via WebFetch, i fragment om högst 125 tecken, och är inte kontrollerade i den nedladdade PDF:en. Sidnummer saknas (Executive Summary anges som s. 2 i textversionen). Bloggcitaten är också hämtade via WebFetch eftersom imf.org blockerade direkt nedladdning.

### McKinsey Global Institute: Agents, robots, and us
- **Fullständig titel:** Agents, robots, and us: Skill partnerships in the age of AI
- **Utgivare:** McKinsey Global Institute. **Intresseorganisation/konsultbolag med kommersiellt intresse** (McKinsey säljer AI- och omställningsrådgivning; MGI anger att arbetet finansieras av McKinseys partner)
- **Författare:** Lareina Yee, Anu Madgavkar, Sven Smit, Alexis Krivkovich, Michael Chui, Maria Jesus Ramirez, Diego Castresana
- **Datum/version:** november 2025
- **URL:** https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai (PDF läst via Internet Archive, ögonblicksbild 16 juni 2026, eftersom mckinsey.com inte svarade)
- **Vad den mäter och metod:** Rapporten skattar den tekniska automationspotentialen i amerikanska arbetstimmar genom att jämföra befintlig teknik, även sådan som bara visats i labb, med den mänskliga färdighetsnivå varje arbetsuppgift kräver. Ett nytt Skill Change Index väger hur automation påverkar varje färdighet, och ekonomiskt värde skattas i ett mittscenario för införande till 2030.
- **Begränsningar:** Gäller USA. Talen är teoretisk potential och författarna betonar själva att det inte är en prognos om jobbförluster. Inkluderar teknik som bara demonstrerats i labb. Värdet på 2,9 biljoner dollar förutsätter att organisationer gör om hela arbetsflöden. Kommersiellt intresse.
- **Nyckelfynd:**
  - Dagens teknik kan i teorin automatisera omkring 57 procent av arbetstimmarna i USA. "We estimate that today's technology could, in theory, automate about 57 percent of current US work hours (Exhibit 1)." (kapitel 1, s. 7)
  - Det är uttryckligen ingen prognos om jobbförluster. "This estimate reflects the technical potential for change in what people do, not a forecast of job losses." (Introduction, s. 4)
  - Agenter kan utföra uppgifter som motsvarar 44 procent av arbetstimmarna, robotar 13 procent. "At current levels of capability, agents could perform tasks that occupy 44 percent of US work hours today, and robots 13 percent (Exhibit 2)." (s. 11)
  - Mer än 70 procent av dagens efterfrågade färdigheter används både i automatiserbart och icke automatiserbart arbete. "More than 70 percent of the skills sought by employers today are used in both automatable and non-automatable work." (At a glance, s. 3)
  - Efterfrågan på AI-vana har ökat nästan sjufaldigt på två år. "Demand for AI fluency jumped nearly sevenfold in the two years through mid-2025." (s. 25) (At a glance, s. 3, skriver "has grown sevenfold" utan "nearly".)
  - Omkring 2,9 biljoner dollar i årligt ekonomiskt värde i USA till 2030 i mittscenariot. "In our midpoint scenario of automation adoption by 2030, AI-powered agents and robots could generate about $2.9 trillion in US economic value per year." (Introduction, s. 4)
  - Införandet kan ta decennier. "Our assessment reflects today's capabilities, which will continue to evolve, and adoption may take decades." (Introduction, s. 4)
- **Ej verifierat:** Att PDF:en på mckinsey.com i dag är identisk med arkivkopian från juni 2026. Sidnumren för s. 11 och s. 25 är härledda (tryckt sida = PDF-sida minus 2, kontrollerat på s. 3, 4 och 7).

### Goldman Sachs: The Potentially Large Effects of AI on Economic Growth
- **Fullständig titel:** The Potentially Large Effects of Artificial Intelligence on Economic Growth (Briggs/Kodnani), Global Economics Analyst
- **Utgivare:** Goldman Sachs Global Investment Research. **Intresseorganisation/konsultbolag med kommersiellt intresse** (investmentbank; rapporten är investeringsanalys: "Investors should consider this report as only a single factor in making their investment decision.")
- **Författare:** Joseph Briggs, Devesh Kodnani (även Jan Hatzius och Giovanni Pierdomenico på försättssidan)
- **Datum/version:** 26 mars 2023 (daterad "26 March 2023 | 9:05PM EDT")
- **URL:** https://www.gspublishing.com/content/research/en/reports/2023/03/27/d64e052b-0f6e-45d7-967b-d7be35fabd16.pdf
- **Vad den mäter och metod:** Analysen använder O*NET:s arbetsuppgiftsdata för USA och ESCO för Europa för att skatta hur stor andel av arbetsuppgifterna i varje yrke generativ AI kan utföra, och extrapolerar sedan globalt med justering för branschsammansättning. Produktivitets- och BNP-effekter räknas fram ur dessa andelar och historiska paralleller till tidigare tekniksprång.
- **Begränsningar:** Från mars 2023, innan dagens agentmodeller. Bygger på antaganden om vad AI "kan" göra, och författarna tar själva inte in resultaten i sina basprognoser. "300 miljoner" är ett ekvivalenttal i heltidsjobb, inte personer som förlorar jobbet. Kommersiell investeringsanalys.
- **Nyckelfynd:**
  - Omkring två tredjedelar av nuvarande jobb i USA och Europa är exponerade för viss automation; generativ AI kan ersätta upp till en fjärdedel av nuvarande arbete. "Using data on occupational tasks in both the US and Europe, we find that roughly two-thirds of current jobs are exposed to some degree of AI automation, and that generative AI could substitute up to one-fourth of current work." (s. 1)
  - Globalt motsvarar det 300 miljoner heltidsjobb exponerade för automation. "Extrapolating our estimates globally suggests that generative AI could expose the equivalent of 300mn full-time jobs to automation." (s. 1)
  - 7 procent av sysselsättningen i USA ersätts, 63 procent kompletteras och 30 procent påverkas inte, i basfallet. "In our baseline, these assumptions would be consistent with 7% of current US employment being substituted by AI, 63% being complemented, and 30% being unaffected" (s. 9)
  - Globalt kan 18 procent av arbetet automatiseras. "18% of work globally could be automated by AI on an employment-weighted basis (Exhibit 6)." (s. 7)
  - Global BNP kan öka med 7 procent, nästan 7 biljoner dollar, över tio år. "we estimate that AI could eventually increase annual global GDP by 7%." (s. 1) och "widespread AI adoption could eventually drive a 7% or almost $7tn increase in annual global GDP over a 10-year period." (s. 15 till 16)
  - Produktivitetstillväxten i USA kan öka med knappt 1,5 procentenheter per år. "We estimate that generative AI could raise annual US labor productivity growth by just under 1½pp over a 10-year period following widespread adoption" (s. 1)
  - Författarna tar inte in resultaten i sina prognoser. "uncertainty around both of these factors is sufficiently high that we are not incorporating our findings into our baseline economic forecasts at this time" (s. 16)
- **Ej verifierat:** Inget av huvudtalen saknas; samtliga ovan är lästa i PDF:en. Om rapporten senare uppdaterats av Goldman Sachs har inte kontrollerats.


## 6. Kontraster

Punkter där svenska officiella källor och AI-nära källor faktiskt säger olika saker. Belägg från båda sidor, alla citat finns i respektive källpost ovan.

1. **Vilka yrken som berörs mest: tillverkning eller kontor.**
   - Svensk officiell: AF 2020 ger "Högre grad" till process- och maskinoperatörer och montörer, och "Lägre grad" till fördjupad högskolekompetens inom bland annat ekonomi och förvaltning: "Yrkesgrupper som förväntas automatiseras i högre grad är exempelvis maskin- och processoperatörer samt montörer." (AF 2020:5, s. 4)
   - AI-nära: ILO och Anthropic pekar mot kontors- och kunskapsarbete: "clerical occupations exhibit the highest levels of exposure" (ILO WP 140, s. 40) och "37.2% of queries sent to Claude were in this category, covering tasks like software modification, code debugging, and network troubleshooting." (Anthropic Economic Index, feb 2025). Skillnaden förklaras av att AF:s mått är från före generativ AI och mäter automatisering i bred mening.

2. **AI som ord saknas i AF:s femårsprognos.**
   - Svensk officiell: yrkesbarometern 2026-2 nämner aldrig AI; förklaringen är generisk: "På fem års sikt förväntas efterfrågan minska jämfört med idag, delvis till följd av teknisk utveckling och automatisering." (Excel, t.ex. kundtjänstpersonal). Mjukvaru- och systemutvecklare: "På fem års sikt förväntas efterfrågan vara oförändrad." (nationell nivå)
   - AI-nära: Anthropic mäter att kodning är den största användningen: "tasks associated with Computer and Mathematical occupations accounting for 35% of conversations on Claude.ai" (Economic Index, kap. 1), och Stanford AI Index 2026: "By September 2025, employment for software developers ages 22–25 had fallen close to 20% from its 2022 peak." (s. 221, amerikanska data).
   - Obs: att AF inte nämner AI är belagt; att AF därmed "missar" något är inte belagt och ska inte skrivas.

3. **Unga i exponerade yrken: stor effekt i USA, liten i Sverige.**
   - AI-nära (USA): Canaries: "employment of young workers (ages 22–25) in AI-exposed occupations now stands 19% below where it would be had it kept pace with that of their less-exposed peers" (rev. aug 2026, s. 1). Anthropic: "a 14% drop in the job finding rate compared to that in 2022 in the exposed occupations, although this is just barely statistically significant" (Labor market impacts, mars 2026).
   - Svensk: Lodefalk m.fl.: "employment of young workers in top-quartile AI-exposed occupations has fallen 5.5 per cent relative to less exposed occupations, while employment of workers over 50 has risen 1.3 per cent." (Örebro WP 2/2026, s. 6). AF tar upp det försiktigt: "Vissa studier tyder på att AI:s inträde på arbetsmarknaden kan påverka jobbmöjligheterna för nyexaminerade inom vissa yrken negativt." (Arbetsmarknadsutsikterna våren 2026, PDF-sida 31)

4. **Räntan eller AI.**
   - AI-nära: Amodei, återgiven av Axios: "AI could wipe out half of all entry-level white-collar jobs — and spike unemployment to 10-20% in the next one to five years" (Axios, maj 2025, egen part).
   - Svensk: Lodefalk m.fl.: "the broad decline in postings since 2022 aligns with monetary tightening rather than AI, exploiting Sweden's seven-month gap between the Riksbank's first rate hike and the launch of ChatGPT as a timing test" (s. 1). AF nämner lågkonjunkturen före AI: "Den utdragna lågkonjunkturen och svaga sysselsättningstillväxten (se avsnitt 3.3) har påverkat branscher i den privata tjänstenäringen, där det är vanligt med ingångsjobb för exempelvis ungdomar." (PDF-sida 31)

5. **Hur stor del av Sverige som är exponerad: 10 eller 58 procent.**
   - AI-nära: OpenAI:s EU-ramverk lägger 10 procent av svensk sysselsättning i yrken med "higher automation potential" (EU 14 procent) och 16 procent i yrken som kan växa med AI (Table 2, s. 13), men reserverar sig: "they do not rank countries by readiness and they do not forecast unemployment" (s. 12).
   - Svensk: Saco: "Samtidigt återfinns en majoritet, knappt 58 procent, i yrken med relativt hög AI-exponering." (s. 11, intresseorganisation). IFN-forskarna: nästan 25 procent mycket högt exponerade (Ekonomisk Debatt 6/2024). Talen mäter olika saker (automationspotential mot exponering), vilket artikeln ska säga i stället för att ställa dem mot varandra som motsägelser.

6. **Ingen störning i helheten, men oro vid ingången.**
   - AI-nära och amerikansk forskning: Yale Budget Lab: "the broader labor market has not experienced a discernible disruption since ChatGPT’s release 33 months ago" (1 okt 2025) och fortfarande 1 dec 2026 "does not yet clearly indicate an AI-related labor market footprint". Microsoft om sin egen lista: "This would be a mistake, as downstream consequences of new technologies are very hard to predict and can be counterintuitive" (v7, s. 10).
   - Svensk officiell: Tillväxtanalys håller med om helheten men inte om ingången: "Våra resultat som illustrerar utvecklingen fram till sommaren 2026 visar inga tecken på en omvälvande strukturomvandling som påverkar den samlade ekonomin såhär långt." (s. 30) och "Inkomsterna två år efter examen har sjunkit med ungefär 20 procent för de mest exponerade utbildningarna relativt de minst exponerade." (s. 4)

7. **Kontorsyrken: snabbast minskande globalt, oförändrade hos AF.**
   - AI-nära och internationellt: WEF 2025: "Clerical and Secretarial Workers – including Cashiers and Ticket Clerks, and Administrative Assistants and Executive Secretaries – are expected to see the largest decline in absolute numbers." (s. 6). AF 2020 delade bedömningen ("Kontorsassistenter och sekreterare": Högre grad, s. 10).
   - Svensk officiell i dag: yrkesbarometern 2026-2 ger administratörer (SSYK 4119) små möjligheter nu men "På fem års sikt förväntas efterfrågan vara oförändrad." Däremot "minska ... delvis till följd av teknisk utveckling och automatisering" för bland andra chefssekreterare och VD-assistenter, kundtjänstpersonal och receptionister (på någon nivå i filen).

8. **Mätt användning mot teoretisk exponering.**
   - AI-nära: Anthropics andel automatisering i faktisk användning rör sig mellan rapporterna (43 procent feb 2025, 49 procent sep 2025, 45 procent jan 2026) och är 77 procent i företagens API: "77% of API transcripts show automation patterns (especially full task delegation) versus just 12% for augmentation" (sep 2025, kap. 3).
   - Svensk: Akavia mäter användning bland akademiker: ungefär varannan använder AI regelbundet, mot 13 procent 2023 (Akavia jan 2026), och Almegas medlemsföretag: "Inget av företagen räknar med att införandet av AI kommer att innebära att jobben blir färre inom företaget" (Almega jan 2025, s. 5, intresseorganisation). Svenska officiella källor (AF, SCB) mäter inte AI-användning per yrke alls.

## 7. Samlad lista: Ej verifierat

Samma uppgifter som under respektive källa, samlade för faktagranskningen före publicering.

- **Arbetsförmedlingen: Automatiseringen på den svenska arbetsmarknaden (Analys 2020:5):** Att rapporten kallas "Analys 2020:5" på webbsidan (står bara i PDF:en: "#Arbetsförmedlingen analys 2020:5"). Värden per fyrsiffrigt yrke: publiceras inte i rapporten.
- **Kontroll: används automatiseringsprognosen i AF:s karriärvägledning i dag?:** Om API:t bakom Hitta yrken (arbetsformedlingen.se/rest/hittayrkenapi, apier.arbetsformedlingen.se/for-karriarvagledning/v1) innehåller automatiseringsfält som inte visas. När automatiseringsprognosen togs bort ur vägledningen.
- **Arbetsförmedlingen: Yrkesbarometern, december 2026 (omgång 2026-2):** Om den nya omgången redan syns i Hitta yrken (AF skriver att den inte gör det). Länsvärden i detalj.
- **Arbetsförmedlingen: Arbetsmarknadsutsikterna våren 2026 (Analys 2026:07):** Arbetsmarknadsutsikterna hösten 2026 (inte öppnad). Tryckta sidnummer (angivet som PDF-sida).
- **Arbetsförmedlingen: Omvärldsrapport 2023 (Analys 2023:5):** Innehållet i de långsiktiga yrkesområdesanalyserna 2023 och i "Var finns jobben?" 2025.
- **SCB: Yrkesregistret och lönestrukturstatistiken (SSYK 2012, fyrsiffrig nivå):** Att TAB4428 (som datagrunden i data/ai-jobben/METOD.md hänvisar till) är samma tabell som YREG50BAS i den nya Statistikdatabasen; summerat över län bör det ge samma tal, men det är inte kontrollerat här.
- **Saco: Mitt i skiftet:** Exakt utgivningsmånad. Pressbevakningen anger augusti 2026, men det har vi inte sett i originalet. Sacos eventuella pressmeddelande och politiska förslag utanför PDF:en är inte lästa.
- **Almega: Tre år med AI:** Titeln ordagrant på omslaget, eftersom omslaget är en bild. Notera också att Almega återger Brynjolfsson m.fl. som "13 procent" (s. 15), medan Saco (s. 6) och Lodefalk m.fl. (s. 2) skriver 16 procent för samma studie. Siffran bör kontrolleras mot Brynjolfssons original innan den används.
- **Almega: Jobb som ersätts av AI och jobb som kompletteras (april 2025) samt rapporten från januari 2025:** Allt innehåll i aprilrapporten 2025, inklusive pressens uppgifter om "sju procent" och "300 000 jobb" och vilka yrken som pekas ut. Använd inte de siffrorna utan att först läsa originalet.
- **Akavia: Från potential till praktik:** Akavias övriga AI-material 2025 och 2026, som pressmeddelanden och tidigare panelrapporter, har inte lästs i original.
- **Tillväxtanalys och Uppsala universitet: Strukturomvandlingen och AI:** Den engelska forskningsversionen hos Nordström Skans och Sokolow Romin har inte lästs.
- **Lodefalk m.fl.: Same Storm, Different Boats:** Online-appendixet och eventuella senare versioner på ai-econlab.com och i Ratio WP 388. Den svenskspråkiga sammanfattningen på oru.se är inte läst.
- **IFN: Exponering mot generativ AI i Sverige:** IFN Working Paper 1534 (2025), "Pre-AI Sorting, Post-AI Inequality: Generative AI and the Gender Wage Gap". IFN:s sida svarade med felkod 403, så titeln är bara känd via sökresultat. Ingen IFN-studie om AI:s faktiska sysselsättningseffekter 2023 till 2026 hittades.
- **LO: AI och arbetsmarknaden:** Inget. Alla siffror ovan är lästa i originalet.
- **ILO Working Paper 140 (2025): förfinat globalt exponeringsindex:** Jag har inte öppnat Excel-filerna och kontrollerat innehållet rad för rad, bara README, datadokumentationen och fillistan via GitHubs API. GitHub-förrådet ligger under en personlig användare (pgmyrek), inte under ilo.org. Figurerna (Figure 16 till 20) är bilder och har inte kunnat läsas som text. Hur ISCO-08 översätts till svenska SSYK 2012 har jag inte kontrollerat i någon källa.
- **ILO Working Paper 140 (2025): förfinat globalt exponeringsindex:** PDF:en till WP 166 och själva briefen har jag inte läst, bara ILO:s publiceringssida respektive nyhetssida (läst via verktyg som sammanfattar sidan; citaten bör stämmas av mot sidan före publicering).
- **ILO Working Paper 96 (2023): den första globala analysen:** DOI-länken har jag inte öppnat, bara sett i PDF:en. Siffran 2,3 procent global automatisering 2023 har jag sett i WP 140 (s. 44), inte letat upp i WP 96:s figurer.
- **Canaries in the Coal Mine (Stanford Digital Economy Lab):** Onlinebilagan (Online Appendix) har inte lästs separat utöver det som finns i PDF:en. Hur många anställda ADP-urvalet exakt omfattar i den senaste versionen har jag inte noterat. Den PDF som låg på den gamla adressen (uploads/2025/08/) var vid nedladdningen identisk med augusti 2026-versionen, så augusti 2025-originalet har jag inte kunnat läsa direkt; uppgifterna om tidigare siffror (13 och 16 procent) kommer från den nya versionens egen redogörelse.
- **Yale Budget Lab: AI och arbetsmarknaden:** Den interaktiva trackerns diagram och siffror (sidan renderar bara nyckelpunkterna som text). Månadsuppdateringarna mellan oktober 2025 och december 2026 har jag inte gått igenom en och en. Analysen "AI Is Probably Not (Yet) the Reason for Labor Market Weakening" har jag bara sett i listningen, inte läst. Utskriftsversionen (PDF) har jag inte öppnat; sidhänvisningar ges därför som avsnitt.
- **Humlum och Vestergaard (danska registerdata):** NBER:s egen sida gick inte att läsa (NBER angav driftstörning), så NBER:s registrerade revisionsdatum är inte bekräftat; uppgiften om omdöpningen kommer från RePEc och från PDF:en på författarens webbplats. Om pass-through-siffran 3 till 7 procent finns kvar i mars 2026-versionen har jag inte kontrollerat. Brookings-artikeln av samma författare (2026) har jag bara sett referenslistan i, inte läst texten.
- **Dario Amodei i Axios (maj 2025) och motröster:** Inspelning eller utskrift av själva Axios-intervjun; därför går det inte att avgöra om Amodei sa "half" och "10-20%" ordagrant. Huangs citat är hämtat från Fortunes referat av en presskonferens på VivaTech i Paris, inte från en egen inspelning. Senare uttalanden av Amodei (2026) där han eventuellt reviderat prognosen har jag inte sökt upp.
- **Anthropic Economic Index 1 (feb 2025):** Själva arXiv-PDF:en lästes inte; citaten kommer från Anthropics webbsida. Uppgiften att O*NET har "around 20,000" uppgifter (webbsidan) skiljer sig från "17,000 tasks" i rapport 2; ej utrett.
- **Anthropic Economic Index 2 (mars 2025):** Inget utöver ovan.
- **Anthropic Economic Index 3 (sep 2025):** De exakta siffrorna 49,1 % automatisering mot 47 % förstärkning förekommer i sökmotorsnuttar men syns inte i webbsidans text (de finns troligen i figur eller PDF). Använd "49 %" enligt fotnoten.
- **Anthropic Economic Index 4 (jan 2026):** PDF-versionen lästes inte; citaten är från webbsidan.
- **Anthropic Economic Index 5 (mars 2026):** Exakta andelar automatisering och förstärkning för feb 2026 finns bara i figur, inte i texten. Teamets lista anger 5 mars 2026 för rapporten, men rapportens egen sida och citering anger 24 mars 2026; använd 24 mars.
- **Anthropic Economic Index 6 (juni 2026):** Ingen total andel automatisering eller förstärkning anges i texten. Påståendet att intervjuerna med 81 000 användare (dec 2025) visade oro koncentrerad till nybörjare kommer från en annan rapport ("What 81,000 people told us about the economics of AI", 22 april 2026) som inte lästes.
- **Anthropic: Labor market impacts of AI (mars 2026):** Appendix (arbetslöshet för unga) lästes inte.
- **Anthropic: Working with AI (nov 2026):** Inget utöver ovan.
- **Microsoft Research: Working with AI:** Microsofts bloggsida blockerade direkt nedladdning ("We are currently experiencing high demand"). Bloggcitaten är hämtade via ett webbhämtningsverktyg som återgav meningarna ordagrant men sidan kunde inte läsas i sin helhet; kontrollera citaten manuellt mot sidan före publicering. Uttalanden av Tomlinson i The Register och Fortune lästes inte. Sökmotorsnuttar med gruppsiffror (försäljning 0,32, IT 0,30, vård 0,05) stämmer inte med v7 och kommer sannolikt från en äldre version; använd inte. Rankningen i v1 skiljer sig något från v7 (t.ex. flygvärdar högt i v1, plats 12 i v7).
- **OpenAI: GPTs are GPTs:** Science-artikelns text (betalvägg). Titel, volym, sidor och datum är kontrollerade mot Crossref, inte mot science.org.
- **OpenAI: GDPval:** Bloggen är internt motsägelsefull: "Performance has more than doubled from GPT‑4o ... to GPT‑5" och bildtexten "performance on GDPval tasks more than tripled in a year"; använd siffrorna i Table 2 i stället. Senare GDPval-resultat (t.ex. GPT-5.4 83,0 %, GPT-5.5 84,9 %, "GDPval v2") förekommer bara i sökmotorsnuttar från OpenAI:s modellanseringar och lästes inte i original.
- **OpenAI: AI Jobs Transition Framework för EU:** Det finns ingen separat OpenAI-rapport om Sverige (sökning på openai.com 2026-12-10). Den amerikanska grundrapporten (april 2026) lästes inte. Sveriges siffror är avlästa ur en tabell vars layout bröts i textutdraget; raden återskapades med -raw och bör kontrolleras visuellt i PDF:en.
- **METR: tidshorisont för AI-agenter (originalstudien):** Exakta sidnummer för avsnitt 4.1 och 5 i v4 (pdftotext gav inga tydliga sidbrytningar där). Ordalydelsen i v1 från mars 2025 är inte jämförd rad för rad med v4.
- **METR: uppdateringarna 2026 (Time Horizon 1.1, TH2 och kvartalsrapporten):** Texterna "LAST UPDATED September 8, 2026" och "no longer actively updated" på datasidan (a) syns bara via WebFetch, inte i den nedladdade HTML-koden (troligen klientrenderat). Författarlistan för (b). Exakt avsnitts- eller bilagenummer för tabellen med 40 respektive 39 timmar. Uppgiften att GPT-5 har "around 2 hours and 17 minutes" (bara via WebFetch).
- **Epoch AI: Trends in AI:** Konfidensintervallet för träningsberäkning (4 till 6 gånger) och siffrorna för minnesbandbredd och energieffektivitet sågs bara via WebFetch. Ingen andra Epoch-sida öppnad.
- **Stanford HAI AI Index 2026, kapitel 4: Economy:** Exakt utgivningsdatum och redaktörer. Övriga kapitel i rapporten (endast kapitel 4 läst). Sidnumren är räknade från PDF:ens tryckta sidnumrering (s. 171 till 174 kontrollerade, övriga härledda med samma förskjutning).
- **WEF Future of Jobs Report 2025:** Enskilda författarnamn. Procentvärdena per yrke i figur 2.2 (bara staplar, inga tal i textlagret).
- **WEF Future of Jobs Report 2027 (ny utgåva):** Pressmeddelandet daterat 3 december 2026 (WebFetch fick 403; datumet sågs bara i sökresultat). Antalet svenska respondenter. Fortsättningen på punkten "workplace AI deployment across 79% of" (texten bröts i PDF-utdraget).
- **IMF: Gen-AI and the Future of Work (SDN/2024/001) och Georgievas blogg:** IMF:s PDF gick inte att ladda ned (Access Denied). Citaten från noten är hämtade ur IMF:s egen textversion (sdnea2024001.pdf.md på imf.org) via WebFetch, i fragment om högst 125 tecken, och är inte kontrollerade i den nedladdade PDF:en. Sidnummer saknas (Executive Summary anges som s. 2 i textversionen). Bloggcitaten är också hämtade via WebFetch eftersom imf.org blockerade direkt nedladdning.
- **McKinsey Global Institute: Agents, robots, and us:** Att PDF:en på mckinsey.com i dag är identisk med arkivkopian från juni 2026. Sidnumren för s. 11 och s. 25 är härledda (tryckt sida = PDF-sida minus 2, kontrollerat på s. 3, 4 och 7).
- **Goldman Sachs: The Potentially Large Effects of AI on Economic Growth:** Inget av huvudtalen saknas; samtliga ovan är lästa i PDF:en. Om rapporten senare uppdaterats av Goldman Sachs har inte kontrollerats.

## 8. Källräkning

- **Verifierade i original: 42 källposter.** Svenska myndigheter 7 (AF Analys 2020:5, AF Hitta yrken, AF yrkesbarometern 2026-2 med metod, AF Arbetsmarknadsutsikterna våren 2026, AF Omvärldsrapport 2023, SCB yrkesregistret, SCB lönestrukturstatistiken). Svenska rapporter 8 (Saco, Almega maj 2026, Almega jan 2025, Akavia, Tillväxtanalys/Uppsala, Lodefalk m.fl., IFN-forskarna i Ekonomisk Debatt, LO). Forskning 7 (ILO WP 140, ILO WP 96, Canaries, Yale Budget Lab, Humlum och Vestergaard, Axios/Amodei, Fortune/Huang). AI-bolag 12 (sex Anthropic Economic Index-rapporter, Anthropic Labor market impacts, Anthropic Working with AI, Microsoft, OpenAI GPTs are GPTs, GDPval, OpenAI EU-ramverket). Trender 8 (METR original, METR 2026, Epoch AI, Stanford AI Index 2026, WEF 2025, WEF 2027, McKinsey, Goldman Sachs).
- **Delvis verifierad: 1** (IMF SDN/2024/001: textversion och blogg lästa, PDF blockerad).
- **Inte verifierad: 1** (Almega april 2025, "Jobb som ersätts av AI och jobb som kompletteras").
- Villkoret "drygt 20 källor" i artikel 3 kan uppfyllas: det finns över 40 verifierade poster att välja bland, men artikeln måste själv citera fler än 20.
