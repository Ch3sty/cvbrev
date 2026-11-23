# Spec: tacksidan följer köpets källa (2026-11-23)

Skiss: `docs/design/skiss-tacksida-efter-kalla-2026-11-23.html` (alla lägen i 412 och 1440, dagens sida bredvid).
Underlag: saas-leads fynd och beslut i dag (`beslut-forsta-dagen-premium-2026-11-23.md`), ägarens "hur snabbt kan vi bygga det?".

## 0. Kort

I dag får alla som köper Jobbcoach Premium samma tacksida (`/dashboard/vecka/start`): "Du har Premium. Hela jobbsöket är öppet.", scenen med två CV och huvudknappen "Ladda upp CV:t". Av tio köpare sedan 22 september gjorde fem klart ett test första dygnet och två en CV-analys. Sidan pekar alltså åt fel håll för de flesta.

Efter bygget tar tacksidan **färg, rubrik, bild och huvudknapp efter rummet köparen kom från**, och huvudknappen leder **tillbaka till sidan köparen stod på** när det går att veta. De andra rummen ligger sist, som tre lugna dörrar. Inga priser, kvoter eller gränser ändras, och ingenting på sidan säljer.

**Ägaren behöver säga ett ja:** upplägget, med testerna som standard när källan är okänd (undantaget i 3.2 punkt 5). Nya lydelser i avsnitt 5 är art directorns förslag och märkta så.

**Storlek:** cirka fyra timmar med testköp och skärmdumpar (avsnitt 9).

## 1. Nuläge i koden

- Kassan: `src/app/api/stripe/create-plan-session/route.ts`. `success_url` är `${VECKA_START_PATH}?premium_activated=true&plan=<nyckel>`, utom när köpsteget skickat en godkänd `retur` (`src/lib/stripe/kopRetur.ts`: CV-mallarna, brevrummets Mallar och Brevet). Då går köparen rakt tillbaka till filen med `&ladda=1` och **ser aldrig tacksidan**. Det ändras inte.
- Källan finns redan i kassans metadata som `source`: köpsteget (`src/app/dashboard/valj-spar/ValjSparClient.tsx`, `kopSource`) gör `?plats=` till `betalvagg:<plats>`, eller `betalvagg:<plats>:<mall>` i mallflödet. `priser`, `registrering` och `prenumeration` står för sig själva, och utan plats blir det `onboarding_paket`. `src/lib/stripe/plats.ts` (`platsUrSource`) läser tillbaka platsen.
- Tacksidan: `src/app/dashboard/vecka/start/page.tsx` (server: scope, senaste CV, poäng) och `VeckaStartClient.tsx` (klient). Texterna: `valkommen()` och `valkommenMedCv()` i `src/lib/onboarding/komigang.ts`.
- Spårvalet `profiles.onboarding_track` säger ingenting efter köpet: köpsteget skriver alltid `allt` före kassan. Valet vid registreringen ligger kvar i `profiles.onboarding_intent`.
- `profiles.senaste_rum` (`tran`, `cv`, `brev`, `jobb`) skrivs av skalet varje gång rummet byts (`/api/rum/senaste`). Köpsteget och tacksidan är rummet `neutral` och skriver aldrig över det.

## 2. Källorna

Två signaler följer med köpet, tre läses ur kontot.

### 2.1 `kalla`: platsen köpet startade i

Platsen ur `source`, utan mallen. Följer med i returadressen (avsnitt 9, steg 2). Alla värden som skickas i dag, ur en genomsökning av `kopstegHref(`, `plats=` och `plats:` i `src/`:

| Läge | Platser | Var de skickas från |
|---|---|---|
| tester | `matning`, `dag2`, `riktat`, `provlage`, `ommatning`, `generalrepetition`, `testniva`, `testresultat`, `test_tak`, `kurva`, `kurvan`, `historik`, `infor_prov`, `mejl_dagen_fore_provet` | Nivåkollens resultat (`NivakollKop`), tränings- och nivåkollsskärmarna i `src/components/session/`, övningsprovets startskärm, I-provet, testhubben, testresultatet, Hem och Din utveckling i testerna, mejlet dagen före provet |
| cv | `analys`, `cv_export`, `cv_export_word`, `cv_antal`, `linkedin` | CV-analysen och Ditt CV, exportsteget, CV-kvoten, LinkedIn |
| brev | `nedladdning`, `smart_ton` | Brevets nedladdning, tonvalet i profilen |
| jobb | `jobbtraffar`, `chatt`, `af_rapport`, `uppfoljning`, `bli_upptackt` | Annonsvyn, Jobbcoachen, rapporten, uppföljningsmejlet |
| intervju | `intervjuprov` | Intervjuprovet (`src/lib/intervju/lankar.ts`) |
| tvetydig | `kvot`, `mall`, `sidomeny`, `nedgraderad` | `kvot` skickas från testerna, breven och CV-byggaren. `mall` från både CV och brev. `sidomeny` är ett grått val i menyn, vilket som helst. |
| utan rum | `priser`, `funktioner`, `registrering`, `prenumeration`, `kampanjmejl`, `kampanjrad`, `onboarding_paket`, saknas, okänt värde | Prissidan, funktionssidan, registreringen, prenumerationssidan, kampanjmejlet, kampanjraden, köpsteget självt |

Tvetydiga och rumslösa platser väljer inget läge. Då går regeln vidare till nästa signal.

Tabellen blir `PLATS_LAGE` i den nya filen (avsnitt 9). Ett vitest går igenom unionen `BetalvaggPlats` i `src/lib/analytics/events.ts` och kräver att varje värde antingen står i `PLATS_LAGE` eller i listan över tvetydiga, så att en ny betalvägg inte hamnar utanför av misstag.

### 2.2 `fran`: sidan köparen stod på

Sökvägen med frågesträng för den sista sidan i inloggat läge före köpsteget, till exempel `/dashboard/tester/ovningsprov/logik` eller `/dashboard/tester/pass?typ=nivakoll&kind=deduktiv`. Ny, se avsnitt 9 steg 1 och 2. Den gör två saker: avgör rummet när platsen är tvetydig, och är huvudknappens mål.

Godkänns bara om den (`arTackFran`, prövas i både kassan och tacksidan):

- är en sträng på högst 200 tecken som matchar `^/dashboard(/[A-Za-z0-9_\-/]*)?(\?[A-Za-z0-9_\-=&%.]*)?$` och saknar `//`,
- inte ligger under `/dashboard/valj-spar`, `/dashboard/vecka`, `/dashboard/valkommen`, `/dashboard/installningar`, `/dashboard/profil/prenumeration`, `/dashboard/kontakt` eller `/dashboard/bugg-feedback`.

Läget ur sidan (`lageUrSida`):

- exakt `/dashboard` ger inget läge (hemskärmen är standardlandningen och säger ingenting),
- under `/dashboard/intervju` ger `intervju`,
- annars `rumForPath` (`src/lib/rum/rum.ts`): `tran` ger tester, `cv` cv, `brev` brev, `jobb` jobb, `neutral` inget.

### 2.3 Ur kontot

- `profiles.senaste_rum`: `tran`, `cv` eller `brev` väljer läge. `jobb` väljer inget, av samma skäl som hemskärmen.
- `profiles.onboarding_intent`: `tester` ger tester, `intervju` intervju, `cv` cv, `brev` brev, `jobb` jobb.
- `harCv` (en rad i `cv_texts`, läses redan) och `harTestat`: minst en av brickorna `matris_grund`, `matris_avancerad`, `verbalt_numeriskt_grund`, `provlage`, `personlighet` i `profiles.onboarding_steps` (`sparadeNycklar` i `komigang-server.ts`), eller en rad i `test_planer` med `mitt_test`.

## 3. Lägena och regeln

### 3.1 Fem lägen

`tester`, `cv`, `brev`, `jobb`, `intervju`. CV-läget har två tillstånd: utan och med CV i kontot. Väggens färg kommer ur rummet: `tran`, `cv`, `brev`, `jobb`, och `jobb` också för intervju.

### 3.2 Regeln, första träffen vinner

```ts
tackLage({ paket, kalla, fran, senasteRum, intent, harCv, harTestat }): { lage, skal }
```

0. Paketet är `tester` eller `cv` (osålda paket, gamla kunder): läget är paketets. `skal: 'paket'`.
1. `kalla` står i `PLATS_LAGE`. `skal: 'kalla'`.
2. `fran` är godkänd och `lageUrSida(fran)` ger ett läge. `skal: 'sida'`.
3. `senasteRum` är `tran`, `cv` eller `brev`. `skal: 'rum'`.
4. `intent` finns. `skal: 'val'`.
5. Annars: `cv` om `harCv && !harTestat`, i alla andra fall `tester`. `skal: 'standard'`.

Punkt 5 är ägarens beslut. Skälet för testerna: fem av tio köpare gjorde klart ett test första dygnet, två en CV-analys, och testsidor dominerar sidvisningarna före köpet. Skälet för undantaget: ett konto vars enda spår är ett uppladdat CV har visat vad det kom för, och för det kontot finns redan saas-leads text från i dag.

Fall som testet ska täcka (ett `it` per rad):

| `kalla` | `fran` | `senasteRum` | `intent` | CV, testat | Läge, skäl |
|---|---|---|---|---|---|
| `provlage` | `/dashboard/tester/ovningsprov/logik` | `tran` | `cv` | ja, ja | tester, kalla |
| `kvot` | `/dashboard/mina-brev` | `tran` | saknas | nej, ja | brev, sida |
| `kvot` | saknas | `tran` | `cv` | nej, nej | tester, rum |
| `kampanjmejl` | saknas | `jobb` | `intervju` | nej, nej | intervju, val |
| `kampanjmejl` | saknas | `jobb` | saknas | ja, nej | cv, standard |
| `kampanjmejl` | saknas | saknas | saknas | ja, ja | tester, standard |
| `priser` | `/dashboard` | `cv` | saknas | ja, nej | cv, rum |
| `registrering` | saknas | saknas | `jobb` | nej, nej | jobb, val |
| `analys` | `/dashboard/tester` | `tran` | `tester` | ja, ja | cv, kalla |
| `sidomeny` | `/dashboard/intervju/ny` | `jobb` | saknas | nej, nej | intervju, sida |
| saknas | `https://ond.se` | saknas | saknas | nej, nej | tester, standard |

## 4. Knapparna

En huvudknapp, en andra knapp, båda i samma rum som läget.

### 4.1 Förval per läge

| Läge | Huvudknapp | Mål | Andra knappen | Mål | Krysset leder till |
|---|---|---|---|---|---|
| tester | Öppna testerna | `/dashboard/tester` | Se alla tester | `/dashboard/tester/alla` | `/dashboard/tester` |
| cv, utan CV | Ladda upp CV:t | `/dashboard/profil/cv` | Bygg ett CV här | `/dashboard/skapa-cv` | `/dashboard/profil/cv` |
| cv, med CV | Öppna CV-analysen | `/dashboard/cv-analys` | Ladda upp ett annat CV | `/dashboard/profil/cv` | `/dashboard/profil/cv` |
| brev | Skriv brev | `/dashboard/skapa-brev` | Dina brev | `/dashboard/mina-brev` | `/dashboard/mina-brev` |
| jobb | Se matchade jobb | `/dashboard/jobbmatchning` | Fråga Jobbcoachen | `/dashboard/jobbcoachen` | `/dashboard` |
| intervju | Gör ett intervjuprov | `/dashboard/intervju/ny` | Inför intervjun | `/dashboard/intervju` | `/dashboard/intervju` |

"Ladda upp CV:t", "Öppna CV-analysen", "Ladda upp ett annat CV", "Se matchade jobb" och "Gör ett intervjuprov" är befintliga lydelser. Övriga är förslag.

Krysset i toppraden leder i dag till `/dashboard`, där hemskärmen säger "Börja med ditt CV". Det ska leda till lägets rum enligt tabellen.

### 4.2 Tillbaka till sidan köparen stod på

När `fran` är godkänd, `lageUrSida(fran)` är samma läge som valts och sökvägen varken är lägets förvalda huvudmål eller rummets dörr (kolumnen "Krysset leder till"):

- huvudknappen leder till `fran`, med etiketten nedan,
- andra knappen blir lägets förvalda huvudknapp.

Är `fran` just lägets förvalda huvudmål behålls förvalets etikett, men målet blir `fran` (frågesträngen följer med).

Etiketter (`tillbakaEtikett(fran)`, första träffen, förslag):

| Sökvägen börjar med | Etikett |
|---|---|
| `/dashboard/tester/ovningsprov` | Till övningsprovet |
| `/dashboard/tester/pass` med `typ=nivakoll` eller `typ=matning` | Till Nivåkollen |
| `/dashboard/tester/pass`, eller `/dashboard/tester/<namn>/test` | Fortsätt träna |
| `/dashboard/cv-mallar` | Tillbaka till mallarna |
| `/dashboard/skapa-cv` | Tillbaka till ditt CV |
| `/dashboard/mina-brev/<id>` | Tillbaka till brevet |
| `/dashboard/jobbmatchning` | Tillbaka till jobben |
| `/dashboard/jobbcoachen` | Tillbaka till Jobbcoachen |
| allt annat | Fortsätt där du var |

Skälet till att gå tillbaka till sidan och inte till en funktion vald ur platsen: betalväggarna sitter på sidan där det låsta finns. Övningsprovets vägg står på startskärmen där Starta-knappen annars står, nivåkollens och dagens tränings likaså. Sidan köparen lämnade är alltså sidan där det hen ville göra nu går att göra, och den bär redan testtypen, vilket platsen inte gör.

## 5. Lydelserna

Toppraden: `valkommen(paket, dagspass).topp`, alltså "Jobbcoach Premium" (oförändrat). Paketnamnet i rubriken kommer som i dag ur paketet: "Premium", eller "CV-paketet" och "Träningspaketet" för gamla kunder.

Gemensamt, alla förslag:

- Rad över rubriken: **Köpet är klart**. Vid ett engångsköp (`dagspass`): **Köpet är klart. Gäller i ett dygn.**
- Kortets etikett: **Det här är öppet nu**
- Dörrarnas etikett: **Också öppet nu**. Dörrarna heter som i dörrnavet (`DORR_ETIKETT.mobil`): Tester, CV, Personliga brev, Jobbsöket, och leder till `DORRAR[rum].href`. Lägets eget rum visas inte. I intervjuläget visas Tester, CV och Personliga brev.
- Sista raden: **Kvittot kommer på mejl. Prenumerationen hittar du under Konto.** "Prenumerationen" länkar till `/dashboard/installningar#prenumeration`.

Talen i listorna läses ur koden, aldrig som fasta strängar: `TEMPLATE_COUNT` och `WORD_TEMPLATE_COUNT` (`src/lib/cv/template-antal.ts`), brevens ur `src/components/publikt/brevmallar.ts`, `JOB_MATCHES_PER_RUN`. Skissen visar 40, 26 och 25.

### 5.1 Tester

- Rubrik: **Du har Premium. Alla nivåer är öppna.** (dagens mönster för Träningspaketet, med Premium)
- Rad med provdatum: **{N} dagar kvar till provet. Det ligger på avancerad nivå, och den är öppen nu.** En dag: **En dag kvar till provet.** Samma dag: **Provet är i dag.** Följt av samma andra mening. De tre första meningarna finns i testspärren (`TestSparr.tsx`), andra meningen är förslag.
- Rad utan provdatum: **Tre nivåer i alla åtta testtyper. Provet ligger på avancerad nivå, och den är öppen nu.** (förslag)
- Provdatum räknas när `test_planer.provdatum` är en giltig dag, minst noll dagar bort (`dagarMellan(dagSthlm(), provdatum)`), och `mitt_test` inte är `personlighet`. Läs raden som `src/app/dashboard/tester/ovningsprov/[typ]/page.tsx` gör.
- Bild: trappan ur testspärren med låsen utbytta mot bockar. Stegen heter **Grund**, **Avancerad** med underraden **provets nivå**, **Expert**. Flaggan **provet {kortDatumV(provdatum)}** över Avancerad när provdatum räknas. Bildens namn för skärmläsare: "Grundnivån, avancerad nivå och expertnivån är öppna. Provet ligger på avancerad nivå." och, med datum, "Provet är {dag}."
- Listan: de fyra kortformerna ur `sparrLoften(...).kort` (`TestSparr.tsx`), ordagrant: **Träning på din nivå varje dag**, så många omgångar du vill. **Riktad träning** på mönstret du tappar. **Övningsprov mot klockan**, ett om dagen. **Ny nivåkoll varje vecka** och hela din kurva.

Ingenting om CV eller brev ovanför dörrarna.

### 5.2 CV, utan CV i kontot

- Rubrik: **Du har Premium. Hela CV-analysen och alla mallar är öppna.** (förslag)
- Rad: **Ladda upp CV:t, PDF eller Word. En minut. Sedan ser du läsbarhetspoängen och vad som saknas, del för del.** (dagens två stegrader, hopsatta)
- Bild: `IlluValkommenCv`.
- Listan (förslag, belagda i produktfacit i `docs/design/publikt-omgang3/BRIEF.md`): **CV-analysens alla förslag**, med färdiga formuleringar. **Nya förslag** när du har ändrat i CV:t. **Alla {TEMPLATE_COUNT} CV-mallar**, {WORD_TEMPLATE_COUNT} av dem också som Word. **LinkedIn-profilen**, så rekryterare hittar dig.

### 5.3 CV, med CV i kontot

Saas-leads lydelser från i dag, oförändrade, ur `valkommenMedCv()`:

- Rubrik: **Du har Premium. Och ett CV redan.**
- Rad: **{filnamn} ligger här sedan tidigare. Vi föreslår att du börjar i CV-analysen. Nu är alla åtgärder öppna där, med färdiga formuleringar, och Jobbcoachens förslag hämtar du så ofta du vill.**
- Under filnamnet: **Uppladdat {datum}. Poäng {poäng} av 100.** Utan poäng: **Uppladdat {datum}.**
- Knappar: **Öppna CV-analysen**, **Ladda upp ett annat CV**.

Nytt är formen: filen och poängen står i en panel på väggen, och poängen ritas som en ring. Bredvid ringen, förslag: **{100 minus poäng} poäng kvar till 100** (samma ord som rubriken i analysvyn) och **Analysen visar var de sitter, del för del.** Vid 100 poäng: **Alla 100 poäng.** utan andra raden. Utan poäng ritas ingen ring, bara filraden.

Listan är densamma som i 5.2.

Leder huvudknappen tillbaka till en annan CV-sida än analysen (4.2) gäller rubriken ur 5.2 och raden **Det du höll på med ligger kvar. Fortsätt där du var.** (förslag), med filpanelen som bild om kontot har ett CV.

### 5.4 Personliga brev

- Rubrik: **Du har Premium. Nu går breven att ladda ner.** (förslag)
- Rad: **Klistra in annonsen, så skriver vi brevet utifrån ditt CV. Ladda ner det som PDF eller Word när du är nöjd.** (förslag, ur prissidans text)
- Bild: `IlluScenBrev`.
- Listan (förslag): **Nedladdning** som PDF, och som Word i {antal} av mallarna. **Alla {antal} brevmallar**, samma som till ditt CV. **Tonen vald efter annonsen**, om du vill. **Alla sparade brev** går att ändra.

### 5.5 Jobbsöket

- Rubrik: **Du har Premium. Hela Jobbsöket är öppet.** (förslag, stort J: rummet)
- Rad: **Se de {JOB_MATCHES_PER_RUN} bästa träffarna mot ditt CV, med skälen till varje. Uppföljningsmejl och Jobbcoachen ingår.** (förslag)
- Bild: `IlluScenMatch` utan procenttalen (ny prop `utanTal`: brickorna ritas utan text, den översta med en bock). Påhittade matchningsgrader hör inte hemma på en sida om köparens eget konto.
- Listan, ur `HELA_PAKETET_RADER`: **De {antal} bästa träffarna**, med skälen. **Uppföljningsmejl** till dina sökta tjänster. **Rapporten till Arbetsförmedlingen**, att skriva ut eller kopiera. **Jobbcoachen**, fråga så mycket du vill.

### 5.6 Inför intervjun

- Rubrik: **Du har Premium. Intervjuprovet är utan tak.** (förslag, "utan tak" är saas-leads ord från i dag)
- Rad: **Öva på frågorna du kommer att få. Vi säger vad rekryteraren hör och vad som saknas.** (saas-leads mening från i dag)
- Bild: `IlluScenIntervju`.
- Listan: **Intervjuprovet** utan dagsgräns. **Jobbcoachen**, fråga så mycket du vill. **Det fördjupade personlighetstestet**, se hur rekryteraren tolkar dig.

## 6. Formen

Idén: tacksidan är rummet köparen kom för, med dörren öppen. Det är betalväggens spegelbild: samma vägg, samma trappa, låsen borta. Därför tar väggen rummets färg och bilden visar det som var låst.

- Skärmen är ett läge som i dag: hela skärmen, egen topprad, `data-flow-active`, `lg:left-[248px]`. Roten får `data-rum` efter läget, så rummens tokens gäller (samma grepp som köpsteget, som sätter `data-rum="tran"`).
- Byggd som köpstegets syskon (`src/app/dashboard/valj-spar/kopsteg.css`): väggen med klack i koppar, lyfta kort med 2 px kant och 6 px bottenkant, radie 24 och 28, displayrubrik. Skillnaden mot köpsteget: väggen är `--vagg`, rummets egen ton, inte den mörkare `--vagg-3`.
- Telefon: väggen (rad över rubriken, rubrik, rad, bild), kortet "Det här är öppet nu" som går upp 34 px över väggens nederkant, dörrarna, kvittoraden. Knapparna ligger i foten, som i dag, och syns alltid.
- Dator (från 1024 px): väggen är en ö med runda hörn i två spalter, text och knappar till vänster, bilden till höger. Knapparna står på väggen, andra knappen som kontur i vitt. Ingen fot. Under väggen två kort: listan och dörrarna.
- Scenerna ritas direkt på väggen i väggens bläck, inte i en vit ruta: behållaren sätter `color: var(--vagg-ink)`, `--illu-fill: var(--vagg-2)`, `--illu-soft: rgba(224,122,47,.36)`, `--papper-2: transparent` och `--ink-3: var(--vagg-mjuk)`. Då går de befintliga scenkomponenterna att använda som de är. En accent i koppar per scen, som i dag.
- Trappan: egen liten komponent med skissens CSS. `Trappa` i `TestSparr.tsx` är inte exporterad och bär lås och "du"-markören; den rörs inte. Nivåmarkören ("du, nivå 3,2") ritas inte: tacksidan vet inte vilken testtyp det gäller.
- Dörrarna är papper med kant och en liten ruta i rummets färg. De får inte se ut som knappar i koppar.
- Rörelse: bockarna i trappan ritas in en gång, 320 ms med 160 ms mellan stegen, och ringen fylls på 600 ms. Inget annat rör sig. Ingen rörelse med `prefers-reduced-motion`. Ingenting ändrar storlek, CLS noll.
- Allt läses på servern före första bilden, som i dag: inget klientanrop avgör vad som står. Inga bilder, bara SVG och CSS. LCP-budgeten för sidan gäller.
- Tillgänglighet: träffytor minst 44 px (dörrarna är 84 px höga), text minst 12 px, kontrast AA mot väggen (`--vagg-mjuk` mot `--vagg` håller i alla fyra rum), synlig fokusstil från de befintliga knappklasserna. Rubriknivåerna som i dag: toppraden är h1, rubriken h2.
- Klasserna i skissen heter `tack-*` och är skrivna för att lyftas över till `tack.css`: byt `[data-b="1440"]` mot `@media (min-width: 1024px)` och ta bort de fasta färgerna i `.skarm[data-rum=...]`, de finns redan som rummens variabler med samma namn.
- Mörkt läge följer med genom rummens variabler. Trappans tre stegfärger är fasta och står på väggen i båda lägena.

"Visa allt som ingår", som öppnade Kom igång-arket, tas bort från tacksidan. Raden "Du har Premium. Kom igång." möter köparen på nästa sida, och dörrarna visar resten.

## 7. Kom igång: inte i den här omgången

Frågan var om radens "Nästa:" kan följa samma läge första dagen utan att röra prissidans lista (`GUIDE` i `src/components/pricing/paket-copy.ts`, som ett test håller lika lång som `KOM_IGANG_LISTA.allt`).

Listan behöver inte röras: `komIgangLage` kan få en valfri lista över brickor som föreslås först, och rummet finns redan i skalet (`rumForPath`), så inget behöver sparas. Det är en halvtimmes kod. Men det löser inte testköparens fall. Premiumlistan har en enda testbricka, Nivåkollen, och den som köper för testerna har nästan alltid redan gjort den. Då faller raden tillbaka på listans första oprovade bricka: "Nästa: fyll i profilen." Att få raden rätt kräver alltså ett beslut om vad den säger i ett rum där rummets brickor är gjorda (tiga om nästa steg, eller föreslå något ur träningen som inte är en bricka), och det är ett beslut om Kom igång, inte om tacksidan. Samma filer byggs dessutom om i dag (`src/lib/onboarding/`, `src/components/dashboard/`).

Förslag till den omgången: i ett rum föreslår raden bara rummets egna brickor, och när de är gjorda visar den bara "{n} av {m} provade.", utan "Nästa:". Det följer regeln att testrummet inte säljer andra funktioner.

Hemskärmens "Börja med ditt CV" för den som kom för testerna är samma sorts fråga och ligger också utanför.

## 8. Mätning

Befintliga händelser som förebild: `welcome_viewed`, `paywall_cta_clicked`, `kom_igang_tile_clicked`.

- `welcome_viewed` får fyra egenskaper till, alla valfria i typen så att gamla rader står kvar: `lage` (`tester`, `cv`, `brev`, `jobb`, `intervju`), `skal` (`paket`, `kalla`, `sida`, `rum`, `val`, `standard`), `kalla` (platsen eller null), `tillbaka` (sant när huvudknappen leder till `fran`). `paket` och `has_cv` står kvar.
- Ny: `welcome_cta_clicked: { lage; cta: 'primary' | 'secondary' | 'dorr' | 'kryss'; mal: string; tillbaka: boolean }`. `mal` är `'tillbaka'`, förvalets sökväg eller dörrens rum. Aldrig en sökväg med id i.
- `komigang_opened` med `surface: 'valkomst'` skjuts inte längre, eftersom knappen tas bort. Typen står kvar.

Så läses det. Volymen är tre till sex köp i månaden, så det är en rad per köpare, inte en andel:

| Köp (tid) | Plats | Läge | Skäl | Tryck | Första handling inom 24 timmar |
|---|---|---|---|---|---|

Köpet och platsen ur `subscription_paid` (servern, med `plats`), läget och skälet ur `welcome_viewed`, trycket ur `welcome_cta_clicked`, och första handlingen ur personens händelser efter köpet: `test_session_completed`, `trana_klart`, `nivakoll_gjord`, `generalrepetition_klar`, `interview_practice_completed`, `cv_nedladdad` och serverns `onboarding_step_completed`. Adminens köpväg (`src/app/admin/tratt/kopvag-data.ts`) läser redan `paket_started_at` mot tiderna i `onboarding_steps`, men en bricka stämplas bara första gången, så ett test som görs efter köpet av någon som redan gjort Nivåkollen syns bara i händelserna.

Raden läggs i veckorapporten för varje ny köpare. Avläsning när tio köpare har sett den nya sidan: hur många gjorde något första dygnet, och gjorde de det huvudknappen pekade på. Jämförelsen är de tio köpen före (fem test, två CV-analyser). Två saker att titta särskilt på: köpare där `skal` är `standard` (gissade vi rätt?) och köpare som tryckte på en dörr i stället för huvudknappen (då valde regeln fel rum).

Kom ihåg att raderade konton faller ur i efterhand (`konto_avslut`), så säg det i avläsningen.

## 9. Bygget

Ordningen är vald så att steg 1 till 5 går att släppa utan steg 6 om tiden tar slut. Då leder huvudknappen till rummets start i stället för till sidan.

1. **`src/lib/onboarding/tack.ts`** (ny, ren, klientsäker) med `src/lib/onboarding/__tests__/tack.test.ts`: `TackLage`, `TackSkal`, `PLATS_LAGE`, `arTackFran`, `lageUrSida`, `tackLage`, `tillbakaEtikett`, `tackKnappar` (4.1 och 4.2) och `tackText(lage, underlag)` med lydelserna i avsnitt 5. CV-läget med CV anropar `valkommenMedCv()` och skriver inte om något. `komigang.ts` rörs inte, och dess tester står kvar. 1 timme.
2. **`src/app/api/stripe/create-plan-session/route.ts`**: i den vanliga returadressen (inte `retur`-grenen) läggs `&kalla=<plats>` till, där platsen är `platsUrSource(source)` fram till första kolon och matchar `^[a-z0-9_-]{1,40}$`, och `&fran=<encodeURIComponent(fran)>` när kroppens `fran` klarar `arTackFran`. Två nya fall i `__tests__/retur.test.ts`. 20 minuter.
3. **`src/app/dashboard/vecka/start/page.tsx`**: läser `kalla` och `fran` ur adressen (prövas igen), lägger två läsningar i den befintliga `Promise.all` (`profiles`: `senaste_rum, onboarding_intent, onboarding_steps`; `test_planer`: `mitt_test, mitt_test_variant, provdatum`), räknar läget och skickar ned färdiga texter, knappar och bildens underlag. Ett läsfel ger tomma signaler och därmed standardläget, aldrig en vit sida. 30 minuter.
4. **`src/app/dashboard/vecka/start/VeckaStartClient.tsx`** och ny **`tack.css`** bredvid: vyn enligt skissen. Ny liten komponent för trappan och för CV-panelen med ringen, i samma mapp. `IlluScenMatch` får `utanTal`. Krysset leder till lägets rum. 1,5 timme.
5. **`src/lib/analytics/events.ts`**: egenskaperna och den nya händelsen (avsnitt 8). 10 minuter.
6. **Sidan före köpet.** `src/lib/flow/flodeshistorik.ts`: `minnsSidaForeKop(sokvagMedFraga)` och `sidaForeKop(): string | null`, i `sessionStorage` under en egen nyckel, med try och catch som `minnsRum`. `src/app/dashboard/DashboardShell.tsx`: en effekt på `pathname` som anropar `minnsSidaForeKop(pathname + window.location.search)` för allt utom `FLODE_UTAN_NAV` och `/dashboard/vecka`. Till skillnad från `minnsRum` ska testflödena och övriga flöden följa med, det är dem vi vill tillbaka till. `ValjSparClient.tsx`: `fran: sidaForeKop()` i kroppen till kassan. Ett byte av bara frågesträngen på samma sökväg följs inte, och det godtas. 30 minuter.
7. **Kontroll, en gång:** `tsc`, berörd vitest, sedan ett köp i Stripes testläge från övningsprovets betalvägg som nytt konto, i 412 (Pixel 7) och 1440, skärmdump per steg: betalväggen, köpsteget, kassan, tacksidan, och sidan huvudknappen leder till. Tre lägen till utan köp, genom att öppna `/dashboard/vecka/start?plan=all_month&kalla=analys`, `...&kalla=kampanjmejl` och `...&kalla=intervjuprov` på testkontot. 45 minuter. Ingen testlast mot produktionen.

Summa cirka 4 timmar, 4,5 om steg 7 hittar något.

Filer som rörs: `src/lib/onboarding/tack.ts` (ny), `src/lib/onboarding/__tests__/tack.test.ts` (ny), `src/app/api/stripe/create-plan-session/route.ts` och dess `retur.test.ts`, `src/app/dashboard/vecka/start/page.tsx`, `VeckaStartClient.tsx`, `tack.css` (ny), trappan och CV-panelen (nya, samma mapp), `src/components/illustrations/PriserScener.tsx` (en prop), `src/lib/analytics/events.ts`, `src/lib/flow/flodeshistorik.ts`, `src/app/dashboard/DashboardShell.tsx`, `src/app/dashboard/valj-spar/ValjSparClient.tsx`.

## 10. Ingår inte

- Kom igång: ordningen, "Nästa:" och arket (avsnitt 7).
- Hemskärmens "Börja med ditt CV" efter ett köp för testerna.
- Köp med returadress (CV-mallarna, brevmallarna, brevet). De går redan rakt tillbaka till filen.
- Köpstegets ruta "Första steget: ladda upp CV:t" (`KOPSTEG.forstaSteg`). Den säger samma fel sak före köpet som tacksidan sa efter, men är en egen lydelse på en säljyta och tas med saas-lead.
- Nivåmarkören i trappan, och provets namn i raden.
- `valkommen()` i `komigang.ts`: rubriken "Hela jobbsöket är öppet." och de tre stegen visas inte längre men står kvar tills testerna städas. `PurchaseConfirmation` likaså (saas-leads väntelista).
- Statusfältets färg på telefon (`VAGG_FARG` följer sökvägen, som är `neutral`).
- Priser, kvoter, gränser, kassan, mejlen.

## 11. Osäkert, byggaren kontrollerar

1. **Webhooken och sidan man kommer tillbaka till.** Tacksidan tål att scopet inte hunnit skrivas (den läser `plan` ur adressen). Sidan huvudknappen leder till gör kanske inte det: mallflödet väntar in tillgången (`kopRetur`), testsidorna har ingen sådan väntan, och `DashboardDataContext` håller sammanfattningen i `sessionStorage`. Se i testköpet att övningsprovets startskärm är upplåst när köparen landar. Är den inte det: låt tacksidan vänta in scopet (`router.refresh()` varannan sekund, högst fem gånger, medan servern inte ser något scope) och håll huvudknappen i ett väntläge med texten "Öppnar…" tills det finns.
2. **`smart_ton` och `historik`.** Tabellen lägger `smart_ton` i breven (tonvalet i profilen) och `historik` i testerna (enda användningen i dag är låsen i Din utveckling). Bekräfta mot `PremiumGateModal.tsx` och `LasChip`.
3. **`test_planer` med användarens session.** Övningsprovets sida läser tabellen; se att samma läsning går med tacksidans klient.
4. **Lydelserna i brevlistan.** "Alla sparade brev går att ändra" bygger på att gratisnivån bara ändrar de två senaste. "Tonen vald efter annonsen" bygger på det automatiska tonvalet i Premium. Båda står i produktfacit, ingen av dem är kontrollerad i koden i den här omgången.
5. **"Provet ligger på avancerad nivå."** Meningen står redan i testspärren för alla prov utom personlighet. Tacksidan lånar den på samma villkor.
6. **Förhämtning.** `router.prefetch(primarHref)` vid tryck finns i dag. Behåll det för huvudknappen.
