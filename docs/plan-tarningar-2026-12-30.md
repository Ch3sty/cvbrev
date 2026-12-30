# Plan: nya tärningar i testet, I-provet och på de publika sidorna

2026-12-30. Skissen är godkänd av ägaren: https://claude.ai/artifact/DXrpjKwoGUqUwPYQAjEU61
Källfiler: docs/design/skiss-tarningar-2026-12-30/. Kodläget är origin/main 7ae74ee14.

## Mål

- Tärningarna syns tydligt i alla vyer, ljust och mörkt, dator och telefon.
- I-provet använder frågeformerna från myndighetens övningar.
- Facit visar varför: tärningen vrids eller viks, med samma tre steg varje gång.
- 900 kontrollerade frågor ersätter dagens 120 tärningar.
- Inga gamla resultat eller påbörjade test går sönder.

## Beslut i planen

1. **Ny bankversion, gammal bank kvar.** SPATIAL_VERSION blir 6. De 900 nya får fran_version 6, de gamla tärningarna pensionerad_fran 6. Påbörjade test behåller sin version och gamla genomgångar går att öppna. Inga databasändringar behövs, eftersom svaren lagras som fråge-id och index.
2. **Fortfarande form C.** Frågorna får fältet `tarning`: `par`, `tre`, `fyra` eller `nat`. Statistik och riktade pass på form C fortsätter att fungera, och sorten läses ur id:t.
3. **Kropparna får egen plats.** Nivåtestet har fyra uppgifter av form C: två tärningar och två kroppar, i alla nya test. Utan det blir bara omkring en av sexton C-frågor en kropp. Samma regel i passen.
4. **Svar som text.** Lika/olika och de fem svaren blandas aldrig. Alternativ som är tärningar blandas som i dag. Domen på servern använder samma ordning.
5. **I-provet:** hela provet har sex frågor med två tärningar och sex med tre, halva provet tre av varje. Tiden är oförändrad. Fyra svar och utvikta tärningar finns bara i träningen och nivåtestet.
6. **Gissning räknas in.** Med två svar är ren gissning 50 procent. Frågorna får egna startvärden (p_prior) per sort och nivå, aldrig under gissningsnivån. Vi justerar när en fråga har minst 30 svar från minst 30 test.
7. **Ledtråden finns bara i träningspass.** Aldrig i nivåtest eller övningsprov, där den skulle ge fel nivå. En fråga med ledtråd räknas inte in i nivån.
8. **Facit lämnar aldrig servern i förväg.** Förklaringen räknas på servern och skickas med genomgången, som i dag.

## Steg

### 1. Motor och bank
- Rita även de gamla symbolerna, som artiklarna och gamla genomgångar använder.
- Flytta skissens motor till src/lib/spatialV1/tarning/ i TypeScript: ritare för klienten, lösare och förklaring för servern.
- Lägg de 900 frågorna i egna bankfiler per nivå, med id, sort, facit, misstagstext, feltyp och startvärde.
- Flytta frågeskriptet och kontrollen till scripts/ så att banken kan fyllas på.
- Tester: exakt ett rätt svar (oberoende lösare), alla förklaringar, inga dubbletter, gissningsregler nära slumpen även för utvikta tärningar, kontrast 3:1 för kanten mot #1B2246 och vitt.

### 2. Testvyn
- src/components/session/typer/Steg2.tsx: brädet med två tärningar, tre tärningar, en tärning eller utvikt tärning, och svarsknappar med text.
- Genomgången med vridning, vikning, reglage och de tre stegen. Rörelse först efter svaret. Den som har stängt av rörelser får slutläget direkt.
- Platsen för genomgången reserveras, så att inget hoppar.
- "Så funkar tärningarna" före första frågan, på samma sätt som för pappersvikningen.
- Ledtråd i träningspass.

### 3. Övriga ställen som visar tärningar
- I-provets deltest 5: urval, beskrivning och genomgång.
- Publika provet: grundfrågan för form C väljs bland två tärningar för I-prov, fyra svar för spatial.
- Miniatyrer i frågelistan, adminens frågevy, bilder i mejl, reklamkortet i artiklarna.
- "Var du tappar": tärningarna delas upp på ordning, riktning, plats och motstående sidor.
- bankbredd.ts: spatial förmåga är 1 357 och totalen 4 313, "över 4 300 uppgifter".

### 4. Kontroll före push
- tsc, berörda tester och bygge i Vercels förhandsvisning.
- Klicktest i riktig webbläsare på dator och telefonbredd, ljust och mörkt: ett nivåtest per nivå, ett träningspass, halva I-provet, publika provet, en gammal genomgång och ett test som påbörjats före bytet. Kräver minst 3 GB ledigt minne på datorn.
- Bara eget testkonto. Testrader tas bort med id.

### 5. Släpp och uppföljning
- Ett släpp för steg 1 till 3, så att ritning, frågor och facit byts samtidigt.
- Backa: sätt SPATIAL_VERSION till 5. Test som startats med version 6 behöver då den nya koden kvar, så koden backas inte, bara versionen.
- Uppföljning efter 100 besvarade nya frågor och därefter varje vecka: andel rätt per sort och nivå, tid, avbrutna test och felrapporter. Frågor som nästan alla eller nästan ingen klarar flyttas eller tas bort.

## Publika sidor

Granskat av SEO-agenten 2026-12-30. Slutsats: ja till att släppa före 2 februari, på villkoren nedan. Inga nya sidor behövs. Bedömningarna är agentens, beroendena är lästa i koden.

### Ändras i släppet
- **/artiklar/i-prov och /artiklar/rotation-test-guide, samt övningskortet på testartiklarna:** tärningarna får den nya ritningen. Den nya ritaren måste därför även rita de gamla symbolerna stjärna, fylld kvadrat och dubbelring, eftersom lösningstexterna nämner dem. Id, svar, bildtext, storlek och lösningstext är oförändrade.
- **/artiklar/i-prov, lösningen:** vridningen laddas först när läsaren öppnar "Visa lösning".
- **/artiklar/i-prov rad 227:** meningen "Vilken av fyra kan vara samma tärning, bara vriden?" är fel mot övningarna och ersätts med:

  > I övningsuppgifterna jämför du två eller tre tärningar. Med två avgör du om de kan vara samma tärning, bara vriden. Med tre väljer du vilka som kan vara lika: 1 och 2, 2 och 3, 1 och 3, alla eller ingen.

- **Samma sida, ny rad före exemplet:**

  > Uppgiften nedan har fyra svar, men den tränar samma sak: att se vilka tärningar som går att vrida fram ur den första.

  Båda svarsformerna är avstämda mot myndighetens övningar. Rubriker, länkar, metadata och datum rörs inte.
- **Provsidan (/verktyg/rekryteringstester/prova, noindex):** nya frågor, facit och exemplet före första frågan. Uppgift 1 i artiklarnas provruta är rotation respektive synonym och ändras inte.

### Skulle vänta till efter 2 februari, görs nu
Ägaren beslutade 2026-12-30 att allt byggs och släpps på en gång. Punkterna nedan ingår därför i släppet. Händelsen är inskriven i docs/plan-omtag-tester-v3-2026-12-28.md.

- Antalet uppgifter i hela banken, som visas på /priser, /om-oss, testernas huvudsida och i artiklarnas slutkort. "Över 3 500 uppgifter" är fortfarande sant och står kvar. Från 3 februari blir det "över 4 300" (3 532 blir 4 313). SEO-agenten är med på det, med villkoret att testet som vaktar talen får ett daterat undantag för spatial och att bytet skrivs in som en egen händelse.
- Löst exempel med "Kan tärningarna vara lika?" i artikeln om I-provet, som tillägg med nytt id.
- "Så funkar tärningarna" i artiklarna.
- Utvikt tärning som en rad i tabellen på /artiklar/rotation-test-guide. Inte i artikeln om I-provet, eftersom vi inte vet att den finns i provet.
- "900 frågor" i övningskortet. Aldrig i artikeltext eller metadata.

### Kontroll
- Före push: scripts/artikel-steg2-check.mjs, SEO-jämförelsen med noll fel och textändringen dokumenterad som undantag, artikelsidans JavaScript före och efter, en bild per artikel med lösningen öppen.
- Frågebanken får aldrig hamna i artikelsidans JavaScript.
- Efter push: ett anrop per artikel när GitHub visar att bygget är klart. Ingen begäran om indexering.
- Händelsen skrivs in i docs/plan-omtag-tester-v3-2026-12-28.md med datum och commit, så att den vägs in vid avläsningen 2 februari.

## Risker

| Risk | Skydd |
|---|---|
| Kropparna försvinner ur testet | Fast fördelning två och två, vaktad av test |
| Lika/olika hamnar i fel ordning och döms fel | Fast svarsordning, test av visning och dom för alla 900 |
| Nivån blir för hög av gissning | Startvärden med gissning, justering på riktiga svar |
| Gamla genomgångar går sönder | Gamla frågor och gamla ritaren ligger kvar, test mot version 1 till 5 |
| Tyngre sida på telefon | Motorn laddas bara när en tärning visas, mätning före och efter |
| Artikelklustret störs inför avläsningen 2 februari | Se publika sidor |

## Efteråt

Matrigma, sedan kropparnas ytterkanter.
