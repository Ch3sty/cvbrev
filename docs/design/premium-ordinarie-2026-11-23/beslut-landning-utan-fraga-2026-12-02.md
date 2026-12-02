# Beslut: landningen utan fråga (saas-lead, 2026-12-02)

Ägaren har rätt, och felet är mitt. Mitt beslut 23 november ("ett nytt konto utan paket landar på frågan") gjorde frågan "Vad vill du börja med?" till obligatorisk första skärm, tvärt emot beslutet 8 november då frågan togs bort ur registreringen efter 61 till 65 procents tapp. Det beslutet upphävs här. Frågan tas bort helt.

Inget nytt konto har hunnit möta skärmen: sedan släpp 3 gick live 11.45 i dag finns inga nya konton i databasen.

## 1. Vart ett nytt konto från bar `/register` landar

**Hemskärmen (`/dashboard`), utan fråga och utan prisskärm.** Ett undantag: vet vi redan att besökaren kom för testerna landar kontot i testerna (`/dashboard/tester`).

"Vet vi redan" betyder en av tre saker, alla sparade före kontot utan att vi frågat:

- kakan `jc_provkalla` bär ett valt test (`mitt_test`), alltså besökaren kom från en testartikel och valet sattes där,
- attributionskakans `landing_cluster` är `test`,
- attributionskakans `landing_path` börjar med `/verktyg/rekryteringstester`.

Skälet till att bara testerna får ett undantag: hemskärmen för ett nytt konto är Jobbsöket med "Börja med ditt CV", så den som kom för CV, brev eller jobb är redan rätt. Testerna är det enda rummet hemskärmen inte leder till.

### Datan bakom

Konton från bar `/register` är de som fram till i dag fick köpsteget som första skärm. 12 oktober till 2 december 11.45 är de 15 av 176 nya konton, alltså vart tolfte. Ägare och testkonton är undantagna, raderade konton saknas.

| Vad vi visste om dem före kontot | Konton |
|---|---|
| Första sidan pekar på ett rum (3 CV, 2 tester, 1 brev) | 6 |
| Startsidan | 3 |
| En artikel utan rum (söka sommarjobb) | 2 |
| Ingenting (direkt, eller Googles inloggning) | 4 |

Vad de gjorde efter köpsteget:

- 4 lämnade utan att öppna en sida till. Tre av dem hade kommit in på en sida om ett bestämt verktyg (CV-analysen, ett brevexempel, sommarjobb).
- 10 gick till hemskärmen och hittade vidare själva: 8 öppnade testerna, 6 Ditt CV, 5 breven, 1 jobbmatchningen.
- 4 gjorde något (2 skrev brev, 2 gjorde ett test). Ingen köpte.

Alternativen vägda:

| Alternativ | Besked |
|---|---|
| Hemskärmen | **Ja.** Tio av femton tog sig dit och spred sig därifrån åt alla håll. Den fungerar som nav. |
| Testerna för alla | Nej. 8 av 10 köp kom från testrummet, men de köparna hade själva valt testerna. Av de femton här gick minst fem först till CV eller brev. |
| Rummet som ingångssidan pekar på, för alla rum | Nej, bara för testerna. Signalen finns för 6 av 15, är en första sida som kan vara veckor gammal, och hemskärmen leder redan rätt för CV, brev och jobb. Testundantaget hade träffat 2 av 15, och båda gick till testerna på egen hand. |

Senare landningar på `/dashboard` styrs som i dag av `landningsrum` (senaste rummet, provdatum, valet, annars Jobbsöket). Det rörs inte.

## 2. Valet när ingen fråga ställs

**Lämnas tomt.** `onboarding_intent` och `onboarding_track` skrivs inte för ett konto som inte valt något.

- Kom igång visar då standardlistan för gratis (profilen, sökt tjänst, CV-uppladdning och så vidare), som den gjort för de här kontona hela tiden.
- Testundantaget i punkt 1 styr bara första landningen. Det sparas inte som ett val, eftersom Kom igång skriver "Det du valde" över listan och hon har inte valt.
- Det hon faktiskt gör styr resten: `senaste_rum` skrivs redan av skalet när hon öppnar ett rum, och nästa landning på `/dashboard` följer det.
- Oförändrat: den som kommer via en verktygssidas knapp (`?borja=`) har valt genom klicket och får valet sparat, och den som hämtar hem ett smakprov får valet härlett som i dag.

## 3. Frågan tas bort helt

Ingen frivillig rad på hemskärmen och ingen i Kom igång. De fyra dörrarna i navet är valet, och Kom igång-arket listar allt.

Det gäller också den andra ingången: den som står i köpsteget utan sparat spår och trycker "Börja gratis i stället" går rakt till `/dashboard`, utan fråga. Där ledde alla tre svaren ändå till hemskärmen.

## 4. UX-beskedet från 23 november

UX bad om en sak i den här delen: att "Börja gratis i stället" skulle synas utan rullning i köpsteget för den som inte bett om köp. Frågan som första skärm fanns inte i UX-beskedet. Den var mitt tillägg. Beskedet ändrar alltså ingenting här, och UX behöver inte höras före bygget: ingen ny skärm ritas, kontot landar på skärmar som redan finns.

En fråga till UX efteråt, som inte stoppar något: är hemskärmens nolläge ("Börja med ditt CV") rätt första skärm för ett konto vi inte vet något om, eller ska nolläget visa de fyra rummen lika? Den avgörs med avläsningen 15 december som underlag.

## 5. Stoppregeln och mätningen

- **Stoppregeln för steg 3 står kvar, 30 december:** under 3 köp per 100 nya konton räknat från 2 december 11.45, utan att fler gör en första handling, ger en Premiumrad tillbaka i landningen. Baslinjen uppdaterad: 10 köp på 176 nya konton, 5,7 per 100.
- **Nytt att läsa av 15 december,** som lista per konto: konton från bar `/register` (händelsen `signup_landed` med `via` `hem` eller `kalla`). Hur många öppnar en sida till, och hur många gör en första handling. Baslinje med köpsteget som första skärm: 11 av 15 gick vidare, 4 av 15 gjorde något.
- **Mätningen ändras från i dag:** `signup_landed` får aldrig mer `via: 'fraga'`, och `track_selected` med `surface: 'onboarding'` och `intent: 'free'` upphör. Adminens trattsteg "Valde spår" räknar därefter bara val genom verktygssidornas knappar och köp.

## 6. Bygglista för Opus

Litet, ska kunna gå live i dag. Inga priser, kvoter eller gränser ändras. Registreringens kryssrutor, villkor och samtycken rörs inte.

1. **`src/components/registrering/intent.ts`**
   - `landningsgren(c, sparvalPath, kant?: { testKalla?: boolean })`. Grenen `fraga` tas bort ur typen och funktionen.
   - Sista raden: `testKalla` ger `{ via: 'kalla', destination: INTENTS.tester.landning }`, annars `{ via: 'hem', destination: HEM_PATH }`. Villkoret på `skipped` behövs inte längre, båda fallen ger hemskärmen.
   - `FRAGA_PARAM` får stå kvar för omdirigeringen i punkt 3. `HOPPAT_PARAM` tas bort om inget annat läser den.
2. **`src/app/dashboard/valkommen/ValkommenClient.tsx`**
   - `testKalla` är sann när `kalla?.mittTest` finns, eller när `readAttribution()` ger `landing_cluster === 'test'` eller en `landing_path` som börjar med `/verktyg/rekryteringstester`. Skickas till båda anropen av `landningsgren`.
   - Ingenting sparas för grenarna `hem` och `kalla`: varken `sparaSparOchVal` eller `track_selected`.
   - Grenen med provdatumskärmen (`kalla.provdatumSkarm`) fungerar som förut och får testerna som mål genom den nya grenen.
3. **`src/app/dashboard/valj-spar/page.tsx`**
   - `?fraga=1` utan `paket` och `plats` omdirigerar till `/dashboard` (adresser som hunnit sparas sedan 11.45).
   - Propparna `startMedFraga` och `utanGratisfraga` tas bort.
4. **`src/app/dashboard/valj-spar/ValjSparClient.tsx`**
   - `borjaGratis` sparar som i dag och går till `/dashboard`. Den sätter aldrig steget `gratisval`.
   - Steget `gratisval`, `avslutaGratis`, `gratisvalMal` och propparna tas bort, och `SPARVAL_GRATIS` om inget annat läser den. Tar det mer än en halvtimme: gör steget oåtkomligt i dag och ta bort det i nästa commit.
5. **`src/lib/analytics/events.ts`**: `via` på `signup_landed` får `'kalla'`. `'fraga'` får stå kvar i typen för gamla rader.
6. **Test som måste följa med**
   - `src/app/dashboard/valj-spar/__tests__/hoppat.test.tsx`: `landningsgren(null)` och utan val ger `hem`. Med `testKalla` ger den `kalla` och `/dashboard/tester`. Testerna för `startMedFraga` och `gratisvalMal` tas bort. Nytt: "Börja gratis i stället" utan sparat spår går till `/dashboard` utan att någon fråga ritas.
   - `src/app/dashboard/valkommen/__tests__/landning.test.tsx` (rad 56 och 62): förväntar `/dashboard`. Två nya fall: `kalla` med `mittTest` ger `/dashboard/tester`, och attribution med `landing_cluster: 'test'` ger samma.
   - `villkor.test.tsx` ska gå igenom orörd. Ingen ny fil får läsa `onboarding_intent`.
7. **Grindar:** `tsc` och berörd vitest. Sedan klicktest lokalt som ny användare i 412 och 1440, skärmdump per steg, fem ingångar:
   1. Bar `/register`: kontot, sedan hemskärmen direkt. Ingen fråga, ingen prisskärm.
   2. En testartikel med valt test (till exempel `/artiklar/matrigma-test`, knappen till produkten), sedan toppradens "Skapa konto": kontot, sedan `/dashboard/tester`.
   3. `/register?borja=tester`: kontot, sedan testerna, valet sparat (oförändrat).
   4. `/register?paket=all_month`: kontot, sedan köpsteget. "Börja gratis i stället" där leder till hemskärmen utan fråga.
   5. `/dashboard/valj-spar?fraga=1` inloggad: hemskärmen.
   Testkontona städas per id.

## Ingår inte

- Hemskärmens nolläge (frågan till UX i punkt 4).
- Adminens trattsteg "Valde spår": texten om vad steget räknar rättas vid nästa adminomgång.
- Kom igång-listans ordning.

## Osäkert

- Underlaget är 15 konton på sju veckor. Det räcker för att välja hemskärmen framför en fråga, inte för att säga hur mycket bättre det blir.
- Jag har inte kontrollerat att `landing_cluster` sätts för alla testartiklar. Två av de femton hade en testsignal, och den ena syntes bara genom `jc_provkalla`. Därför tre signaler i stället för en.
- `sidor_efter` i min läsning bygger på `page_viewed` i `user_activities`, som också loggar en del publika sidor för inloggade. Ordningen mellan sidorna har jag inte läst, bara vilka som öppnades.
