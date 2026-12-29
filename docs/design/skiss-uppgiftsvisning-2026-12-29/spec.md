# Övningskortet: exempeluppgifterna i testartiklarna

Skiss 2026-12-29, art director. Underlag: saas-leads diagnos och skärmdumparna i `fore/`.
Bilder och HTML i den här mappen; byggskriptet i `kalla/bygg.mjs` (renderar om allt).

## Idén

En exempeluppgift ritas som en liten kopia av provet: samma mörka bräde med upphöjda vita brickor, samma streckade orange lucka, samma klossar och samma dom. Kortet håller ihop allt som hör till en uppgift (nummer, bräde, fråga, svar, dom, lösning) i en ram, så att exemplen och provrutan ser ut som en och samma produkt. Svaret ges med ett tryck, och lösningen ritar in facit i luckan.

## Kortets delar uppifrån och ned

| Del | Mobil (kort 342 px, inre 314) | Dator (kort 728 px i textspalten) | Klass/komponent |
|---|---|---|---|
| Ram | 2 px kant `--sess-kant`, radie 24, 5 px kant nedtill (`0 5px 0`), papper | radie 28 | som `.sess-papper` |
| Topp | 44 px, `--ton`/`--ton-ink`, vänster "UPPGIFT 2 AV 10" 12/16 700 versal, höger nivå 13/16 600 + tre pips 14×8 | 48 px, padding 24 | ny `.ov-topp`; samma huvud som provrutans "PROVA SJÄLV" |
| Kropp | padding 14 | padding 24, grid 300 px + 1fr, gap 28; brädet vänster, allt annat höger | provets `data-brade-layout="sida"` |
| Bräde | full bredd, padding 9, gap 7, radie 20, rutor radie 13 med 4 px innerkant | 300 px | `.sess-brade`, `.sess-brade-ruta`, `.sess-fig-ruta`, `.sess-lucka` |
| Fråga | 17/22 700 display, 14 över, 10 under | 21/27 | ny `.ov-fraga` (text som `MATRIS_FRAGA`) |
| Alternativ | 3 × 2 klossar, gap 8, figur 54 px i 68 px höjd (kloss ca 98 × 72) | ca 112 × 82 | `SvarRuta`, `.sess-kloss`, `.sess-tangent`, `Marke` |
| Domplats | 58 px min-höjd, radie 16, 14 över | samma, i högerspalten | ny `.ov-dom`, färger ur `.sess-dom` |
| Lösningsknapp | `<summary>` som kloss: 48 px, full bredd, ritad chevron | i högerspalten | ny, ersätter `VisaLosning`-stilen |
| Lösning | papper-2, radie 16, padding 14/16; etikett "REGELN", text 15/23 | i högerspalten | i `<details>` |
| Bro | sista raden i lösningen, 44 px, ton-ink 14/600, pil upp | samma | ny `<a>` |

Mobil: hela kortet med inget valt är 736 px. Med sajtens huvud (56) ryms det inom 844 (bild 01). Dator: 472 px stängt, 710 px öppet.
Avstånd mellan två kort i följd: 34 px. Mot brödtext: 22 över och 26 under.

## Tillstånd

| Tillstånd | Klossarna | Brädet | Domplatsen |
|---|---|---|---|
| Neutral | vita klossar, tangent A till F | luckan: streckad orange, "?" | papper-2, liten lucka-ikon, "Lös först, öppna sedan." (ink-3) |
| Vald | används inte: ett tryck är svaret (ingen Svara-knapp i exemplen) | | |
| Rätt | vald kloss grön med ✓-märke, övriga dämpade (.45) | facit i luckan, grön bricka med 4 px ring (`.sess-brade-ruta[data-fylld]`) | grön: Marke + "Rätt!" + "Du valde B." |
| Fel | vald kloss röd med ✕, rätt kloss grön med ✓, övriga dämpade | som rätt | röd: Marke + "Inte den här" + "Du valde A. Rätt svar är B." |
| Lösning öppen utan svar | rätt kloss grön, övriga dämpade (CSS `:has(details[open])`) | facit i luckan | oförändrad |
| Lösning öppen efter svar | som rätt/fel | som rätt/fel | som rätt/fel; knappen säger "Dölj lösning" |

Ett försök per uppgift, som i provet. Klossarna låses efter svaret.

**CLS 0:** domplatsen har samma höjd före och efter svar (uppmätt: dom och knapp på exakt samma y i 01 och 02). Facit i luckan byter bara innehåll i en ruta med fast storlek. Lösningen växer nedåt efter användarens klick och flyttar inget ovanför.

## HTML och SEO

- `<figure class="ov">` med figcaption för skärmläsare som i dag (`beskrivning`). Inga h2 till h6.
- Alternativen är `<button>` i serverns HTML. Klienten (en liten klientkomponent, samma logik som `Svarsval`) sätter `data-facit` på kortet och `data-tillstand` på klossarna. Utan JS går det inte att svara, men uppgiften, alla alternativ och lösningen går att läsa.
- Lösningen ligger i `<details>`/`<summary>` i serverns HTML, ordagrant som i MDX.
- Facit i luckan står i HTML som ett dolt barn till luckan (`.facit`, aria-hidden) och visas med CSS när kortet har `data-facit` eller `details[open]`. Därmed behövs `<MatrisFacit>` inte längre inne i `VisaLosning` på logiktest-exempel (dubbelt rutnät försvinner).
- Domen skrivs av klienten i en `aria-live="polite"`-region; den är inte innehåll för Google.

## Nya synliga ord (saas-lead och SEO avgör)

| Ord | Var | Kommentar |
|---|---|---|
| "Uppgift 2 av 10" | toppen, `<p>` | nummer och totalt antal på sidan |
| "Lätt", "Medel", "Svår" | toppen, `<p>` med aria-label "Nivå: lätt" | matrigma: 1 till 3 lätt, 4 till 7 medel, 8 till 10 svår (följer H3:orna). På logiktest-exempel står nivån redan i den kursiva raden, där visas bara piparna |
| "Vilken figur passar i den tomma rutan?" | figuruppgifter | samma mening som provet. Talserier: "Vilket tal kommer härnäst?" (finns redan i MDX) |
| "Påstående" | verbala uppgifter | etikett på brädet |
| "Lös först, öppna sedan." | domplatsen före svar | redan artikelns egen mening i matrigma-test |
| "Rätt!", "Inte den här", "Du valde A. Rätt svar är B." | domen, bara efter klick (klient) | provets ord (`SESSION.forklaring`, `PROV3.dom`) |
| "Visa lösning" / "Dölj lösning" | knappen | "Dölj lösning" är nytt |
| "Regeln" | lösningens etikett | provets ord (`PROV3.dom.regeln`) |
| "Gör fem nya på tid i provet ovanför" | bron, sist i lösningen | länk till provrutans ankare (`#kan-man-ova-pa-matrigma-gratis` på matrigma). Inget konto, inget pris |

Bron står bara i lösningen, och bara på sidor som har en provruta ovanför. Den syns först när läsaren själv öppnat facit.

## Textuppgifter (talserier)

Bild 04. Talserien flyttar in på brädet som riktig text (`<ol>` med åtta `<li>`): två rader med fyra brickor (60 px höga, siffror 25 px display 800), luckan sist. På dator en rad med åtta. Alternativen är fyra sifferklossar 2 × 2 (tangent uppe till vänster, talet 26 px). Facit skrivs i luckan i grönt. Den feta serieraden i MDX (`**3, 20, 6, ...**`) och "Vilket tal kommer härnäst?" blir kortets bräde och fråga. Det är en MDX-ändring av hur raden visas, inte av orden. SEO avgör om raden ska stå kvar i prosan också.

## Verbala uppgifter

Bild 05. Påståendet står på brädet (mörkt, 19/25 display, etikett "PÅSTÅENDE" i koppar-ljus). Under det tre lika breda klossar på en rad: Sant, Falskt, Går inte att avgöra (motsvarar `TreFasta`). Texten om kommunen står kvar som blockcitat i prosan ovanför. Domen säger "Du valde C, går inte att avgöra. Rätt svar är B, falskt."

## Figurserier (sex i rad), till exempel logik-u4 och u5

Inte ritat som egen bild; samma kort:
- Brädet har sex brickor: mobil 3 + 3 i två rader (luckan sist), dator en rad med sex. Samma bricka och lucka som matrisen.
- Alternativen är sex figurklossar 3 × 2, som matrisen. Raden med bokstavsknappar "Välj ditt svar" (Svarsval med `antal="6"`) tas bort, eftersom alternativen nu är knapparna.
- Frågan är MDX-radens egen ("Vilken cirkel kommer härnäst?"); den flyttar in i kortet som fråga.

## Återanvänt och nytt

Återanvänt: tokens `--sess-*`, `.sess-brade`, `.sess-brade-ruta` (inkl. `[data-fylld]`), `.sess-lucka`, `.sess-fig-ruta`, `.sess-kloss` med `data-tillstand`, `.sess-tangent`, `Marke`, `tillstandFor`, `SvarRuta`, domens färger från `.sess-dom`, `.res-ey`/`.prov3-dom-ey` för etiketterna, copy ur `SESSION` och `PROV3`.

Nytt: `Ovningskort` (server) med `OvningSvar` (klient), klasserna `.ov`, `.ov-topp`, `.ov-fraga`, `.ov-dom`, `.ov-losning`, `.ov-bro`, figurfärgerna för omtag-SVG:erna (`#1C1917` till `--sess-figur`, `#A8A29E` till `--sess-figur-gra`). `MatrisUppgift`, `Svarsval` och `VisaLosning` blir ett kort; MDX skrivs som till exempel `<Ovning id="matrigma-x2" nr="2" av="10" niva="1">lösningstexten</Ovning>`.

## Rörelse

Klossar 120 ms färg, tryck 90 ms ned 2 px (provets). Märket pop 240 ms. Facit i luckan: sess-pop 380 ms, 100 ms efter trycket. Domplatsen byter färg på 160 ms, ingen förflyttning. Lösningen tonar in 220 ms med 6 px rörelse. Allt av under prefers-reduced-motion.

## Tillgänglighet

Klossar minst 72 px höga, knappen 48, bron 44. Minsta text 12 px (etiketterna i versal, ett steg över provets 11); löptext 13 och uppåt. Fokus: provets ring (`--fokus`). Mörkt bräde med vita brickor ger figurerna samma kontrast som i provet.
