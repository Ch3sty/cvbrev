# Plan: artiklar och sidor som tar personlighetstest, färgerna och rekrytering

Datum 2026-12-15. Skriven av Opus 5.5 på gren `feat/personlighet-resultat`. Bara plan, inga artiklar och ingen kod.

**Underlag:** Keyword Planner Sverige dec 2025 till nov 2026 (`docs/design/personlighet-resultat-2026-12-15/keyword-stats-2026-12-15.tsv`), Search Console 2026-09-14 till 2026-12-13 (90 dagar, `dataState: all`, hämtat i dag med servicekontot via skript i scratchpad, inga personuppgifter), sidornas siffror 2026-11-16 till 2026-12-13, byggspecen `docs/plan-personlighet-resultat-2026-12.md`, besluten i `docs/design/personlighet-resultat-2026-12-15/beslut-personlighet-2026-12-15.md` (med ägarens ändringar längst ned), `research-farg-djur.md`, `research-big-five-resultat.md`, innehållet i `innehall-farg-och-delar.md`, tidigare planer `docs/plan-personlighetstest-innehall-2026-12-14.md` och `docs/plan-serp-karnord-2026-12.md` (avsnitt F), samt befintliga sidor under `content/`.

**Det här ersätter i tidigare planer:** "inget om färger" i plan-personlighetstest-innehall 2026-12-14 och plan-serp-karnord F. Ägaren har sedan dess beslutat att färg och djur byggs (beslutsfilen 2026-12-15). Allt annat i de planerna gäller, till exempel att `/verktyg/personlighetstest` och sidor som rankar bara ändras genom tillägg.

**Granskad och fördjupad 2026-12-15** av SEO-agenten (Opus 5.5) med konkurrent- och SERP-research: nytt avsnitt 1b "Konkurrenter och SERP per sida", ändrade söktermer, titlar och dispositioner i P1 till P6, ny bedömning av "vilken färg är jag" (1.4, risk 1) och av blå (1.3). Det som ändrats är märkt *(SERP 12-15)*.

**Grundregel för allt nedan:** inga sidor om färgerna går live innan personlighetsfunktionen (P1 till P6) är live. Sidorna lovar färg och djur, och det måste finnas när läsaren klickar.

---

## 0. Läget i siffror

### 0.1 Vad vi syns på i dag (Search Console, 90 dagar)

55 sökfrågor om personlighet, 3 755 visningar, 22 klick. **Noll visningar** på något med färg, röd, gul, grön, blå, DISC, Erikson, djur, Myers-Briggs eller 16 personligheter. Färgklustret börjar från noll.

| Fråga | Visn | Klick | Pos | Sidan som syns |
|---|---|---|---|---|
| map personlighetstest | 836 | 3 | 11,0 | map-test-personlighetstest |
| personlighetstest rekrytering exempel | 532 | 5 | 32,7 | personlighetstest-jobb-guide 149, arbetspsykologiska-tester 132 |
| personlighetstest map | 485 | 3 | 7,8 | map-test-personlighetstest |
| personlighetstest rekrytering | 368 | 0 | 48,8 | personlighetstest-jobb-guide 226 |
| map personlighetstest exempel | 301 | 8 | 4,8 | map-test-personlighetstest |
| alva personlighetstest | 170 | 0 | 7,6 | alva-labs-logiktest |
| personlighetstest jobb | 166 | 0 | 57,5 | guiden 75, rekryterarinsikten 46, verktyget 37 |
| rekrytering personlighetstest | 153 | 0 | 63,7 | guiden 80, rekryterarinsikten 46 |
| alva labs personlighetstest | 140 | 2 | 9,7 | alva-labs-logiktest |
| personlighetstester vid rekrytering | 105 | 0 | 62,7 | guiden 78, rekryterarinsikten 27 |
| assessio personlighetstest | 55 | 0 | 9,8 | map-test-personlighetstest |
| big five test svenska | 44 | 0 | 42,5 | guiden |
| personlighetstest gratis | 14 | 0 | 23,2 | verktyget |
| personlighetstest | 3 | 0 | 20,3 | verktyget 2, guiden 1 |

Sidorna, 28 dagar till 13 dec: alva-labs-logiktest 4 051 visn och 157 klick, map-test-personlighetstest 2 016 och 64, arbetspsykologiska-tester 3 445 och 56, aon-cut-e-test 1 932 och 48, `/verktyg/rekryteringstester` 1 951 och 47, `/verktyg/personlighetstest` 179 och 7 (pos 15,5), personlighetstest-jobb-guide 435 och 0 (pos 58,8), personlighet-i-urval 185 och 0 (pos 29,5). alva-labs-personlighetstest publicerades 14 dec och har inga siffror än.

### 0.2 Vad som byggs, och vad som syns publikt

- **Personlighetstest Snabbtest**, 20 påståenden utan konto. Färg och djur räknas fram men **visas först med gratiskonto**. Ingångsraden B0 säger det före första påståendet.
- **Personlighetstest**, 50 påståenden, gratis med konto. Färg och djur visas, går att dela.
- **Personlighetstest Fördjupat**, 120 påståenden, Premium.
- Färgerna: **Röd, Pådrivaren, lejon** (utåtriktad och rak), **Gul, Kontaktskaparen, utter** (utåtriktad och omtänksam), **Grön, Lyssnaren, golden retriever** (eftertänksam och omtänksam), **Blå, Iakttagaren, bäver** (eftertänksam och rak). Mittemellan när profilen ligger nära mitten, två färger nära en axel.
- Exempelrapporten `/personlighet/exempelrapport` och delningssidorna `/personlighet/delat/[token]` är **noindex** och står inte i sajtkartan. De kan inte ranka. All sökbar text om färgerna måste alltså ligga på nya, indexerbara sidor.
- Komponenterna finns: `Personlighetsprov` är registrerad i MDX (`src/components/artiklar/mdx-klient.tsx`). `Fargkort`, `Djur`, `Spannbild` och `Matare` i `src/components/personlighet/` är **inte** registrerade i MDX. Det är första kodsteget när artiklarna byggs (avsnitt 5).

---

## 1. Sökintentioner och kluster

Keyword Planner grupperar nära varianter med samma tal ("färg personlighet" och "personlighet färg" är samma 880). Varje grupp räknas en gång nedan.

### 1.1 Klustren och vem som tar dem

| # | Kluster | Sökord (en gång per grupp) | Volym/mån | Avsikt | Sidan som tar det |
|---|---|---|---|---|---|
| K1 | **Huvudordet** | personlighetstest 3 600, personlighetstester 90 | ~3 700 | Göra ett test nu, blandat med att läsa om det | **Befintlig** `/verktyg/personlighetstest` |
| K2 | **Gratis** | personlighetstest gratis 320, gratis personlighetstest 170, online gratis 10-tal | ~500 | Göra ett gratis test nu | **Befintlig** `/verktyg/personlighetstest` (titeln börjar redan med "Personlighetstest gratis") |
| K3 | **Färg, översikt och test** | färg personlighet 880, personlighetstest färg 720, personlighetstyper färg 260, färg personlighetstest 210, personlighetstest färg gratis 110, personlighetsfärg 40, olika färger personligheter 40, personlighet i färger 30, färgers betydelse personlighet 20, 4 färger personlighet 20, blå grön personlighet 20, långsvans 10-tal | ~2 400 | Förstå färgerna och få veta sin egen | **Ny hubb** `/artiklar/personlighet-farg` |
| K4 | **Röd** | röd personlighet / personlighet röd 480, personlighetstest röd 10, röd grön, röd blå, gul röd 10 var | ~510 | Vad betyder röd | **Ny** `/artiklar/rod-personlighet` |
| K5 | **Grön** | grön personlighet 480, grön personlighet test 10 | ~490 | Vad betyder grön | **Ny** `/artiklar/gron-personlighet` |
| K6 | **Gul** | gul personlighet 390 | ~390 | Vad betyder gul | **Ny** `/artiklar/gul-personlighet` |
| K7 | **Blå** | *(fil b, 12-15)* blå personlighet 480 (-46 % YoY), blåröd personlighet 20, blå personlighet jobb, passar med, svagheter, yrke 10 var, personlighetstest blå 10, röd blå 10. (blå grön 20 går till grön enligt parregeln i 1b.4) | ~550 | Vad betyder blå | **Ny** `/artiklar/bla-personlighet`, fullvärdig färgsida i våg 1 (1.3) |
| K8 | **Rekrytering och jobb** | personlighetstest rekrytering 210 (YoY +21 %), personlighetstest jobb 110, personlighetstest rekrytering exempel 30, rekrytering gratis 20, yrke 20, chef, anställning, arbetsintervju 10-tal | ~420, växer | Förstå testet man fått i en rekrytering | **Befintlig** `personlighetstest-jobb-guide` (tillägg). "personlighetstest jobb" fortsätter mot verktyget enligt planen 2026-12-14 |
| K9 | **Leverantörer** | alva labs 140 + alva 70, map 70 + 50 + 20, aon 40, assessio 30, hogan 20 + 10, thomas 20 + 10 + 10, cubiks, cut e, talent q, jti 10 var | ~520 | Förbereda sig för ett visst test | **Befintliga**: alva-labs-personlighetstest, map-test-personlighetstest (även Assessio), aon-cut-e-test. Hogan och Thomas som **tillägg** i guiden |
| K10 | **Myers-Briggs och 16** | myers briggs 140, 16 personlighetstest 70, stavningsvarianter 10-tal | ~230 | Ett typtest | **Ingen sida**, en FAQ-rad i hubben |
| K11 | **Big Five, djur** | ocean 10, big five och djur ~0 | ~0 | | Ingen egen sida. Big Five står redan på verktyget, djuren i färgsidorna |
| K12 | **Navigerande** | utbildning se, gymnasieguiden, jobbsafari, veckorevyn, "41 frågor", omgiven av idioter, enneagram, jungs, ipu, disa | ~150 | Letar efter en annan sajts test | **Ingen sida** |

*(fil b, 12-15)* Färgtalet blir cirka **4 300** i månaden (K3 till K7) sedan blå kom med i den nya filen (`keyword-stats-2026-12-15-b.tsv`); tidigare cirka 3 800, briefens cirka 3 000. Blå är lika stor som röd och grön, gul (390) minst. Skillnaden är att jag räknar gruppen "färg personlighetstest" (210) som egen grupp, eftersom den har ett annat tal än "personlighetstest färg" (720), och tar med långsvansen. `rekryteringstester` (70) och `rekryteringstest` (30) hör till `/verktyg/rekryteringstester` och ingår inte här.

### 1.2 Varför en hubb och fyra färgsidor, och inte en sida

- "färg personlighet" och "personlighetstest färg" är samma behov: vilka färger finns och vilken är jag. En sida med provet inbäddat svarar på båda. Att dela dem på två sidor skulle göra att de tävlar om samma resultat.
- "röd personlighet", "grön personlighet" och "gul personlighet" är egna frågor med 390 till 480 sökningar var. Den som söker en färg vill läsa om just den färgen, och en hubb som täcker alla fyra kort rankar sämre på den enskilda färgen än en sida som handlar om den. Volymen räcker för egna sidor.
- Hubben tar plural och översikt ("färger", "personlighetstyper färg", "4 färger"). Färgsidorna tar singular. Ankartexterna hålls isär (avsnitt 4).

### 1.3 Blå

*(fil b, 12-15) Ersatt:* ägarens nya Keyword Planner-fil har "blå personlighet" 480 i månaden (-46 % mot förra året), lika mycket som röd och grön. Glappet låg i den första filen, inte i efterfrågan. Blå är därför en **fullvärdig färgsida i våg 1**, utan villkor och utan sammanslagningsregel. Punkterna nedan är historik; punkt 1, 3 och 4 gäller inte längre, punkt 2 gäller.

Tidigare text: Blå saknas nästan helt i Keyword Planner. "blå personlighet" finns inte som rad, och "personlighetstest blå" har 10. Vi hanterade det så här:

1. **Blå får en egen sida ändå**, men sist i färgordningen (våg 2). Skälet är produkten: resultatet och delningskortet säger "Blå, Iakttagaren", och den som får blå eller får en delad blå länk ska hitta en sida om sin färg. En uppsättning med tre av fyra färger ser ofärdig ut och läcker förtroende.
2. Sidan tar den vinkel som bara vi kan ta: blå beskrivs överallt som noggrann och analytisk, och i vår modell gör den inte det (DISC:s C-skala har nästan inget samband med Samvetsgrannhet, research-farg-djur 3.4). Titeln säger det: "Blå personlighet: Iakttagaren, och myten om noggrann".
3. **Inget mål på volym.** Vi mäter bara visningar på "blå personlighet" och varianter i Search Console. Har sidan under 20 visningar i månaden efter tre månader slås den ihop med hubben med 308 (avsnitt 5.3).
4. *(SERP 12-15)* **Glappet ligger troligen i Keyword Planner, inte i efterfrågan.** Googles autocomplete (sv, Sverige) ger för "blå personlighet" exakt samma mönster som för röd, gul och grön: blå personlighetstyp, egenskaper, svagheter, passar med, jobb, kärlek, plus "blå röd" och "blå grön personlighet". Och "personlighetstyper blå" kommer upp redan på "personlighetstyper". Autocomplete visar bara frågor med verklig volym. Vi behåller våg 2 och stoppregeln, men ägaren ombeds lägga in "blå personlighet" som eget sökord i Keyword Planner (avsnitt 7), och titeln leder med sökordet och "egenskaper" i stället för myten (P5).

### 1.4 Sidor vi inte gör

| Idé | Varför inte |
|---|---|
| Egen sida "personlighetstest färg" eller "färgtest" | Samma avsikt som hubben, skulle tävla med den |
| Egen sida "personlighetstyper färg" | Samma avsikt som hubben |
| Egen sida "personlighetstest gratis" | Verktyget har titeln och avsikten. En ny sida skulle tävla med vår viktigaste konverteringssida |
| Egen sida "personlighetstest rekrytering" | Guiden har målet. Guiden, rekryterarinsikten och arbetspsykologiska-tester delar redan på ordet. Vi samlar med länkar och tillägg |
| Myers-Briggs, 16 personligheter, typtest | Vi mäter inga typer. 16Personalities äger frågan. En FAQ-rad i hubben räcker ("Är det här ett Myers-Briggs-test?") |
| DISC-test, "disc test gratis" | Inte i filen, och vi har inget DISC-test. DISC nämns beskrivande i brödtext, aldrig i titel eller namn (research-farg-djur 4). Kandidat i våg 3 som förklarande artikel, bara om volym finns. *(12-15)* Se avgörandet i 1b.5 |
| Sidor per djur (lejon, utter, golden retriever, bäver) eller "djurtest" | Noll volym. Djuren är bilden till färgen, inte en egen modell |
| "Vilken färg är jag" som egen sida | *(SERP 12-15)* Antagandet att sökningen mest gäller kläder håller inte (1b.1). Sökningen är i huvudsak personlighet, men den har samma avsikt som hubben och tas där: snabbsvaret heter "Vilken färg är jag?", FAQ har frågan och description börjar med "Vilken färg är du?". En egen sida skulle tävla med hubben |
| Egen Big Five-sida | ~0 i Keyword Planner. Verktyget har avsnittet om femfaktormodellen |
| Egna sidor för Hogan och Thomas | 30 respektive 40 i månaden. Tillägg i guiden räcker |
| "Omgiven av idioter"-recension | 10 i månaden, varumärkesnära, och Eriksons text får vi inte återge. Kritiken står i hubben med källor |
| Indexera exempelrapporten eller delningssidorna | Beslutat noindex. Exempelrapporten är en påhittad person i 16 sidor, delningssidorna är personers egna val |
| Enneagram, Jung, HEXACO, roliga test, polis, chef | 10 eller lägre, och inget av det finns i funktionen |

---

## 1b. Konkurrenter och SERP per sida *(SERP 12-15)*

### 1b.0 Metod och vad den inte täcker

- **Googles autocomplete**, svenska och Sverige (`suggestqueries.google.com`, `hl=sv`, `gl=se`), för cirka 50 frågor. Det är vår säkraste källa till verkliga sökfrågor, eftersom Google bara föreslår frågor som söks.
- **Svensk resultatlista** via DuckDuckGo med region Sverige (Bings index) för "röd personlighet", "färg personlighet" och "personlighetstest färg", innan tjänsten strypte automatiska anrop. Övriga sökord via webbsökning med svenska frågor och `site:.se`. **Googles egen resultatsida gick inte att läsa** (samtyckesvägg, automatiska anrop spärrade), så "Andra frågar också" från Google saknas. Autocomplete och konkurrenternas FAQ fyller den luckan. Ägaren har sedan levererat skärmdumpar från Google, se 1b.5.
- **Lästa sidor** (WebFetch): discanalys.com, personlighet.se (DISC-sidan, röd, grön), mittjag.se (färger, röd), lavendla.se (röd), asfaltblomman.se (röd), duochjobbet.se (röd), mabra.com, utbildning.se, elerno.se, synvinkeln.se, cv-mallen.se, logiktester.se, akavia.se. **Gick inte att läsa:** mindler.se (spärrad), personlighetsprofilen.se (402), framtid.se (403). Deras titlar och placering är med, innehållet inte.
- Ordtalen är ungefärliga, uppskattade på huvudtexten utan meny och sidfot.

### 1b.1 Planens antaganden mot SERP:en

| Antagande i planen | Vad SERP:en visar | Följd |
|---|---|---|
| "Vilken färg är jag" gäller ofta kläder och smink | Fel. Autocomplete: test gratis, test, **personlighet**, quiz, **som person**, **vilken personlighetsfärg är jag**, och bara två om färganalys och "vilken färg passar jag i". Resultatlistan är framtid.se, dagensvinkel.se, synvinkeln.se, bonuswebb.se, johannanordstrom.se: alla personlighet. Synvinkeln lägger till ett stycke om klädfärger för att täcka resten | Frågan tas i hubben (snabbsvar, FAQ, description). En mening i hubben skiljer på personlighetsfärg och färganalys. Risk 1 sänks |
| Blå har nästan ingen efterfrågan | Fel. Fil b: 480 i månaden, lika mycket som röd och grön | Blå i våg 1 som fullvärdig sida, titeln leder med sökordet |
| Konkurrensen är bloggar och quizsidor på 800 till 1 500 ord | Stämmer i stort. Bredast är discanalys.com (cirka 2 000 ord, ingen test, inga källor), lavendla.se och asfaltblomman.se på röd (1 300 till 1 500). Färgtopplistan domineras av sajter **byggda kring färger**: personlighet.se, mittjag.se, personlighetsprofilen.se, discanalys.com. De har en sida per färg och binder ihop dem | Hubb plus fyra färgsidor är rätt form, det är så vinnarna är byggda |
| JobCannon är huvudkonkurrenten | Nej, inte på svenska färgord. JobCannon syns på "personlighetstest färg gratis" (aurafärg) och i engelska index, men på "röd personlighet" och "färg personlighet" i svenskt index ligger svenska sajter före | Vi mäter oss mot personlighet.se, mittjag.se, discanalys.com och mindler.se, inte mot JobCannon |
| "Personlighetstest" är ett annat behov än färg | Delvis fel. Autocomplete för "personlighetstest" ger **"personlighetstest färg" som andra förslag**, före "gratis". En stor del av dem som söker huvudordet vill ha färger | Verktyget får länken till hubben (T7) tidigare om P5-fönstret tillåter, och hubben ska ha provet högt |

### 1b.2 Det som gäller alla färgsidor hos konkurrenterna

Ingen av de lästa färgsidorna har:

1. **Ett test i sidan.** personlighet.se och mittjag.se länkar till ett 16-typstest på en annan sida (det ger alltså inte ens en färg). discanalys.com säljer PDF och certifiering. Bara elerno.se (10 frågor) och quizsidorna (framtid.se, prismatest.com, utbildning.se) har ett färgtest, och de har nästan ingen text.
2. **Källor.** Ingen färgsida citerar forskning. Lavendla (legitimerad psykolog) erkänner i FAQ att stödet är svagt men skriver ändå yrkeslistor. MåBra (2018) nämner kritik i en mening. Synvinkeln anger källor utan länkar och siffror som "35 till 40 % gröna i Sverige" utan ursprung.
3. **Vad färgen bygger på.** Alla beskriver färgen som en egen typ ur DISC. Ingen säger vilka mätbara drag den motsvarar.
4. **Ärlighet om yrken.** duochjobbet, asfaltblomman, lavendla och mittjag har yrkeslistor ("advokat, polis, VD" för röd) utan stöd.

Vanliga delar hos de bästa färgsidorna, som läsaren alltså förväntar sig: känna igen en färg, styrkor, svagheter/fallgropar, på jobbet, under stress, kombinationer med andra färger, FAQ (4 till 12 frågor). personlighet.se har dessutom "Så bemöter du en röd" och "Kända röda profiler", som vi inte gör (regel 7 i 2.0, och kända personer kan vi inte testa).

**Vår vinkel på varje färgsida:** provet i sidan, färgen förklarad som två drag ur femfaktormodellen, källor i löptext, svagheter utan värdering, blandningarna (mittemellan och två färger) och ett ärligt svar på frågan om jobb: färgen räcker inte för att säga vilka jobb som passar, men hela testet jämför hela profilen med Arbetsförmedlingens 21 yrkesområden på forskningsgrund (`innehall-yrkesomraden.md`, Wilmot och Ones 2021). Det är den enda sidan i SERP:en som svarar på "röd personlighet jobb" utan att hitta på.

### 1b.3 Per sida

#### P1 hubben: "färg personlighet", "personlighetstest färg", "personlighetstyper färg"

**SERP (svenskt index, samma sidor på alla tre orden):** 1 discanalys.com/personlighetstest-farger, 2 personlighet.se/disc-personligheter, 3 utbildning.se DISC-test, 4 elerno.se färgtest, 5 framtid.se "Vilken färg är jag?", 6 prismatest.com/sv, 7 mindler.se (psykolog förklarar DISC), 8 personlighetsprofilen.se, 9 synvinkeln.se, 10 ideally.se, och MåBra.

| Konkurrent | Typ, längd | Täcker | Saknar |
|---|---|---|---|
| discanalys.com | Säljsida för DISC-konsult, cirka 2 000 ord, ingen FAQ, inget datum | Fyra färger, åtta färgpar, tolv DISC-profiler, jobb och team | Test, källor, kritik, författare |
| personlighet.se/disc-personligheter | Översikt, cirka 250 ord | Fyra färgkort, länkar till färgsidorna | Test i sidan (länkar till 16-typstest), källor; har ändå en ärlighetsrad "inte ett vetenskapligt diagnosinstrument" |
| utbildning.se | Quiz plus kurslistor, cirka 40 ord text | DISC-quiz gratis | Allt utom quizet |
| elerno.se | Färgquiz, cirka 600 ord, 10 frågor, inget konto | Dominerande färg med fördelning | Källor, kritik, vad färgen mäter |
| synvinkeln.se | Bloggartikel 2026-06, cirka 1 000 ord, FAQ 6 | Färgerna, "vilken är vanligast", klädfärger, kritik, rekrytering | Test, länkade källor, siffrorna saknar ursprung |
| mabra.com | Artikel 2018, cirka 500 ord | Fyra färger, en mening kritik | Allt annat, gammal |

**Autocomplete och relaterade frågor:** färg personlighet test, färg personlighetstest gratis, personlighet färger förklaring, färger personlighet kritik, färger personlighet bok, personlighetstest fyra färger, personlighetstest med färger, disc personlighetstest färger, disc färger beskrivning, personligheter färger passar ihop, personlighetsdrag färger, personlighetstyper djur, vilken färg är jag (personlighet, som person, test gratis), vilken personlighetsfärg är jag, röd gul grön blå personlighet (test, bok).

**Så slår vi dem:** enda sidan i topp 10 med både ett riktigt test och förklarande text med källor. Snabbsvaret svarar på "vilken färg är jag" direkt. Ett eget avsnitt om kritiken (ordet söks), en tabell DISC mot Big Five som ingen annan har, och ett ärligt svar på "vilken färg är vanligast" (ingen pålitlig svensk siffra finns, vi publicerar vår när normen bär). Längd **2 200 till 2 800 ord**, över discanalys.com, utan att fylla ut: bredden kommer från kritiken, forskningen, djuren och blandningarna.

#### P2 till P5 färgsidorna: "röd/grön/gul/blå personlighet"

**SERP "röd personlighet" (svenskt index):** 1 personlighet.se/rod, 2 discanalys.com, 3 mindler.se/…/rod-personlighet, 4 personlighet.se/disc-personligheter, 5 duochjobbet.se, 6 personlighetsprofilen.se/rod-personlighet, 7 mabra.com, 8 lavendla.se, 9 mittjag.se/farger/rod, 10 asfaltblomman.se. Grön, gul och blå kunde inte hämtas i svenskt index innan spärren, men personlighet.se, mittjag.se, mindler.se och personlighetsprofilen.se har samma uppsättning per färg, så vi räknar med samma konkurrenter.

| Konkurrent (röd) | Längd | Struktur | Saknar |
|---|---|---|---|
| personlighet.se/rod (etta) | cirka 600 ord, FAQ 4 | Vad är röd, känna igen, styrkor och fallgropar, på jobbet, relationer, stress, så bemöter du, kända profiler, FAQ. Premiumrapport 79 kr | Test i sidan, källor, datum, författare, kombinationer |
| lavendla.se | 1 300 till 1 500 ord, FAQ 12 | DISC, egenskaper, styrkor, utmaningar, kommunikation, team, förändring, ledare, yrken, motivation, kombinationer | Test, källor; terapiförsäljning tar plats |
| asfaltblomman.se | cirka 1 500 ord, uppdaterad 2024 | Karaktärsdrag, bemötande, för- och nackdelar, yrkesliv, relationer | FAQ, källor, kombinationer |
| duochjobbet.se | cirka 850 ord, 2025 | Vad röd innebär, styrkor, svagheter (otålighet, konflikter, stress), samarbete, yrken | FAQ, källor, test |
| mittjag.se | 400 till 450 ord | Styrkor, blinda fläckar, energi, på jobbet, fyra undertyper, kombinationer med gul, grön, blå | FAQ, källor; test är 16 frågor på annan sida |

**Autocomplete, samma mönster för alla fyra:** {färg} personlighetstyp, {färg} personlighet egenskaper, {färg} personlighet svagheter, {färg} personlighet jobb, {färg} personlighet passar med, {färg} personlighet kärlek, {färg} personlighetsfärg, och parfrågorna (röd blå, blå grön, grön gul, röd och gul). Gul har dessutom **gul personlighet chef** och **gul personlighet disc**, grön har **grön gul personlighet**.

**Så slår vi dem:** rubrikerna använder sökarens ord (egenskaper, styrkor och svagheter, på jobbet, passar med), provet står i sidan, blandningarna med grannfärgerna är egna avsnitt (bara mittjag och lavendla har dem, kortare), och "jobb" besvaras ärligt i stället för med en yrkeslista. Längd **1 600 till 2 000 ord** per färg, över lavendla och asfaltblomman, med eget innehåll per färg (regeln om högst en tredjedel gemensam text i risk 6 gäller). FAQ 5 till 6. "Kärlek" tas inte: det ligger utanför jobbcoach.ai och vi har inget att säga om det.

#### P6 guiden: "personlighetstest rekrytering", "personlighetstest jobb"

**SERP:** akavia.se (cirka 1 100 ord, forskare citerade, 14 certifierade test, kallar DISC och MBTI ocertifierade), kollega.se, logiktester.se/personlighetstest (cirka 1 100 ord, uppdaterad oktober 2026, sex länkade källor, MAP, Alva, Aon, eget gratistest med 50 påståenden utan konto, PRO 99 kr), psykologisk-metod.se, cojn.se, psykologiskatest.se, neurobics.se, master.se, cv-mallen.se, plugget.se.

**Autocomplete:** personlighetstest rekrytering exempel, personlighetstest rekrytering gratis, tester rekrytering kritik, tester rekrytering försäkringskassan, tester rekrytering arbetsförmedlingen, tester rekrytering chef, personlighetstest jobbintervju, personlighetstest jobb gratis, alva labs personlighetstest exempel.

**Läget:** guiden har redan cirka 3 550 ord, en tabell Big Five mot typtest och en FAQ om DISC och MBTI. Den är dubbelt så lång som de som rankar. Position 58 beror alltså inte på längd. logiktester.se är vår närmaste kopia (samma vinkel, eget test, färska källor). **Ingen av konkurrenterna tar upp Hogan eller Thomas**, så T1 och T2 är rätt tillägg. T3 (färgtester i rekrytering) bekräftas av autocomplete "tester rekrytering kritik". Se ändringen av T4 i P6.

#### P8 verktyget: "personlighetstest", "personlighetstest gratis", "big five test svenska"

**SERP:** 16personalities.com (svensk version), personlighet.se/test (16 typer, gratis, rapport 79 kr), prismatest.net/sv (48 frågor), cv-mallen.se/gratis-personlighetstest (**Big Five, 120 påståenden, gratis, kräver konto**: samma upplägg som vårt fördjupade, men gratis), jobcannon.io/sv Big Five (50 frågor), logiktester.se (50 IPIP-påståenden, inget konto), skadekompassen.se (Mini-IPIP, 20 påståenden), diagnostest.se (TIPI, 10).

**Autocomplete:** personlighetstest färg (andra förslaget), personlighetstest big five, personlighetstest big five gratis, big five test svenska gratis, big five test svt, personlighetstest gratis svenska, personlighetstest svt (SVT:s serie "Din personlighet", obekräftat om testet finns kvar).

**Följd:** verktyget är skyddat, så inget ändras här utöver T7. Men två tillägg läggs till T7 i samma omgång (P8): en FAQ "Finns det ett gratis Big Five-test på svenska?" (tar "big five test svenska", där guiden i dag syns på position 42 med fel sida) och länken till hubben. cv-mallen.se är den konkurrent att bevaka: samma modell, samma längd som vårt Fördjupade, men gratis.

### 1b.4 Nya söktermer att bevaka, per sida (utan överlapp)

| Sida | Nya termer från autocomplete och SERP (utöver Keyword Planner i 1.1) |
|---|---|
| Hubben | vilken färg är jag, vilken färg är du, vilken färg är jag test gratis, vilken personlighetsfärg är jag, personlighet färger förklaring, färger personlighet kritik, personlighetstest fyra färger, personlighetstest med färger, personlighetsdrag färger, personligheter färger passar ihop, personlighetstyper djur, disc färger beskrivning, röd gul grön blå personlighet (test, bok) |
| Röd | röd personlighetstyp, röd personlighet egenskaper, röd personlighet svagheter, röd personlighet jobb, röd personlighetsfärg, röd och gul personlighet, gul röd personlighet |
| Grön | grön personlighetstyp, grön personlighet egenskaper, grön personlighet svagheter, grön personlighet jobb, grön personlighet passar med, grön och blå personlighet, blå grön personlighet (flyttas från K3) |
| Gul | gul personlighetstyp, gul personlighet egenskaper, gul personlighet svagheter, gul personlighet jobb, gul personlighet chef, gul personlighet passar med, gul personlighetsdrag, gul personlighetsfärg, gul och grön personlighet, grön gul personlighet |
| Blå | blå personlighet (huvudord), blå personlighetstyp, blå personlighet egenskaper, blå personlighet svagheter, blå personlighet jobb, blå personlighet passar med, blå färg personlighet, personlighetstyper blå, blå röd personlighet, röd blå personlighet |
| Guiden | personlighetstest jobbintervju, tester rekrytering kritik, personlighetstest rekrytering gratis, hogans personlighetstest, thomas test personlighetstest |
| Verktyget | personlighetstest big five, personlighetstest big five gratis, big five test svenska (gratis), personlighetstest gratis svenska |

**Fördelningsregel för parfrågorna:** varje färgsida äger blandningen med grannfärgen som kommer efter den i ordningen röd, gul, grön, blå och runt: röd och gul tas av röd, gul och grön av gul, grön och blå av grön, blå och röd av blå. Det följer produktens grannfärger (röd och grön är inte grannar, gul och blå inte heller). Hubben tar frågorna med alla fyra färger och paren i motsatta hörn (röd grön, gul blå), som inte finns som blandning i produkten. Den andra färgsidan i paret länkar till ägaren med färgnamnet som ankare.

*(12-15)* **Ägarens skärmdumpar från Google** (sv) ersätter det vi inte kunde läsa, se 1b.5.

**Inte för oss:** "{färg} personlighet kärlek", "färger personlighet bok" (Eriksons bok, vi återger den inte), "disc test gratis" som titel (vi har inget DISC-test; ordet står bara i brödtext), "vilken färg passar jag i" och "färganalys" (kläder).


### 1b.5 Ägarens Google-data 12-15: DISC, AI-översikten, Big Five och 16 typer

**Underlag:** ägarens skärmdumpar från Google (sv). Autocomplete "personlighetstest": färg, gratis, big five, rekrytering, svt, färg gratis; i ett annat läge 16 personligheter, jobb, mbti, femfaktormodellen test, 16 personlighetstest. Autocomplete "personlighetstest färg": vilken färg är jag test gratis, disc test, röd/grön/gul/blå personlighet, disc test gratis, disc test färger, personlighetstest färg gratis, disc personlighetstest, 16 personalities. "Andra söker även efter": DISC-analys, Personlighetstyp, Myers-Briggs, 16PF, 16Personalities, INFP, Saco, Femfaktorteorin, utbildning.se. SERP "personlighetstest färg" har filterchippen Betydelse, Förklaring, Gratis, Grön, Röd och en AI-översikt som bygger på DISC Analys, Elerno, utbildning.se och discanalys.com. SERP "personlighetstest" har 16Personalities etta och en AI-översikt med källorna cv-mallen.se (Big Five), utbildning.se (DISC), Saco, Framtid.se och SVT Nyheter ("vid rekrytering ... tolkas försiktigt").

**(a) Blå** är fullvärdig färgsida i våg 1 (1.3, 5.1). Chippen Grön och Röd visar att Google redan delar färgfrågan per färg, vilket bekräftar hubb plus färgsidor.

**(b) DISC-orden. Avgörande:**

| Sökterm | Vem tar den | Hur |
|---|---|---|
| disc test färger, disc personlighetstest, DISC-analys (som förklaring) | **Hubben** | H2 "DISC och färgerna: var kommer de ifrån?" (P1 punkt 5) med definition och skillnad mot vårt test, plus FAQ "Är det här ett DISC-test?" (svar: nej, och varför). Beskrivande, aldrig i title, seoTitle, description eller bild |
| vilken färg är jag test gratis | **Hubben** | Snabbsvaret "Vilken färg är jag?" och provet direkt under (redan i P1). Description börjar med "Vilken färg är du?" |
| disc test, disc test gratis | **Ingen sida nu.** Kandidat i våg 3: förklarande artikel "DISC-test: vad det mäter, vad forskningen säger och skillnaden mot Big Five" | Den som söker "disc test gratis" vill göra ett DISC-test, och det har vi inte. En sida med DISC-test i titeln skulle antingen locka med något vi inte har eller ranka sämre än utbildning.se och discanalys.com, som har testet. Villkor: ägaren tar fram volymen i Keyword Planner (finns inte i fil a eller b), och sidan får "DISC" i titeln bara som ämne, med raden "vi har inget DISC-test" före provet. Hubben behåller "disc test färger"; den förklarande sidan tar "disc test", "DISC-analys" och "disc modellen". Ankare mellan dem: "DISC-modellen" till den förklarande sidan, "personlighet och färg" till hubben |

**(c) Så blir vi källa i AI-översikterna.** Översikten på "personlighetstest färg" citerar i dag DISC-sajter och skriver att grön är "pålitlig" och blå "noggrann", alltså precis det vi visar inte stämmer (regel 5 i 2.0, research-farg-djur 3.4). Ingen källa i översikten säger vad färgerna mäter eller vad forskningen säger. Den luckan är vår. Så skriver vi:

1. **En definitionsmening per begrepp**, först i sitt avsnitt och självbärande: "Färgen är en förenklad bild av två personlighetsdrag: hur utåtriktad du är och hur rak eller omtänksam du är mot andra." Samma mönster för DISC, femfaktormodellen, mittemellan och varje färg ("Blå personlighet betyder hos oss eftertänksam och rak.").
2. **Listor och tabeller** som går att lyfta rakt av: de fyra färgerna i en lista med två drag var; tabellen DISC mot Big Five; tabellen "vad färgen säger / inte säger".
3. **Frågeformade H2 och FAQ** med svar i första meningen ("Är blå noggrann? Nej, inte i sig.").
4. **Ärlighet om forskningsläget med namngivna källor**, på samma sätt som SVT-citatet som översikten på "personlighetstest" lyfter: KI (Bo Melin), Akavia (Magnus Lindwall), Adda 2024, korrelationerna. AI-översikter väljer gärna den källa som säger "tolkas försiktigt", och det är bara vi som säger det på färgsidorna.
5. **Blå och grön som egna luckor:** blå-sidans H2 "Är blå noggrann?" och grön-sidans "Är grön samma sak som lugn och stabil?" med svaret i första meningen och korrelationen i andra. Ingen konkurrent eller översikt säger det i dag.
6. Vi mäter det: AI-översiktens källor för "personlighetstest färg", "blå personlighet" och "grön personlighet" läses av ägaren vid avläsningarna 2027-01-19 och 2027-02-16 (skärmdump räcker).

**(d) femfaktormodellen test, big five.** Autocomplete finns ("personlighetstest big five", "femfaktormodellen test", "Femfaktorteorin" i relaterat), men volymen i filen är låg (ocean 10, big five-varianter ~0, "big five test svenska" 44 visningar i GSC). **Avgörande: ingen egen sida.** Verktyget tar ordet genom T7b (FAQ "Finns det ett gratis Big Five-test på svenska?") och genom sitt befintliga avsnitt om femfaktormodellen, som inte ändras. Om det avsnittets rubrik saknar orden "Big Five" eller "femfaktormodellen" läggs en mening till under den, inte en ny rubrik (bara tillägg). Ny prövning vid 28-dagarsavläsningen av verktyget: har "big five"-frågorna över 100 visningar i månaden på verktyget prövas "Big Five" i titeln enligt planen 2026-12-14 (4.9), med ägarens ja.

**(e) 16 personligheter, MBTI, Myers-Briggs, INFP, 16PF.** **Bekräftat: ingen egen sida** (ägarens linje). 16Personalities är etta på huvudordet och äger typfrågan, och vi mäter inga typer. Hubben behåller FAQ "Är det här ett Myers-Briggs-test?" och verktyget nämner typtester bara i jämförelsen med Big Five. Saco och Framtid.se i översikten visar att studie- och yrkesval är en egen avsikt; den tas av yrkesområdena i hela testet, inte av en artikel nu.

---

## 2. Sidlistan i prioritetsordning

Gemensamt för alla nya artiklar:

- Skrivs enligt `feedback_article_workflow`: SERP-benchmark per huvudsökord före skrivandet (steg 1b, mållängden sätts mot de två eller tre bästa, inte mot en fast siffra), svenska källor verifierade i originalet, vi-form, varierad meningslängd, inga tankstreck, slop-kontroll med grep.
- Frontmatter: `seoTitle` högst 60 tecken (alla mätta nedan), `description` 110 till 158 tecken (alla mätta), 4+ taggar, 5 till 6 `faq` med lika många synliga `<FAQItem>`. Tabeller i JSX, aldrig markdowntabeller.
- Schema: BlogPosting, FAQPage, Speakable och BreadcrumbList kommer automatiskt ur artikelmallen. **Ingen HowTo**: ingen av sidorna är en stegguide mot ett resultat.
- Bild enligt "På bordet" (`reference_article_image_standard`): underlag i `docs/qa/artikelbilder/underlag/<slug>.json`, `npx tsx scripts/artikelbild/artikelbild.ts <slug>`, `<slug>-v2.webp` 1536 × 1024 under 120 kB, etikett 2 till 4 ord, ingen rubrik, ämnets färg ur koden, varje textrad ordagrant ur artikeln, `imageAlt` alltid. Inga leverantörsnamn, inget "Erikson", inget "DISC" i bilden.
- Snabbtestet bäddas in med `<Personlighetsprov />` så att `source_slug` mäter varje sida. Färgkorten kräver att `Fargkort` och `Djur` registreras i MDX (kodsteg, avsnitt 5).
- Konverteringen leder: provet står högt, inte sist.

### 2.0 Vad som får och inte får påstås (gäller alla sidor)

**Får stå:**

- Färgen är en förenklad bild av två av fem personlighetsdrag: hur utåtriktad du är och hur rak eller omtänksam du är mot andra (Utåtriktning och Vänlighet i Big Five).
- Färgerna liknar dem du kanske känner igen från DISC och boken *Omgiven av idioter*, men det här är vår egen indelning ur ett annat test, femfaktormodellen. Det är inte ett DISC-test. (Brödtext, aldrig rubrik, titel eller bild.)
- Personlighetsdragen är glidande skalor. Nära mitten kan du hamna i en grannfärg nästa gång, och en del får två färger eller "mittemellan".
- Jämförelsen gäller "hur jobbsökare brukar svara" och är preliminär tills fler gjort testet (beslut 2).
- Djuren är bilder till färgerna. Vi använder den uppsättning folk känner igen (ägarens beslut, `feedback_etablerat_fore_eget`), med egna texter och egna illustrationer.
- Forskningsläget med källa: KI (Bo Melin), Akavia 2021 (Magnus Lindwall), VoF:s Årets förvillare 2018, Adda 2024 kräver Big Five i offentlig upphandling, Akavia 2021 om 14 certifierade test som alla bygger på femfaktormodellen, korrelationerna DISC mot Big Five 0,4 till 0,7 (Everything DiSC Research Report, Dekker och van Thiel 2021). Uppgifter märkta [A] i researchen kontrolleras i original innan de citeras.

**Får inte stå:**

1. Att det är ett DISC-test, en DISC-profil, Insights eller Eriksons färger, eller "officiellt". Inga Insights-namn (Fiery Red, Sunshine Yellow, Earth Green, Cool Blue), ingen text som parafraserar Erikson.
2. Att färgen är vetenskapligt validerad. Det är Big Five-måtten som har forskningsstöd, inte indelningen i färger.
3. Att färgen förutsäger prestation, passar för vissa yrken, används i urval eller att arbetsgivare söker en viss färg. Alltså inga avsnitt "jobb för röda".
4. Att någon "är" en färg, eller procentsatser som "80 % har två färger".
5. Blå som noggrann, strukturerad, analytisk, ordningsam eller detaljorienterad. Grön som pålitlig, stabil, lojal eller trygg. Sådana ord kommer bara ur personens Samvetsgrannhet och Stabilitet.
6. Djurens rykte som egenskaper: bävern är inte flitig, golden retrievern inte lojal, lejonet inte modigt, uttern inte lekfull.
7. Hur andra färger "ska hanteras". Ingen "så hanterar du en röd kollega". Texterna talar till läsaren om läsarens egen färg.
8. Procent av befolkningen eller fördelning mellan färgerna innan normen bär (se 2.1, avsnittet om fördelning).
9. Inget som lovar att färgen syns utan konto.

### P1. Hubben: `/artiklar/personlighet-farg` (ny)

| Fält | Innehåll |
|---|---|
| Typ | Artikel med inbäddat test, hubb för färgklustret |
| Huvudsökord | färg personlighet / personlighet färg (880) |
| Närliggande | personlighetstest färg 720, personlighetstyper färg 260, färg personlighetstest 210, personlighetstest färg gratis 110, personlighetsfärg, olika färger personligheter, personlighet i färger, färgers betydelse personlighet, 4 färger personlighet. *(SERP 12-15)* Plus: vilken färg är jag/du (test gratis, personlighet), vilken personlighetsfärg är jag, personlighet färger förklaring, färger personlighet kritik, personlighetstest fyra färger, personlighetstest med färger, personligheter färger passar ihop, personlighetstyper djur, röd gul grön blå personlighet test |
| Avsikt | Förstå färgerna och få veta sin egen |
| H1 (`title`) | Personlighet och färg: vad röd, gul, grön och blå säger om dig i jobbet |
| seoTitle (55) | *(SERP 12-15)* Personlighetstest färg: är du röd, gul, grön eller blå? |
| description (155) | *(SERP 12-15)* Vilken färg är du? Röd, gul, grön eller blå säger något om två av dina fem personlighetsdrag. Gör testet gratis och se vad färgen betyder och inte betyder. |

*(SERP 12-15) Varför ny seoTitle:* "Personlighetstest färg" har både "personlighet" och "färg" i en fras och matchar 720 plus 110 plus 210 ordagrant, och frågeformen "röd, gul, grön eller blå?" är den som discanalys.com (etta) använder och som autocomplete visar. Den gamla seoTitlen sa "(test)" i en parentes, som lätt trunkeras i mobil. Description börjar med frågan som söks ("vilken färg är du/jag"). Ankarregeln i 4.1 påverkas inte: titeln är inget ankare.

**Disposition:**

1. Ingress, tre meningar: vad färgerna är hos oss, att testet är gratis, att färgen syns med gratiskonto.
2. Snabbsvar-ruta, H2 "Snabbsvar: vilken färg är jag?" *(SERP 12-15: "jag" i stället för "du", det är så frågan söks)*. Fyra rader, en per färg med typnamn och en mening, plus "mittemellan". Sist en mening: letar du efter vilka färger som klär dig är det färganalys, något annat än personlighetsfärg.
3. H2 "Gör testet: 20 påståenden, ungefär tre minuter". `<Personlighetsprov />`. En rad före: färgen räknas fram direkt och syns när du skapar ett gratiskonto, och dina svar följer med till hela testet.
4. H2 "De fyra färgerna i jobbet". Fyra färgkort (`Fargkort` med djur) med typnamn, kortraden och länk till färgens sida. Texterna ur `innehall-farg-och-delar.md` (`kort`, `beskrivning`).
5. H2 "DISC och färgerna: var kommer de ifrån?" *(12-15, se 1b.5: rubriken tar "disc test färger" och "disc personlighetstest" beskrivande)*. En definitionsmening först: "DISC är en modell från 1928 som delar in beteende i fyra stilar; färgtester bygger oftast på den." Sedan skillnaden mot vårt test i en kort lista (DISC: fyra stilar, ofta tvingade val; vårt: femfaktormodellen, glidande skalor, färgen är två av fem drag). Den tvåaxliga modellen är gammal och fri (Marston 1928, Merrill och Reid 1981), DISC och färgerna i *Omgiven av idioter* bygger på den. Beskrivande, inga citat ur Erikson.
6. H2 "Så räknar vi fram din färg". Ett diagram med Utåtriktning på ena axeln och Vänlighet på den andra, fyra fält, en mittzon. Förklaring av mittemellan och två färger. "Jämfört med hur jobbsökare brukar svara."
7. H2 "Det här säger färgen inte". De tre andra dragen (Samvetsgrannhet, Stabilitet, Öppenhet) och varför "blå är noggrann" inte gäller hos oss. Länk till `/verktyg/personlighetstest` för hela profilen.
8. H2 "Kritiken mot färgerna: vad säger forskningen?" *(SERP 12-15: "färger personlighet kritik" finns i autocomplete, ingen konkurrent har ett eget avsnitt)*. KI, Akavia, VoF. En JSX-tabell med DISC mot Big Five (två studier, sambanden). Slutsatsen: färgerna fångar två drag ganska väl, inte mer.
9. H2 "Används färgtester i rekrytering?". Adda 2024 kräver Big Five, certifierade test bygger på femfaktormodellen, KI om att DISA/DISC förekommit. Länk till guiden och till MAP- och Alva-artiklarna.
10. *(SERP 12-15, ny)* H2 "Två färger och mittemellan". De fyra blandningarna mellan grannfärger i en mening var, med länk till den färgsida som äger blandningen (1b.4). mittjag.se har sex egna kombinationssidor; vi tar frågan med en översikt och låter färgsidorna fördjupa.
11. *(SERP 12-15, ny)* H2 "Vilken färg är vanligast?". Ärligt: det finns ingen pålitlig svensk siffra, och siffror som cirkulerar (till exempel "35 till 40 procent gröna") har inget angivet ursprung. Vi publicerar vår egen fördelning när normen bär (4.3 punkt 3). Ingen siffra före dess (regel 8 i 2.0). Avsnittet byts mot tabellen i våg 3.
12. H2 "Personlighetstyper och djur: lejon, utter, golden retriever och bäver" *(SERP 12-15: rubriken tar "personlighetstyper djur")*. Varför djur, vilken färg som har vilket djur, att djuret är en bild och inte ett drag.
13. H2 "Dela din färg". Vad delningen visar (bara det du valt, ingen siffra), länk till exempelrapporten.
14. FAQ, sex frågor: Vilken färg är jag? Är det här ett DISC-test? Kan man ha två färger? Varför syns färgen först med ett konto? Vilka färger passar ihop? *(SERP 12-15, ersätter "Är färgtestet gratis?", som redan besvaras i ingressen och snabbsvaret; svaret talar om läsarens egna drag, inte om hur andra färger ska hanteras)* Är det här ett Myers-Briggs-test?

**Inbäddat:** snabbtestet, fyra färgkort med djur, axeldiagrammet (ny enkel SVG eller `Spannbild` om den passar), länk till exempelrapporten.
**Länkar ut:** de fyra färgsidorna (ankare "röd personlighet" osv.), `/verktyg/personlighetstest` ("personlighetstest", "hela profilen"), personlighetstest-jobb-guide ("personlighetstest vid rekrytering"), map-test-personlighetstest, alva-labs-personlighetstest, `/personlighet/exempelrapport`.
**Länkar in:** färgsidorna, guiden, rekryterarinsikten, verktyget, arbetspsykologiska-tester (avsnitt 3 och 4).
**Bild:** etikett "Färgerna i jobbet". På bordet ligger de fyra färgkorten med typnamn och kortrad, ordagrant ur avsnitt 4.
**Längd:** *(SERP 12-15)* 2 200 till 2 800 ord. Bredast i topp 10 är discanalys.com med cirka 2 000 ord utan test och källor; synvinkeln.se har cirka 1 000, personlighet.se cirka 250. Bredden kommer från kritiken, forskningstabellen, blandningarna, djuren och frågan om vanligast, inte från utfyllnad.
**Konkurrenter att slå:** discanalys.com och personlighet.se/disc-personligheter (topp två på alla tre huvudorden), därefter mindler.se och elerno.se (1b.3).

### P2. `/artiklar/rod-personlighet` (ny)

| Fält | Innehåll |
|---|---|
| Typ | Artikel, del av färgklustret |
| Huvudsökord | röd personlighet / personlighet röd (480) |
| Närliggande | personlighetstest röd, röd och gul personlighet, gul röd personlighet. *(SERP 12-15)* Plus: röd personlighetstyp, röd personlighet egenskaper, röd personlighet svagheter, röd personlighet jobb, röd personlighetsfärg. "röd blå personlighet" går till blå och "röd grön" till hubben (1b.4) |
| Avsikt | Vad betyder det att vara röd |
| H1 | Röd personlighet: Pådrivaren, och vad det betyder i jobbet |
| seoTitle (51) | *(SERP 12-15)* Röd personlighet: egenskaper, styrkor och svagheter |
| description (155) | *(SERP 12-15)* Röd personlighet, Pådrivaren: utåtriktad och rak. Se egenskaperna, styrkorna och svagheterna i jobbet, blandningarna med gul och blå och hur du testar dig. |

*(SERP 12-15) Varför:* "egenskaper" och "svagheter" är de två första beskrivande förslagen i autocomplete för alla fyra färger, och ettan (personlighet.se) har "styrkor och fallgropar". "Baksidor" söks inte. Typnamnet står kvar i H1 och description.

**Konkurrenter att slå (röd):** personlighet.se/rod (etta, cirka 600 ord, FAQ 4), mindler.se (psykolog, kunde inte läsas), lavendla.se (1 300 till 1 500 ord, FAQ 12), mittjag.se/farger/rod (kombinationer), asfaltblomman.se (1 500 ord). Se 1b.3.

**Disposition (mall för alla fyra färgsidor)** *(SERP 12-15: rubrikerna använder sökarens ord, två nya avsnitt, ordningen följer personlighet.se:s, som rankar etta)*:

1. Ingress och snabbsvar, H2 "Snabbsvar: vad är en röd personlighet?". Två drag: mer utåtriktad och mer rak än jobbsökare brukar vara.
2. H2 "Ta reda på din färg". `<Personlighetsprov />`, flyttat upp från sist *(SERP 12-15: ingen konkurrent har provet i sidan; det är skälet att stanna, och 2 i "Gemensamt" säger att provet står högt)*. Ett kort stycke före om att färgen syns med gratiskonto.
3. H2 "Röd personlighet: egenskaper och så blir man röd i testet". Axeldiagrammet med det röda fältet markerat. Mittzonen och grannfärgerna. Hur röd märks i vardagen (motsvarar konkurrenternas "så känner du igen en röd", men om läsaren själv).
4. H2 "Styrkor i jobbet". Ur `farg.rod.iJobbet` och `beskrivning`, utvecklat med vardagsexempel från arbetsplatsen.
5. H2 "Svagheter, och när de märks". Ur `farg.rod.baksidan`. Ärlig, utan värdering. *(SERP 12-15: "svagheter" i stället för "baksidan" i rubriken; texten får gärna säga baksida)*
6. *(SERP 12-15, ny)* H2 "Röd under stress". Hur Utåtriktning och rakhet brukar märkas när det kör ihop sig, utan att lova något om Stabilitet, som färgen inte mäter. Finns hos personlighet.se, duochjobbet.se och mittjag.se.
7. H2 "Röd och gul, röd och blå". Ur `tvaFarger.rod.gul` och `tvaFarger.rod.bla`. Röd och gul fördjupas här (röd äger paret, 1b.4); röd och blå får två meningar och länk till blå.
8. H2 "Vilka jobb passar en röd personlighet?" *(SERP 12-15, ersätter "Det röd inte betyder" som rubrik; innehållet står kvar)*. Konkurrenterna svarar med yrkeslistor. Vi svarar ärligt: röd är inte ledare, inte arg och inte bättre på sälj, och färgen räcker inte för att säga vilka jobb som passar. Det som forskningen kopplar till arbetsprestation är främst Samvetsgrannhet, som färgen inte mäter (Wilmot och Ones 2021). Hela testet jämför hela profilen med Arbetsförmedlingens 21 yrkesområden. Länk till verktyget. Ingen yrkeslista (regel 3 i 2.0).
9. H2 "Röd på en intervju eller i ett rekryteringstest". Hur Utåtriktning och Vänlighet brukar läsas av en rekryterare, med de publika rekryterarraderna (LASNING). Inga frågor ur det låsta frågeutbudet. Länk till guiden.
10. H2 "Lejonet". Varför röd har lejon, och att djuret är en bild.
11. Kort CTA tillbaka till provet om läsaren inte gjort det (länk till ankaret i punkt 2, inte ett andra prov).
12. FAQ, sex frågor: Vad kännetecknar en röd personlighet? Vilka svagheter har en röd personlighet? *(ny)* Vilken färg passar röd med? *(ny, svaret om läsarens egna drag, ingen instruktion om hur andra ska hanteras, regel 7)* Är röd samma sak som D i DISC? Vilket djur är röd? Kan färgen ändras? "Kan man vara både röd och gul?" besvaras i punkt 7 och stryks ur FAQ för att hålla sex.

**Inbäddat:** snabbtestet, färgkortet för röd med lejon, axeldiagrammet.
**Länkar ut:** hubben ("färgerna i personligheten"), gul och blå (grannfärgerna), grön, verktyget, guiden.
**Länkar in:** hubben, de andra färgsidorna, verktyget (via hubben), delningssidan (förslag i avsnitt 4.3).
**Bild:** etikett "Röd i jobbet", färgkortet för röd och raden "Utåtriktad och rak. Tar plats och driver på beslut."
**Särskilt för röd:** ordet "dominant" och "aggressiv" används inte. Ingen yrkeslista.
**Längd (alla färgsidor):** *(SERP 12-15)* 1 600 till 2 000 ord. De bredaste konkurrenterna har 1 300 till 1 500 (lavendla, asfaltblomman), ettan 600. Vi vinner på provet, källorna och blandningarna, inte på längden.

### P3. `/artiklar/gron-personlighet` (ny)

| Fält | Innehåll |
|---|---|
| Huvudsökord | grön personlighet (480) |
| Närliggande | grön personlighet test, grön och blå personlighet, blå grön personlighet (flyttas från K3). *(SERP 12-15)* Plus: grön personlighetstyp, grön personlighet egenskaper, grön personlighet svagheter, grön personlighet jobb, grön personlighet passar med. "röd grön" går till hubben, "grön gul" till gul (1b.4) |
| H1 | Grön personlighet: Lyssnaren, och vad det betyder i jobbet |
| seoTitle (52) | *(SERP 12-15)* Grön personlighet: egenskaper, styrkor och svagheter |
| description (146) | *(SERP 12-15)* Grön personlighet, Lyssnaren: eftertänksam och omtänksam. Se egenskaperna, styrkorna och svagheterna i jobbet och varför grön inte betyder stabil. |

**Konkurrenter att slå (grön):** personlighet.se/gron (cirka 600 ord, FAQ 4, beskriver grön som "pålitlig och tålmodig", alltså precis den sammanblandning vi rättar), mindler.se, personlighetsprofilen.se, mittjag.se. Samma struktur som röd.

Disposition som P2, med `farg.gron`, `tvaFarger.gron.gul`, `tvaFarger.gron.bla` och golden retrievern. *(SERP 12-15)* Grön och blå fördjupas i punkt 7 (grön äger paret), grön och gul får två meningar och länk till gul. Missuppfattningen får en egen H2 direkt efter punkt 3, "Är grön samma sak som lugn och stabil?": grön är inte samma sak som pålitlig, lugn eller stabil. Det mäts i Samvetsgrannhet och Stabilitet. Det är den vanligaste missuppfattningen i den svenska färgfloran, och vi säger det rakt. Bild: etikett "Grön i jobbet", färgkortet och raden "Eftertänksam och omtänksam. Låter andra tala till punkt och stöttar."

### P4. `/artiklar/gul-personlighet` (ny, våg 2, minst av färgerna med 390)

| Fält | Innehåll |
|---|---|
| Huvudsökord | gul personlighet (390) |
| Närliggande | *(SERP 12-15)* gul och grön personlighet, grön gul personlighet, gul personlighetstyp, gul personlighet egenskaper, gul personlighet svagheter, gul personlighet jobb, gul personlighet chef, gul personlighet passar med, gul personlighetsdrag, gul personlighetsfärg. "gul röd" går till röd, "röd gul grön blå personlighet test" till hubben (1b.4) |
| H1 | Gul personlighet: Kontaktskaparen, och vad det betyder i jobbet |
| seoTitle (51) | *(SERP 12-15)* Gul personlighet: egenskaper, styrkor och svagheter |
| description (150) | *(SERP 12-15)* Gul personlighet, Kontaktskaparen: utåtriktad och omtänksam. Se egenskaperna, styrkorna och svagheterna i jobbet, och varför gul inte betyder slarvig. |

**Särskilt för gul** *(SERP 12-15)*: autocomplete har "gul personlighet chef". Punkt 8 i mallen får en fråga till: "Är gul en bra chef?", besvarad på samma ärliga sätt som jobbfrågan (färgen säger inte det, chefskap hänger mer på andra drag och på erfarenhet).

Disposition som P2, med `farg.gul`, `tvaFarger.gul.gron`, `tvaFarger.gul.rod` och uttern. *(SERP 12-15)* Gul och grön fördjupas i punkt 7 (gul äger paret), gul och röd får två meningar och länk till röd. Missuppfattningen får en egen H2 direkt efter punkt 3, "Är gul slarvig?": gul är inte samma sak som ostrukturerad eller slarvig. Det populära "gul glömmer deadlines" är Samvetsgrannhet, inte färgen. Bild: etikett "Gul i jobbet".

### P5. `/artiklar/bla-personlighet` (ny, våg 1)

| Fält | Innehåll |
|---|---|
| Huvudsökord | blå personlighet (480, fil b) |
| Närliggande | personlighetstest blå, blå röd personlighet, röd blå personlighet. *(SERP 12-15)* Plus: blå personlighetstyp, blå personlighet egenskaper, blå personlighet svagheter, blå personlighet jobb, blå personlighet passar med, blå färg personlighet, personlighetstyper blå. "blå grön" går till grön (1b.4) |
| H1 | Blå personlighet: Iakttagaren, och varför blå inte betyder noggrann |
| seoTitle (50) | *(SERP 12-15)* Blå personlighet: egenskaper och myten om noggrann |
| description (157) | *(SERP 12-15)* Blå personlighet beskrivs ofta som noggrann. Hos oss betyder blå eftertänksam och rak. Se egenskaperna, svagheterna i jobbet och hur du testar din egen färg. |

*(SERP 12-15) Varför:* sökordet och "egenskaper" först, som för de andra färgerna; myten står kvar eftersom den är skälet att klicka på oss i stället för personlighet.se, som beskriver blå som noggrann.

Disposition som P2, men *(SERP 12-15)* en H2 "Är blå noggrann?" står direkt efter provet, före egenskaperna, eftersom det är den fråga som skiljer oss från alla andra blå-sidor. Blå och röd fördjupas i punkt 7 (blå äger paret), blå och grön får två meningar och länk till grön. Där står korrelationerna (DISC:s C mot Samvetsgrannhet 0,11 och −0,02) och vad det betyder: blå säger hur du är mot andra, inte hur du arbetar. Bävern får en mening om att den är en bild, inte ett drag. Bild: etikett "Blå i jobbet".

### P6. Tillägg i `personlighetstest-jobb-guide` (befintlig, rankar svagt)

Guiden ska äga K8. Den har 435 visningar och 0 klick på 28 dagar, position 58,8, så det finns lite att förlora men samma regel gäller: **bara tillagda rader**, inga ändringar i befintlig text, titel, description, H1 eller FAQ.

| Tillägg | Var | Innehåll |
|---|---|---|
| T1 | Nytt H3 sist i "Vanliga personlighetstest i svensk rekrytering" | **Hogan** (HPI, HDS, MVPI): vad testen mäter enligt Hogans egna sidor, format, tid. Tar "hogans personlighetstest" (30) |
| T2 | Nytt H3 efter T1 | **Thomas** (PPA och HPTI): vad det är, att PPA bygger på DISC-modellen och HPTI på femfaktormodellen, enligt Thomas egna sidor. Tar "thomas test personlighetstest" (40) |
| T2b | *(SERP 12-15)* Nytt stycke sist i T3 | En mening om att personlighetstester vid rekrytering kritiseras och var kritiken har fog (typtester, ocertifierade test), med länk till hubbens kritikavsnitt. Tar "tester rekrytering kritik" från autocomplete utan att ändra befintlig text |
| T3 | Nytt H2 efter "Big Five mot typtester" | "Färgtester och DISC i rekrytering". Tre korta stycken: att färgtester förekommer, att certifierade test och offentlig upphandling kräver Big Five (Adda 2024), och länk till hubben med ankaret "personlighet och färg" |
| T4 | Två nya FAQ sist, både i `faq:` och som `<FAQItem>` | "Används färgtester som DISC vid rekrytering?" och "Vad är skillnaden mellan Hogan, Thomas och MAP?". *(SERP 12-15)* Guiden har redan FAQ "Vad är skillnaden mellan Big Five och DISC eller MBTI?". Den första nya frågan ska därför svara på användningen (förekommer, inte certifierade, Adda-kravet), inte upprepa skillnaden, så att två FAQ inte säger samma sak |

Schema: FAQPage följer med de två nya frågorna. Bild: ingen ändring.

### P7. Tillägg i `/for-rekryterare/insikter/personlighet-i-urval` (befintlig)

B2B-ton, "insikter" och kollegor (`feedback_b2b_ton_rekryterare`). Bara tillägg.

| Tillägg | Var | Innehåll |
|---|---|---|
| T5 | Nytt H2 sist före avslutningen | "Färgmodeller i urvalet". Forskningsläget i fyra meningar (KI, Akavia, korrelationerna), Adda-kravet, och vad en färg kan användas till (samtalsunderlag i ett team) och inte (urval). Länk till hubben med ankaret "färgerna ur Big Five" |
| T6 | Sist i "Så ser hederlig användning ut i praktiken" | Länken till guiden med ankaret "personlighetstest vid rekrytering ur kandidatens perspektiv" (från planen 2026-12-14, punkt 11, om den inte redan är gjord) |

Det lämnar också över jobbsökarfrågorna på K8 till guiden, som planen 2026-12-14 ville.

### P8. Tillägg på `/verktyg/personlighetstest` (befintlig, skyddad)

P5 i bygget ändrar redan sidan (beslut-premium 5.1 till 5.4 och tilläggen I1, I3). Inget mer i samma fönster. **Efter** att backningsregeln för P5-ändringarna lästs av (14 dagar efter live) läggs en enda rad till:

- *(SERP 12-15)* T7b, i samma omgång: en ny FAQ sist, i `faq:` och som `<FAQItem>`, "Finns det ett gratis Big Five-test på svenska?". Tar "big five test svenska" (44 visningar på guiden i dag, position 42, fel sida) och "personlighetstest big five gratis" från autocomplete. Konkurrenterna på frågan: cv-mallen.se (120 påståenden, konto), logiktester.se och jobcannon.io (50), skadekompassen.se (20). Ingen befintlig text ändras.
- T7: en mening direkt efter FAQ-svaret "Vad är min färg och mitt djur?" eller i raden om färg och djur från I1: "Läs mer om [färgerna och vad de betyder](/artiklar/personlighet-farg)." Ingen annan text ändras.
- **2026-12-15, ägarens beslut:** T7 gjord nu i stället för i omgång 3, som `lank` efter FAQ-svaret "Vad är min färg och mitt djur?" ("Läs mer om färgerna och vad de betyder"). Svaret och FAQPage-schemat är orörda. Backningsregeln för sidan räknas från 2026-12-15, tillsammans med P5-ändringarna samma dag. T7b ligger kvar i omgång 3.

Titeln prövas inte nu. Planen 2026-12-14 (4.9) gäller: avläsning 28 dagar efter tilläggen, och har huvudordet under 100 visningar i månaden prövas "Big Five" i titeln, med ägarens ja.

### P9. Tillägg i `arbetspsykologiska-tester` (befintlig, 56 klick på 28 dagar)

- T8: en mening sist i personlighetsavsnittet i "Vilka typer av arbetspsykologiska tester finns?": att färgtester förekommer men inte hör till de certifierade, med länk till hubben. Sist i ordningen, eftersom sidan bär mest trafik av de berörda.

### Rörs inte i den här planen

- **map-test-personlighetstest**: snabbtestet i artikeln byts redan i P2 (färgen bakom kontot), och risk 3 i byggspecen bevakar hämtningen därifrån. Inga fler ändringar i samma fönster.
- **alva-labs-personlighetstest**: publicerad 14 dec, indexering begärd 15 dec. Rörs inte före första avläsningen (28 dagar, 2027-01-11).
- **alva-labs-logiktest, aon-cut-e-test**: bär trafik på logik. Inga färglänkar där, inget samband med avsikten.

---

## 3. Ändringar på befintliga sidor: regler

Gäller P6 till P9 (`feedback_testsidor_bara_tillagg`):

1. Bara tillagda rader. Brödtext, rubriker, FAQ, länkar, titel, description och snabbsvar står orörda.
2. En sida per omgång, minst trafikerade först: guiden (0 klick) → rekryterarinsikten (0 klick) → verktyget (7 klick, efter P5-fönstret) → arbetspsykologiska-tester (56 klick). Nästa omgång går bara om ingen sida i förra omgången backats.
3. SEO-diff mot baslinjen (`scripts/seo-baslinje/`, `docs/qa/seo-diff/`) med Fel 0 och en undantagsfil som listar exakt tilläggen, inga andra undantag.
4. **Backning** per sida om klicken faller mer än 30 % på 14 dagar jämfört med klustrets orörda sidor. För guiden och rekryterarinsikten finns nästan inga klick, så där läses visningar och position i stället: backning om visningarna faller mer än 30 % på 14 dagar jämfört med de 14 före. Det säger vi i avläsningen.
5. Inga titelprov i samma fönster som tilläggen.

---

## 4. Länkplan

### 4.1 Interna länkar

| Från | Till | Ankare | När |
|---|---|---|---|
| Hubben | röd, gul, grön, blå | "röd personlighet", "gul personlighet", "grön personlighet", "blå personlighet" | Våg 1 (gul läggs till i våg 2) |
| Färgsidorna | hubben | "färgerna i personligheten", "alla fyra färgerna" | Med varje sida |
| Färgsidorna | grannfärgerna | färgens namn | Med varje sida |
| Hubben, färgsidorna | `/verktyg/personlighetstest` | "personlighetstest", "hela profilen" | Med varje sida |
| Hubben, färgsidorna | guiden | "personlighetstest vid rekrytering" | Med varje sida |
| Guiden (T3) | hubben | "personlighet och färg" | Omgång 1 |
| Rekryterarinsikten (T5) | hubben | "färgerna ur Big Five" | Omgång 2 |
| Verktyget (T7) | hubben | "färgerna och vad de betyder" | **Gjord 2026-12-15** (ägarens beslut, tidigarelagd från omgång 3) |
| arbetspsykologiska-tester (T8) | hubben | "färgtester" | Omgång 4 |

Ankarregel: "personlighetstest" och "gratis personlighetstest" pekar bara på verktyget. Ord med "färg" pekar bara på hubben eller en färgsida. Inget ankare med DISC, Erikson eller "officiell".

### 4.2 Produkten till artiklarna

Det här är förslag till saas-lead, eftersom det är produktändringar och inte innehåll:

- Resultatets färgavsnitt (E1 till E4) och Premiumkortet får en länk "Läs mer om {färg}" till färgsidan. Den som just fått grön vill läsa om grön.
- Exempelrapportens färgsida får samma länk.

### 4.3 Delningen och länkar utifrån

Delningssidorna är noindex och nås med slumpad token. Länkar till dem bygger ingen ranking för oss, och delningar på LinkedIn, Facebook och Instagram är nofollow. Delningens värde för SEO är indirekt:

1. **Rätt mål för den som länkar.** Den som skriver om sin färg i en blogg, i ett team-dokument eller på en kurssida länkar till det den ser. Därför föreslår vi att delningssidan (G4) får en andra länk under färgkortet: "Läs mer om grön" till färgsidan, bredvid "Gör testet själv, gratis". Då blir en indexerbar sida det naturliga länkmålet, inte en token-adress. Kräver saas-leads ja, ingen text om data ändras.
2. **Varumärkessökningar och trafik.** Delningsbilden bär "jobbcoach.ai". Vi följer `share_page_viewed` och `share_cta_clicked` mot sökningar på "jobbcoach personlighetstest" i Search Console.
3. **En egen datapunkt att länka till.** När normen bär (minst 500 avslutade per testversion, utan testkonton) lägger vi in "så fördelar sig färgerna hos jobbsökare" i hubben som en JSX-tabell eller liten figur, med metodrad. Det är den enda siffran i klustret som ingen annan har, och den kan citeras av HR-medier och AI-svar. Utskick till redaktioner är ägarens spår (plan-serp-karnord 7), vi förbereder bara sidan.
4. **Ingen köpt eller bytt länk, inga gästinlägg i den här planen.**

---

## 5. Ordning, tidsplan och mätning

### 5.1 Ordning

Tillväxtplanen säger sex till tio nya sidor i månaden på Opus 5.5, för alla kluster tillsammans. Den här planen tar tre nya sidor i december och två i januari, så att plats finns kvar för kärnordsplanen.

| Våg | Innehåll | Villkor | Mål |
|---|---|---|---|
| Kod 0 | Registrera `Fargkort`, `Djur` och axeldiagrammet i `mdx-klient.tsx`; artikelmallen oförändrad i övrigt | Personlighetsfunktionen live | Samma deploy som våg 1 |
| Våg 1 | P1 hubben, P2 röd, P3 grön, P5 blå *(fil b, 12-15: blå 480 är större än gul 390)*. Indexeringsbegäran för alla fyra (ägaren, Search Console) och IndexNow | Funktionen live och prodkontrollerad | Senast 2026-12-22 |
| **Tidigarelagt 2026-12-15** | Ur SEO-genomgången (`docs/qa/seo-genomgang-rekryteringstester-2026-12.md`), ägarens beslut: guidens fyra länkar med ankaret "gratis personlighetstest" pekar på /verktyg/personlighetstest i stället för hubben, och "Alvas personlighetstest" länkar till /artiklar/alva-labs-personlighetstest. Bara länkmål och en ny länk, ingen text. T1 till T4 ligger kvar i omgång 1 | Backningsregeln från 2026-12-15 | Gjort 2026-12-15 |
| Omgång 1 | P6 guiden (T1 till T4) | 14 dagar efter att funktionen gått live, eftersom guiden bäddar in snabbtestet som P2 bytte | Cirka 2027-01-05 |
| Våg 2 | P4 gul, hubben och de andra färgsidorna får sina länkar till gul | Inget fel i våg 1:s indexering | 2027-01-07 |
| Omgång 2 | P7 rekryterarinsikten (T5, T6) | Omgång 1 inte backad | 2027-01-12 |
| Omgång 3 | P8 verktyget (T7b; T7 gjord 2026-12-15, se P8) | P5-fönstret avläst, omgång 2 inte backad | 2027-01-19 |
| Omgång 4 | P9 arbetspsykologiska-tester (T8) | Omgång 3 inte backad | 2027-01-26 |
| Våg 3 (villkorad) | Fördelningen i hubben (4.3 punkt 3). Eventuellt "DISC och Big Five" som förklarande artikel | Normen bär; Keyword Planner visar volym för "disc test" | Tidigast mars 2027 |

### 5.2 Avläsningar

| Datum | Vad |
|---|---|
| 14 dagar efter varje omgång | Backningsregeln för den ändrade sidan |
| 2027-01-05 | Våg 1: indexerad, första visningar på "färg personlighet", "röd personlighet", "grön personlighet" |
| 2027-01-19 | Våg 1 efter 28 dagar: position och visningar per huvudsökord; snabbtest startade, avslutade och hämtade per `source_slug` |
| 2027-02-04 | Våg 2 efter 28 dagar |
| 2027-02-16 | Hela klustret efter åtta veckor |
| 2027-03-22 | Tre månader: beslutet om våg 3 |

### 5.3 Mått och mål

| Mått | Källa | Nollpunkt | Mål |
|---|---|---|---|
| Visningar på färgklustret (K3 till K7) | Search Console, frågor | 0 | 300/mån 2027-02-16, 1 000/mån 2027-03-22 |
| Position "färg personlighet" på hubben | Search Console | finns inte | topp 20 2027-02-16, topp 10 2027-03-22 |
| Position "röd personlighet", "grön personlighet", "blå personlighet", "gul personlighet" | Search Console | finns inte | topp 20 efter åtta veckor |
| Position "personlighetstest rekrytering" på guiden | Search Console | 48,8 | under 30 2027-03-22 |
| "hogans personlighetstest", "thomas test personlighetstest" | Search Console | 0 visn | visningar på guiden efter 28 dagar |
| Snabbtest avslutade per färgsida | PostHog `sample_completed` per slug | 0 | 30/mån på färgsidorna tillsammans i mars |
| Hämtade snabbtest per färgsida | Supabase `anon_personality_samples.source_slug`, PostHog `draft_claimed` | 0 | 8/mån i mars (ungefär var fjärde avslutad, som på verktyget i dag) |
| Delningar med färg | `share_created` kind color | 0 | Följs, inget mål förrän funktionen haft en månad |
| Skydd | Klick på map-test, alva-labs-logiktest, arbetspsykologiska-tester, verktyget | 28-dagarsvärden i 0.1 | Inget fall över 30 % på 14 dagar som går att knyta till planen |

PostHog räknar bara dem som godkänt mätning, och ohämtade prov raderas efter sju dygn. Siffrorna är golv, och det står i varje avläsning.

**Stoppregler:** *(fil b, 12-15)* sammanslagningsregeln för blå är struken. Har hela färgklustret under 100 visningar i månaden 2027-03-22 görs ingen våg 3 och vi går igenom titlarna innan vi skriver mer.

---

## 6. Risker

| # | Risk | Hantering |
|---|---|---|
| 1 | **Färgsökningar som gäller kläder och smink** ("vilken färg är jag", färganalys, färgsäsong). | Alla sökord i planen innehåller "personlighet" eller en typbeteckning. Titlarna har "personlighet" först. "Vilken färg är jag" görs inte som egen sida. Följs i Search Console: frågor utan "personlighet" som ger visningar men inga klick. *(SERP 12-15)* Risken är mindre än planen antog: autocomplete och resultatlistan för "vilken färg är jag" är till största delen personlighet (1b.1). Hubben tar frågan, och en mening i snabbsvaret skiljer på färganalys |
| 2 | **AI-svar äter klicken.** "färg personlighet" och "grön personlighet" är förklarande frågor som AI-översikter svarar på direkt. | Provet i sidan går inte att få i ett AI-svar. Snabbsvaret skrivs så att det kan citeras med vår avsändare. Egen data (fördelningen) och tabellen DISC mot Big Five ger något att hänvisa till. Vi läser klickfrekvens, inte bara position |
| 3 | **Fallet år mot år.** Färgorden faller 32 till 46 % mot förra året, huvudordet 33 %. Vågen efter *Omgiven av idioter* ebbar ut. | Målen ovan är satta på dagens nivå, inte förra årets. Rekrytering är det enda som växer (+21 %), och därför ligger guidens tillägg tidigt. Färgsidorna kostar lite att hålla, och de behövs för produkten oavsett volym |
| 4 | **Färgen syns först med konto.** Den som söker "personlighetstest färg" kan bli besviken. | Det sägs i snabbsvaret, före provet och i FAQ. Vi jämför andelen hämtade prov från hubben med verktyget och MAP-artikeln. Är den lägre än hälften av verktygets efter 28 dagar tar saas-lead upp om färgen ska visas i snabbtestet |
| 5 | **Kannibalisering** mellan hubben, färgsidorna och verktyget. | Hubben tar plural och översikt, färgsidorna singular, verktyget "personlighetstest" och "gratis". Ankarregeln i 4.1. Search Console läses per fråga och sida: syns två av våra sidor på samma fråga i mer än två veckor justeras länkarna, inte texterna |
| 6 | **Tunna mallsidor.** Fyra färgsidor efter samma mall kan läsas som tunt innehåll. | Varje sida har egna texter ur innehållsfilen, egna blandningar, ett eget missförstånd att reda ut och egna exempel. Ingen sida publiceras om mer än en tredjedel av brödtexten är gemensam med en annan färgsida |
| 7 | **Rykte.** Färger förknippas med Erikson och Årets förvillare. | Vi är den ärliga sidan: forskningsläget med källor, "det här säger färgen inte" på varje sida, färgen som två drag ur Big Five. Det är också vår skillnad mot JobCannon och bloggarna |
| 8 | **Varumärken och upphovsrätt.** | Inga Insights-namn, inget DISC i titel eller bild, inga Eriksontexter. Djuren med egna texter och egna bilder, och Smalley och Trent nämns inte som källa till våra beskrivningar |
| 9 | **Normen är preliminär** och färgerna klumpar sig i gul och grön. | Ingen fördelning publiceras före 500 avslutade per testversion. Texterna säger "jämfört med hur jobbsökare brukar svara" |
| 10 | **Skyddade sidor tappar.** | Bara tillägg, en sida per omgång, backningsregeln, map-test och alva-sidorna utanför planen |
| 11 | **JobCannon** har maskinöversatta färg-, djur- och DISC-quiz på svenska. | Vi tävlar med det de saknar: svenska källor, ett riktigt test, rekryteringsperspektivet, ärligheten. Samma mönster som mot Resumaker |
| 12 | **Indexeringen dröjer över jul.** | Indexeringsbegäran dagen efter publicering, IndexNow, länkar från guiden inom två veckor. Avläsningarna räknar från indexering, inte från publicering, om de skiljer mer än en vecka |

---

## 7. Det som väntar på någon annan

- **Ägaren:** indexeringsbegäran i Search Console för de fem nya adresserna (ungefär tio adresser per dag, köa efter kärnordsplanens lista).
- **Saas-lead:** ja till länken "Läs mer om {färg}" på delningssidan, i resultatets färgavsnitt och i exempelrapporten (4.2, 4.3).
- **Skrivande agent:** SERP-benchmark per huvudsökord innan längden sätts (steg 1b), och kontroll i original av allt som är märkt [A] i researchen innan det citeras. *(SERP 12-15)* Benchmarken för hubben och röd finns nu i 1b.3; för grön, gul och blå görs den i svenskt index före skrivandet, eftersom den automatiska hämtningen stoppades.
- **Ägaren** *(SERP 12-15)*: lägg in i Keyword Planner (Sverige, 12 månader) och skicka filen (blå är klar i fil b): vilken färg är jag, vilken färg är du, röd personlighet egenskaper, grön personlighet jobb, personlighetstest big five, big five test svenska, disc test, disc test gratis. Googles SERP för huvudorden är levererad som skärmdumpar 12-15 (1b.5); kvar är en skärmdump av "blå personlighet" och "röd personlighet" när färgsidorna skrivs.
