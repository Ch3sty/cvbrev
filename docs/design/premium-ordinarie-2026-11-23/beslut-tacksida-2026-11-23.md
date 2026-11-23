## Slutbeslut: tacksidan följer köpets källa (saas-lead med UX, 2026-11-23)

Bygg enligt specen `C:\Users\chris\cvbrev-publikt3\docs\design\spec-tacksida-efter-kalla-2026-11-23.md`, alla sju steg i en omgång, med ändringarna nedan. Där det här dokumentet och specen säger olika gäller det här. Inga priser, kvoter eller gränser ändras, och inga samtyckes-, villkors- eller policylydelser rörs.

Skälet i en mening: av 10 köp 22 september till 21 november kom 8 från testrummet, men tacksidan säger "Ladda upp CV:t" till alla.

---

### (a) UX-beskedet, punkt för punkt

**Måste ändras före bygge**

| Punkt | Beslut |
|---|---|
| 1. Steg 6 (tillbaka till sidan köparen stod på) ingår | Ja |
| 2. Väntan på köpet byggs i samma omgång | Ja, med tillägget K2 nedan |
| 3. Etiketten för `/dashboard/tester/pass/<id>` blir "Fortsätt där du var" | Ja |
| 4. De fem lydelserna | Ja till alla fem, se tabellen i (b) |
| 5. "Provet ligger på avancerad nivå" och "provets nivå" visas inte när `mitt_test` är `personlighet` | Ja. Gäller raden utan provdatum, raden med provdatum, trappans underrad och flaggan. |
| 6. Kvittolänken minst 44 px tryckyta, en uppsättning knappar för tangentbord och skärmläsare, CV med CV utan upprepad poäng | Ja |

UX övriga formpunkter:

- **Krysset till lägets rum, och "Visa allt som ingår" bort:** ja. Kryssets skärmläsarnamn följer med, se (b).
- **Rendera 360 px före bygget:** ändras till en skärmdump i 360 px i steg 7. Skäl: byggaren ska kunna börja direkt, och foten är fast så felet syns i en bild.
- **Mörkt läge:** en skärmdump i steg 7, på testläget.

**Kan vänta**

| Punkt | Beslut |
|---|---|
| Jobbsöket utan CV | **Byggs nu**, se (c) fråga 3. Här går jag emot UX. Skäl: jobbmatchningen kräver ett CV (läst i koden), så knappen "Se matchade jobb" leder annars till en sida som ber om uppladdning, och ändringen är två rader i samma rena funktion. |
| Kom igång-radens regel och hemskärmens "Börja med ditt CV" | **Ingen ändring, och ingen omgång beslutas nu.** Här går jag emot UX, som ville ta regeln nu. Skäl: raden med "Nästa:" ritas bara på Jobbsökets hemskärm, där CV:t är rummets riktiga första steg, och testköparen skickas inte längre dit. Frågan tas upp igen om avläsningen visar att köpare trycker på dörren Jobbsöket. |
| Mörkt läge för tacksidan | Skärmdump i steg 7, se ovan. |

**Mina tillägg till bygget**

- **K1. Kassan ändras bara additivt och felsäkert.** I `create-plan-session` läggs `kalla` och `fran` till på den vanliga returadressen. Saknas de, eller klarar de inte prövningen, byggs exakt dagens adress. Ingenting nytt får kunna kasta före `stripe.checkout.sessions.create`. Grenen med `retur`, kampanjlogiken (kupongen, `expires_at`, 409 vid ändrat pris) och samtyckets metadata rörs inte. En kropp utan `fran` (gammal klient i cache) ska fungera som i dag.
- **K2. Summeringen läses om när köpet syns.** `DashboardDataContext` håller summeringen i `sessionStorage`. När servern ser kontots behörighet anropar tacksidan `refresh()` ur `useDashboardData()` innan knapparna släpps, så att sidan köparen kommer till inte visar gratisläget i de delar som läser summeringen.
- **K3. Testlistans fyra rader** tas ur samma källa som testspärren. Kräver `sparrLoften` underlag som tacksidan inte har lyfts de fyra kortformerna ut till en delad konstant som båda läser. Texten skrivs inte på två ställen.
- **K4. Testfall** i `tack.test.ts` utöver specens: etiketten för `/dashboard/tester/pass/<id>`, Jobbsöket utan CV, `mitt_test` personlighet, CV med CV (raden och filraden), ringen vid 100 poäng.
- **K5. Steg 7 görs i kampanjläge**, eftersom det är läget som gäller live: testköpet i Stripes testläge från övningsprovets betalvägg går igenom med kampanjpriset, samtyckets metadata står kvar på sessionen, och övningsprovets startskärm är upplåst när köparen landar. Skärmdumpar i 412, 360 och 1440.
- **K6. Ingen driftsättning 30 november mellan 06 och 12.** Kampanjmejl 2 går 07.00.

---

### (b) Lydelserna, ord för ord

Paketnamnet i rubrikerna kommer som i dag ur paketet ("Premium", för gamla kunder "CV-paketet" och "Träningspaketet"). Tal läses ur koden, aldrig som fasta strängar. Fetstil i listorna visar vad som står i halvfet.

**Gemensamt**

| Var | Lydelse |
|---|---|
| Toppraden | Jobbcoach Premium (oförändrat) |
| Rad över rubriken | Köpet är klart |
| Rad över rubriken, engångsköp | Köpet är klart. Gäller i ett dygn. |
| Kortets etikett | Det här är öppet nu |
| Dörrarnas etikett | Också öppet nu |
| Dörrarna | Namnen ur `DORR_ETIKETT.mobil`: Tester, CV, Personliga brev, Jobbsöket. Lägets eget rum visas inte. I intervjuläget: Tester, CV, Personliga brev. |
| Sista raden | Kvittot kommer på mejl. Prenumerationen hittar du under Inställningar. ("Prenumerationen" länkar till `/dashboard/installningar#prenumeration`, minst 44 px tryckyta) |
| Knapparna medan köpet väntas in | Ett ögonblick… (ett ellipstecken, inget mellanslag före) |
| Kryssets skärmläsarnamn | Till Tester, Till CV, Till Personliga brev, Till Jobbsöket, Till Inför intervjun (efter läget) |

**Tester**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Alla nivåer är öppna. |
| Rad, provdatum flera dagar bort | {N} dagar kvar till provet. Det ligger på avancerad nivå, och den är öppen nu. |
| Rad, provdatum i morgon | En dag kvar till provet. Det ligger på avancerad nivå, och den är öppen nu. |
| Rad, provdatum i dag | Provet är i dag. Det ligger på avancerad nivå, och den är öppen nu. |
| Rad utan provdatum | Tre nivåer i alla åtta testtyper. Provet ligger på avancerad nivå, och den är öppen nu. |
| Rad när `mitt_test` är personlighet | Tre nivåer i alla åtta testtyper. |
| Trappan | Grund. Avancerad, med underraden "provets nivå". Expert. Flaggan "provet {datum}" över Avancerad när provdatum räknas. Underraden och flaggan visas inte när `mitt_test` är personlighet. |
| Trappans namn för skärmläsare | Grundnivån, avancerad nivå och expertnivån är öppna. Provet ligger på avancerad nivå. Med datum läggs till: Provet är {dag}. För personlighet bara första meningen. |
| Listan | **Träning på din nivå varje dag**, så många omgångar du vill |
| | **Riktad träning** på mönstret du tappar |
| | **Övningsprov mot klockan**, ett om dagen |
| | **Ny nivåkoll varje vecka** och hela din kurva |
| Huvudknapp | Öppna testerna → `/dashboard/tester` |
| Andra knappen | Se alla tester → `/dashboard/tester/alla` |
| Krysset | `/dashboard/tester` |

**CV, kontot saknar CV**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Hela CV-analysen och alla mallar är öppna. |
| Rad | Ladda upp CV:t, PDF eller Word. En minut. Sedan ser du läsbarhetspoängen och vad som saknas, del för del. |
| Listan | **CV-analysens alla förslag**, med färdiga formuleringar |
| | **Nya förslag** när du har ändrat i CV:t |
| | **Alla {TEMPLATE_COUNT} CV-mallar**, {WORD_TEMPLATE_COUNT} av dem också som Word |
| | **LinkedIn-profilen**, så rekryterare hittar dig |
| Huvudknapp | Ladda upp CV:t → `/dashboard/profil/cv` |
| Andra knappen | Bygg ett CV här → `/dashboard/skapa-cv` |
| Krysset | `/dashboard/profil/cv` |

**CV, kontot har ett CV**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Och ett CV redan. |
| Rad | Ditt CV ligger här sedan tidigare. Börja i CV-analysen, där alla förslag nu är öppna. |
| Panelen, filraden | {filnamn} och under det: Uppladdat {datum}. (Poängen står aldrig i filraden.) |
| Panelen, ringen | Talet i ringen med "av 100" under. Bredvid: analysvyns egen rubrik, läst ur `analysTexter.ts` (`rubrik(kvar)`), alltså "{n} poäng kvar till 100" eller vid full poäng "100 av 100". |
| Panelen, andra raden | Analysen visar var de sitter, del för del. (Visas inte vid 100 poäng. Utan poäng ritas ingen ring, bara filraden.) |
| Listan | Samma fyra rader som när kontot saknar CV |
| Huvudknapp | Öppna CV-analysen → `/dashboard/cv-analys` |
| Andra knappen | Ladda upp ett annat CV → `/dashboard/profil/cv` |
| Krysset | `/dashboard/profil/cv` |

Raden skrivs i `tack.ts`. `valkommenMedCv()` i `komigang.ts` rörs inte.

**CV, huvudknappen leder tillbaka till en annan CV-sida än analysen**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Hela CV-analysen och alla mallar är öppna. |
| Rad | Fortsätt där du var. Nu är allt där öppet. |
| Bild | Filpanelen om kontot har ett CV, annars scenen |

**Personliga brev**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Nu går breven att ladda ner. |
| Rad | Klistra in annonsen, så skriver vi brevet utifrån ditt CV. Ladda ner det som PDF eller Word när du är nöjd. |
| Listan | **Personliga brev utan tak** |
| | **Nedladdning** som PDF, och som Word i {antal} av mallarna |
| | **Alla {antal} brevmallar**, samma som till ditt CV |
| | **Vi väljer ton åt dig**, efter annonsens ton |
| Huvudknapp | Skriv brev → `/dashboard/skapa-brev` |
| Andra knappen | Dina brev → `/dashboard/mina-brev` |
| Krysset | `/dashboard/mina-brev` |

Raden "Alla sparade brev går att ändra" stryks, så kortet håller fyra rader. "Vi väljer ton åt dig" läses ur `TON_AUTO.namn`.

**Jobbsöket, kontot har ett CV**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Hela Jobbsöket är öppet. |
| Rad | Se de {JOB_MATCHES_PER_RUN} bästa träffarna mot ditt CV, med skälen till varje. Uppföljningsmejl och Jobbcoachen ingår. |
| Listan | **De {antal} bästa träffarna**, med skälen |
| | **Uppföljningsmejl** till dina sökta tjänster |
| | **Rapporten till Arbetsförmedlingen**, att skriva ut eller kopiera |
| | **Jobbcoachen**, fråga så mycket du vill |
| Huvudknapp | Se matchade jobb → `/dashboard/jobbmatchning` |
| Andra knappen | Fråga Jobbcoachen → `/dashboard/jobbcoachen` |
| Krysset | `/dashboard` |

**Jobbsöket, kontot saknar CV**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Hela Jobbsöket är öppet. |
| Rad | Jobbmatchningen läser ditt CV, så det ska in först. Det tar ungefär en minut, sedan ser du de {JOB_MATCHES_PER_RUN} bästa träffarna med skälen. |
| Listan | Samma fyra rader |
| Huvudknapp | Ladda upp CV:t → `/dashboard/profil/cv` |
| Andra knappen | Se matchade jobb → `/dashboard/jobbmatchning` |
| Krysset | `/dashboard` |

**Inför intervjun**

| Var | Lydelse |
|---|---|
| Rubrik | Du har Premium. Intervjuprovet är utan tak. |
| Rad | Öva på frågorna du kommer att få. Vi säger vad rekryteraren hör och vad som saknas. |
| Listan | **Intervjuprovet** utan dagsgräns |
| | **Jobbcoachen**, fråga så mycket du vill |
| | **Det fördjupade personlighetstestet**, se hur rekryteraren tolkar dig |
| Huvudknapp | Gör ett intervjuprov → `/dashboard/intervju/ny` |
| Andra knappen | Inför intervjun → `/dashboard/intervju` |
| Krysset | `/dashboard/intervju` |

**Etiketter när huvudknappen leder tillbaka** (första träffen vinner, i den här ordningen)

| Sökvägen | Etikett |
|---|---|
| `/dashboard/tester/ovningsprov` | Till övningsprovet |
| `/dashboard/tester/pass/<id>` (en session) | Fortsätt där du var |
| `/dashboard/tester/pass` med `typ=nivakoll` eller `typ=matning` | Till Nivåkollen |
| `/dashboard/tester/pass` i övrigt, eller `/dashboard/tester/<namn>/test` | Fortsätt träna |
| `/dashboard/cv-mallar` | Tillbaka till mallarna |
| `/dashboard/skapa-cv` | Tillbaka till ditt CV |
| `/dashboard/mina-brev/<id>` | Tillbaka till brevet |
| `/dashboard/jobbmatchning` | Tillbaka till jobben |
| `/dashboard/jobbcoachen` | Tillbaka till Jobbcoachen |
| allt annat | Fortsätt där du var |

Andra knappen blir då lägets förvalda huvudknapp, som i specen 4.2. I Jobbsöket utan CV gäller förvalet ovan (Ladda upp CV:t) också när `fran` är jobbmatchningen.

---

### (c) De tre frågorna

1. **Raden för köparen som redan har ett CV:** en tredje, kortare än både min och UX: "Ditt CV ligger här sedan tidigare. Börja i CV-analysen, där alla förslag nu är öppna." Copywritern skrev den efter UX förslag. Skäl: filnamnet står i panelen direkt under och "med färdiga formuleringar" i kortet, så de orden behövs inte två gånger. Ordet är "förslag" och inte "åtgärder", eftersom kortet på samma skärm och prissidan säger förslag.
2. **Köpstegets ruta "Första steget: ladda upp CV:t":** tas bort nu, i samma omgång. Hela blocket `kop-forsta-steg` i `ValjSparClient.tsx` (rad 452 till 458) och `KOPSTEG.forstaSteg` i `paket-copy.ts`, med tillhörande test. Skäl: den pekar fel för åtta av tio köpare, och tacksidan säger nu första steget. Byggaren tar en skärmdump av köpsteget i 412 och 1440 i kampanjläge och ser att högerkortet håller utan rutan. Art directorn stryker rutan ur skissen för ordinarie läge.
3. **Jobbsöket utan CV:** nu. Jobbmatchningen kräver ett CV: `getJobbmatchningData.ts` och `jobbmatchning/page.tsx` visar introduktionen "Ladda upp ditt första CV" när kontot saknar CV. Huvudknappen blir "Ladda upp CV:t" och "Se matchade jobb" andra knappen, med raden i tabellen ovan.

---

### (d) Mätning och avläsning

**Händelser** enligt specens avsnitt 8, oförändrat: `welcome_viewed` får `lage`, `skal`, `kalla` och `tillbaka`; ny händelse `welcome_cta_clicked` med `lage`, `cta` (`primary`, `secondary`, `dorr`, `kryss`), `mal` och `tillbaka`. Klicket mäts en gång, också när knapparna finns på två ställen i markupen.

**En rad per köpare i veckorapporten:** köpets tid, plats, läge, skäl, tryck, första handling inom 24 timmar, och om handlingen låg i rummet sidan pekade på.

**Baslinje** (10 köp 22 september till 21 november, gamla sidan): 7 gjorde en loggad handling första dygnet. 5 gjorde ett test, 2 en CV-analys, 1 skrev ett brev.

**Avläsning:** när tio köpare har sett den nya sidan. Mellanläsning 7 december, senast 1 februari. Köpen under Black Week och Cyber Monday redovisas för sig. Köp som går tillbaka till en fil (CV-mallar, brev) ser aldrig tacksidan och räknas inte. Raderade konton faller ur i efterhand, och det ska sägas i avläsningen.

**Mål:** minst 8 av 10 gör en handling första dygnet, och minst 7 av 10 gör den i rummet sidan pekade på.

**Varningssignaler som ändrar regeln:** tre eller fler av tio trycker på en dörr i stället för huvudknappen, eller två eller fler köp med skälet `standard` där första handlingen låg i ett annat rum.

Raden står i tidslinjen i `C:\Users\chris\cvbrev-publikt3\.claude\agents\saas-lead.md`.

---

### (e) Ingår uttryckligen inte

- Kom igång: ordningen, "Nästa:" och arket. Ingen omgång är beslutad.
- Hemskärmens "Börja med ditt CV".
- Köp med returadress (CV-mallarna, brevmallarna, brevet). De går som förut rakt tillbaka till filen.
- En ny ruta i köpsteget som följer platsen. Rutan tas bort och ersätts inte.
- Nivåmarkören i trappan och provets namn i raden.
- `valkommen()` och `valkommenMedCv()` i `komigang.ts`, och `PurchaseConfirmation`. De står kvar orörda.
- Statusfältets färg på telefon.
- Priser, kvoter, gränser, kampanjen, mejlen, samtyckets lydelse och villkoren.
- Säljytorna i ordinarie läge (eget beslut i dag, släpps tidigast 1 december).

---

### Osäkert

- Jag har inte sett något renderat i 360 px eller i mörkt läge. Det tas i steg 7.
- "Personliga brev utan tak" är prissidans och funktionssidans lydelse och stöds av `brevKvot.ts` (betald: inget tak). Jag har inte läst hela `checkLetterQuota`.
- Fyra lydelser är copywriterns (raden för CV med CV, raden för Jobbsöket utan CV, raden vid retur till en annan CV-sida och "Ett ögonblick…"). I den första har jag bytt "åtgärder" mot "förslag", ett val copywritern lämnade till mig. Vid retur till en annan CV-sida valde jag varianten som inte lovar att något är sparat, eftersom jag inte har kontrollerat att vald mall och ifyllda fält ligger kvar efter kassan.
- Bygget rör kassan under kampanjveckan. K1 och K5 är till för det. Går testköpet i steg 7 inte rent släpps inget före 1 december.
