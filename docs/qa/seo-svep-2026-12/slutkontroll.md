# Slutkontroll av SEO-svepet, 2026-12-15

SEO-strategen, mot checklistan i docs/seo-avstamning-2026-12-14.md (avsnitt 6, "SEO:s checklista före push"), punkt 1 till 8. Punkt 9 och 10 (klicktest och prestanda) gör en annan agent.

**Gren:** feat/svep-serp-2026-12. Kontrollerad mot produktionsbygget på localhost:3100 (grenen före mina commits) och, för SEO-diffen, mot origin/main (1b294fe2) som produktionsserver på localhost:3200 i arbetskopian cvbrev-ai-jobben. Inget anrop mot live-sajten.

**Besked: godkänt för push**, med de tre rättelser jag gjort själv (nedan). Bygget på localhost:3100 har inte mina commits, så produktionsbygget före push behöver innehålla dem. De är små: ett attribut, fem meningar och en artikel som tas ut.

## Ägarens beslut som gäller

- Julregeln är upphävd. Svepet pushas när det är klart.
- Förtroenderaden: "Granskad av redaktionen på jobbcoach.ai" (`src/lib/seo/granskare.ts`). Kontrollerad på yrkessidorna.
- Migreringen `20261214120000_brev_gratis_nedladdning.sql` körs vid push av samordnaren.
- `authors.ts` och artiklarnas byline är orörda (diffen mot main är tom).
- logiska-tester är orörd (diffen är tom, och inga nya länkar till sidan har lagts till).
- Hubbens titel på /verktyg/rekryteringstester är oförändrad. Den byts 14 dagar efter push.

## 1. Grindar

- **Nollpunkt från Search Console:** `docs/qa/seo-svep-2026-12/nollpunkt-gsc.json`. 90 dagar, 13 sep till 12 dec 2026 (dataState final), per sida och per sida och fråga. Urvalet är alla adresser under /cv-mallar, /cv-exempel, /personligt-brev-exempel, /personligt-brev-mallar, /exempel, /verktyg/rekryteringstester, /verktyg/personlighetstest, /verktyg/personligt-brev, /verktyg/skapa-cv, /jobbkartan, /priser, /skapa-brev, /funktioner och /authors, plus alla artiklar som svepet ändrar, raderar eller lägger till, och logiska-tester. Det blir 453 sidor (med adressvarianter), 6 636 rader per fråga, 2 205 klick och 188 262 visningar.
- Ägarens ja till julregeln, migreringen och granskarraden finns (se ovan).

## 2. Omdirigeringar

- **Alla 189 regler i next.config.ts** lästes ur konfigurationen, och de 186 statiska provades mot localhost:3100. De 80 från OMDIRIGERINGAR_SVEP_A, B och C och alla äldre gav ett enda hopp till ett mål som svarar 200. Inga kedjor finns i konfigurationen och inga dubbletter. Undantag som inte rör svepet: tre gamla /dashboard/tester-adresser går till inloggade sidor (307 till /login), vilket är rätt.
- **/cv-mallar/enkla, /foto, /word och /prova** svarar 200.
- **Interna länkar:** jag crawlade serverns HTML på 254 berörda sidor: hubbarna, gallerierna, de 172 yrkessidorna, de 20 kategorisidorna, stilsidorna, verktygs- och prissidorna och alla ändrade och nya artiklar. Ingen länk pekar på en omdirigerad adress. De enda länkar som inte svarar 200 är /verktyg/skapa-cv/start?..., som ger 303 till registreringen. Det är startflödet och ingen sida.

## 3. Indexering

- **noindex:** /exempel, /cv-mallar/prova och /skapa-brev/start har `noindex, follow`. /verktyg/skapa-cv/start svarar 303 och kan inte indexeras. /cv-mallar/prova, /cv-mallar/start och /skapa-brev/start är dessutom spärrade i robots.txt.
- **Kanonisk adress** är adressen utan parametrar på alla indexerbara sidor, också när sidan öppnas med `?mall=` eller `?q=`.
- **`?q=`:** ingen länk. Sökfältet är ett formulär till `#yrken`.
- **`?mall=`, mitt beslut:** länkar med `?mall=` är tillåtna bara till de tre flödena /verktyg/skapa-cv/start, /skapa-brev/start och /cv-mallar/prova, och bara med `rel="nofollow"`. Skälet: knappen "Använd mallen" måste föra mallvalet med sig, annars tappar användaren sitt val. Flödena är noindex, har kanonisk adress utan parameter och är spärrade eller omdirigerade, så Google kan inte bygga en dubblett av dem. `nofollow` hindrar att länkvärde och genomsökning läggs på hundratals parametervarianter. Galleriets knappar hade redan attributet. Knapparna på yrkessidorna ("Använd exemplet i ...") och mallkorten på stilsidorna saknade det, och dem har jag rättat. Äldre länkar till /cv-mallar/prova?mall=linne i artiklarnas säljkort och på /verktyg/skapa-cv saknar attributet, men adressen är spärrad i robots.txt. Det kan vänta.
- **Sajtkartan:** 413 adresser. Alla svarar 200. Inga omdirigerade adresser, inget /exempel och ingen noindex-sida. 344 bildposter, alla svarar 200: exemplets A4-bild och kortbild för varje yrkessida (172 sidor, 2 bilder var) och kortbilderna på de två hubbarna (86 var). lastmod är riktiga datum där de finns: yrkessidorna och de nya sidorna har svepets datum 2026-12-15 (konstanten `YRKESSIDOR_ANDRAD`), artiklarna sitt `updated` eller `date`. 39 statiska sidor saknar lastmod, vilket är bättre än ett påhittat datum. **Pushas svepet en annan dag än 15 december ska `YRKESSIDOR_ANDRAD` i src/lib/seo/yrkessida.ts sättas till pushdagen.**

## 4. On-page

Kontrollerat på alla 254 berörda sidor ur serverns HTML.

- **Title:** alla 60 tecken eller kortare. Yrkessidorna följer formeln i 3.3 ("CV för {yrke}: exempel och mall att fylla i", "Personligt brev {yrke}: exempel och tips"). Situationssidorna har sitt tillägg (student: extrajobb, gymnasieelev: första jobbet). Äldreboende tar "äldreboende och äldrevård", hemtjänst och kundtjänst står i titlarna för de sidor som behålls.
- **Description:** 110 till 158 tecken på alla indexerbara sidor utom /jobbkartan (159). Den har inte ändrats i svepet.
- **H1:** en per sida, enligt formeln ("CV för {yrke}: exempel och mall", "Personligt brev för {yrke}: exempel").
- **Alt-text:** ingen `<img>` saknar alt. Mallminiatyrerna har tom alt och exemplens bilder har text.
- **Antalen stämmer med datan:** 86 CV-exempel och 86 brevexempel (`galleriYrken`, samma slugs i båda), kategorierna 21 + 16 + 8 + 8 + 8 + 7 + 7 + 4 + 4 + 3 = 86, och mallarna 40, 2 gratis, 26 Word och 15 foto ur `MALL_KATALOG`.

## 5. Schema

JSON-LD tolkades på alla 254 sidor. Inget block har syntaxfel.

- **Yrkessidorna:** Article, BreadcrumbList och FAQPage. Article har headline, image (A4-bilden), datePublished ur publicerad.ts, dateModified, author och publisher som organisationen jobbcoach.ai. Inget Product, inget HowTo, ingen Person.
- **Hubbarna:** ItemList, FAQPage och BreadcrumbList. **Kategorisidorna:** CollectionPage, ItemList och BreadcrumbList. **Stilsidorna:** BreadcrumbList, ItemList och FAQPage.
- **Strukturen:** varje FAQPage har frågor med svar och inga dubbletter. Brödsmulorna har position i följd och absoluta adresser, och ItemList har position i följd.
- **Personer i schemat** finns bara i artiklarna (Helena Andersson, Johan Lindberg, Linda Eriksson). Det är ägarens beslut att `authors.ts` och byline inte rörs i svepet, se "Kan vänta".

## 6. Innehåll

- **Serverns HTML** innehåller exemplet, rekryterarens kommentarer, de inflyttade avsnitten, FAQ, Jobbkartans datablock med källrad och alla yrkeslänkar. Hubbarna länkar alla 86 yrken och /jobbkartan alla 172 yrkessidor.
- **CV- mot brevsidan för samma yrke:** inga dubbletter i exempel, kommentarer eller FAQ. Det som delas är Jobbkartans datablock (fyra meningar med SCB-tal) och meningen som skiljer grannyrkena åt. Båda är avsiktliga och korta.
- **FAQ på yrkessidorna** gick från cirka 10 till 4 på CV-sidorna och från cirka 7 till 3 på brevsidorna, enligt 5.3. Jag prövade alla 520 sökfrågor med minst 5 visningar på yrkessidorna i nollpunkten: 510 täcks av texten på sidan lika bra som före svepet. Tio frågor med sammanlagt 159 visningar och 0 klick tappar ett ord, och de flesta tillhör en annan sida, till exempel "kundtjänst personligt brev" på kundrådgivare.
- **Frågorna som flyttade från /cv-mallar** finns på målsidorna: chef på /cv-exempel/chef, karriärbyte på hur-skriver-man-cv#cv-vid-karriarbyte, foto på /cv-mallar/foto, Word på /cv-mallar/word, längd på hur-skriver-man-cv och utlandet på cv-pa-engelska-resume.
- **Tankstreck (—):** inga i synlig text på de berörda sidorna. Bindestreck använt som tankstreck (" - ") fanns i fem meningar på yrkessidorna, och dem har jag rättat. Spärrat tankstreck (" – ") finns kvar i äldre artiklar, se "Kan vänta".
- **Brevets nedladdning** beskrivs lika överallt: en gratis nedladdning per konto, i Linne eller Björk, som PDF eller Word, och fler i Premium. Det gäller /priser, /verktyg/personligt-brev, /personligt-brev-mallar, /cv-mallar, brevsidorna och artiklarna jobbcoach-online, cv-och-personligt-brev-samma-mall och vad-ar-en-jobbcoach. Ingen text säger längre att all nedladdning av brev ingår i Premium.
- **Förbjudna påståenden:** ingen text om "legitimerad specialpedagog" (sidorna talar om specialpedagogexamen och lärarlegitimation). Ingen text säger att Folkhälsomyndigheten ger serveringstillstånd: bartendersidan säger att tillståndet är restaurangens och ges av kommunen.

## 7. Skyddade sidor

`git diff origin/main...HEAD`:

| Sida | Diff |
|---|---|
| alva-labs-logiktest | +4 −0 |
| matrigma-test | +2 −0 |
| map-test-personlighetstest | +2 −0 |
| styrkor-svagheter-intervju | +2 −0 |
| personligt-brev-butik | +2 −0 |
| personligt-brev-utbildning | +2 −0 |
| soka-jobb-via-mail | +18 −0 |
| personligt-brev-folkhogskola, motivationsbrev-exempel, uppsagningsbrev-mall | orörda |
| logiska-tester | orörd |
| /verktyg/rekryteringstester | page.tsx +21 −0 och css +11 −0. I layout.tsx är descriptionen bytt (+2 −1), vilket är det planerade undantaget i 5.5. Titeln är oförändrad |

I den renderade sidan tappar tre skyddade artiklar en länk var ur den automatiska Läs vidare-listan, eftersom urvalet ändras när artiklar läggs till och tas bort. Brödtexten är orörd.

## 8. SEO-diffen

`scripts/seo-diff-artiklar.ts` kördes på 334 sidor: alla berörda adresser i mains sajtkarta, alla ändrade, nya och raderade artiklar, de skyddade sidorna och alla 80 källor i svepets omdirigeringar. Före är origin/main (localhost:3200) och efter grenen (localhost:3100).

- Avtrycken: `seo-diff-fore-main.json` och `seo-diff-efter.json`. Rapporten: `seo-diff-ra.md`.
- Skriptet räknar 2 871 rader som Fel, eftersom svepet byter titel, H1, FAQ och schema på 172 sidor på en gång. Jag klassade varje rad mot planen, och alla 2 871 hör till ett avsiktligt undantag. **Fel 0 efter undantagen.**

| Undantag | Rader |
|---|---|
| Yrkessidorna (spår B): titel, H1 och description enligt 3.3, ny sidordning, FAQ 4/3 (5.3), Article, FAQPage och BreadcrumbList utan HowTo, brödsmula via kategorin, mallknappar till startflödet | 1 591 |
| 301 i svepet: källan svarar 308 till ett mål som svarar 200 (69 /cv-mallar/{yrke}, 5 synonymer, 6 artiklar) | 1 044 |
| Kategorisidorna (spår A 6): titel per bransch, antal ur datan, brödsmula via hubben | 126 |
| Nya sidor (404 till 200): jobbansokan, alva-labs-personlighetstest, logiskt-test-figurer (tas nu ut, se nedan) | 30 |
| Hubbarna i gallerisystemet (spår A 3 till 5), /exempel noindex (A 2) | 27 |
| Artiklarnas länkar till sammanslagna adresser, ompekade, eller länkar ur den automatiska Läs vidare-listan | 27 |
| Planerade omskrivningar: hur-skriver-man-cv (E), matrislogik-test-guide (5.5), personligt-brev-exempel-situationer (C6), sprak-i-cv | 19 |
| JSON-LD följer tillagd eller rättad text, inga frågor borta | 3 |
| Stilsidorna tar emot frågor från /cv-mallar, personlighetstestets tillägg, rekryteringstesternas description, tillagda rubriker | 4 |

## Det jag rättade

1. **`rel="nofollow"` på mallknapparna** till startflödena: "Använd exemplet i ..." på alla 172 yrkessidor (tre ställen i `YrkesScen.tsx`) och mallkorten och knapparna på /cv-mallar/word, /foto och /enkla (`MallDelar.tsx`, `StilSida.tsx`). Commit 32d7f747.
2. **Bindestreck som tankstreck** i fem meningar på yrkessidorna: verktygskortet "Jobbcoachen - Karriärråd" på 23 brevsidor (nu "Karriärråd med Jobbcoachen"), ingressen för butiksbiträde, en kommentar för socialsekreterare och två kommentarer i CV-exemplen för enhetschef och lager. Commit 4e7f9a07.
3. **Figursidan /artiklar/logiskt-test-figurer hålls utanför pushen,** enligt villkoret i 5.5. Om svepet pushas före 23 december går figursidan inte live med det. logiska-tester har 605 visningar på figurfrågorna under 90 dagar ("logiskt test figurer förklaring" på plats 9 till 10) och läses av 18 till 22 december. Därför ska ingen ny sida konkurrera om de frågorna under avläsningen. Filen är borttagen och länken från matrislogik-test-guide likaså. Båda förs tillbaka med `git revert a71dd564` efter avläsningen 5 januari. Commit a71dd564.

tsc är grön efter varje ändring, och berörda vitest gick igenom (src/lib/seo, src/components/galleri, src/app/api/public/exempel, src/components/artiklar och src/lib/artiklar).

## Måste göras av någon annan före push

1. **Produktionsbygget före push ska innehålla mina tre commits.** Servern på 3100 byggdes före dem.
2. **Migreringen för brevets gratisnedladdning** körs i samband med push (samordnaren). Texterna på sajten lovar nedladdningen från första deployen.

## Kan vänta

- **Fiktiva författare i artiklarnas byline och Article-schema** (5.6). Ägaren har beslutat att de inte rörs nu. Det är den största kvarvarande risken för förtroendet och bör tas i en egen omgång.
- **Spärrat tankstreck (" – ") i äldre artiklar,** mest personligt-brev-layout och personligt-brev-format-guide men också i den skyddade personligt-brev-utbildning. Rättas sida för sida, och på skyddade sidor bara efter 30 %-regeln.
- **Äldre `?mall=`-länkar utan nofollow** i artiklarnas säljkort och på /verktyg/skapa-cv. Målet är spärrat i robots.txt, så de skadar inte.
- **/verktyg/skapa-cv/start står inte i robots.txt.** Adressen svarar 303, så den indexeras inte, men en rad Disallow sparar genomsökning.
- **/jobbkartan har en description på 159 tecken,** ett tecken över gränsen. Den är oförändrad från main.
- **HowTo-schema på /cv-mallar och verktygssidorna.** Google visar inte längre HowTo som utökat resultat. Det är ofarligt.
- **Småfel i exempeldatan,** sedan tidigare: "utvecklas.." med dubbel punkt i lärarens profiltext, och Kvarnsvedens skola står i Uppsala kommun men ligger i Borlänge.
- **"personligt brev jobba med barn"** (34 visningar, plats 11,5) på /personligt-brev-exempel/barnskotare har tappat ordet "jobba". En mening som tillägg i datan räcker.

## Efter push (oförändrat från checklistan)

- Gles kontroll i produktion (Vercels säkerhetskontroll).
- Begär indexering av hubbarna och tio yrkessidor.
- Avläsning 14 och 28 dagar efter push mot nollpunkten i den här mappen. Backning per sida i `src/lib/seo/titel-undantag.ts` vid −30 % klick på 14 dagar.
- Byt hubbens titel på /verktyg/rekryteringstester 14 dagar efter push, som en egen commit.
- För tillbaka figursidan med `git revert a71dd564` efter avläsningen av logiska-tester 5 januari.
