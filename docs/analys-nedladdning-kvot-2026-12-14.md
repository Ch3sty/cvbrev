# Nedladdning och kvoter för CV och brev, gratis och Premium

Analys 2026-12-14, läst mot origin/main (1b294fe2) i grenen docs/plan-serp-karnord. Ingen kod ändrad.

## Bakgrund

Ägaren beskriver modellen så här: med Premium fri tillgång till nedladdningar och mallar, utan Premium gratismallarna och nedladdning inom en kvot, "en nedladdning i veckan eller något". Den här analysen visar hur det faktiskt fungerar i dag, var ägarens bild och koden skiljer sig, och vad ägarens modell skulle kräva.

Kort svar: ägarens bild stämmer inte med koden. CV:t har en gratis nedladdning **per konto**, aldrig per vecka. Brevet har **ingen** gratis nedladdning alls och har aldrig haft någon veckokvot för nedladdning. Det som går i veckotakt är att **skriva** brev (ett per rullande sju dygn), och det är troligen därifrån "en i veckan" kommer.

## 1. Reglerna i dag

| | Gratis | Premium (scope `allt`, även Dagspasset) |
|---|---|---|
| **CV, mallar** | Linne och Björk (katalogens `niva: 'gratis'`, `src/lib/cv/mallar/katalog.ts` rad 36 och 37). Övriga 38 förhandsvisas men exporteras inte: 402 med featuren `cv_templates_all` (`src/app/api/cv/generate-formatted/route.ts` rad 198 till 219). | Alla 40. |
| **CV, nedladdning** | En fil per konto, PDF eller Word, i Linne eller Björk. Räknaren är `profiles.free_cv_exports_used`, gränsen `FREE_CV_EXPORTS = 1` (`src/lib/cv/template-antal.ts` rad 34). Kontrollen sker i `generate-formatted/route.ts` rad 224 till 251 (featuren `cv_export`), uppräkningen rad 430 till 440 med adminklienten och villkoret `.eq('free_cv_exports_used', 0)`, alltså hårdkodat till 0 eller 1. Ingen återställning, inget fönster. Konto krävs (401 annars). | Utan tak (`cv_export`). |
| **CV, Word** | Word i Linne och Björk räknas som den enda gratisfilen (ägarens besked 2026-11-16, rad 166 till 191). | Word i alla 26 Word-mallar (`cv_export_word`). |
| **Brev, skriva** | Första brevet per konto fritt, sedan ett per rullande sju dygn (`FREE_LETTERS_PER_ACCOUNT = 1`, `LETTER_WINDOW_DAYS = 7`, `src/lib/quota/quotaService.ts` rad 39 till 47, `checkLetterQuota` rad 398). Räknas i `profiles.weekly_letter_count` och `weekly_letter_first_used_at`. Vyernas form i `src/lib/letters/brevKvot.ts`. Två sparade brev går att ändra (`FREE_MAX_SAVED_LETTERS = 2`, `src/app/api/quota/status/route.ts` rad 32). | Utan tak. Kvoten öppnas av `letter_download` (samma feature som nedladdningen). |
| **Brev, mallar** | Linne och Björk att skriva och spara i, de övriga provas med eget brev. | Alla 40. |
| **Brev, nedladdning** | **Ingen, i någon mall.** `src/app/api/letters/download/route.ts` rad 322 till 341: utan `letter_download` blir svaret 402 och `export_blockerad` med reason `brev`, före både ny och gammal väg, oavsett mall och format. Klienten spärrar redan innan anropet (`src/app/dashboard/mina-brev/mallar/page.tsx` rad 50 `kanLaddaNer`, `src/components/brev3/mallar/MallarKlient.tsx` rad 321, `BrevSparr` variant `nedladdning`). Läsa och kopiera är fritt. | PDF i alla mallar, Word i 26. |

Feature till scope: `src/lib/access/features.ts` rad 42 till 61. `cv_templates_all`, `cv_export`, `cv_export_word` och `letter_download` ligger alla i `['cv', 'allt']`. Sedan 2026-10-11 säljs bara Jobbcoach Premium (`all_month`, scope `allt`, `suggestPlan` returnerar alltid `all_month`). Dagspasset (`all_day`, scope `allt`) ger samma sak i 24 timmar men har `saljs: false` i `src/lib/plans/plans.ts` sedan 02a3f1ba (2026-10-11); befintliga engångsköp läses som Premium. Spårscopen `cv` och `tester` finns bara för äldre kunder; en `tester`-kund skriver brev utan lås men får inte ladda ner (bygg-noter-brev-rummet.md rad 128).

### Vad sajten säger, och var den säger fel

Texterna om CV stämmer med koden:

- `/cv-mallar` FAQ (`src/app/(public)/cv-mallar/components/cv-mallar-faq.ts` rad 25, 84, 99): "en nedladdning per konto utan kortuppgift", "en fil per konto".
- `/cv-mallar/enkla`, `/foto`, `/word`: "en nedladdning per konto som PDF eller Word".
- `/priser` (`priser-data.ts` rad 152 till 156): CV-nedladdning gratis "1 gång", Premium "Utan tak"; `priser/page.tsx` rad 256 "CV-mallar och en nedladdning".
- `/verktyg/skapa-cv` FAQ rad 39: "laddar ner det en gång".
- Betalväggen `cv-export` (`src/components/paywall/paywall-copy.ts` rad 349 och 350): "Din gratis nedladdning är använd".

Texterna om brev stämmer också, med ett undantag:

- `/priser` rad 177 till 181: "Nedladdning av brev", gratis Nej. `priser/page.tsx` rad 119 och 267: "Nedladdning ingår inte".
- `/verktyg/personligt-brev` (layout rad 25, page rad 174, 226, 375, 632, 689, FAQ rad 15 och 19): nedladdning ingår i Premium.
- Betalväggen `nedladdning` (`paywall-copy.ts` rad 337 till 340).
- Startflödet `src/app/(public)/skapa-brev/start/mallrader.ts`: "Gratis att skriva och spara brevet i. Nedladdning som PDF och Word ingår i Premium."
- **Undantaget:** brevvisaren på exempelsidorna och i artiklarna (`src/components/publikt/brevvisare/visare-data.ts` rad 35 och 44, via `mallrad` i `src/components/cv/Dokument/texter.ts` rad 408) skriver "Gratis, även som Word." under Linne och Björk. För brev är det fel: brevet går inte att ladda ner gratis, varken som PDF eller Word. Kommentaren i `mallrader.ts` säger att raden är låst av SEO och därför bara rättades i startflödet. Den raden blir sann först om ägarens modell införs.
- Artiklarna säger samma sak som produkten, till exempel `content/artiklar/cv-och-personligt-brev-samma-mall.mdx` rad 34, 36 och 184 och `fardiga-personliga-brev.mdx` rad 37 och 245. Ett tiotal artiklar nämner nedladdning och Premium i samma stycke.

## 2. Historiken

- **Fram till 2026-09-11** var brevnedladdningen helt öppen. `docs/plan-konvertering.md` rad 17: "Brevnedladdning saknar premiumkontroll helt". Rutten hade ingen kontroll alls före 0af5c92a.
- **2026-09-11, 0af5c92a** "feat(konvertering): gratis att skapa, betalt att ta ut": principen "Skärmen är gratis, filen kostar" (plan-konvertering.md rad 31 och 32). Beslutstabellen rad 35 till 37: brevnedladdning kräver Premium, CV-export en gratis per konto. Brevkvoten för att skriva sänktes till ett om dagen.
- **2026-09-22, a8718e54 och 3ed58093**: `docs/plan-paket-och-onboarding.md` avsnitt 3 lade brevnedladdningen i CV-spåret, avsnitt 4 rad "Brev, nedladdning: Premium, oförändrat. Rätt placerad betalvägg." och "CV-export: 1 gratis per konto, oförändrat. Första exporten är vårt starkaste aktiveringsögonblick." Brevskrivningen gick från ett per dag till ett per konto och sedan ett per vecka. Kontrollen bytte till featuren `letter_download`.
- **2026-10-10** (`docs/design/spec-rummen-2026-10-10.md` rad 1058): "CV och brev: kvoterna rörs inte."
- **2026-10-10 till 2026-11-16** var CV-spärren i praktiken av: `free_cv_exports_used` blev skyddad kolumn 10 oktober, uppräkningen med användarens klient blockerades tyst, och gratiskonton kunde ladda ner obegränsat i gratismallarna. Rättat i ab14ede4 (2026-11-16), samma commit som införde `export_blockerad`.
- **2026-11-16**: ägarens besked att Word i gratismallarna är gratisfilen (kommentar i `generate-formatted/route.ts` rad 166 till 170).
- **2026-11-23**, beslutet om ordinarie Premium (`docs/design/premium-ordinarie-2026-11-23/beslut-ordinarie-premium-v2-2026-11-23.md` rad 5): "Inga priser, kvoter eller gränser ändras."

Det har aldrig funnits en gratis nedladdning per vecka, varken för CV eller brev. Sökningar på "nedladdning i veckan", "per vecka" och liknande i docs och kod ger bara träffar om att **skriva** brev ("ett i veckan"). `git log -G` på nedladdningsrutten visar ingen kvotlogik någon gång.

## 3. Siffrorna, senaste 30 dagarna

PostHog (projekt 148688) och aggregerad läsning i Supabase, ägare och testkonton uteslutna via `admin_undantagna_konton()`. Raderade konton saknas i underlaget, se konto_avslut-regeln.

| Mått | Antal |
|---|---|
| `export_blockerad` totalt | 11 händelser, 3 personer, alla med reason `kvot` (CV:s gratisfil använd) |
| `export_blockerad` med reason `brev`, `mall` eller `word` | 0. Brevets spärr fångas i klienten innan servern anropas, så den serverhändelsen syns nästan aldrig. |
| Brevets nedladdningsvägg visad (`paywall_shown` variant `nedladdning`) | 3 visningar, 2 personer, 2 klick på köpknappen |
| Mallväggen för CV (`betalvagg_visad` plats `mall`) | 10 visningar, 2 personer |
| Unika konton som mött en nedladdnings- eller mallvägg | 7 (3 CV-kvot, 2 brevnedladdning, 2 CV-mall), inget av dem undantaget |
| Av dem med Premium i dag | 0 |
| `subscription_paid` totalt på sajten | 10 personer, ingen av dem bland de 7 |
| CV-filer nedladdade | 19 filer, 17 konton, varav 15 gratiskonton; 6 av 19 som Word |
| `cv_nedladdad` med `gratisexport: true` | 15 personer |
| Brev skrivna av gratiskonton | 11 brev, 9 konton; 4 kopierade, 0 nedladdade, 7 varken kopierade eller nedladdade |

Tolkning: volymen är för liten för att säga något om köpbenägenhet vid spärren. Ingen av de 7 som mötte en nedladdningsvägg köpte. CV:s gratisfil används brett (15 konton), och 3 av dem ville ha en fil till. Brevets nedladdningsvägg möts av 2 personer på en månad, vilket säger mer om hur få som skriver brev än om spärren.

## 4. Vad ägarens modell skulle kräva

Modellen: utan Premium Linne och Björk med nedladdning inom en kvot, till exempel en i veckan, lika för CV och brev. Med Premium allt fritt. Ett beslut måste tas först: **en gemensam veckokvot för CV och brev, eller en var**. En var är enklast att förklara ("ett CV och ett brev i veckan"), en gemensam är snålare och tvingar fram ett val.

### Kod

1. **Kvotregeln.** Ny `checkCvExportQuota` och `checkLetterDownloadQuota` (eller en gemensam) i `src/lib/quota/quotaService.ts`, enligt filens princip att räkna befintliga tabeller i rullande fönster. CV kan räknas i `formatted_cv_downloads` (har `user_id`, `downloaded_at`, `format`). Brevet saknar nedladdningslogg i en tabell; `letters.forberett_som = 'nedladdat'` sätts bara första gången per brev, så det räcker inte. Antingen en ny tabell `letter_downloads` (migrering) eller att `logPremiumUsage` skriver till en tabell som går att räkna.
2. **CV-rutten** `src/app/api/cv/generate-formatted/route.ts` rad 224 till 251 och 430 till 440: byt räknaren mot fönsterkvoten. `free_cv_exports_used` och `.eq(..., 0)` blir överflödiga. `FREE_CV_EXPORTS` i `src/lib/cv/template-antal.ts` får ett fönster bredvid sig.
3. **Brevrutten** `src/app/api/letters/download/route.ts` rad 322 till 341: släpp igenom gratiskonton när mallen är Linne eller Björk och kvoten finns kvar, annars 402 som i dag. Mallen läses ur raden (`mall_id`) för nya brev; för gamla brev utan `mall_id` måste regeln bestämmas (troligen spärrade).
4. **Klienterna**: `src/app/dashboard/mina-brev/mallar/page.tsx` rad 50, `src/app/dashboard/mina-brev/[id]/page.tsx` rad 48, `MallarKlient.tsx` (`kanLaddaNer`, rad 92, 152, 321), `src/components/brev3/kit/kopretur.ts`, `BrevSparr` (ny variant: "veckans nedladdning är använd, nästa öppnar fredag"), `src/app/dashboard/cv-mallar/page.tsx` rad 116 (`gratisAnvand`), `CvMallarClient.tsx` och `kopretur.ts` i cv-mallar.
5. **Kvotraden** `src/app/api/quota/status/route.ts`: nya rader för nedladdning; i dag delar raden Brev feature med nedladdningen. `src/lib/dashboard/getSummary.ts` rad 700, `src/lib/onboarding/paket-rader.ts` rad 167, `src/lib/email/quota-back.ts` (mejlet "kvoten är tillbaka" kan få en nedladdningsvariant).
6. **Mätning**: `export_blockerad` bör få reason för veckokvot och skjutas även när klienten spärrar, annars går effekten inte att läsa av.
7. **Tester**: `quotaService`-testerna, `paywall-copy`-testerna, mallrader.test.ts, kopvag-testerna.

### Texter som måste ändras

- `/priser`: `priser-data.ts` rad 152 till 156 och 177 till 181, `priser/page.tsx` rad 119, 256, 267.
- `src/lib/plans/gratis-copy.ts` rad 56, 69, 84, 110 ("en nedladdning").
- `src/components/pricing/paket-copy.ts` rad 237 och 244, rad 637 och 640.
- Betalväggarna `src/components/paywall/paywall-copy.ts` rad 337 till 350.
- `/cv-mallar` FAQ rad 25, 84, 99 och sidan `CvMallarPageContent.tsx`; `/cv-mallar/enkla` rad 50 och 83, `/foto` rad 40 och 73, `/word` rad 44 och 79.
- `/verktyg/skapa-cv` FAQ rad 39, `/verktyg/cv-analys` FAQ rad 50.
- `/verktyg/personligt-brev`: layout rad 25, page rad 174, 226, 375, 632, 689, FAQ rad 15 och 19.
- Startflödet `mallrader.ts`. Brevvisarens "Gratis, även som Word." blir då sann och kan stå kvar.
- Artiklar med löftet om filen, bland dem `cv-och-personligt-brev-samma-mall.mdx` och `fardiga-personliga-brev.mdx`; en grep på "nedladdning", "ladda ner" och "Premium" ger ett tiotal artiklar. Sidor som rankar ändras bara genom tillägg och med SEO-diff som grind.
- Lifecycle-mejl som nämner nedladdning (`src/lib/email`).

Villkor och integritetspolicy nämner inte nedladdning och berörs inte.

### Risker för konverteringen

- **Brevets betalvägg försvinner i praktiken.** Gratiskontot skriver ett brev i veckan. Får det också ladda ner ett brev i veckan i Linne eller Björk är varje gratisbrev nedladdningsbart. Kvar som köpskäl för brevet blir fler brev och de 38 övriga mallarna. Planen 2026-09-22 kallade just den här väggen "rätt placerad".
- **CV:s gratisfil blir återkommande.** Per konto i dag; i veckan ger obegränsade gratisfiler över tid för den som söker länge. Den som bara behöver ett CV och ett brev, vilket är de flesta, behöver aldrig köpa. "Nedladdning utan tak" i Premium tappar sin vikt.
- **Värdet i Premium flyttar till mallarna.** Med fri fil i gratismallarna bär 38 mallar, Word i premiummallarna, CV-analysen och brev utan tak hela CV-erbjudandet. Mallväggen mötte 2 personer på 30 dagar.
- **Mot det talar datan:** 7 konton på 30 dagar mötte en nedladdnings- eller mallvägg och ingen köpte. 7 av 11 gratisbrev blev varken kopierade eller nedladdade, så brevet kanske stannar för att filen saknas. En generösare gratisnivå kan ge fler färdiga ansökningar, fler återkommande konton och fler som når mallväggen. Underlaget är för litet för att avgöra vilket som väger tyngst.
- **Mätbarhet:** brevets spärr skjuter i dag inte serverhändelsen. Inför en ändring bör mätningen rättas först, så att före och efter går att jämföra.
- **Mellanväg att pröva:** behåll CV per konto men ge brevet samma gratisfil per konto i Linne och Björk. Det rättar den största skillnaden mot ägarens bild (brevet har ingen gratisfil alls) och rör inte CV:s aktiveringsögonblick.

Ägarens ja krävs på kvotens form, och priser och gratisnivå beslutas bara med ägaren.
