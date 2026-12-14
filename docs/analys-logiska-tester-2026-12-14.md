# Analys: varför /artiklar/logiska-tester tappar klick, och planen för att ta tillbaka och växa

2026-12-14. Underlag: Search Console API (sc-domain:jobbcoach.ai, data till och med 12 dec), URL-inspektion, git-historiken på grenen docs/plan-serp-karnord (= origin/main), en hämtning av livesidan och en översiktlig koll av konkurrenter. Skript i scratchpad (a1 till a9, b1).

---

## 1. Svaret

Sidan har gått från 4,9 klick om dagen (16 till 29 nov) till 2,6 klick om dagen (4 till 12 dec). Det är −48 % per dag mot toppveckorna och −41 % mot de nio dagarna närmast före 4 dec. Tappet har två delar med olika orsak.

**Orsak 1, ungefär 60 % av tappet: den långa svansen föll natten mot 4 dec, samma natt som tilläggen gick live.**
Klicken från frågor som Search Console anonymiserar (sällsynta, långa frågor som inte syns i frågelistan) föll från 3,1 till 3,5 om dagen till 1,7, och deras visningar från 94 till 98 om dagen till 59 (−40 %). Hoppa till avsnitt-länkarna under vårt resultat (fragmentadresserna) föll samma dag, från 414 till 267 visningar om dagen. De synliga frågorna rörde sig inte alls över gränsen 3/4 dec: 9 klick och 1 065 visningar före, 8 klick och 1 019 visningar efter, med samma eller bättre position.
Samma mönster syns på de andra sidorna som fick tillägg samma natt (matrigma-test −20 %, logiktest-exempel-med-losningar −25 %, arbetspsykologiska-tester −29 %), medan de orörda testsidorna bara gick ner 10 % sammantaget och sajten 12 %. Vi kan inte bevisa mekanismen. Det troliga är att Google omvärderade sidan när den hämtades om (senaste hämtning 5 dec 21:27) med nytt `updated`, ett nytt mittavsnitt och ett datablock, och att sidan då slutade visas för en del av de långa frågorna. Det är den enda förändring vi hittar som sammanfaller i tid, och den är vår egen.

**Orsak 2, ungefär 40 % av tappet: toppen i mitten av november var tillfällig, och den började ebba ut före tilläggen.**
De synliga frågorna gav 1,8 klick om dagen 16 till 29 nov, mot 0,6 veckan före. Det var främst gratisorden ("logiska tester gratis", "logiktest gratis", "arbetspsykologiska test gratis", "träna på logiska tester gratis") som låg runt plats 8 till 10 den 16 till 21 nov. Från 22 nov gled de till plats 12 till 18, och de synliga klicken var nere i 0,75 om dagen redan 30 nov till 3 dec, alltså innan tilläggen fanns. I dag ligger de synliga klicken på 0,9 om dagen, högre än före toppen. Den delen kommer inte tillbaka genom en backning.

**Det här är INTE orsaken:**
- **Sajten eller efterfrågan.** Sajtens visningar är oförändrade (51 620 mot 51 105 på nio dagar). Hela sajtens visningar på logikfrågor ökade från 198 till 217 om dagen. Säsongen kan vi inte jämföra med december 2025, för då fanns inga logiksidor (0 visningar på logikfrågor i nov 2025, 80 i dec 2025, alla på logistikeryrken).
- **Kannibalisering.** Google har inte bytt ut sidan mot någon annan av våra sidor. Bara tre små frågor bytte sida (t.ex. "alva logiktest öva", 1 visning före). På huvudorden är logiska-tester fortfarande vår enda sida på sida 1.
- **Enhet eller land.** Både mobil och desktop föll, 99 % av visningarna är från Sverige.
- **Titel och description.** Orörda sedan 15 nov.
- **Hoppa till-länkarna.** De har nästan aldrig gett klick (1 klick på 9 000 visningar). Att de minskar är ett symtom på att sidan visas mer sällan, inte något som tar klick.
- **Huvudordens position.** "logiska tester" gick från 7,2 till 6,4 och "logiskt test" låg stilla runt 10 över gränsen 3/4 dec.

En AI-översikt eller nya konkurrenter kan inte uteslutas på huvudorden, men de förklarar inte ett tapp som bara drabbar våra fyra ändrade sidor och inte kontrollsidorna samma dagar.

---

## 2. Siffrorna

### 2.1 Fyra fönster per dag (sidan, byPage, utan fragment)

| Fönster | Dagar | Klick/dag | Visn/dag | Synliga frågor klick/dag | Synliga visn/dag | Anonyma klick/dag | Anonyma visn/dag | Anonym CTR | Hoppa till-visn/dag |
|---|---|---|---|---|---|---|---|---|---|
| 9–15 nov | 7 | 3,14 | 148 | 0,57 | 72 | 2,57 | 77 | 3,4 % | 237 |
| 16–29 nov | 14 | 4,93 | 216 | 1,79 | 118 | 3,14 | 98 | 3,2 % | 424 |
| 30 nov–3 dec | 4 | 4,25 | 218 | 0,75 | 124 | 3,50 | 94 | 3,7 % | 414 |
| 4–12 dec | 9 | 2,56 | 172 | 0,89 | 113 | 1,67 | 59 | 2,8 % | 267 |

Från 16–29 nov till 4–12 dec: −2,37 klick om dagen, varav −0,90 i synliga frågor (38 %) och −1,47 i den anonyma svansen (62 %).

**Varning om mätningen:** 64 % av sidans klick 16–29 nov kom från anonymiserade frågor. Allt som grupperas på fråga, enhet eller land visar bara den synliga tredjedelen (25 klick av 69 i november, 11 av 40 i december). Sidans totaler ska alltid läsas med dimensionen datum eller sida.

### 2.2 Veckoserien sedan oktober

| Vecka (mån) | Klick | Varav synliga frågor | Visningar | Position |
|---|---|---|---|---|
| 5 okt | 41 | 3 | 638 | 9,0 |
| 12 okt | 32 | 6 | 807 | 13,2 |
| 19 okt | 19 | 1 | 800 | 13,9 |
| 26 okt | 12 | 2 | 802 | 10,1 |
| 2 nov | 23 | 4 | 814 | 10,2 |
| 9 nov | 22 | 4 | 1 039 | 10,6 |
| 16 nov | 36 | 16 | 1 532 | 10,7 |
| 23 nov | 33 | 9 | 1 490 | 13,7 |
| 30 nov | 22 | 4 | 1 396 | 14,6 |
| 7 dec (6 d) | 18 | 7 | 1 020 | 16,4 |

Sidan har varit ostadig hela hösten (41 klick i början av oktober, 12 i slutet). Dagens nivå på drygt 20 i veckan är densamma som i början av november. Visningarna har dubblats sedan oktober, men klickfrekvensen har gått från 6 % till under 2 %.

### 2.3 Backningsregelns jämförelse: 9 dagar före mot 9 dagar efter 4 dec

| Sida | Fick tillägg 3/4 dec | Klick 25 nov–3 dec | Klick 4–12 dec | Förändring |
|---|---|---|---|---|
| logiska-tester | ja, uppgift + datablock | 39 | 23 | **−41 %** |
| arbetspsykologiska-tester | ja, uppgift + prov | 21 | 15 | −29 % |
| logiktest-exempel-med-losningar | ja, datablock | 36 | 27 | −25 % |
| matrigma-test | ja, datablock | 89 | 71 | −20 % |
| deduktivt-induktivt-test | ja, uppgift | 2 | 5 | (för litet) |
| alva-labs-logiktest | nej (kontroll) | 47 | 44 | −6 % |
| logiktest-tips | nej | 15 | 13 | −13 % |
| övriga orörda testguider (numeriskt, verbalt, rotation, personlighet) | nej | 5 | 3 | (för litet) |
| **Orörda kontroller sammantaget** | | 67 | 60 | **−10 %** |
| /verktyg/rekryteringstester | ja, datablock | 11 | 11 | 0 % |
| Hela sajten | | 616 | 541 | −12 % |

logiska-tester ligger 31 procentenheter under kontrollerna (relativt −34 %). Regeln är −30 %.

### 2.4 Gratisorden gled före tilläggen (synliga frågor, sidan)

| Datum | Gratis/öva/träna: klick/visn, position | Övriga synliga: klick/visn, position |
|---|---|---|
| 16–21 nov | 13/371, plats 7,8–10,9 | 3/316 |
| 22–29 nov | 3/447, plats 10,0–17,3 | 6/519 |
| 30 nov–3 dec | 3/211, plats 11,1–16,9 | 0/285 |
| 4–12 dec | 5/392, plats 10,5–18,5 | 3/687 |

### 2.5 De största frågorna, per dag (klick/dag, visn/dag, position)

| Fråga | 1 okt–15 nov | 16–29 nov | 30 nov–12 dec |
|---|---|---|---|
| logiska tester | 0,00 / 1,3 / 16,5 | 0,07 / 11,2 / 8,9 | 0,08 / 10,4 / 6,3 |
| logiktest övning | 0,04 / 0,7 / 11,5 | 0,21 / 8,0 / 8,9 | 0,15 / 5,8 / 7,8 |
| logiska tester gratis | 0,02 / 0,9 / 19,3 | 0,14 / 6,4 / 9,9 | 0,00 / 4,9 / 11,9 |
| logiktest gratis | 0,00 / 1,3 / 17,9 | 0,07 / 6,8 / 9,9 | 0,08 / 5,7 / 13,4 |
| gratis logiktest | 0,00 / 1,3 / 16,7 | 0,07 / 5,2 / 16,1 | 0,00 / 4,4 / 19,8 |
| arbetspsykologiska test gratis | 0,02 / 0,3 / 8,5 | 0,14 / 2,7 / 7,6 | 0,00 / 2,0 / 7,2 |
| logiskt test | 0,00 / 0,5 / 19,6 | 0,07 / 3,1 / 14,9 | 0,00 / 2,5 / 9,0 |
| logiskt test gratis | 0,00 / 0,7 / 15,5 | 0,00 / 2,9 / 14,9 | 0,00 / 2,8 / 26,4 |
| logiskt tänkande test gratis | 0,00 / 0,7 / 10,1 | 0,00 / 4,2 / 9,4 | 0,00 / 2,8 / 13,5 |
| logiskt tänkande test | 0,00 / 0,3 / 21,0 | 0,00 / 0,6 / 9,5 | 0,08 / 1,8 / 10,7 |
| logiktest rekrytering | 0,00 / 1,1 / 16,6 | 0,00 / 3,1 / 16,4 | 0,00 / 4,2 / 9,7 |
| begåvningstest gratis | 0,00 / 1,2 / 19,7 | 0,00 / 4,9 / 25,2 | 0,00 / 5,7 / 20,9 |
| logiska tester vid rekrytering | 0,02 / 0,4 / 20,9 | 0,07 / 3,6 / 23,8 | 0,00 / 2,2 / 19,0 |
| logiktest | 0,00 / 1,0 / 29,8 | 0,00 / 3,9 / 16,3 | 0,00 / 2,5 / 24,7 |

Klickfrekvensen på "logiska tester" är under 1 % på plats 6. Det är lågt för plats 6 och tyder på ett sökresultat fullt av annat (AI-översikt, Andra frågar också, video), men den var lika låg före tappet.

### 2.6 Enhet (bara synliga frågor)

| Enhet | 16–29 nov klick/dag, pos | 30 nov–12 dec klick/dag, pos |
|---|---|---|
| Mobil | 1,07, 9,3 | 0,38, 10,6 |
| Desktop | 0,71, 22,1 | 0,38, 26,3 |

Båda föll. Desktop har plats 22 till 26 i snitt eftersom sidan visas på desktop för breda ord där den ligger långt ner ("begåvningstest gratis" 24, "iq test jobb" 35, "arbetspsykologiska tester" 66).

### 2.7 Klustret vecka för vecka (klick)

| Sida | 9 nov | 16 nov | 23 nov | 30 nov | 7 dec (6 d) | Position nu |
|---|---|---|---|---|---|---|
| logiska-tester | 22 | 36 | 33 | 22 | 18 | 16,4 |
| alva-labs-logiktest | 32 | 43 | 39 | 35 | 33 | 6,2 |
| logiktest-exempel-med-losningar | 14 | 20 | 22 | 28 | 19 | 19,5 |
| logiktest-tips | 1 | 11 | 9 | 11 | 11 | 17,1 |
| arbetspsykologiska-tester | 13 | 13 | 13 | 18 | 11 | 20,8 |
| matrislogik-test-guide | 5 | 0 | 0 | 0 | 0 | 48,0 |
| /verktyg/rekryteringstester | 2 | 19 | 7 | 9 | 10 | 30,4 |
| /verktyg/rekryteringstester/prova | noindex, kan inte ranka | | | | | |

Hela klustret gick från 18,9 till 17,3 klick om dagen (−8 %). Det är logiska-tester som står för nästan hela tappet.

**Ett eget fynd utanför frågan:** matrislogik-test-guide rasade 10–14 nov, från plats 10 till 12 och 1 till 3 klick om dagen till plats 45 till 60 och 0 klick. Det skedde dagen efter att fyra nya testartiklar publicerades 9 nov (logiktest-exempel-med-losningar, logiktest-tips och två till). Dess ord ("matrigma test öva", "matrigma test gratis", "abstrakt resonemang") har gått till matrigma-test och exempelsidan. Sidan gav 10 till 12 klick i veckan i oktober och har gett 0 i fyra veckor.

### 2.8 Kannibalisering, stickprov på huvudorden (16–29 nov mot 30 nov–12 dec)

- "logiska tester": logiska-tester 157 → 135 visn, plats 8,9 → 6,3. Övriga sidor på plats 50 till 70.
- "logiktest": Google föredrar logiktest-tips (plats 10,2 → 10,5, 149 → 171 visn). logiska-tester ligger på plats 16 → 25.
- "logiktest exempel": logiktest-exempel-med-losningar (plats 18) före logiska-tester (21 till 25).
- "rekryteringstester": /verktyg/rekryteringstester (plats 24 till 28), arbetspsykologiska-tester har börjat dyka upp (116 visn, plats 31).
- Inget ord har bytt ägare från logiska-tester till en annan av våra sidor.

---

## 3. Vad som ändrats i sidan sedan oktober

| Datum | Commit | Ändring |
|---|---|---|
| 13 okt | 39a198c4 | Produktfilmen (klicka för att spela) |
| 9 nov | 2170cca5, 377dd877, 6e6d771e, 751cae7a | Fyra nya avsnitt, provet utan konto (`<ArtikelProv typ="matris" />` direkt efter första H2), uppgifterna ritade med testernas figurritare, länkar mellan testartiklarna |
| 15 nov | 6f3de911, a2ac009c | Ny artikelbild, faktagranskning |
| 19 nov | 267b8440 | Textsvep, tre rader (åtta testtyper, ett grundnivåtest om dagen) |
| 22 nov | ebe3ee0c, 4f91c165, 85637637 | Mallen: reklamkorten i ny form, hjälteknappen öppnar artikelns provtyp, "Läs vidare ur samma kluster". Ingen ändring i själva artikeltexten |
| 3 dec 23:51 | 7140ec43 | H2 "Så gick det på provet" med `<ProvUtfall />` efter "Gratis logiktest: här kan du öva", `updated` 2026-11-15 → 2026-12-03 |
| 3 dec 23:58 | d838734d | H2 "En uppgift till: verbal logik med tre påståenden", cirka 300 ord, efter "Exempel på logiska frågor med facit" |

Livesidan i dag: 4 950 ord, 15 H2 före FAQ, 19 minuters läsning. Provet (en matrisuppgift, "Expertnivå 1 av 15") ligger direkt efter första avsnittet och har inte flyttats. Gratisavsnittet "Gratis logiktest: här kan du öva" ligger som avsnitt 13 av 15, cirka 80 % ner på sidan, och har legat där sedan 9 nov. Den verbala uppgiften står som avsnitt 7, mitt i sidan, och trycker ner leverantörerna, resultattolkningen och gratisdelen ytterligare ett steg. Datablocket står längst ner och tar inget från första skärmen.

Den 22 nov är den första dag gratisorden glider (tabell 2.4). Samma dag gick mallen om till den nya formen. Den ändrade inte artikeltexten, och mönstret syns inte på kontrollsidorna, så vi bedömer det som en slump i tid. Den 4 dec är däremot den enda dagen där tappet syns på alla fyra ändrade sidor men inte på de orörda.

---

## 4. Sökresultatet och konkurrenterna

Vår webbsökning körs från USA och visar inte det svenska sökresultatet, så positioner och AI-översikter i Sverige kunde vi inte se. Det vi kunde se:

- **jobcannon.io/sv/tests/logical-reasoning**: "Kostnadsfritt logiskt resonemangtest, 25 frågor, omedelbar poäng". Testet spelas direkt på sidan utan konto, tar 11 minuter, ger poäng i fem nivåer och ett delbart resultatkort, har 10 FAQ, "Uppdaterad: november 2026" och "4 602 genomförda". Texten är tydligt maskinöversatt ("Deduktiv resonemang", engelska nivånamn kvar). Samma mönster som Resumaker: en flerspråkig sajt som översätter testsidor till svenska i stor skala. Facit per fråga saknas.
- **easy-quizzz.com/se**: en guide på cirka 1 000 ord om begåvningstest vid rekrytering med knappen "Starta quiz", köpknapp, PDF och app. Har egna sidor för Matrigma-övning.
- **iprep.online/sv, jobtestprep.se, practiceaptitudetests**: gratis Matrigma- och logikprov med poäng som ingång till betalpaket.
- **UHR (EPSO-material)**: PDF:er med logikuppgifter och facit, statlig domän.

Det som vinner på gratisorden är alltså en sida där testet är huvudsaken: start direkt, flera frågor i rad, poäng och nivå i slutet. Vi har ett prov på sidan, men det är en uppgift i taget inne i en guide på 5 000 ord, och det fulla provet (/verktyg/rekryteringstester/prova) är noindex. Det vi har som de saknar är svensk text, lösta uppgifter med förklaring, svenska leverantörer och källor.

**Att göra för ägaren (inte automatiserbart härifrån):** sök de fem orden ("logiska tester", "logiska tester gratis", "logiktest gratis", "logiktest övning", "logiskt test") i ett privat fönster i Sverige, på mobil, och notera AI-översikt ja/nej, video, Andra frågar också och vilka tre domäner som ligger överst. Tar fem minuter och avgör om orsak 2 även har en yttre del.

---

## 5. Beslut om backningsregeln

**Backa tilläggen på logiska-tester nu (14 eller 15 dec), båda commits, så att filen blir exakt som efter 267b8440 (updated 2026-11-15).**

Skälen:
1. Regeln är uppfylld med marginal redan på nio dagar: −41 % mot −10 % för de orörda kontrollerna, 31 procentenheter sämre (gränsen är 30 % jämfört med de orörda).
2. Plan 3.1 sa: finns ingen yttre förklaring backas tilläggen. Vi hittar ingen. Sajten, efterfrågan och kontrollsidorna är stabila, ingen kannibalisering, och tappet i svansen börjar exakt natten då tilläggen gick live.
3. Det är vår kärnsida. Att vänta till avläsningen 18 dec kostar ungefär 10 klick och skjuter återhämtningen in i julen.
4. Julregeln tillåter backningar 15 dec till 3 jan.
5. En backning är exakt och går att lägga tillbaka. Den fungerar också som test: kommer svansen tillbaka vet vi att tilläggen var orsaken.

**Det som inte backas nu:** matrigma-test (−20 %), logiktest-exempel-med-losningar (−25 %) och arbetspsykologiska-tester (−29 %) ligger under gränsen mot kontrollerna (relativt −11 %, −17 % och −21 %). De läses som planerat 18 dec på 14 dagar. arbetspsykologiska-tester ligger närmast gränsen och ska läsas först.

**Förväntad effekt:** den anonyma svansen tillbaka till cirka 3 klick om dagen inom 7 till 14 dagar efter att Google hämtat om sidan, alltså sidan på 3,5 till 4 klick om dagen. Toppen från november (4,9) kommer inte tillbaka genom backningen, för den delen hängde på gratisorden och började sjunka före 3 dec.

**Om svansen inte kommer tillbaka till 5 jan** var tilläggen inte orsaken. Då läggs de tillbaka i omgång 3 (25 till 29 jan) som planerat, och vi letar vidare på sökresultatsidan.

**Lärdom för regeln:** "tillägg" på en sida med 5 000 ord är inte riskfritt. Ett nytt H2 mitt i sidan ändrar sidans tyngdpunkt även om inget tas bort. Framtida tillägg på kärnsidor läggs efter FAQ-nära avsnitt eller som egen sida som sidan länkar till, och en sida i taget med en orörd kontroll samma dagar.

---

## 6. Planen: ta tillbaka och ta mer mark

### 6.1 Vilken sida äger vilket ord

| Sida | Äger | Läge i dag (30 nov–12 dec) |
|---|---|---|
| /artiklar/logiska-tester | logiska tester, logiskt test, logiska tester vid rekrytering, logiska tester rekrytering, logiskt tänkande test, logiska tester gratis, logiktest övning, träna på logiska tester | plats 6 till 13 |
| /artiklar/logiktest-tips | logiktest, tips inför logiktest, logiktest rekrytering | "logiktest" plats 10,5, 171 visn, 1 klick |
| /artiklar/logiktest-exempel-med-losningar | logiktest exempel, logiskt tänkande övningar med facit, logiska frågor, logiska tester vid rekrytering exempel, logiktest med svar | plats 6 till 18 |
| Ny: /artiklar/logiskt-test-figurer (V2, inte live än) | logiskt test figurer förklaring (170/mån), figurserier, figurtest | i dag logiska-tester plats 13, exempelsidan 8 |
| /artiklar/alva-labs-logiktest | alva labs logiktest, alva logiktest | plats 6 till 9, stabil |
| /artiklar/matrislogik-test-guide | abstrakt resonemang test, matristest, progressiva matriser | plats 45 till 60, raserad sedan 10 nov |
| /artiklar/matrigma-test | matrigma test, matrigma test gratis/öva | plats 5 till 8 |
| /verktyg/rekryteringstester | rekryteringstester, rekryteringstest, begåvningstest gratis, gratis logiktest, logiktest gratis online, rekryteringstester öva gratis | plats 23 till 56 |
| /verktyg/rekryteringstester/prova | ingen (noindex, canonical till hubben) | |

Gratisorden delas: "logiska tester gratis" och "logiktest gratis" stannar hos logiska-tester, där de rankar. De breda gratisorden ("gratis logiktest", "begåvningstest gratis", "gratis rekryteringstest") ska hubben ta, eftersom sökaren där vill göra ett test, inte läsa en guide.

### 6.2 Åtgärderna, i ordning

**1. Backa logiska-tester (14 eller 15 dec).** Två revert-commits, en per tillägg, så att filen blir identisk med läget efter 267b8440. Ägaren begär ny indexering i Search Console efter deploy. Insats S.

**2. Läs de andra tilläggen 18 dec enligt regeln (arbetspsykologiska-tester först).** Backa de sidor som passerar −30 % mot de orörda. Insats S.

**3. Hubben /verktyg/rekryteringstester tar gratisorden (januari, efter julregeln).** Hubben rankar inte på gratisorden (plats 23 till 56) och omfattas därför inte av tilläggsregeln. Provet utan konto ska stå först på hubben med start direkt, och resultatet i slutet visas som nivå och andel rätt, som hos jobcannon men på riktig svenska och med förklaring per fråga. Titeltestet för hubben, planerat 9 mar, tidigareläggs till 7 jan och prövar "Gratis logiktest och rekryteringstester: öva på åtta testtyper". Förväntad effekt: hubben från plats 30 till 50 till topp 20 på "gratis logiktest" och "begåvningstest gratis" till mitten av februari, 10 till 25 klick i veckan till. Insats M.

**4. Ny sida /artiklar/logiskt-test-figurer (V2) i januari.** Den var planerad 8 till 11 dec men är inte live. Den tar "logiskt test figurer förklaring" (170/mån) och figurserierna från logiska-tester och exempelsidan, med lösta figuruppgifter ritade med figurritaren och provet för figurserier. Den är ny, så den påverkar inte rankande sidor. Länkas från logiska-tester först efter avläsningen 5 jan. Förväntad effekt: topp 10 på figurorden till februari, 10 till 20 klick i veckan. Insats M.

**5. matrislogik-test-guide byggs om mot "abstrakt resonemang" (januari).** Sidan rankar inte (plats 45 till 60) och omfattas därför inte av tilläggsregeln. Matrigma-orden lämnas helt till matrigma-test och exempelorden till exempelsidan. Sidan blir den svenska sidan om abstrakt resonemang och progressiva matriser: vad testet mäter, regeltyperna med ritade exempel, Mensa och UHR som gratiskällor och provet för matris. Ny titel utan "2026" och utan "öva gratis" (det ordet ägs av andra sidor). Förväntad effekt: tillbaka till 5 till 12 klick i veckan, nivån i oktober. Insats M.

**6. Tillägg på logiska-tester i omgång 3 (25 till 29 jan), bara om backningen höll och sidan är tillbaka över 3,5 klick om dagen.** Ett tillägg i taget, placerat så att mitten av sidan lämnas orörd:
- den verbala uppgiften flyttas inte tillbaka in i mitten. Den läggs i stället till på exempelsidan, där verbal logik saknas, som tillägg i den sidans egen omgång;
- datablocket "Så gick det på provet" läggs tillbaka på logiska-tester tidigast i omgång 3, och då ensamt, så att effekten går att läsa.

**7. Klickfrekvensen på "logiska tester" (februari).** Plats 6 med under 1 % CTR är sidans största enskilda reserv. När sidan är stabil efter huvudavläsningen 9 feb prövar vi en titel som säger det sökaren vill ha först, till exempel "Logiska tester: gratis övning, exempel med facit och så fungerar de". Det är en titeländring och kräver ägarens ja samt egen backningsregel (plats eller CTR sämre på 14 dagar).

**8. logiktest-tips äger "logiktest".** Den rankar redan bäst av våra sidor på ordet (plats 10, 171 visningar på 13 dagar, 1 klick). Tillägg i februari: ett kort avsnitt "Vad är ett logiktest?" med länk till logiska-tester, så att sidan svarar på det breda ordet. Efter avläsningen 19 jan.

### 6.3 Förväntad effekt sammantaget

| Steg | Effekt | När syns den |
|---|---|---|
| Backningen | logiska-tester från 2,6 till 3,5–4 klick om dagen (+6 till +10 i veckan) | 22 dec till 5 jan |
| Hubben på gratisorden | +10 till 25 klick i veckan | mitten av februari |
| Figursidan | +10 till 20 klick i veckan | februari |
| matrislogik ombyggd | +5 till 12 klick i veckan | februari |
| Titeltest på logiska-tester | om CTR går från 1 % till 3 % på "logiska tester": +3 i veckan på det ordet, mer på varianterna | mars |
| **Klustret** | från cirka 120 till 170–200 klick i veckan | slutet av februari |

### 6.4 Mätning och avläsningsdatum

Mät alltid sidans totaler med dimensionen datum (byPage), inte summan av frågor. Jämför alltid mot alva-labs-logiktest och logiktest-tips samma dagar.

| Datum | Vad |
|---|---|
| 15 dec | Backningen live, ny indexering begärd. URL-inspektion bekräftar ny hämtning |
| 18 dec | Backningsregeln för de andra sidorna från 4 dec (arbetspsykologiska-tester först) |
| 22 dec | Första blick på logiska-tester efter backningen: anonyma visningar om dagen tillbaka mot 90? |
| 5 jan | Beslut: kom svansen tillbaka (mål 3 anonyma klick om dagen, 3,5 totalt)? Avgör om tilläggen får komma tillbaka i omgång 3 |
| 7 jan | Hubbens titeltest och provet först på hubben live |
| 19 jan | Figursidan och matrislogik live sedan minst en vecka, första läsning |
| 9 feb | Huvudavläsningen för hela klustret enligt plan-innehall |
| 23 feb | Hubben och figursidan på 6 veckor: når de topp 20 på gratisorden och figurorden? |
