## Utlåtande UX: tacksidan följer köpets källa (2026-11-23)

**Kort:** Bygg enligt specen, med steg 6 och med väntan på köpet i samma omgång. Jag ändrar fem lydelser och två saker i formen. De tre påståendena som skulle kontrolleras håller, jag har läst koden.

Underlaget: specen, skissens bilder i 412 och 1440 (alla sex lägen i telefon, testläget och CV med CV på dator), dagens tacksida och hemskärm i bild, och koden i arbetskopian `C:\Users\chris\cvbrev-publikt3`. Inget är klicktestat, och 360 px är inte renderat.

---

### 1. Standardläget när källan är okänd

**Ja.** Testerna som standard, CV-läget när kontot har ett CV och aldrig gjort ett test.

- Åtta av tio köpare stod i testrummet före köpsteget, och fem gjorde ett test första dygnet mot två en CV-analys. Dagens sida pekar alltså fel för de flesta.
- Undantaget är rätt: ett konto vars enda spår är ett CV har visat vad det kom för.
- Standardläget är en gissning. Följ därför särskilt köp där skälet är `standard` och där köparen tryckte på en dörr i stället för huvudknappen, som specen redan föreslår.

### 2. Regeln och mappningarna

**Ja, ordningen är rätt:** betalvägg, sidan före köpet, senaste rummet, valet vid registreringen, standard.

- Betalväggen är ett uttryckligt val (köparen tryckte Köp där) och ska vinna över allt annat.
- Det köparen gjorde nyss (sidan, rummet) säger mer än ett val vid registreringen.
- Att `jobb` som senaste rum inte väljer läge är rätt, hemskärmen är Jobbsöket och säger ingenting.

**Mappningarna håller, läst i koden:**
- `smart_ton` till breven: enda avsändaren är `PremiumGateModal.tsx` i profilen, luckan för brevens automatiska tonval.
- `historik` till testerna: platsen skickas bara från låsen i Din utveckling (`UtvecklingVy.tsx`, `Resultat.tsx`), och spärrens text handlar om testkurvan (`paywall-copy.ts`, `TestSparr.tsx`).

### 3. Tillbaka till sidan köparen stod på

**Ja, steg 6 ska med nu.** Det är själva poängen med sidan: betalväggen står på startskärmen där Starta annars står, så ett tryck tar köparen dit hen ville. Utan steg 6 landar testköparen på rummets start och får leta upp provet igen.

Två saker jag läst som stöder det:
- En GET till testsidorna skapar aldrig en session (`tester/pass/page.tsx`, `ovningsprov/[typ]/page.tsx`). Köparen kastas alltså inte in i ett prov mot klockan, hen landar på startskärmen.
- Hemskärmens rad "Nästa: fyll i profilen." ritas bara på `/dashboard` (`DashboardShell.tsx` rad 376). Går köparen rakt till provet möter hen aldrig den.

**Etiketterna håller, med en ändring:**

| Sökväg | Besked |
|---|---|
| `/dashboard/tester/ovningsprov` | "Till övningsprovet": ja |
| `/dashboard/tester/pass` med `typ=nivakoll` eller `typ=matning` | "Till Nivåkollen": ja |
| `/dashboard/tester/pass?typ=…` i övrigt, `/dashboard/tester/<namn>/test` | "Fortsätt träna": ja |
| **`/dashboard/tester/pass/<id>`** (en session) | **Ändra till "Fortsätt där du var".** Nivåkollens köpknapp sitter på resultatskärmen (`NivakollKop` i nivåkollsvyerna), så sidan är oftast en avslutad nivåkoll. "Fortsätt träna" lovar då fel sak. |
| cv-mallar, skapa-cv, brevet, jobben, Jobbcoachen, allt annat | ja |

### 4. Lydelserna

**Godkända som de står:** "Köpet är klart" (och "Köpet är klart. Gäller i ett dygn."), "Det här är öppet nu", "Också öppet nu", rubrikerna och raderna i testläget, CV utan CV, Jobbsöket och Inför intervjun.

**Ändras, ord för ord:**

| Var | Specens förslag | Mitt besked |
|---|---|---|
| Sista raden | Kvittot kommer på mejl. Prenumerationen hittar du under Konto. | **Kvittot kommer på mejl. Prenumerationen hittar du under Inställningar.** Ordet Konto syns ingenstans i menyn (bara som skärmläsarnamn på profilbilden), och länken går till Inställningar. |
| Ringen vid 100 poäng | Alla 100 poäng. | **100 av 100**, analysvyns egen lydelse (`analysTexter.ts`). Läs texten därifrån, så går de aldrig isär. |
| Brevlistan, tonraden | **Tonen vald efter annonsen**, om du vill | **Vi väljer ton åt dig**, efter annonsens ton. Det är knappens namn i brevet (`TON_AUTO` i `brev3/arbete/texter.ts`), så köparen känner igen den. |
| Brevlistan, ny första rad | saknas | **Personliga brev utan tak** (prissidans lydelse). Den som köpte för att gratisbrevet tog slut får annars inte veta det viktigaste. Ska kortet hålla fyra rader stryks "Alla sparade brev går att ändra". |
| CV med CV, raden under filnamnet | Uppladdat 14 november. Poäng 62 av 100. | **Uppladdat 14 november.** när ringen ritas. I bilden står poängen tre gånger (raden, ringen, "38 poäng kvar"). Utan ring står raden som i dag. |

**De tre påståendena får stå. Läst i koden:**
- **"Provet ligger på avancerad nivå."** Samma mening står redan i testspärren för alla prov (`TestSparr.tsx`: trappans skärmläsartext och arkets rubrik, `PROVETS_NIVA = 4`). Tacksidan säger inget nytt. Villkor: gäller inte när `mitt_test` är `personlighet`. Det ska gälla raden utan provdatum och trappans underrad "provets nivå" också, inte bara raden med datum.
- **"Alla sparade brev går att ändra."** Stämmer: `mina-brev/[id]/page.tsx` låser bara för den som inte betalar (`harBetalt` ger `isLocked` falskt), och gratis låser brev äldre än de två senaste.
- **Tonen efter annonsen.** Stämmer: `TonVal.tsx` visar valet "Vi väljer ton åt dig" med raden "Efter annonsens ton" bara för betalande.

**En sak till saas-lead (er lydelse från i dag):** raden i CV med CV är fyra rader i telefon och upprepar filnamnet som står i panelen under. Förslag: "Ditt CV ligger här sedan tidigare. Börja i CV-analysen: nu är alla åtgärder öppna där, med färdiga formuleringar." Ni avgör.

### 5. Krysset och "Visa allt som ingår"

**Ja till båda.**

- **Krysset till lägets rum:** i dag leder det till hemskärmen, där testköparen möter "Börja med ditt CV" och "Nästa: fyll i profilen." (bilden `efter-412-hem.png`). Skärmläsarnamnet ska följa med, i dag heter det "Till hemskärmen".
- **"Visa allt som ingår" bort:** Kom igång-arket är tolv brickor direkt efter ett köp. Listan på kortet och dörrarna säger samma sak lugnare, och Kom igång finns kvar i menyn.

### 6. Webhooken

**Bygg väntan nu, det räcker inte att pröva i testköpet.**

- Sidorna huvudknappen leder till läser behörigheten på servern vid varje anrop (`lasBehorighet` i övningsprovets sida, `passSida().betalande` i passen). Kommer köparen dit före webhooken står betalväggen kvar, sekunder efter betalningen.
- Ett testköp visar inte felet: webhooken hinner oftast medan man läser. Det syns bara den gång den är långsam.
- **Så här:** servern säger om kontots behörighet syns. Gör den inte det visar fotens knappar "Öppnar…" och sidan hämtar om varannan sekund, högst fem gånger. Efter tio sekunder släpps knapparna ändå. Krysset och dörrarna spärras aldrig. Mönstret finns redan i brevens och mallarnas köpretur (`useKopretur`).
- I testköpet: se att övningsprovets startskärm är upplåst när köparen landar.

### 7. Kom igång-listans "Nästa:"

**Rätt att vänta. Inget litet med nu.**

- Raden syns bara på hemskärmen. Med krysset och knapparna till lägets rum möter testköparen den inte på vägen från tacksidan.
- Filerna har ändringar i arbetskopian just nu (`komigang.ts`, `KomIgangRad.tsx`, `KomIgangArk.tsx`), så en ändring här krockar.
- Ta beslutet om regeln nu, så är nästa omgång klar att bygga. Jag stöder specens förslag: i ett rum föreslås bara rummets egna brickor, och när de är gjorda står bara "{n} av {m} provade."
- Hemskärmens "Börja med ditt CV" för testköparen hör till samma omgång. Den är det första hen ser när hen går till Jobbsöket.

### 8. Formen

**Godkänd.** Sidan läses som en belöning: "Köpet är klart" med bock, rummets färg, trappan med bockar där låsen satt. Kvittot är en liten rad sist. Testläget säger ingenting om CV eller brev ovanför dörrarna, sett i bilden.

Telefon, sett i bilderna:
- **Huvudknappen:** ligger i den fasta foten (cirka 143 px med båda knapparna) och syns alltid. Ingen höjd att kapa.
- **Första skärmen i testläget:** rubrik, rad och hela trappan ryms, och kortet börjar under.
- **Dörrarna:** 84 px höga, sist, papper med kant. De läses inte som knappar.
- **Kontrast:** inget jag kan anmärka på i bilderna. Mörkt läge är bara renderat för skissens ram, inte för tacksidan.

Ändras före bygge:
1. **CV med CV:** väggen är för tät i telefon. Poängen står tre gånger och filnamnet två. Stryk poängen ur filraden (fråga 4) och korta raden om saas-lead går med på det.
2. **Kvittoradens länk** är 13 px text mitt i en mening. Ge den minst 44 px tryckyta.
3. **Knapparna finns på två ställen i markupen** (på väggen för dator, i foten för telefon). Den som inte visas ska vara `display: none`, så att tangentbord och skärmläsare bara möter en uppsättning, och klicket ska mätas en gång.
4. **Jobbsöket utan CV i kontot:** "Se de 25 bästa träffarna mot ditt CV" leder till en sida som ber om ett CV. Låt huvudknappen vara "Ladda upp CV:t" då, och "Se matchade jobb" andra knappen. Att jobbmatchningen kräver ett CV är mitt antagande från hemskärmens text, inte läst i koden.
5. **Rendera 360 px** före bygget. Trappan ligger nära fotens kant på låga skärmar.

---

### Måste ändras före bygge
1. Steg 6 ingår i omgången.
2. Väntan på köpet byggs (fråga 6).
3. Etiketten för `/dashboard/tester/pass/<id>` blir "Fortsätt där du var".
4. De fem lydelserna i fråga 4.
5. "Provet ligger på avancerad nivå" och "provets nivå" visas inte när `mitt_test` är `personlighet`.
6. Kvittolänkens tryckyta, en uppsättning knappar för skärmläsare, och CV med CV utan upprepad poäng.

### Kan vänta
- Jobbsöket utan CV (ingen av de tio köparna kom därifrån).
- Kom igång-radens regel och hemskärmens "Börja med ditt CV": nästa omgång, beslutet tas nu.
- Mörkt läge för tacksidan: en rendering efter bygget.

### Utanför frågorna, till saas-lead
- **Köpstegets ruta "Första steget: ladda upp CV:t"** säger före köpet det tacksidan slutar säga efter. För åtta av tio köpare pekar den fel. Billigast är att ta bort rutan tills den kan följa platsen ur samma tabell. Det är en lydelse på en säljyta, så det är ert beslut.
- **Black Week pågår.** Den som köper i dag får dagens sida, som börjar med CV:t. Det talar för att bygga nu.

### Filer jag läst (arbetskopian `C:\Users\chris\cvbrev-publikt3`)
- `C:\Users\chris\cvbrev-publikt3\docs\design\spec-tacksida-efter-kalla-2026-11-23.md`
- `C:\Users\chris\cvbrev-publikt3\docs\design\skiss-tacksida-efter-kalla-2026-11-23.html`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\vecka\start\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\vecka\start\VeckaStartClient.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\lib\onboarding\komigang.ts`
- `C:\Users\chris\cvbrev-publikt3\src\components\paywall\TestSparr.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\paywall\paywall-copy.ts`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\profil\components\PremiumGateModal.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\tester-v4\utveckling\UtvecklingVy.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\mina-brev\[id]\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\brev3\arbete\TonVal.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\brev3\arbete\texter.ts`
- `C:\Users\chris\cvbrev-publikt3\src\components\publikt\brevmallar.ts`
- `C:\Users\chris\cvbrev-publikt3\src\lib\letters\brevKvot.ts`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\cv-analys\analysTexter.ts`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\tester\ovningsprov\[typ]\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\tester\pass\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\tester\pass\[sessionId]\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\lib\traning\motor.server.ts`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\DashboardShell.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\lib\flow\flodeshistorik.ts`
- `C:\Users\chris\cvbrev-publikt3\src\components\dashboard\ProfileMenu.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\installningar\components\KontoSection.tsx`
