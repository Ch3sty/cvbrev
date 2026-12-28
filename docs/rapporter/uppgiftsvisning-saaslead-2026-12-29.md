# Uppgiftsvisningen i testartiklarna: diagnos, lösning och byggbrief

saas-lead, 2026-12-29. Beställt av ägaren: "Vårat sätt att visa frågor och svar är skitfult ... Vi kommer få svårt att konvertera saker om vi presenterar skit."
Mätt läge: omtaget av testklustret (46faf9b98) gick live sent 28 december. Nästan all beteendedata nedan gäller därför versionen före omtaget. Exemplen ritades redan då med samma komponenter.
Ingen kod och inget på sajten är ändrat. Skisser och spec ligger i `docs/design/skiss-uppgiftsvisning-2026-12-29/`. Live-koden ligger i arbetskopian `C:/Users/chris/cvbrev-omtag`, eftersom lokala main i `cvbrev` är efter origin.

## 1. Diagnos

Nuläget är fotograferat från live i `fore/` (matrigma-test, alva-labs-logiktest och logiktest-exempel-med-losningar, mobil och dator, samt provrutan på matrigma-test).

| # | Fynd | Var i koden | Varför det kostar konvertering |
|---|---|---|---|
| 1 | Exemplen och provrutan ser ut som två olika produkter. Provet har en mörk bläckplatta med upphöjda vita brickor, en orange streckad lucka och klossar med djup kant. Exemplen har tunna grå rutnätslinjer (`gap-px bg-kant`) och svart streck på sidans bakgrund. | `MatrisUppgift.tsx`, `SvgRutnat` och `Rutnat` | Läsaren gör först sidans exempel, som ser billiga ut, och bedömer provet och kontot efter dem. Det vi säljer, testrummet, syns inte förrän i provrutan. |
| 2 | Ingen ram håller ihop en uppgift. Rutnätet (360 px, centrerat), sex lösa kort och raden "Visa lösning" i full textbredd står var för sig. På dator står figuren mitt i spalten medan lösningen går kant i kant. | `SvgUppgiftVy` och `VisaLosning` | Det går inte att se var en uppgift börjar och slutar. Tio uppgifter i rad blir en vägg av figurer. |
| 3 | Alternativen finns två gånger eller inte alls. På logiktest-exempel ritas figurerna A till F som kort som inte går att klicka, och under dem kommer en egen rad med bokstavsknappar ("Välj ditt svar"). På matrigma-test och alva går det inte att svara alls. | `MatrisUppgift` och `Svarsval antal="6"` | Läsaren kan inte göra exemplet, bara titta på det. Uppgiften känns som en ritning, inte som ett prov. |
| 4 | "Visa lösning" är webbläsarens standardtriangel i en tom vit rad. Lösningen är bara text: facit ritas aldrig in i rutnätet på matrigma och alva, fast `MatrisFacit` finns. På logiktest-exempel ritar `MatrisFacit` i stället ett andra, mindre rutnät inne i lösningen. | `OmtagKomponenter.tsx` `VisaLosning` | Själva aha-ögonblicket, att regeln fyller luckan, visas aldrig. |
| 5 | Matrigmas tio exempel saknar nummer och nivå på varje uppgift. Det enda som finns är H3:or som "Uppgift 1 till 3". | MDX | Läsaren vet inte var hon är eller hur långt det är kvar. |
| 6 | På mobil är en uppgift cirka 1,4 skärmhöjder. Rutnätet tar hela bredden, alternativen två stora rader, och lösningen hamnar under vecket. | | Mobilen är största delen av trafiken, och där ryms inte uppgift och svar på en skärm. |
| 7 | Ingen bro till provet. Efter en löst uppgift händer ingenting. Provrutan står högre upp. | | De mest engagerade läsarna får ingen nästa handling. |

**Data, PostHog de senaste 30 dagarna med interna konton kvar** (volymerna är små och de interna kontona påverkar inte riktningen):
- Läsarna som öppnar lösningar öppnar många. På logiktest-exempel kom 59 klick på "Visa lösning" från 8 personer, alltså cirka 7 var.
- På sidorna matrigma-test, alva-labs-logiktest och logiktest-exempel ligger provstarterna (`sample_started`) på 14, 17 och 8 av 175, 114 och 71 visningar.
- Ingen händelse mäter i dag svar på exempel eller öppnade lösningar. Det går bara att se via autocapture.
- Sedan omtaget har vi under ett dygn data, och den säger ingenting ännu.

Slutsats: exemplen används av den mest köpbenägna gruppen, de som tränar på riktigt. I dag ser exemplen ut som en sämre produkt än den vi säljer.

## 2. Lösningen: övningskortet

Art-director har ritat konceptet, och jag har granskat det. Varje exempel blir en liten kopia av provrutan, med samma bräde, lucka, klossar och dom som i provet. Allt som hör till en uppgift står i en och samma ram.

Renderade skisser (HTML bredvid varje bild; i HTML-filerna går det att klicka):
- `docs/design/skiss-uppgiftsvisning-2026-12-29/01-matris-fore-svar-mobil.png`: matrigma-x2 innan något är valt. Kortet är 736 px och ryms på en skärm tillsammans med sajtens huvud.
- `02-matris-efter-svar-mobil.png`: efter fel svar. Det valda alternativet blir rött och det rätta grönt, övriga dämpas, facit ritas in i luckan och domen säger "Du valde A. Rätt svar är B."
- `03-losning-mobil.png`: lösningen öppen, regeln ordagrant ur MDX och bron "Gör fem nya på tid i provet ovanför". Visar också nästa kort i rytmen.
- `04-textuppgift-mobil.png`: talserien (uppgift 3, fällan 48) före och efter svar. Serien står som brickor på brädet.
- `05-verbal-mobil.png`: påståendet på brädet, med Sant, Falskt och Går inte att avgöra som tre klossar.
- `06-matris-dator.png`, `07-losning-dator.png`: på dator står brädet till vänster och svaren till höger, som i provet.
- `08-rytm-mobil.png`: tre uppgifter i följd i verklig skala.
- `09-fore-efter.png`: nuläget bredvid konceptet.
- `spec.md`: mått, tillstånd, klasser och nya ord.

Granskningen (bild för bild): innehållet är omritat, inte omklätt. Brädet, brickorna, luckan, klossarna och domen är provets egna, och lösningen ritar facit i luckan. Inga tankstreck, ingen Sparkles-ikon, ingen Premium och inget pris i korten. Text är minst 12 px och klossarna är minst 72 px höga. Domplatsen har samma höjd före och efter svar (art-director har mätt att knappen står på samma y), så layouten flyttar sig inte (CLS 0). Konceptet godkänns med besluten nedan.

### Mina beslut om skissens öppna frågor

1. **Nya ord godkänns, utom ett.** Godkända: "Uppgift N av M", nivån (Lätt, Medel, Svår) på matrigma enligt H3-grupperna, frågeraden "Vilken figur passar i den tomma rutan?" bara där MDX saknar en egen fråga, "Påstående", "Dölj lösning" och "Regeln". Raden "Lös först, öppna sedan." i domplatsen godkänns bara på matrigma-test, där meningen redan är sidans egen. På övriga sidor står domplatsen tom med samma höjd, så att vi inte upprepar en mening tjugo gånger. SEO-agenterna verifierar att inget av detta rubbar sidornas termer.
2. **Bron** finns bara i den öppnade lösningen och bara på sidor där `ArtikelProv` står före exemplen. Den länkar till ett nytt `id="prova"` på provrutans `<aside>`, inte till en rubrik. Den nämner inte konto eller pris.
3. **Ett tryck är svaret.** Det blir ingen Svara-knapp i exemplen, och klossarna låses efter svaret. Lösningen går att öppna utan att svara, och då visar CSS facit i luckan.
4. **MDX:** uppgifterna slås in i en ny `<Ovning>`. Orden i MDX ändras inte. Tre saker flyttar in i kortet: talseriens feta rad, figurseriens frågerad och påståendet i de verbala uppgifterna. `<MatrisFacit>` och `<Svarsval antal="6">` tas bort ur MDX, eftersom kortet ritar facit och alternativen självt. Varje flyttad mening ska stå kvar ordagrant i HTML. SEO-agenterna jämför den synliga texten före och efter.
5. **Rubriker:** H3:orna ("Uppgift 4", "Uppgift 1 till 3: en regel i taget") och den kursiva nivåraden står kvar i prosan, utanför kortet. Kortet innehåller inga h2 till h6.

## 3. Gränser som inte får rubbas (SEO-agenterna verifierar)

- Uppgiften, alla alternativ (som `<button>`) och lösningen står i serverns HTML. Lösningen ligger i `<details>`/`<summary>`. Facit i luckan finns i HTML som ett dolt barn (`aria-hidden`) som CSS visar.
- Rubriker, brödtext, sökord, FAQ och JSON-LD rörs inte. Enda ändringen i rubrikträdet är ingen ändring.
- Provrutan (`ArtikelProv`) rörs inte och visar aldrig facit. Den får bara attributet `id="prova"`.
- Inget pris och ingen Premium före första H2, och inte heller i något övningskort.
- CLS 0: domplatsen har fast höjd, facit byter bara innehåll i en ruta med fast storlek, och lösningen växer bara nedåt efter användarens klick.
- Uppgiftsdatan (`omtag-exempel.json`, `matriser.json`, `serier.json`, `analogier.json`), facit (`correctAnswer`, `ratt`) och lösningstexterna ändras inte.

## 4. Byggbrief (opus, en agent, arbetskopian `cvbrev-omtag`)

**Omfattning, sidor:** 13 artiklar använder komponenterna.
- Våg A, kort med svar: matrigma-test (10 uppgifter plus UttagenUppgift), alva-labs-logiktest (3), logiktest-exempel-med-losningar (20), matrislogik-test-guide (3), logiskt-test-figurer (5) och rotation-test-guide (1 figur).
- Våg B, bara ny lösningsknapp och ram: aon-cut-e-test, cubiks-logiks-test, deduktivt-induktivt-test, logiska-tester, numeriskt-test-guide, shl-test och verbalt-test-guide. Där står uppgifterna i prosa utan alternativ. `VisaLosning` får den nya knappen och lösningsytan, och MDX rörs inte.

**Komponenter**
1. `src/components/artiklar/omtag/Ovning.tsx` (server): `<Ovning id? nr av niva typ="matris|serie|tal|pastaende|text" serie? pastaende? fraga? alternativ? ratt?>` med lösningen som children. Ritar `figure.ov` med `.ov-topp`, brädet, frågan, alternativen, domplatsen, `<details class="ov-losning">` med children och bron. För `typ="matris"` och `"serie"` läser kortet figur, alternativ och facit ur samma datafiler som `MatrisUppgift` gör i dag. Flytta in `hamta`, `uttagen` och `SVG_UPPGIFTER` och exportera dem därifrån. Läs aldrig facit ur MDX när det finns i datan. Byt inte heller ordningen på alternativen.
2. `OvningSvar.tsx` (klient, enda ön per kort): bygger på logiken i `Svarsval` och sätter `data-svar`/`data-facit` på kortet och `data-tillstand` på klossarna via `tillstandFor`. Domen använder `SESSION.forklaring` och `PROV3.dom`, i en `aria-live`-region med fast höjd. Inget annat state.
3. Brädet och klossarna återanvänder `.sess-brade`, `.sess-brade-ruta[data-fylld]`, `.sess-lucka`, `.sess-kloss`, `.sess-tangent`, `Marke` och `SvarRuta` ur `src/components/session/`. Skapa inga nya varianter av provets delar.
4. Omtagets SVG:er ritas med provets figurfärg genom CSS-attributväljare under `.ov` (`[fill="#1C1917"]`, `[stroke="#1C1917"]` till `--sess-figur`, `#A8A29E` till en grå token). JSON-filen ändras inte.
5. Nya klasser i `globals.css`: `.ov`, `.ov-topp`, `.ov-fraga`, `.ov-dom`, `.ov-losning` och `.ov-bro` enligt `spec.md`. Rörelser enligt specen, avstängda under `prefers-reduced-motion`.
6. `VisaLosning` (våg B) får `summary` ritad som kloss med chevron och "Dölj lösning" när den är öppen, samt lösningsytan från `.ov-losning`.
7. `MatrisUppgift` och `MatrisFacit` behålls för sidor utanför omtaget (grep före ändring) men används inte längre i våg A-sidorna. `Svarsval` utgår när ingen MDX använder den.
8. `ArtikelProv.tsx`: `id="prova"` på `<aside>`. Inget mer.

**Mätning (ny, krävs för avläsningen):** `example_task_answered` (slug, uppgift_id, ratt: bool, typ), `example_solution_opened` (slug, uppgift_id, efter_svar: bool), `example_bridge_clicked` (slug, uppgift_id). Skjuts med den befintliga analytics-kön. Klickhändelser räknas också på publika sidor, där PostHog startar vid interaktion.

**Grindar före push**
- `tsc`, berörda vitest och `npm run build`.
- `scripts/perf-publikt.ts` på matrigma-test, logiktest-exempel och alva: CLS 0, och LCP får inte öka mer än 100 ms mot nuläget.
- SEO-diff mot baslinjen (`scripts/seo-baslinje`), Fel 0. Den synliga textens ord per sida ska vara oförändrade, utom de godkända nya orden i avsnitt 2.
- En skärmdump per kortform (matris, serie, tal, påstående) på Pixel 7, och en på dator.
- SEO-agenterna (seo-expert och seo-content-strategist-se) jämför sedan utfallet mot gränserna i avsnitt 3 och mot planen `docs/plan-omtag-tester-v3-2026-12-28.md` innan push.

**Insats:** M för våg A, S för våg B. Beroenden: inga externa och inget ägarbeslut. Förväntad effekt: fler provstarter från exempelsidorna via bron, och fler som gör exemplen i stället för att scrolla förbi. Avläsning tidigast två veckor efter deploy: andelen visningar med `example_task_answered`, `example_bridge_clicked` till `sample_started` och `sample_started` per visning mot dagens 8 till 15 procent. Positionerna läses av separat, efter planens datum 12 och 26 januari.

## 5. Behöver ägarens beslut

Ingenting. Alla öppna frågor är avgjorda ovan. Om SEO-agenterna underkänner att någon mening flyttar in i kortet, står den kvar i prosan och kortet visar en kopia som `aria-hidden`.
