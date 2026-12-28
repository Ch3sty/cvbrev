# Omtag v3, agent C: sökordskartan med verklig volym (2026-12-28)

Underlag till A och B inför version 3 av docs/plan-omtag-tester-2026-12-28.md. Inget är ändrat på sajten.

Märkning: **mätt** (sökordsplaneraren eller Search Console), **Google** (Googles dokumentation), **etablerat** (bred samsyn), **bedömning** (mitt omdöme).

Maskinläsbar karta: `docs/rapporter/data/keyword-planner-2026-12/sokordskarta.csv` (12 019 rader, semikolon, UTF-8 med BOM). Kolumner: sökord, volym, trend 3 mån och år, intention, ägarsida, modifierare, engelska, variant_av (tom = representant för en grupp nära varianter), placering 1 till 15 dec och 20 till 27 dec (hela sajten, viktad på visningar), placering för ägarsidan samma perioder, visningar i perioderna, GSC-visningar och klick 28 aug 2025 till 27 dec 2026, toppsida i GSC, och de tolv månaderna dec 2025 till nov 2026.

---

## 1. Svaret först

1. **Datan stöder sammanslagningarna men inte de hårda taken på längden.** Fyra av sex 301:or stöds direkt av mätt kannibalisering: Google växlar i dag mellan tre eller fyra egna sidor på "matrigma", "logiktest" och "map personlighetstest", och före 16 dec höll en enda sida samma ord på plats 5 till 8 (mätt). Men sökvolymen visar att matrigma-test, aon-cut-e-test och i-prov måste täcka fler underintentioner än vad 1 650 till 2 000 ord rymmer. Taket ska bytas mot en täckningslista per sida (avsnitt 4 och 5).
2. **Den största befintliga hävstången ligger utanför planen.** /verktyg/personlighetstest äger cirka 7 900 sökningar i månaden på svenska ("personlighetstest" 3 600, Big Five-orden cirka 3 200), mer än någon testartikel utom matrigma-test, och sidan är "orörd" i plan v2. Vi syns inte alls på Big Five-orden (mätt). Den ska in i prio 1 som tillägg.
3. **SHL är litet i Sverige** (cirka 360 svenska sökningar i månaden, mätt) och bör flyttas till prio 2, efter släppet. Ingen ny sida i samma släpp som omtaget.
4. **Säsongen talar för att inte skjuta på släppet.** Kärnklustret ligger 33 procent högre i januari än i december och toppar i mars. Juli är halva snittet (mätt).
5. **Det största klustret utan ägare är IQ och Mensa** (cirka 50 000 svenska sökningar i månaden, mätt). Intentionen är att få ett IQ-tal, vilket vi inte kan ge ärligt utan normgrupp. Det är prio 2 eller 3 med villkor, inte en självklarhet (avsnitt 8).

---

## 2. Datan och förbehållen

- **Planeraren slår ihop nära varianter** (böjning, ordföljd, stavning, ibland andra ord). "matrigma test", "matrigma tester" och "test matrigma" har alla 1 900 och samma månadsserie. Jag har grupperat sökord med samma ägare, samma intention och identisk tolvmånadersserie (volym ≥ 30) och räknar bara representanten. Alla volymsummor i rapporten är efter den rensningen (bedömning om metoden, mätt om siffrorna).
- **Volymerna är avrundade intervall** (10, 20, 30, 40, 50, 70, 90, 110, 140, 170, 210, 260, 320, 390, 480, 590, 720, 880, 1 000, 1 300 ...). Skillnader under ett steg betyder inget.
- **Kalibrering mot GSC:** där vi låg på plats 5 till 8 stämmer volymen med våra visningar. "matrigma test": 1 900 i månaden enligt planeraren, 790 visningar på 15 dagar i GSC (cirka 1 580 i månaden) på plats 7,6 (mätt). Volymerna är alltså användbara i storleksordning.
- **Tveksamma sammanslagningar (mätt eller bedömning per rad):**
  - "cut e" 6 600: troligen ihopslaget med "cute". Struket.
  - "aon" 1 300: varumärket Aon (försäkring). Struket. "aon sk" 9 900 är brus.
  - "logiks" 720: vi låg på plats 1,0 men fick 2 visningar på 16 månader (mätt). Volymen kan inte vara 720 sökningar på det vi syns för. Behandlas som osäker.
  - "alva labs"/"alvalabs" 4 400 och "assessio" 1 000: företagsnamn, mest navigering till företagets egen sida. Vi hade 96 respektive 17 visningar totalt (mätt). Räknas som varumärkesnavigering, inte som adresserbar volym.
  - "iq test" 22 200 är ihopslaget med "iq exam test".
- **Engelska sökord** (practice, reasoning, free ...) står för en stor del av volymen på typsidorna. De är märkta i kolumnen `engelska` och räknas inte in i den svenska volymen nedan. Vi rankar i stort sett aldrig på dem (mätt: 0 visningar på nästan alla).
- **GSC-placeringarna** är viktade på visningar över alla sidor för frågan. "Efter" bygger på 8 dagar (20 till 27 dec) och "–" betyder inga visningar i perioden, alltså antingen utanför de första cirka 100 träffarna eller för få sökningar. Anonymiserade frågor saknas, så sidnivån är högre än summan av frågorna.
- **Årsförändringen** är november 2026 mot november 2025 per sökord. Den är brusig på små ord.

---

## 3. Brusrensning och intentioner

### 3.1 Regler för brus (i ordning, mätt volym per klass, alla varianter)

| Klass | Regel i korthet | Sökord | Volym/mån |
|---|---|---|---|
| Ishockey | "shl" utan test/verify/opq/assessment, lagnamn, tv, biljetter, livescore | 448 | 522 970 |
| Högskoleprovet | högskoleprov, hp, uhr, elf, dtk, nog, gamla prov, normering | 515 | 139 200 |
| Skolprov | nationella prov, årskurs, åk N, matte 2b, sfi | 66 | 20 940 |
| Hälsa och klinik | bpd, borderline, psykopat, narcissist, adhd, autism, demens, minnestest, hsp, mmpi | 175 | 10 840 |
| Kartor och annat | skidkartor, "räkna ut map", skateboard, "aon sk" | 30 | 10 770 |
| Underhållning | harry potter, naruto, stranger things, character quiz, arketyper | 203 | 7 830 |
| Kärlek och relation | lover, love, kärlek, soulmate, compatibility | 75 | 6 560 |
| Barn | barn, för barn, kids | 31 | 1 640 |
| Annat land | asvab, mensa dk, danmark | 354 | 1 940 |
| Tvetydigt | "cut e", "aon", "alva", "aptitude" | 8 | 10 960 |
| Utan regel | resten (bland annat case-intervju, 16pf, google earth) | 1 055 | 5 450 |

### 3.2 Intentionerna som återstår (svensk volym efter rensning av varianter, mätt)

| Intention | Svensk volym/mån | Har ägare? |
|---|---|---|
| IQ och Mensa | 50 140 | Nej |
| MBTI, 16 personligheter, enneagram (populärtest) | cirka 36 700 (alla språk) | Nej, och bör inte få (avsnitt 8) |
| Personlighetstest allmänt och Big Five | 7 920 | /verktyg/personlighetstest |
| Matrigma och Assessio | 8 820, varav 1 020 varumärkesnavigering | matrigma-test |
| Alva logik | 6 870, varav 4 520 varumärkesnavigering | alva-labs-logiktest |
| Färg och DISC | 4 780 (DISC cirka 2 300 alla språk) | personlighet-farg (kontroll) |
| Polis | 4 480 (prov och psykolog cirka 750) | krav-for-att-bli-polis (kontroll) |
| Deduktiv och induktiv | 4 480, varav 3 110 definition och skola | deduktivt-induktivt-test |
| Logiktest allmänt | 3 660 | logiska-tester |
| Arbetspsykologiska och psykometriska | 2 440 | arbetspsykologiska-tester |
| Ordförståelse | 2 390, varav 1 560 blandat med högskoleprovet | ordforstaelse-test |
| Hubb: rekryteringstest, begåvning, kognitivt | 1 980 | /verktyg/rekryteringstester |
| Spatial | 1 740 | rotation-test-guide |
| Aon och cut-e (med MapTQ och ADEPT-15) | 1 730 | aon-cut-e-test |
| I-prov och mönstring | 1 540 | i-prov |
| Cubiks, Talogy, Logiks | 1 530, varav cirka 1 030 namn och osäkert | cubiks-logiks-test |
| Övriga leverantörer (Hogan, PI, Thomas, Saville m.fl.) | cirka 2 500 alla språk | Nej |
| Talserier | 1 040, varav 710 skolmatematik | talserier |
| Verbalt, matriser, numeriskt, figurer, övningsark | 900, 880, 390, 360, 290 | respektive typsida |
| MAP | 650 | map-test-personlighetstest |
| Personlighetstest vid rekrytering | 470 | personlighetstest-jobb-guide |
| Stanine | 420 | stanine-testresultat (kontroll) |
| SHL | 360 (plus 550 engelska) | shl-test (ny) |
| Situationsbedömning (SJT) | cirka 650 svenska, mest brittiska civil service-ord | Nej |

Två regler jag har lagt till planens kannibaliseringsregel (bedömning):
- **MapTQ och ADEPT-15 är Aon-test** och hör till aon-cut-e-test, inte MAP-sidan. "maptq tester" har 110 (mätt).
- **Polisens prov** ("polis test", "iq test polis", "polistester", "psykologtest polis", cirka 750 i månaden) landar redan på i-prov (mätt: "iq test polis" 81 visningar på i-prov 1 till 15 dec, plats 20,3). Ägare blir i-prov. krav-for-att-bli-polis behåller kraven och är kontroll.

---

## 4. Per befintlig sida

Sidnivå ur GSC (fråga och sida, bara bas-adressen utan #ankare): visningar per dag och placering 1 till 15 dec → 20 till 27 dec (mätt). Ankar-adresserna (#vad-ar-matrigma ... ) hade egna visningar före raset och inga efter, vilket stämmer med att AI-funktionerna försvann (mätt).

### 4.1 Översikt, sorterad på svensk adresserbar volym

| Sida | Svensk volym/mån (kärna) | GSC visn/dag och plats före → efter | Plan v2 | Min ställning |
|---|---|---|---|---|
| matrigma-test (med tre 301) | 7 800 | 201 @ 10,3 → 27 @ 45,6 | ~1 900–2 000 ord | Inget tak; täckningslista, cirka 2 500–3 500 ord |
| /verktyg/personlighetstest | 7 920 | 3,1 @ 30,4 → 9,8 @ 33,5 | Orörd | **In i prio 1, tillägg** |
| personlighet-farg + fyra färgsidor | 4 780 + 2 080 | nya → @ 6–10 | Orörda, kontroll | Behåll som kontroll; DISC efter nästa uppdatering |
| krav-for-att-bli-polis | cirka 3 700 krav | ny → 30 @ 11,9 | Orörd, kontroll | Behåll; provorden till i-prov |
| logiska-tester (med två 301) | 3 660 | 111 @ 21,7 → 34 @ 44,7 | 1 800–2 500 | Behåll; huvudordet är "logiktest" |
| arbetspsykologiska-tester | 2 440 | 79 @ 32,3 → 25 @ 73,8 | ~1 500 | 1 500–2 000, ett kort exempel per typ kvar |
| alva-labs-logiktest | 2 350 | 44 @ 10,6 → 13 @ 34,8 | 1 200–1 800 | 1 800–2 500 |
| /verktyg/rekryteringstester | 1 980 | 52 @ 41 → 48 @ 38,7 | Varsam | Behåll |
| rotation-test-guide | 1 740 (stigande) | 1,6 @ 11,3 → 0,5 @ 58,5 | Omskriven, kortad | Behåll, men "vad betyder/hög/nedsatt" kvar |
| aon-cut-e-test (med 301) | 1 730 | 19 @ 10,3 → 3 @ 50,4 | ~1 800 | Cirka 2 500–3 000 |
| i-prov | 1 540 + polisprov 750 | 23 @ 18,7 → 8,5 @ 51 | Tak 2 000 (~1 650) | Cirka 2 500–3 000 |
| deduktivt-induktivt-test | 1 370 test + 3 110 definition | 35 @ 7,6 → 2,4 @ 18,9 | Omskriven | Definition först, syllogismer in |
| cubiks-logiks-test | cirka 500 säkert | 5 @ 11,4 → 0,4 @ 37 | Mallen, kort | Hel leverantörsmall |
| talserier | 330 test + 710 skola | 11 @ 13,4 → 4,8 @ 15,2 | Varsam | Behåll varsam |
| verbalt, matris, ordförståelse, numeriskt, figurer | 900 / 880 / 830 / 390 / 360 | se nedan | Typsida | Behåll; Ravens matriser in på matris |
| map-test-personlighetstest | 650 | 38 @ 8,3 → 17 @ 16,4 | Varsam | Varsam (höll bäst) |
| personlighetstest-jobb-guide | 470 | 16 @ 64,6 → 14,5 @ 62,4 | 1 200–1 800 | 1 200–1 500; ingen Big Five-konkurrens med verktyget |
| stanine-testresultat | 420 | 16,5 @ 3 → 5 @ 8,1 | Kontroll | Behåll |
| logiktest-exempel-med-losningar | 290 + 680 engelska | 35 @ 34,7 → 11 @ 71,5 | Övningsark | Behåll |
| alva-labs-personlighetstest | 250 | 0,4 @ 38,5 → 5 @ 33,3 | Bara ramen | Behåll |

### 4.2 matrigma-test (med adaptive-matrigma, matrigma-exempel-med-facit, assessio-test)

**Huvudord:** matrigma test 1 900 (7,7 → 33,6). **Svensk volym:** 7 800 utan varumärket "assessio".

Sekundärord (volym, plats före → efter, mätt): matrigma 1 000 (8,4 → 34,7, efter på exempel-med-facit), matrigma test gratis 880 (6,6 → 26,0), assessio test 590 (21,7 → 41,5), adaptive matrigma 590 (10,3 → 12,5, efter på adaptive-matrigma), matrigma test öva 320 (11,1 → 36,8), assessio matrigma test 170, adaptive matrigma test 170 (15,7 → 40,4), gratis matrigma test 140 (6,9 → 15,8), assessio test gratis 140 (6,8 → 11,0), matrigma test facit 140 (12,2 → 36,8), matrigma test öva gratis 140, assessio matrigma 140, matrigma test exempel 90 (7,4 → 25,4), matrigma test 12 minuter gratis 90 (7,0 → 23,0), problemlösningstest matrigma 70, matrigma test fusk 50 (434 GSC-visningar), matrigma övningar 50.

**Underteman som volymen kräver (summa per tema, mätt):**
1. Gratis och öva: 2 310. Provet överst, som planen säger.
2. Assessio: 2 250 (varav 1 000 varumärke). Vad Assessio skickar, Matrigma och MAP, länk till MAP.
3. Adaptiv version: 1 030. Hur den skiljer sig från den klassiska, tid, skala.
4. Facit och exempel: 420. De tio ritade uppgifterna med lösning.
5. Tid och "12 minuter": 130.
6. Problemlösningstest (Assessios eget namn): 100.
7. Fusk, flashback, reddit: 90 (men 434 GSC-visningar på "fusk", mätt).
8. Resultat, poäng, medel: 70 (plus GSC på "adaptive matrigma över medel").

**Ställning:** Åtta underteman med egen volym, varav tre (Assessio, adaptiv, facit) kommer från sidor som slås ihop. Ett tak på cirka 2 000 ord tvingar bort minst två av dem eller gör dem till en mening, och då tappar sidan just de ord som 301:orna ska föra över (bedömning). Ordantal är ingen rankingfaktor (Google: inget minsta eller största antal ord), så taket ska ersättas av en regel: varje avsnitt svarar på ett av de åtta temana eller på en faktafråga om testet. Allmänna råd och upprepningar stryks. Med provet, tio uppgifter och åtta teman landar det rimligen på 2 500 till 3 500 ord löptext (bedömning). Konkurrenten logiktester.se rankar med kortare sidor (1 100 till 2 000 ord, ur rapporten 2026-12-21), men deras styrka är uppgifterna först och fulla prov, inte längden. Det tar vi efter.

Trend: Matrigma-orden ligger 36 procent under november i fjol (volymviktat, mätt). Efterfrågan minskar, oberoende av vår ranking.

### 4.3 /verktyg/personlighetstest

**Huvudord:** personlighetstest 3 600 (10,0 → 20,3). **Svensk volym:** 7 920.

Sekundärord: personlighetstest gratis 320 (22,1 → 15,3), gratis personlighetstest 170, big five test 480 (–), femfaktormodellen 480 (–), big five personlighetstest 260 (–), the big five test 110, ocean big five 110, big5 test 110, hexaco 90, neo pi 90, fem faktor modellen 90, big five test svenska 70 (61,9 → 69,8, på personlighetstest-jobb-guide), the big five personlighetstest 70, femfaktormodellen test gratis 70, personlighetstester 90.

**Fynd (mätt):** sidan är ett Big Five-test på IPIP och har en fråga "Finns det ett gratis Big Five-test på svenska?", men vi har noll visningar på "big five test", "femfaktormodellen" och "big five personlighetstest". Titeln är "Personlighetstest gratis: vad rekryteraren läser ut av dig" och H1 "Personlighetstest, gratis och utan konto". Ingen av dem nämner Big Five eller femfaktormodellen.

**Underteman:** vad femfaktormodellen är och de fem faktorerna (femfaktormodellen 480 + fem faktor modellen 90), Big Five-test på svenska (cirka 1 100), skillnaden mot MBTI och färgtest (bedömning, för att ta emot den som kommer därifrån).

**Ställning:** prio 1, som tillägg enligt tilläggsregeln för testsidor: ett avsnitt om femfaktormodellen med H2 som bär ordet, och "Big Five" i titel eller H1. Titeln byttes 15 dec på ägarens beslut, så titeländringen kräver ägaren. Personlighetstest-jobb-guide ska inte konkurrera om Big Five-orden; den länkar till verktyget med ankartexten "Big Five-test".

### 4.4 alva-labs-logiktest

**Huvudord:** alva logiktest 260 (9,3 → 30,7; 2 188 GSC-visningar, vårt starkaste Alva-ord) och alva labs logiktest 320 (14,7 → 38,3). Varumärket "alva labs" 4 400 låg vi på 3,9 men bara några dagar (96 visningar totalt, mätt), så det räknas inte.

Sekundärord: alva labs test 480 (11,8 → 41,3), alva test 320 (6,8 → –), alva logik test 260 (11,0 → –), logiktest alva labs 90, alva labs logiktest öva 70 (9,1 → 21,0; 840 GSC-visningar), alva labs test gratis 70 (8,7 → 31,3), alva labs logiktest gratis 70 (6,7 → 21,3), alva test gratis 50, alva labs test exempel 50, alva labs logiktest resultat 30 (2,5 → 1,0), alva labs facit 20 (100 GSC-visningar).

Engelska: "alva labs logic test" 1 000 och "alva logic test" 260 (mätt). Kandidater i Sverige söker på engelska; vi syns inte där. Ingen åtgärd nu (bedömning), men värt en engelsk sammanfattning senare.

**Underteman:** öva gratis, exempel och facit, resultatet 1 till 10, omtest och 24 månader, inga diagonaler. **Ställning:** 1 800 till 2 500 ord, inte 1 200 till 1 800. Volymen är bredare än planen antog men har färre teman än Matrigma (bedömning).

### 4.5 logiska-tester (med logiktest-tips och logiktest-arbetsintervju)

**Huvudord:** logiktest 880 (ihopslaget med logiktester; 18,9 → 51,0). "logiska tester" har bara 260 (9,5 → 63,8). **Planeraren visar att "logiktest" är det större ordet med god marginal.** I dag börjar titeln med "Logiska tester vid rekrytering". Titel och H1 bör leda med "Logiktest" (bedömning, mekanism: relevans för huvudordet).

Sekundärord: logik test 260 (8,8 → 24,0), logiktest övning 210 (8,8 → 18,0; 1 123 GSC-visningar), logiktest gratis 210 (18,9 → 24,4), logiskt tänkande 210 (31,1 → 38,0), logiska tester gratis 170 (13,8 → 23,0), logiska tester vid rekrytering 110 (17,9 → 74,5), logiskt tänkande test 110 (15,9 → 50,6), logiskt test 90, träna på logiska tester gratis 90, gratis logiktest 70, logiktest rekrytering 50 (816 GSC-visningar), logiskt tänkande test gratis 50, problemlösningstest 50, logiktest arbetsintervju 20 (274 GSC-visningar).

**Underteman:** öva gratis (cirka 930), logiskt tänkande (cirka 400), rekrytering och intervju (cirka 230 plus mycket GSC), typerna, problemlösningstest. **Ställning:** 1 800 till 2 500 ord håller. Logiskt tänkande ska ha ett eget avsnitt, eftersom det ordet i dag landar på logiktest-tips (mätt).

### 4.6 aon-cut-e-test (med aon-personlighetstest)

**Huvudord:** aon test 590 (11,3 → 56,1). **Svensk volym:** 1 730, plus 850 engelska.

**Underteman (mätt):** ADEPT-15 och personlighet 240, MapTQ 200, numerisk (scales numerical) 170, deduktiv/LST 150 ("deduktiv slutledningsförmåga aon" 90, +750 procent), lokförare 120, verbal 100, induktiv/CLS 40, gratis och öva 260. "aon assessment" 210 är engelskt.

**Ställning:** Sju moduler med egen volym. Från 6 873 till cirka 1 800 ord tvingar ihop modulerna till en tabellrad var. Då förlorar sidan de långsvansord som utgör halva dess volym (bedömning). Rimligt: cirka 2 500 till 3 000 ord, med en kort, testspecifik del per modul och en löst uppgift för de tre största (numerisk, deduktiv, MapTQ eller ADEPT-15). Stryk allmänna råd och upprepning.

### 4.7 i-prov

**Huvudord:** i provet 140 (ihopslaget med "i prov"; 12,6 → 35,6). **Svensk volym:** 1 540 plus polisens provord cirka 750.

Sekundärord: mönstring test 320 (–, inga visningar alls), mönstring test online 170 (59,0 → –), iq test mönstring 140 (33,4 → 51,9), mönstring iq test 110, i test mönstring 110, iq test mönstring 9 70, försvarsmakten iq test 50, försvarsmakten test 50, intelligenstest mönstring 50, begåvningstest mönstring 30, iq test mönstring skala 30. Polis: polis test 170 (29,7 → 73,9), iq test polis 140 (20,3 → 46,3), polistester 90, polis iq test 70, personlighetstest polis 50, psykologtest polis 50.

**Fynd (mätt):** mönstring står för 1 120 av sidans 1 540, och vi syns knappt på mönstringsorden. Sidan heter "I-provet" och är skriven för den som redan vet vad I-provet är.

**Underteman:** mönstringens tester (1 120), I-provet självt (220), polisens prövning (750), skalan 1 till 9, är det ett IQ-test. **Ställning:** cirka 2 500 till 3 000 ord, inte 1 650. Avsnittet "Mönstringens tester" ska vara H2 med ordet "mönstring" och komma tidigt. Polisens prov får ett eget avsnitt som länkar till krav-for-att-bli-polis för kraven.

### 4.8 Övriga sidor i korthet

- **deduktivt-induktivt-test:** 3 110 av 4 480 är definition eller skola: deduktiv 1 300 (5,6 → –), syllogismer 720 (inga visningar), induktiv 590 (inga visningar), slutledningsförmåga 170. Testorden: deduktiv slutledningsförmåga 390 (11,3 → 21,0), induktiv slutledningsförmåga 260 (7,2 → 16,0). Planens "definitionen först" stöds av datan. **Lägg till syllogismer** (definition och en löst syllogism), vi syns inte alls där (mätt). 1 500 till 2 200 ord.
- **rotation-test-guide (spatial):** spatial förmåga 1 300 (10,1 → 34,0), stigande: +117 procent mot i fjol och 2 900 i november (mätt). Orsaken till novembertoppen vet vi inte. Sekundärord: vad är spatial förmåga 90 (1,0 → 43,0), spatial förmåga test 90, spatialt tänkande 90, spatial förmåga betyder 30, hög och nedsatt spatial förmåga 40. Planens strykning av etymologi är rimlig. "Vad betyder", "hög" och "nedsatt" har volym och ska stå kvar som korta avsnitt.
- **cubiks-logiks-test:** Säker volym cirka 500 (logiks test 260, cubiks 170, talogy 90, talogy test 50, cubiks test 50). Det är mer än MAP (650 med fallande trend) och mer än SHL. **Ändring:** hel leverantörsmall i stället för "mallen, kort".
- **matrislogik-test-guide:** ravens matriser 320 och raven test 90, ravens matriser test 50: inga visningar alls (mätt). Ett avsnitt om Ravens progressiva matriser hör hit. Engelska abstract reasoning-ord (cirka 1 900) tar vi inte.
- **ordforstaelse-test:** ligger på cirka 10 och höll (mätt). 1 560 av volymen är ordtest/ordkunskap som drivs av högskoleprovet. Varsam variant håller.
- **talserier:** 710 är skolmatematik (aritmetisk talföljd 390, talföljder 260). "talserie" har ökat kraftigt i november (880). Varsam variant håller.
- **verbalt, numeriskt, figurer:** 900, 390 och 360 svenska. Små; planens 1 000 till 1 600 ord räcker.
- **map-test-personlighetstest:** map test 320 (3,5 → 7,6), höll sig i topp 10 (mätt). Volym 650 och −52 procent på ett år. Varsam är rätt.
- **personlighetstest-jobb-guide:** 470 (personlighetstest rekrytering 210, jobb 110). Kortning till 1 200 till 1 500 stöds av datan.
- **arbetspsykologiska-tester:** arbetspsykologiska tester 390 (25,0 → 60,3), psykometriska test 210, exempel 110, gratis 110. Exempelorden är cirka 150, så ett kort exempel per testtyp ska vara kvar på sidan, med länk till typsidan. 1 500 till 2 000 ord.
- **Hubben:** begåvningstest 320 (landar i dag på i-prov), kognitiva tester 170, kognitivt test 170, kognitiva tester gratis 140, tester vid rekrytering 110, rekryteringstester 70. Titeln har redan "begåvningstest". Planens tabeller räcker.

---

## 5. Längden: ställning till kortningarna i plan v2

**Princip (Google):** det finns inget rekommenderat antal ord. Längden ska följa vad sidan behöver täcka. **Etablerat:** långa sidor förlorar på upprepning och allmänna råd, inte på längd i sig.

| Sida | Plan v2 | Underteman med egen volym | Min ställning |
|---|---|---|---|
| matrigma-test | 5 114 → ~1 900–2 000 | 8 (gratis/öva, Assessio, adaptiv, facit, tid, problemlösningstest, fusk, resultat) | **Ändras:** inget tak, 2 500–3 500, täckningslista |
| aon-cut-e-test | 6 873 → ~1 800 | 7 moduler + gratis | **Ändras:** 2 500–3 000 |
| i-prov | 5 300 → ~1 650 (tak 2 000) | mönstring, I-prov, polis, skala | **Ändras:** 2 500–3 000 |
| alva-labs-logiktest | 1 200–1 800 | 5 | **Ändras:** 1 800–2 500 |
| arbetspsykologiska-tester | ~1 500 | översikt + exempel | **Justeras:** 1 500–2 000 |
| logiska-tester | 1 800–2 500 | 5 | Behålls |
| personlighetstest-jobb-guide | 1 200–1 800 | 2 | Behålls (nedre delen) |
| typsidorna | 1 000–1 600 | 2–4 | Behålls |

Kortningen i sig är inte fel. Det som ska bort är det som inte svarar på något tema: allmänna råd (står en gång på logiska-tester), upprepningar och delar som gäller andra test. Säkerhet: **medel**. Den skulle ändras om ägarens SERP-avläsning visar att topp 5 på "matrigma test" bara är korta övningssidor med prov. Då är det provet som vinner, och längden är en följd av det.

---

## 6. Ställning till varje 301 i plan v2

Fördelning per fråga, visningar och placering per sida (mätt, GSC, bara bas-adresser).

| 301 | Volym som följer med | Vad GSC visar | Ställning |
|---|---|---|---|
| adaptive-matrigma → matrigma-test | cirka 1 030 | Före: bara matrigma-test, 10,4 och 17,7. Efter: på "matrigma" delas visningarna mellan exempel-med-facit (13,6), matrigma-test (57,7) och adaptive (35,8). På "adaptive matrigma" står adaptive-sidan på 7,4, bättre än matrigma-test före | **Behålls med villkor:** matrigma-test får ett fullt H2-avsnitt om adaptiv Matrigma med ordet i rubriken. Annars förlorar vi 1 030 sökningar där satelliten i dag rankar bäst |
| matrigma-exempel-med-facit → matrigma-test | cirka 420 | Tog över "matrigma" (1 000) efter raset, alltså växling på huvudordet | **Behålls.** Tydligaste kannibaliseringen |
| assessio-test → matrigma-test | cirka 1 250 utan varumärket | Före: matrigma-test ensam, "assessio test gratis" på 5,4. Efter: två sidor på "assessio test"; fyra sidor på "map personlighetstest" | **Behålls.** Avsnittet om Assessio ska bära orden "Assessio test" och länka till MAP med ankaret "MAP-test" |
| aon-personlighetstest → aon-cut-e-test | cirka 240 (ADEPT-15 110+50, aon personlighetstest 40) | Liten sida, 23 visningar på 14 dagar | **Behålls.** ADEPT-15 ska stå i ett avsnitt på aon-sidan, eftersom "adept 15" landar på den omdirigerade sidan i dag (plats 9,7) |
| logiktest-tips → logiska-tester | logiskt tänkande cirka 400, tips cirka 40 | Före raset var logiktest-tips Googles sida för "logiktest" (166 visningar, 10,5) medan logiska-tester låg på 25. Efter: fyra sidor på "logiktest" | **Behålls.** Det är det starkaste beviset för växling i hela klustret. Logiskt tänkande ska ha eget avsnitt på logiska-tester |
| logiktest-arbetsintervju → logiska-tester | cirka 230 + GSC | Efter raset toppsida för "logiktest" (19,8); konkurrerar på rekryteringsorden | **Behålls** |

Ingen 301 stryks. Den viktiga ändringen är att den mottagande sidan måste ha ett avsnitt som bär den omdirigerade sidans huvudord, annars följer signalen med men relevansen inte (bedömning, mekanism: 301 för över signaler, inte innehåll).

Notera tidslinjen (mätt): adaptive-matrigma, matrigma-exempel-med-facit, assessio-test, logiktest-arbetsintervju och aon-personlighetstest publicerades strax före eller under uppdateringen. Före dem höll matrigma-test och logiska-tester orden ensamma. Det bevisar inte att satelliterna orsakade raset (intervjusidorna föll samma dygn utan satelliter), men det visar att de delar ord med ägarsidan i dag.

---

## 7. Säsong och trend

**Kärnklustret** (testartiklar och hubben, svenska, utan varianter), sökningar per månad (mätt):

| dec 25 | jan | feb | mar | apr | maj | jun | jul | aug | sep | okt | nov |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 38 700 | 51 500 | 52 400 | 55 300 | 45 400 | 42 900 | 31 700 | 19 900 | 32 100 | 44 800 | 42 200 | 42 800 |

- Januari ligger 33 procent över december. Januari till mars står för 32 procent av årets sökningar. Juli är halva snittet (mätt).
- Matrigma, Alva, logiska tester och Aon toppar i mars. Personlighetstest och arbetspsykologiska tester toppar i januari (mätt).
- Talserier och spatial har en novembertopp som inte syns i fjol (+117 och +122 procent). Orsaken vet vi inte (bedömning: kan vara en enskild händelse, till exempel en mönstringsomgång eller ett virallt klipp).
- **Trend:** ägarsidornas ord ligger cirka 29 procent under november i fjol, volymviktat (mätt, brusigt på små ord). Matrigma −36, MAP −52, personlighetstest −26, Alva −6, Aon −11. En del av nedgången i klick mot i fjol är alltså lägre efterfrågan, men raset 16 till 19 dec är placering (mätt: placeringen föll, efterfrågan ändras inte på tre dygn).

**Vad det betyder för tidsplanen (bedömning):**
- Släppet "senast cirka 20 jan" ska inte skjutas. Återhämtningen kommer troligen vid nästa kärnuppdatering (Google), och den kan komma från mitten av februari till april. Sidorna måste vara crawlade före den och helst före marstoppen.
- Om försteget kan gå tidigare än 13 till 15 jan är det en vinst, men inte på bekostnad av D18-mätningen.
- Personlighetsverktygets tillägg (avsnitt 4.3) gör mest nytta före januaritoppen, men det är en egen sidtyp med egna kontroller (färgsidorna), så det kan gå i samma släpp utan att förstöra avläsningen av testartiklarna.

---

## 8. Prio 2: kluster med volym som saknar ägare

Rangordnade på svensk volym gånger passform (bedömning). "Befintlig sida tar det" går alltid före ny sida.

| # | Kluster | Svensk volym/mån (mätt) | Kan en befintlig sida ta det? | Förslag |
|---|---|---|---|---|
| 1 | Big Five, femfaktormodellen | cirka 3 200 (+1 100 engelska) | **Ja**, /verktyg/personlighetstest är redan ett Big Five-test | Flyttas till prio 1 (avsnitt 4.3) |
| 2 | Mönstring och Försvarsmakten | cirka 1 350 | **Ja**, i-prov | Prio 1 (avsnitt 4.7) |
| 3 | Polisens prov | cirka 750 | **Ja**, i-prov | Prio 1 (avsnitt 4.7) |
| 4 | DISC | cirka 1 300 svenska, 2 300 alla språk; vi syns inte (mätt) | **Ja**, personlighet-farg, men den är kontroll | Efter nästa kärnuppdatering: avsnitt om DISC och färgmodellen på personlighet-farg |
| 5 | IQ och Mensa | cirka 50 000 | Nej. logiska-tester har avsnittet om IQ-test, men intentionen är att göra ett test och få ett tal | Villkorad (se nedan) |
| 6 | Övriga leverantörer | Hogan cirka 840 (mest engelska), jobtestprep 550 (konkurrentnamn, ej), Predictive Index 400, Thomas/GIA 390, Saville 300, Korn Ferry 300, pymetrics 170, wonderlic 170, hirevue 170 | Delvis: hubbens tabell "Testföretagen" kan nämna dem | Tabellrad på hubben nu. Egen sida först för Predictive Index och Thomas GIA, i den ordningen, om vi har ett matchande prov |
| 7 | SHL | 360 (+550 engelska) | Nej | **Flyttas från släppet till prio 2**, i nivå med Predictive Index |
| 8 | Yrken: pilot, brandman, flygledare | 510 (tvetydigt), 270 (mest fystest), 220 | Delvis: tester-hos-myndigheter | Låg. Flygledare möjligen som avsnitt senare |
| 9 | MBTI, 16 personligheter, enneagram | cirka 36 700 | Nej | **Avstå.** Intentionen är populärtest, 16personalities äger SERP:en (etablerat), vårt test är Big Five och MBTI är ett varumärke. En rad "MBTI eller Big Five" på verktyget räcker |
| 10 | EQ-test | cirka 1 200 | Nej | Avstå, låg koppling till jobbsök (bedömning) |

**IQ och Mensa, villkoren (bedömning):** volymen är tio gånger hela testklustret. Men:
- Den som söker "iq test gratis" vill ha ett IQ-tal. Ett tal utan normgrupp vore vilseledande, och det strider mot regeln om bara riktig data.
- Vi kan ärligt erbjuda ett tidsatt matrisprov i samma stil som Mensas provtest, med resultatet mot våra egna användare och en tydlig rad om att det inte är ett IQ-tal.
- Om det tillfredsställer sökningen vet vi inte. Ägaren bör läsa av svensk SERP för "iq test gratis" och "mensa test" först (fem minuter). Om topp 5 är testsajter som ger ett tal, är chansen liten. Om Mensas egen sida och redaktionella sidor dominerar, finns en lucka.
- Kopplingen till försäljning är svagare än för Matrigma (bedömning). Det talar för att den kommer efter omtaget.

---

## 9. Prio 3: testtyper med volym där vi saknar prov

| # | Testtyp | Volym (mätt) | Vad vi har | Bedömning |
|---|---|---|---|---|
| 1 | Färgtest i DISC-stil, fyra färger utan konto | färg 2 700 + DISC 1 300 svenska | Personlighetstestet ger en färg bakom konto | Högst passform: färgsidorna rankar redan 6 till 10 utan prov. Ett kort färgprov skulle matcha "personlighetstest färg" (720) och "färg personlighet" (880). Efter nästa kärnuppdatering, eftersom sidorna är kontroll |
| 2 | Tidsatt matrisprov i Mensa-stil | iq och mensa cirka 50 000 | Matrisbanken finns | Bygger på befintlig bank. Villkoren i avsnitt 8 gäller |
| 3 | Situationsbedömning (SJT) | cirka 650 svenska, mest brittiska civil service-ord | Inget | Låg |
| 4 | Kort prov i Wonderlic- eller PI-format (många uppgifter på 12 minuter) | Wonderlic 170, Predictive Index 400, "matrigma test 12 minuter" 130 | Inget format med blandade typer | Låg till medel; hänger ihop med planens blandprov efter släppet |
| 5 | Koncentration och minne | koncentrationstest 50; minnestest är mest medicinskt | Inget | Avstå |

---

## 10. Föreslagna ändringar i plan v2 (för A och B)

1. Ersätt ordtaken för matrigma-test, aon-cut-e-test, i-prov och alva-labs-logiktest med intervallen i avsnitt 5 och en täckningslista per sida (avsnitt 4).
2. Alla sex 301:or behålls. Villkor: den mottagande sidan har ett H2-avsnitt som bär den omdirigerade sidans huvudord (adaptiv Matrigma, Assessio test, ADEPT-15, logiskt tänkande).
3. /verktyg/personlighetstest in i prio 1 som tillägg: Big Five i titel eller H1 (kräver ägaren, titeln byttes 15 dec) och ett avsnitt om femfaktormodellen.
4. i-prov äger mönstrings- och polisprovorden. krav-for-att-bli-polis är fortfarande kontroll.
5. MapTQ och ADEPT-15 hör till aon-cut-e-test.
6. cubiks-logiks-test får hel leverantörsmall.
7. SHL flyttas ut ur släppet till prio 2.
8. logiska-tester leder med "Logiktest" i titel och H1. Logiskt tänkande får eget avsnitt.
9. deduktivt-induktivt-test får syllogismer. matrislogik-test-guide får Ravens progressiva matriser.
10. Steg 0 i planen (ägarens SERP-avläsning) utökas med "iq test gratis", "mensa test", "big five test" och "disc test".

## 11. Säkerhet

- **Hög:** volymordningen mellan sidorna och att "logiktest" är större än "logiska tester" (mätt, och stämmer mot GSC där vi rankade).
- **Hög:** att Google växlar mellan egna sidor på huvudorden efter 16 dec (mätt).
- **Medel:** att intervallen i avsnitt 5 är rätt längd. Det skulle ändras av SERP-avläsningen och av vad B:s data faktiskt ger att visa.
- **Medel:** att Big Five-tillägget ger synlighet. Sidan rankar redan på 20 för "personlighetstest", så relevansen finns; det som saknas är ordet.
- **Låg:** allt om IQ-klustret tills SERP:en är läst. Mitt sökverktyg ger amerikanska resultat, så jag har inte sett svensk SERP för något av orden.

## Metod

- Planerarens 67 filer, sammanslagna till alla-sokord-sammanslagna.csv. Klassning med regler i ordning: brus, tvetydigt, ägare. Reglerna finns beskrivna i avsnitt 3.1, och varje sökords klass står i kartan.
- GSC: fråga och sida, dataState all, 28 aug 2025 till 27 dec 2026, 1 till 15 dec och 20 till 27 dec 2026. Hämtat 28 dec med ett tillfälligt skript som är raderat.
- Ingen fråga mot databasen.
