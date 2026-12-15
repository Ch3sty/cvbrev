# Personlighetsklustret: slutlig plan för ranking, länkar och verktygssidan

Datum 2026-12-15. SEO-agenten (Opus 5.5). Bara plan, inget i repot ändrat.

**Underlag:** Keyword Planner Sverige dec 2025 till nov 2026 (`docs/design/personlighet-resultat-2026-12-15/keyword-stats-2026-12-15.tsv` och `-b.tsv`, grupper räknade en gång), Search Console 2026-09-15 till 2026-12-13 per sida och fråga (hämtad 15 dec kväll, ankarlänkar `#...` sammanslagna med sin sida), origin/main 4fe6f298 (artiklar, länkar, metadata, `Personlighetsprov`, `PriserKopKnapp`, `paket-copy.ts`), `docs/plan-artiklar-personlighet-2026-12.md`, `docs/qa/seo-genomgang-rekryteringstester-2026-12.md`, `docs/plan-serp-karnord-2026-12.md`, SEO-avstämningen av verktyget (scratchpad `seo-verktyg-personlighetstest.md`), skissen `skiss-verktyg-personlighetstest.html` och ägarens SERP-observationer. SVT-artikeln som skissen citerar är läst i original i dag (se 4.4, den är från 2008 och säger inte det skissen säger).

**Ersätter:** länkplanen (4.1) och ordningen (5.1) i artikelplanen där de krockar med det här. Allt annat i artikelplanen gäller.

---

## 1. Karta: sökord till en ägarsida

### 1.1 Svaret på huvudfrågan

**Ja, `/verktyg/personlighetstest` ska ranka på "personlighetstest" (3 600) och "personlighetstest gratis" (320 + 170).**

- **SERP-avsikten är att göra ett test.** Ettan är 16Personalities, och resten av förstasidan är testsidor (personlighet.se/test, prismatest, cv-mallen.se, logiktester.se). AI-översikten lägger till förklaring (Big Five, DISC, 16P), yrkesval (Saco, Framtid) och försiktighet i rekrytering (SVT). Google vill alltså ha en sida där testet börjar, med förklaring under. Verktyget är vår enda sida som har provet serverrenderat högst upp och förklaringen efter. En artikel (guiden, hubben) är fel sidtyp för huvudordet.
- **Konvertering.** Testsidor ger 3,8 konton per 100 sessioner mot 0,4 för artiklar (tillväxtrapporten 2026-09-23). Varje besökare vi flyttar från en artikel till verktyget på huvudordet är värd ungefär tio gånger mer.
- **Läget.** Verktyget har 211 visningar och 10 klick på 90 dagar, position 15,7, och 2 visningar på huvudordet. Det finns inget att förlora på omdesignen, bara att vinna på länkar in och på att sidan svarar på hela avsikten.

### 1.2 Kartan

Volym = Keyword Planner per månad, en gång per grupp. GSC = 90 dagar, visningar och position på ägarsidan.

| # | Sökordsgrupp | Volym | Ägarsida | Stödsidor (länkar dit, tar inte ordet) | GSC i dag |
|---|---|---|---|---|---|
| 1 | personlighetstest, personlighetstester | 3 690 | **/verktyg/personlighetstest** | guiden, hubben, färgsidorna, MAP, Alva, rekryteringshubben, intervjuartiklarna | 2 visn pos 17 (verktyget), 1 på guiden |
| 2 | personlighetstest gratis, gratis personlighetstest(er), online gratis | ~500 | **/verktyg/personlighetstest** | som ovan | 14 visn pos 23 |
| 3 | personlighetstest big five, big five test svenska, femfaktormodellen test (autocomplete, KP ~0) | låg | **/verktyg/personlighetstest** | guiden (länkar "Big Five-test" till verktyget) | 44 visn på **guiden** pos 42, ska flytta |
| 4 | personlighetstest jobb, jobb personlighetstest | 110 | **/verktyg/personlighetstest** (göra-avsikten) | guiden | verktyget 37 pos 44, guiden 75 pos 52, insikten 46 |
| 5 | personlighetstest rekrytering gratis | 20 | **/verktyg/personlighetstest** | | verktyget 5 visn pos 9, sidans bästa läge |
| 6 | personlighetstest rekrytering, personlighetstester vid rekrytering, exempel, vid anställning | ~270 (+21 % YoY, enda som växer) | **personlighetstest-jobb-guide** | rekryterarinsikten (B2B), arbetspsykologiska-tester, verktyget | guiden 226 pos 47, exempel 269 pos 15 |
| 7 | färg personlighet, personlighetstest färg, personlighetstyper färg, färg personlighetstest, personlighetstest färg gratis, långsvans | ~2 350 | **/artiklar/personlighet-farg** | färgsidorna, verktyget, guiden | ny 15 dec, 0 |
| 8 | röd / grön / blå / gul personlighet | 480 / 480 / 480 / 390 | **en färgsida var** | hubben | nya 15 dec, 0 |
| 9 | map personlighetstest (+ map, exempel, assessio) | ~170 | **map-test-personlighetstest** | guiden, verktyget | 701 visn pos 6,6 |
| 10 | alva labs personlighetstest, alva personlighetstest | 210 | **alva-labs-personlighetstest** | alva-labs-logiktest, guiden, verktyget | **all trafik på alva-labs-logiktest** (353 visn pos 7 till 10) |
| 11 | aon personlighetstest | 40 | **aon-cut-e-test** | verktyget | 20 visn pos 6,8 |
| 12 | hogans, thomas (test) personlighetstest | ~70 | **guiden** (T1, T2) | | 0 |
| 13 | myers briggs, 16 personlighetstest | ~210 | **ingen sida** (16Personalities äger) | FAQ på verktyget och hubben | 0 |
| 14 | rekryteringstester, rekryteringstest, rekryterings test | ~120 | **/verktyg/rekryteringstester** | arbetspsykologiska-tester, logiska-tester | 652 visn pos 27 |
| 15 | arbetspsykologiska test(er), tester vid rekrytering | (Semrush i karnordsplanen) | **arbetspsykologiska-tester** | logiska-tester, hubben | 307 visn pos 16 |
| 16 | logiska tester, logiktest gratis, logiskt test | (Semrush) | **logiska-tester** | logikklustret | 2 014 visn pos 8 |

### 1.3 Hur sidorna samverkar

```
                         /verktyg/rekryteringstester (alla test, logik)
                                   |
  intervju- och egenskaps-   ->  /verktyg/personlighetstest  <-  logikartiklar (via "samma utskick")
  artiklarna                       ^        |        ^
                                   |        v        |
  guiden (rekrytering) <------> färghubben  ---> röd, gul, grön, blå
      |      \                             (snabbtestet inbäddat på 8 sidor, alla pekar hem till verktyget)
   MAP, Alva, Aon, Hogan/Thomas
```

- **Verktyget är målet för all göra-avsikt.** Allt som säger "personlighetstest", "gratis personlighetstest" eller "Big Five-test" pekar dit.
- **Guiden äger rekryteringsfrågan** och skickar göra-avsikten till verktyget (sju länkar sedan 15 dec, räcker).
- **Hubben äger färgfrågan** och fördelar till färgsidorna. Färgsidorna och hubben skickar "hela profilen" till verktyget.
- **Leverantörssidorna** äger sina namn och skickar formatprovet till verktyget.
- **Snabbtestet på åtta sidor** får en länk hem till verktyget (3.2), så att Google ser var testet bor.

---

## 2. Kannibaliseringskontroll

Samma fråga på flera av våra URL:er i Search Console, 90 dagar.

| Fråga | Våra sidor (visn / pos) | Bedömning | Åtgärd |
|---|---|---|---|
| alva personlighetstest, alva labs personlighetstest, personlighetstest alva labs | alva-labs-**logiktest** 353 / 7 till 10; alva-labs-personlighetstest saknas | **Verklig.** Fel sida tar 210 sökningar i månaden. Personlighetssidan publicerades 14 dec | Logiktestet länkar redan med ankaret "Alva Labs personlighetstest". Guiden fick länken 15 dec, verktyget har den. Lägg till länken i arbetspsykologiska-tester (omgång 4). Avläs 2027-01-11. Ligger logiktestet kvar som enda sida på frågan 2027-02-08: ny mening högt i logiktestets Alva-avsnitt med samma ankare (ägarens ja, Alva-sidorna är undantagna från svep) |
| personlighetstest rekrytering | guiden 226 / 47, rekryterarinsikten 135 / 53 | Två sidor halvbra. Insikten är B2B och ska inte ta kandidatens fråga | Insikten länkar redan till guiden med "personlighetstest vid rekrytering ur kandidatens perspektiv" (T6 gjord). T5 i omgång 2 ger insikten ett eget B2B-ämne (färgmodeller i urvalet). Inga titelbyten |
| personlighetstest rekrytering exempel | guiden 269 / 15, arbetspsykologiska-tester 132 / 25, logiska-tester 77 / 73, hubben 26, insikten 18 | Guiden leder. arbetspsykologiska-tester är en naturlig tvåa (exempel på alla testtyper) | Ingen ändring. arbetspsykologiska-tester länkar redan till guiden från tabellraden "Personlighetstest" och i listan sist |
| personlighetstest jobb | guiden 75 / 52, insikten 46 / 72, verktyget 37 / 44 | Tre sidor, ingen i topp 40 | Verktyget äger. Inga nya länkar med ankaret "personlighetstest jobb" mot guiden. Verktygets nya avsnitt "Vad kan du använda ett personlighetstest till?" (yrkesval) bär ordet |
| big five test svenska | guiden 44 / 42 | Fel sida | Verktygets nya FAQ "Finns det ett gratis Big Five-test på svenska?" i deploy A. Guidens länkar till verktyget står kvar |
| map personlighetstest | MAP 701 / 6,6, guiden 103 / 35 | Ofarligt, guiden är långt efter | Ingen |
| rekryteringstester | hubben 652 / 27, arbetspsykologiska-tester 135 / 31, /trial-signup 31 | Hubben leder. /trial-signup är en gammal 308 till /priser och försvinner av sig själv | Ingen. arbetspsykologiska-tester länkar redan till hubben med ankaret "rekryteringstester" |
| tester vid rekrytering | arbetspsykologiska-tester 139 / 39, hubben 89 / 85 | Artikeln är rätt sidtyp | Ingen |
| **Bevakas:** personlighetstest | verktyget 2, guiden 1 i dag | Hubbens seoTitle börjar med "Personlighetstest färg" och hubben har provet inbäddat. Risk att hubben tar huvudordet | Ankarregeln (3.3). Syns hubben över verktyget på "personlighetstest" eller "personlighetstest gratis" i mer än två veckor justeras länkarna, inte titlarna |
| **Bevakas:** Myers-Briggs | verktygets FAQ och hubbens FAQ har nästan samma fråga | Liten volym, 16P äger. Ingen åtgärd så länge ingen av sidorna syns |

---

## 3. Länkplan

### 3.1 Nya länkar, i ordning

Alla är tillägg: ny mening eller ny rad. Ingen befintlig text, rubrik, FAQ eller titel ändras på artiklarna.

| # | Källsida (klick 90 d) | Mål | Ankartext | Var på sidan, ordagrant | När |
|---|---|---|---|---|---|
| L1 | `Personlighetsprov` i artikelläget (alla åtta inbäddningar: map-test 156, guiden 27, alva-labs-personlighetstest, personlighet-farg, röd, grön, gul, blå) | /verktyg/personlighetstest | personlighetstest | En rad i panelens fot, synlig från start och i den serverrenderade HTML:en, inte bara efter resultatet: "Snabbtestet är första steget i vårt [personlighetstest](/verktyg/personlighetstest), där du också ser hela trappan och ett exempel på resultatet." Visas inte när `sida` är sant (på verktyget). Ingen `source_slug`-ändring | Deploy B, 2026-12-30 |
| L2 | beskriva-sig-sjalv-intervju-egenskaper (6 klick, 2 696 visn, pos 11) | /verktyg/personlighetstest | gratis personlighetstest | Ny mening sist i avsnittet där läsaren ska välja sina egenskaper: "Hittar du inte orden kan ett [gratis personlighetstest](/verktyg/personlighetstest) hjälpa: du ser dina fem personlighetsdrag jämförda med andra jobbsökare." | Omgång I, 2027-01-07 |
| L3 | sociala-kompetenser (8 klick) | /verktyg/personlighetstest | personlighetstest | Ny mening i avsnittet om att beskriva sina sociala kompetenser: "Hur utåtriktad och hur omtänksam du är jämfört med andra visar vårt [personlighetstest](/verktyg/personlighetstest), gratis och utan konto." | Omgång I, 2027-01-07 |
| L4 | logiktest-tips (44 klick) | /verktyg/personlighetstest | gratis personlighetstest | Ny mening direkt efter stycket "Ofta kommer ett personlighetstest i samma utskick..." (rad 162): "Formatet kan du prova i vårt [gratis personlighetstest](/verktyg/personlighetstest), tjugo påståenden utan konto." | Omgång II, 2027-01-19 |
| L5 | arbetspsykologiska-tester (69 klick) | /artiklar/alva-labs-personlighetstest och /artiklar/personlighet-farg | Alva Labs personlighetstest; färgtester | Mening efter rad 280 om Alvas adaptiva format: "Hur det går till står i vår genomgång av [Alva Labs personlighetstest](/artiklar/alva-labs-personlighetstest)." Och T8 sist i personlighetsavsnittet: "Färgtester förekommer också, men de hör inte till de certifierade testen. Vad färgerna bygger på förklarar vi i [färgtester och personlighet](/artiklar/personlighet-farg)." | Omgång 4, 2027-01-26 |
| L6 | logiska-tester (330 klick) | /verktyg/personlighetstest | gratis personlighetstest | Ny mening direkt efter stycket på rad 216 ("Vill du förstå hela testlandskapet..."): "Personlighetsdelen kan du prova i vårt [gratis personlighetstest](/verktyg/personlighetstest) utan konto." | Omgång 5, 2027-02-02 (sist, största sidan, efter logikavläsningen 18 till 22 dec) |
| L7 | personlighetstest-jobb-guide | /artiklar/personlighet-farg | personlighet och färg | T3 i artikelplanen (oförändrad) | Omgång 1, 2027-01-05 |
| L8 | /for-rekryterare/insikter/personlighet-i-urval | /artiklar/personlighet-farg | färgerna ur Big Five | T5 i artikelplanen (oförändrad) | Omgång 2, 2027-01-12 |
| L9 | /verktyg/personlighetstest | /artiklar/personlighet-farg | färgerna och vad de betyder | Finns (T7, FAQ) och i skissens lista "Olika sorters personlighetstest". Två länkar, samma ankare. Behåll båda | Deploy A |
| L10 | /verktyg/personlighetstest | guiden | guiden om personlighetstest vid rekrytering | Ingressen till "Personlighetstestet du får i en rekrytering" (finns i skissen) | Deploy A |

### 3.2 Det inbäddade snabbtestet (L1) är den viktigaste länken

Samma test står på åtta adresser utan att någon säger var det hör hemma. L1 ger åtta kontextuella länkar med huvudordet som ankare, varav MAP-artikeln är vår starkaste personlighetssida (5 204 visningar, pos 6). Det är också konvertering: den som gjort snabbtestet i en artikel och vill veta mer om trappan och Premium hamnar på sidan som har köpknappen. Länken ska ligga i HTML:en från start, annars ser Google den inte. Den mäts med en ny `capture('personality_tool_link_clicked', { source_slug })`, så vi ser vilka artiklar som skickar.

### 3.3 Ankarregler

- "personlighetstest", "gratis personlighetstest", "Big Five-test", "prova formatet": **bara** till /verktyg/personlighetstest.
- "personlighetstest vid rekrytering", "personlighetstest i jobbsammanhang": bara till guiden.
- Ord med "färg": bara till hubben eller en färgsida. Aldrig mot verktyget.
- Leverantörsnamn: till leverantörens sida.
- Inget ankare med DISC, Erikson, "officiell" eller "personlighetstest jobb".

### 3.4 Sidor som inte ska länka

| Från | Till | Varför |
|---|---|---|
| Logikartiklarna (alla), alva-labs-logiktest, matrigma-test, aon-cut-e-test | färghubben och färgsidorna | Ingen läsare av ett logiktest letar efter sin färg. Logiktestens läsare får verktyget (formatet kommer i samma utskick), inte färgerna |
| Intervju- och egenskapsartiklarna | färgsidorna | Färgen är två av fem drag och säger inget om vilka egenskaper man ska lyfta. Verktyget ger hela profilen och konverterar |
| styrkor-svagheter-intervju, personliga-egenskaper-intervju, alva-labs-logiktest, matrigma-test, aon-cut-e-test | verktyget | Länkar redan. En till vore upprepning |
| Färgsidorna | logikartiklar, rekryteringshubben | Utanför läsarens fråga |
| Guiden | verktyget (fler) | Sju länkar räcker |
| arbetsintervju-guide, kompetensbaserade-intervjufragor, klassiska intervjufrågor | verktyget | Läsaren förbereder svar på frågor, inte ett test. Länken vore påklistrad |
| Alla | /personlighet/exempelrapport, delningssidorna | noindex. Länkar från verktyget och hubben finns för läsarens skull, inte fler |

---

## 4. Verktygssidans slutliga innehåll

Skissen är godkänd i riktningen. Nedan är bara det som ska läggas till eller rättas utöver skissen.

### 4.1 Sektionsordning

Skissens ordning gäller: hjälten, provet, Så fungerar det, trappan, exemplet, exempelrapporten, exempelpåståendena, faktorerna, resultatet, modellen, användningarna, leverantörerna, Det här sparas, FAQ. Inga nya rubriker utöver skissens (H2 "Vad kan du använda ett personlighetstest till?" med två H3, steg 5).

### 4.2 Ovanför vecket och CTA:er

- **Primär handling överallt: "Gör provet nu".** Hjälten, steg 1, exemplet och FAQ-foten. Provet är sidans konvertering till konto.
- **Mobil (Pixel 7):** provets första påstående ska börja synas utan skroll. Skissen tar bort hjältebilden på mobil, det räcker. Kontrolleras i renderingen, inte i skissen.
- **Sekundär: "Skapa konto gratis"** i trappans mittkolumn och "Skapa gratiskonto och se din färg och ditt djur" i exemplet.
- **Tertiär: köpknappen** på två ställen (4.6, fråga 1). Inte i hjälten, inte i en fast knapprad.

### 4.3 Title, description, H1

- **Title (58 tecken) och H1 orörda.** Det finns ingen data som säger att titeln är problemet: sidan syns nästan inte alls på huvudordet, och det beror på länkar in och sidans svar på avsikten, inte på titeln. Titelprovet med "Big Five" står kvar som villkor: under 100 visningar i månaden på huvudordet vid 28-dagarsavläsningen 2027-01-15 ger prov med ägarens ja.
- **Description, med ägarens ja (152 tecken):** "Gratis personlighetstest på femfaktormodellen (Big Five). Tjugo påståenden utan konto, din profil direkt och din färg och ditt djur med ett gratiskonto." Skäl: dagens text nämner varken färg eller Big Five, som är andra och tredje förslaget i autocomplete för "personlighetstest". Description påverkar klick, inte position, och sidan har 211 visningar att riskera.

### 4.4 Rättelser och texttillägg utöver skissen (ordagrant)

| # | Var i skissen | Står | Ska stå | Skäl |
|---|---|---|---|---|
| R1 | H3 "Hur säkert är ett personlighetstest?" | "Stiftelsen för tillämpad psykologi bedömde enligt SVT Rapport att en stor del av testerna..., 200 av cirka 250, ..., inte håller måttet, och resultat i en rekrytering ska därför tolkas försiktigt och vägas ihop med intervju och referenser." | "Testerna håller olika kvalitet. Redan 2008 uppskattade Stiftelsen för tillämpad psykologi i [SVT](https://www.svt.se/nyheter/inrikes/hard-kritik-mot-personlighetstester) att ungefär 200 av cirka 250 test på den svenska marknaden inte var tillräckligt bra för att användas. Ett test är aldrig säkrare än påståendena och jämförelsen bakom det, och i en rekrytering vägs resultatet ihop med intervju och referenser. Därför visar vi var du troligen ligger, inte ett exakt tal, och hur säkert svaret är efter 20, 50 och 120 påståenden." | **Fel källa.** Artikeln är från 3 februari 2008 (uppdaterad 2012). Siffran är en uppskattning av en person på STP, inte en bedömning, och artikeln säger inte att resultat ska tolkas försiktigt. Platshållaren tas bort |
| R2 | H3 "Olika sorters personlighetstest", typtester | "...De är populära för självinsikt men används sällan i seriös rekrytering." | "...De är populära för självinsikt, men de vanliga testen i svensk rekrytering, som MAP och Alva Labs, bygger på femfaktormodellen." | Källan saknas för "sällan i seriös rekrytering". Det nya påståendet står redan belagt på sidan och i MAP- och Alva-artiklarna |
| R3 | Trappan, Fördjupat | "12 minuter, 30 delfaktorer. Din arbetsstil och fler frågor din profil väcker. Ingår i {paket}, {pris} i månaden." | "12 minuter. Alla frågor din profil väcker, var den är en styrka i alla 21 yrkesområden och dina resultat att ladda ned." Priset står bara i köpknappen | Beslut-premium: funktionsnamn och "arbetsstil" är inga löften. Samma byte som hubben fick 15 dec. 21 ur `ANTAL_YRKESOMRADEN` |
| R4 | FAQ "Vad ingår om jag betalar?" | "Grundtestet med femtio påståenden är gratis. Med {paket}, {pris}, ingår det fördjupade testet med 120 påståenden och 30 delfaktorer, och intervjuprovet utan tak. Efter det fördjupade testet laddar du ned dina resultat som PDF." | "Personlighetstestet med femtio påståenden är gratis. Med {paket}, {pris}, ingår Personlighetstest Fördjupat med 120 påståenden: alla frågor din profil väcker, var den är en styrka i alla 21 yrkesområden och dina resultat att ladda ned som PDF. Intervjuprovet utan tak ingår också." | Säger vad man betalar för. Frågan orörd, svaret följer med i schemat |
| R5 | FAQ "Hur lång tid tar personlighetstestet?" | "Provet med tjugo påståenden tar två till tre minuter." | "Provet med tjugo påståenden tar ungefär tre minuter." | Samma tal som hjälten och faktaraden (`PERSONLIGHET_PROV_MINUTER`) |
| R6 | Exempelrapportens H2 och ingress | Se fråga 2 i 4.6 | | |
| R7 | Exempelrapporten, knappen | "Skaffa Premium {paket}, {pris} i månaden" (två ställen) | `PriserKopKnapp` med `kopKnapp()`, se fråga 1 | Samma knapp som resten av sajten |

Det som står kvar trots att det låter likt: "30 delfaktorer" i H3 "I det fördjupade testet" med de trettio delnamnen. Det är en sann beskrivning av vad testet mäter och står som innehåll, inte som köpargument.

### 4.5 FAQ

Skissens 13 befintliga plus 6 nya, i skissens ordning, med R4 och R5. Inga fler. Alla svar i HTML:en (utfällbara med `details`), FAQPage-schemat ur samma lista.

### 4.6 Svar på skissens tre öppna frågor

**1. Köpknapp "Skaffa Premium" på sidan? Ja, men som sajtens vanliga köpknapp och på två ställen.**
- Komponent: `PriserKopKnapp` med `yta="public_personality"` och `plats="personlighetstest"`. Utloggad går den till registreringen med Premium, inloggad direkt till köpsteget, och köpet räknas per yta i `subscription_paid`. En vanlig länk till /priser tappar mätningen och ett steg av köpare.
- Text: `kopKnapp()` via `KampanjVarianter`, alltså "Köp Premium, 149 kr i månaden" i ordinarie läge och kampanjens text med namn och slutdatum när en kampanj gäller (`feedback_kampanjpris_ska_markas`). Inte "Skaffa Premium", som ingen annan yta använder.
- Platser: trappans Fördjupat-kolumn och under exempelrapporten, bredvid "Bläddra i hela exemplet". Inte ovanför vecket och inte i FAQ-foten.
- Motivering: konvertering går före allt annat. Sidan beskriver en betald produkt i två avsnitt, och ett kort som ser köpbart ut utan att gå att köpa läcker. Den som kommer från en artikel efter snabbtestet (L1) och vill ha mer ska kunna köpa där hen står. SEO-risken är ingen: knappen är ingen länk som tar ord. Testrumsregeln (`feedback_testerna_ostort`) gäller inloggat och säljer inte andra funktioner; knappen här säljer testets eget fördjupade steg.

**2. H2 "Så ser rapporten..." eller "Så ser dina resultat...": byt till "Så ser dina resultat från det fördjupade testet ut".** Rubriken lades till 15 dec och rankar inte, "rapport" har ingen volym i Keyword Planner, och "dina resultat" är ägarens ordval i steg 5 och i FAQ. Ingressen följer med: "Bläddra i Saras resultat. Sara är påhittad, men resultatet är gjort på samma sätt som det du laddar ned efter Personlighetstest Fördjupat: frågorna hennes profil väcker, yrkesområdena där hon står stark och vad en rekryterare ser." Knappen "Bläddra i hela exemplet" och adressen /personlighet/exempelrapport står kvar.

**3. Rester av kravprofiler och "30 delfaktorer":**
- *Kravprofiler:* kravprofilväljaren i "De fem faktorerna och vad rekryteraren ser i dem" står kvar som illustration av hur en rekryterare läser en profil (beslut-premium 5.3). Det är sant om rekrytering. Det som inte får stå är löften om att **användarens** resultat visar kravprofiler. Skissen har redan bytt raderna i "Det här får du", bocklistan och FAQ "Vad är skillnaden". Kvar att kontrollera i bygget: ingen rad på sidan lovar "profilen mot sex kravprofiler". Motorbytet till yrkesområdena i väljaren görs ihop med rekryteringshubbens platta i januari, inte nu.
- *30 delfaktorer:* bort som köpargument (R3, R4), kvar som fakta i H3 "I det fördjupade testet".

### 4.7 Schema

Behåll WebApplication, FAQPage och BreadcrumbList. Lägg till `featureList` (fyra rader: "20 påståenden utan konto", "Fem personlighetsdrag jämförda med svenska jobbsökare", "Färg och djur med gratiskonto", "Resultat att ladda ned som PDF i Premium") och `image` (sidans OG-bild). Saknas `offers` i WebApplication läggs `price: 0, priceCurrency: SEK` till, eftersom testet är gratis. Inget HowTo, inget Quiz, ingen Product med betyg.

### 4.8 Mätning på sidan

`sample_started` och `sample_completed` med källa verktyget, `signup_started` från sidan, `paywall_cta_clicked` med `surface=public_personality` per plats (trappan, exempelrapporten), `report_example_opened` med `surface=publik_sida`.

---

## 5. Åtgärdslista i prioritetsordning

Modell: Opus 5.5 för all implementation (`feedback_modellval_opus_fable`). "Bygg" = kod, "Text" = copy enligt 4.4, "Länkar" = innehållstillägg.

| # | Åtgärd | Vem | Datum | Avläsning | Deploy A? |
|---|---|---|---|---|---|
| 1 | **Verktygssidans omdesign enligt skissen** med R1 till R7, FAQ 4.5, schema 4.7, köpknappen 4.6. SEO-diff mot live: inga rubriker, FAQ-frågor eller länkar borta (utom H2-bytet i fråga 2), ordantal plus. Renderad kontroll Pixel 7 och desktop | Bygg och text, Opus | 2026-12-18 | Backning 2027-01-01 (klick och visningar mot 14 dagar före), position 2027-01-15 | **Ja** |
| 2 | Description 4.3 | Ägarens ja, sedan Opus | med 1 | CTR 2027-01-15 | **Ja**, om ja finns |
| 3 | IndexNow och indexeringsbegäran för verktyget efter deploy | Ägaren (Search Console), agent (IndexNow) | dagen efter 1 | | Efter A |
| 4 | **L1: länken från snabbtestet till verktyget** på åtta sidor, med mätningen i 3.2 | Bygg, Opus | 2026-12-30 (efter MAP:s fönster från P2 15 dec) | Backning för MAP och guiden 2027-01-13; `personality_tool_link_clicked` per slug | Nej, eget släpp (rör MAP med 156 klick) |
| 5 | Omgång 1: guiden T1 till T4 (L7) | Länkar och text, Opus | 2027-01-05 | 2027-01-19 | Nej |
| 6 | Omgång I: L2 och L3 (beskriva-sig-sjalv, sociala-kompetenser) | Länkar, Opus | 2027-01-07 | 2027-01-21 | Nej |
| 7 | Alva-avläsningen: vilken sida tar "alva (labs) personlighetstest" | SEO-agenten | 2027-01-11 | Beslut om logiktestets extra mening 2027-02-08 | |
| 8 | Omgång 2: rekryterarinsikten T5, T6 (L8) | Länkar och text, Opus | 2027-01-12 | 2027-01-26 | Nej |
| 9 | 28-dagarsavläsning av verktyget: huvudordet, gratis, Big Five, jobb; om "big five test svenska" flyttat från guiden; titelprovets villkor | SEO-agenten | 2027-01-15 | | |
| 10 | Omgång II: L4 logiktest-tips | Länkar, Opus | 2027-01-19 | 2027-02-02 | Nej |
| 11 | Omgång 4: arbetspsykologiska-tester L5 (Alva och T8) | Länkar, Opus | 2027-01-26 | 2027-02-09 | Nej |
| 12 | Omgång 5: logiska-tester L6 | Länkar, Opus | 2027-02-02 | 2027-02-16 | Nej |
| 13 | Helheten: klustret efter åtta veckor, kannibaliseringstabellen i 2 körd igen | SEO-agenten | 2027-02-16 | | |

T7b (FAQ om Big Five) ur artikelplanens omgång 3 är med i deploy A, så omgång 3 (19 jan) utgår för verktyget och platsen används av L4.

**Mål:** verktyget över 1 000 visningar i månaden 2027-02-16 (karnordsplanen), topp 20 på "personlighetstest gratis" och synligt (över 100 visningar i månaden) på "personlighetstest" samma datum. Hubben tar inga visningar på bara "personlighetstest" över verktyget. Köpknappen: klick per plats följs, inget mål förrän en månad gått.

**Backning:** per sida vid minus 30 % klick på 14 dagar mot klustrets orörda sidor; för sidor med under 10 klick läses visningar i stället. Nästa omgång går bara om ingen sida i förra backats.

---

## 6. Vad vi inte gör, och varför

| Inte | Varför |
|---|---|
| Ny sida för "personlighetstest gratis", "personlighetstest jobb" eller "Big Five-test" | Verktyget äger orden. En ny sida tävlar med vår viktigaste konverteringssida |
| Byta verktygets title nu | Ingen data säger att titeln är problemet. Prov bara enligt villkoret 2027-01-15 |
| Rubrik med "färg" på verktyget | Hubben äger färgorden (2 350 i månaden). Verktyget nämner färg i ingress, FAQ och resultat |
| DISC-test, 16 personligheter, MBTI eller "vilken färg är jag" som egna sidor | Vi har inget sådant test, 16Personalities äger typfrågan, och hubben tar "vilken färg är jag". DISC-artikeln är villkorad i våg 3 |
| Länkar från logikartiklar och intervjuartiklar till färgsidorna | Inte läsarens fråga. De får verktyget, som konverterar |
| Fler länkar från guiden till verktyget | Sju räcker, fler blir upprepning |
| Ändra befintlig text, rubriker eller FAQ på guiden, MAP, Alva-sidorna, logiska-tester eller arbetspsykologiska-tester | `feedback_testsidor_bara_tillagg`. Allt i planen är tillagda meningar |
| Röra alva-labs-logiktest och matrigma-test i svep | Undantagna. Extra Alva-mening bara efter avläsningen och med ägarens ja |
| Köpknapp ovanför vecket eller i fast knapprad | Provet är sidans första handling och kontot den viktigaste konverteringen. Köpet hör hemma där Premium beskrivs |
| Indexera exempelrapporten eller delningssidorna | Beslutat noindex. Påhittad person och personers egna val |
| Citera SVT som om bedömningen vore aktuell | Artikeln är från 2008. Årtalet står i meningen (R1) |
| Använda "Skaffa Premium" | Sajten har en köpknapp med en text, och kampanjtexterna kommer bara med den |
