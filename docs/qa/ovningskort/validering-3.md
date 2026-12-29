# Övningskortet: validering 3 av 3 (sökord, prestanda, tillgänglighet, mätning)

seo-expert, 2026-12-29. Arbetskopia `C:\Users\chris\cvbrev-omtag`, gren `feat/ovningskort-2026-12-29`, ocommittade ändringar, byggd version på localhost:8300. Plan: `docs/rapporter/uppgiftsvisning-gemensam-plan-2026-12-29.md`.

Märkning: **mätt** (kod, localhost, live), **Google**, **bedömning**.

## Slutsats

**Godkänd för push: nej, men ja så snart B1 är rättad.** B1 är en rad i `Ovning.tsx`. Efter rättelsen räcker tsc och de berörda vitest-testerna. Ingen ny webbläsarkontroll behövs. Allt annat i mitt område håller: kortfraserna ligger under huvudordet på alla sex sidor, HTML-filen växer högst 0,3 % (fem av sex sidor krymper), CLS är 0, provrutan ser likadan ut och de tre händelserna skickas en gång var med rätt slug och uppgifts-id.

## BLOCKERANDE

**B1. Textklossarna saknar bokstaven för skärmläsare, men domen talar om bokstäver.** (mätt)
- Fil: `src/components/artiklar/omtag/Ovning.tsx`, rad 254.
- Fel: `<span className="sess-tangent ov-tangent" ... aria-hidden="true">` döljer både bokstaven och den visuellt dolda ". " på rad 256. Klossarnas tillgängliga namn blir därför bara texten. I Chrome mätte jag "Mira har körkort." och "24" i stället för "C. Mira har körkort." och "C. 24". Domen säger sedan "Du valde A. Rätt svar är C." En skärmläsaranvändare hör aldrig vilken kloss som är A eller C. Det gäller alla kort med textalternativ: logiktest-exempel uppgift 1 till 3, 10 till 12, 17, 19 och 20. Live (Svarsval) har bokstaven i texten ("A. Mira har en egen bil."), så det här är en försämring mot i dag. Påståendekorten klarar sig, eftersom domen där säger "A, sant". Figurkorten klarar sig också, eftersom de har aria-label "Alternativ A".
- Åtgärd: ändra rad 254 till `aria-hidden={alt === 'fig' ? 'true' : undefined}`. Rad 256 gör då det den var skriven för, och namnet blir "C. Mira har körkort." Figurklossarna påverkas inte, eftersom deras aria-label går före innehållet. Det påverkar inte heller SEO negativt: bokstäverna står redan i dag som text på live, och aria-hidden ändrar inte vad Google indexerar (bedömning).

## Kontrollerna

### V18, kortfraserna mot huvudordet (mätt)

Text i `main` utan `script`, `style` och `[aria-hidden="true"]`, skiftlägesokänslig räkning. CSS-etiketterna ("Uppgift N av M", nivåordet, "Regeln", "Lös först, öppna sedan.") är inte text i HTML och räknas inte.

| Sida | Huvudord | Antal | Frågeraden | "Påstående" (etikett) | Bron | Live frågerad |
|---|---|---|---|---|---|---|
| matrigma-test | matrigma | 80 | 12 | 0 | 11 | 1 |
| alva-labs-logiktest | alva | 111 | 4 | 0 | 3 | 1 |
| logiktest-exempel-med-losningar | logiktest | 9 | 1 | 4 | 3 | 1 |
| matrislogik-test-guide | matrislogik | 6 | 4 | 0 | 3 | 1 |
| logiskt-test-figurer | logiskt test | 8 | 5 | 0 | 0 | 0 |
| rotation-test-guide | spatial | 36 | 1 | 0 | 1 | 0 |

- Ingen kortfras förekommer oftare än huvudordet. **Godkänt.**
- "Påstående" står 11 gånger på logiktest-exempel både på live och lokalt. Fyra är kortets etikett och sju är brödtext som "Vilket påstående måste vara sant?". Kortet lägger alltså inte till något.
- Frågeraden står bara där MDX saknar egen fråga. Korten på logiktest-exempel som har `fraga` i MDX (u1 till u9, u18) visar sin egen fråga. Den enda förekomsten av standardraden där kommer från provrutan, som även live har. Matrigma, alva, matrislogik, figurer och rotation har ingen fråga i prosan före korten (mätt i MDX). **Godkänt.**
- Marginalen är liten på matrislogik-test-guide: frågeraden står 4 gånger och huvudordet 6. Det är inom regeln. Fler kort på den sidan bör inte läggas till utan att någon räknar igen (bedömning).

### V19, lösningarna fristående (stickprov, inget fel nu)

| Sida | Stickprov | Bokstav och beskrivning |
|---|---|---|
| matrigma-test | x3, x8, x10 | x3 ja ("C, två prickar"). x8 och x10 har bara bokstaven i svarsraden, men beskrivningen står i meningen före ("de två diagonalerna"). |
| alva-labs-logiktest | x1, x2, x3 | x1 ja ("B, femhörningen"). x2 och x3 har bara bokstaven, med beskrivningen före. |
| logiktest-exempel | u4, u7, u9 | u4 och u9 ja. u7 beskriver svaret i förhållande till bilden ("mittrutans mönster vridet ett kvarts varv till"). |
| matrislogik-test-guide | u1, u2, u3 | Alla har bokstaven först och beskrivningen i texten (tre streck, triangel, kvadraten ovanför). |
| logiskt-test-figurer | u1, u2, u4 | Alla har bokstaven och läget i ord ("snett nedåt höger", "sju streck", "nedåt, fylld spets"). |
| rotation-test-guide | u1 (enda) | Som u7: svaret beskrivs i förhållande till bilden. |

Förslag till efter nästa kärnuppdatering (inte nu, V9): skriv beskrivningen i själva svarsraden, till exempel "Svar: A, de två diagonalerna", på matrigma x2, x6, x8, x9 och x10 och alva x2 och x3. Ge logik-u7 och rotation-u1 en beskrivning som går att förstå utan bilden. Mekanismen: en svarsrad som säger både bokstav och innehåll går att citera i ett utdrag eller ett AI-svar utan bilden (bedömning).

### V5, sidvikt (mätt)

Rå HTML inklusive RSC, samma 6 sidor hämtade en gång var från localhost:8300 och live (www.jobbcoach.ai) 2026-12-29.

| Sida | Live | Lokalt | Ändring | RSC live / lokalt |
|---|---|---|---|---|
| matrigma-test | 533 113 | 534 435 | +0,25 % | 324 151 / 325 023 |
| alva-labs-logiktest | 335 990 | 333 257 | −0,8 % | 205 491 / 203 030 |
| logiktest-exempel-med-losningar | 635 474 | 561 696 | −11,6 % | 371 786 / 348 793 |
| matrislogik-test-guide | 390 047 | 346 369 | −11,2 % | 243 179 / 214 794 |
| logiskt-test-figurer | 420 292 | 370 199 | −11,9 % | 262 878 / 229 049 |
| rotation-test-guide | 371 298 | 342 337 | −7,8 % | 231 489 / 212 931 |

- Högst +0,25 %. **Godkänt.** OvningSvar får bara `uppgiftId`, `ratt`, `form` och `slug` i RSC (mätt). Inga SVG-strängar ligger i propsen.
- Minskningen kommer av att MatrisFacit (dubbelbilden) och Svarsval försvinner. Antalet `<details>` och `<summary>Visa lösning` per sida är detsamma som på live (mätt).
- Googlebots user agent får samma `main` som en vanlig webbläsare på matrigma-test (mätt).
- Reservation: live är byggd av origin/main 46faf9b98. Grenen har också 4d2212a56 (sju länktillägg), som är försumbar i storlek.

### V8, CLS och LCP (mätt)

`scripts/perf-publikt.ts`. På Windows måste den köras med `MSYS_NO_PATHCONV=1` i Git Bash, annars skrivs första sökvägen om till `C:/Program Files/Git/...`.

| Sida | Mobil lokalt, median av 3 / 5 | Desktop lokalt | Mobil live, 1 körning | CLS |
|---|---|---|---|---|
| matrigma-test | 816 / 772 | 216 | 968 | 0 överallt |
| logiktest-exempel | 820 / 764 | 200 | 612 | 0 överallt |
| alva-labs-logiktest | 872 / 880 | 188 | 624 | 0 överallt |
| Kontroll: talserier (orörd) | 704 / 688 | | 1 204 | 0 |
| Kontroll: ordforstaelse-test (orörd) | 680 / 688 | | 652 | 0 |
| Kontroll: i-prov (orörd) | 916 (5 körningar) | | | 0 |

- **CLS 0 på alla sidor, mobil och desktop. Godkänt.** När man svarar flyttar sig summary 0 px, och domplatsen är 58 px både tom och ifylld (mätt i klicktestet).
- **LCP: ingen försämring som går att knyta till korten (bedömning, säkerhet medel).** Räknat rakt mot live ligger alva och logiktest 200 till 250 ms över. Jämförelsen mot live är dock brus. Kontrollsidan talserier, som inte är ändrad, ligger 500 ms sämre på live än lokalt, och FCP skiljer lika mycket som LCP. LCP-elementet är toppbilden på alla sidor, långt ovanför korten. JavaScript är 408 kB lokalt mot 422 kB live. Den orörda kontrollsidan i-prov har samma glapp mellan FCP och LCP lokalt (736 och 916 ms) som våg A-sidorna. En ren jämförelse mot ett lokalt bygge av main före ändringen gick inte att göra, eftersom minnet inte räckte till ett andra bygge (0,8 till 2,2 GB ledigt).
- Det som skulle ändra bedömningen: att en körning mot live efter deploy ger LCP mer än 100 ms över siffrorna ovan på två av tre sidor medan kontrollsidorna står still. Avläsning: en körning med `--bas https://www.jobbcoach.ai --korningar 1` på samma tre sidor och två kontrollsidor, dagen efter deploy.
- Inga fel eller hydreringsvarningar i konsolen på matrigma-test och logiktest-exempel (mätt).

### V8, klicktestet och tillgängligheten (mätt, Chrome headless, 1280 × 900)

Matrigma-test, kort 1 (matrigma-e1, facit C):
- Ett Tab från stycket före kortet landar på kloss A. Fokusringen syns (`:focus-visible`, 3 px orange outline). Se `kort-2-fokusring.png`.
- Enter tre gånger på A och sedan ett klick på C ger ett enda svar. Klossarna blir A fel, C rätt och övriga dämpade, alla med `aria-disabled="true"`. aria-label blir "Alternativ A, ditt svar" och "Alternativ C, rätt svar". Kortet får `data-facit="C"`. Se `kort-3-efter-svar.png`.
- Domen står i `<div aria-live="polite">`, som finns och är tom i serverns HTML. Efter svaret står där "Inte den här. Du valde A. Rätt svar är C."
- Summary får fokusring vid tangentbordsnavigering. Enter öppnar lösningen, och texten byts till "Dölj lösning". Se `kort-4-losning-oppen.png`.
- Bron "Gör fem nya på tid i provet ovanför" går till `#prova`. Provrutans överkant hamnar på 0 px. Se `kort-5-efter-bron.png`.
- Påståendekortet logik-u13: domen säger "Du valde A, sant. Rätt svar är B, falskt." Se `kort-6-pastaende-efter-svar.png`.

Tillgängliga namn (Chrome, tillgänglighetsträdet):
- Figurklossarna heter "Alternativ A" till "Alternativ F". Godkänt.
- Textklossarna heter bara texten, utan bokstav. Se B1.
- CSS-etiketterna exponeras som text: "UPPGIFT 1 AV 10", nivåordet och "REGELN". De gör alltså inget oläsligt. Bokstäverna kommer med versaler på grund av text-transform. Det är inget fel. Tom domplats läser "?" och på matrigma "Lös först, öppna sedan.", som inte meddelas eftersom den inte ändras. Godkänt.
- `prefers-reduced-motion` stänger av lucka-, pop- och lösningsanimationerna (mätt i CSS).

### K14, provrutan (mätt)

`k14-provrutan-fore-live.png` och `k14-provrutan-efter-localhost.png`: samma storlek (729 × 977 px) och samma innehåll. Det enda som skiljer är cookie-raden, som syns på live eftersom samtycket bara var satt för localhost. Provrutan har nu `id="prova"` på sin aside. **Godkänt.**

### V7, bron (mätt och bedömning)

| Sida | Provets typ | Kort med bro | Text |
|---|---|---|---|
| matrigma-test | matris (före korten) | 11 av 11, D4 medräknad | fem |
| alva-labs-logiktest | matris (före) | 3 av 3 | fem |
| logiktest-exempel | matris (före) | bara u7, u8 och u9, de enda med form matris | fem |
| matrislogik-test-guide | matris (före) | 3 av 3 | fem |
| logiskt-test-figurer | figurserie (efter korten) | 0 | |
| rotation-test-guide | spatial (före) | 1, rotation-u1 | fem |

- Logiktest-exempel: bron står bara vid matrisuppgifterna. Talserier, figurserier (u4 till u6), analogin (u18) och de verbala korten har ingen bro. "Fem" stämmer, eftersom `provAntal('matris')` är 5. **Godkänt.**
- Rotation-test-guide: provrutan är `typ="spatial"` (MDX rad 43). V7 säger att bron inte ska stå om provet inte är spatialt. Provet är spatialt, så bron följer V7 till bokstaven. "Fem" stämmer (`provAntal('spatial')` är 5). **Godkänt.** En anmärkning, som inte blockerar: det spatiala provet består av formerna A, D, C, D och B (`prov-typer.server.ts`, steg2Urval). Bara en av fem är en vriden eller speglad figur som liknar rotation-u1. De andra är pappersvikning och tärningar. "Fem nya" lovar alltså lite mer likhet än provet ger. Det är rimligt på en sida om spatial förmåga, där provet är sidans eget (bedömning).
- `BRO_FOR.matris` innehåller 'spatial' för alla sidor. I dag påverkar det bara rotation-test-guide, eftersom ingen annan sida har ett matriskort efter en spatial provruta (mätt). Lägger någon senare ett matriskort efter en spatial provruta får det bro automatiskt. Det bör stå i kommentaren (bedömning).

### V15 och V20, mätningen (mätt)

- I koden (`OvningSvar.tsx`): `example_task_answered` skickas en gång per kort, eftersom en spärr i `valtRef` stoppar fler svar. `example_solution_opened` skickas vid första öppningen per kort, med `efter_svar`. `example_bridge_clicked` skickas per klick på bron. Ingen av dem lyssnar på tangenter. Enter på en knapp ger ett click, och efter första svaret händer inget mer. Svaren går bara via `capture()` till PostHog. Ingen kod skriver till prov_utfall eller sessionstabellerna.
- I webbläsaren fångade jag händelserna med en ersättare för `window.posthog`, och alla anrop till PostHog stoppades (4 stoppade, inget nådde PostHog från klicktestet):
  - `example_task_answered {"slug":"matrigma-test","uppgift_id":"matrigma-e1","ratt":false,"typ":"matris"}`, en gång trots tre Enter och ett klick.
  - `example_solution_opened {"slug":"matrigma-test","uppgift_id":"matrigma-e1","efter_svar":true}`, en gång trots öppna, stäng och öppna.
  - `example_bridge_clicked {"slug":"matrigma-test","uppgift_id":"matrigma-e1"}`.
  - `example_task_answered {"slug":"logiktest-exempel-med-losningar","uppgift_id":"logik-u13","ratt":false,"typ":"pastaende"}`.
- Koden har inget skydd mot localhost. Det byggda paketet har produktionens PostHog-token, så en vanlig webbläsare mot localhost:8300 skickar händelser till projekt 148688. Mina prestandakörningar med perf-publikt stoppade inte PostHog. De kan ha skickat `$pageview` och `article_viewed` från localhost, men inga example-händelser, eftersom inget klickades. Filtrera `$host = 'localhost:8300'` i avläsningen.
- Våg B (`LosningVakt`): `uppgift_id` blir `losning-N`, där N är platsen bland alla `details[data-losning]` på sidan. Det håller så länge sidan inte får fler eller färre lösningar. Vid jämförelser över tid bör man läsa per sida, inte per id (bedömning).

## Icke-blockerande, i prioritetsordning

1. Kör `perf-publikt --bas https://www.jobbcoach.ai --korningar 1` på de tre sidorna och två kontrollsidor dagen efter deploy. Jämför med tabellen ovan.
2. Lägg till en kommentar vid `BRO_FOR.matris` om att 'spatial' gäller rotation-test-guide och att varje nytt matriskort efter en spatial provruta ska prövas.
3. Filtrera bort localhost i V20-avläsningen.
4. Efter kärnuppdateringen: svarsraderna enligt V19-tabellen.

## Filer

- `k14-provrutan-fore-live.png`, `k14-provrutan-efter-localhost.png`
- `kort-1-fore-svar.png` till `kort-6-pastaende-efter-svar.png`
