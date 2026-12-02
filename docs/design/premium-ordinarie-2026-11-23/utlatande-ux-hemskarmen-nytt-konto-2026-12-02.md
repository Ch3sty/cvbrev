# UX-besked: hemskärmen som första skärm för ett nytt konto (2026-12-02)

**Kort:** Behåll "Börja med ditt CV" som huvudhandling till avläsningen 15 december. Bygg tre små saker i dag: Kom igång-kortet utan "Nästa:", e-postraden på två rader i telefon, och en länk till testerna på väggen.

Underlaget: de tre skärmbilderna (412 lokalt, 412 live, 1440 lokalt), beslutet om landningen utan fråga och koden i arbetskopian. Inget är klicktestat av mig. Datan är tio konton, och de mötte köpsteget före hemskärmen, så den visar riktning och inte storlek.

---

## 1. Två olika "nästa steg" på samma skärm

**Ta bort "Nästa:" ur det svävande kortet. Bygg i dag.**

- **Varför det krockar:** gratislistan börjar med `profil` (`KOM_IGANG_LISTA.gratis` i `komigang.ts`), så kortet säger "Nästa: fyll i profilen." Väggen har sin egen regel för nästa steg (`attGora`, läget `utan_cv`) och säger "Ladda upp ditt CV". Två motorer för nästa steg på samma skärm.
- **Regeln:** på hemskärmen äger väggen nästa steg. Kortet visar bara hur långt man kommit.
- **Så litet är det:** det svävande kortet ritas bara på `/dashboard` (`DashboardShell.tsx` rad 385). På dator står redan den korta formen i sidomenyn, utan "Nästa:". Telefonens kort får samma rad.

Lydelse i kortet: **Kom igång** och under den **0 av 6 provade**.

Varför inte de tre alternativen i frågan:

| Alternativ | Besked |
|---|---|
| Kortet följer huvudknappen ("Nästa: ladda upp CV:t") | Nej. Kortet och knappen säger då samma sak, och arket bakom kortet pekar fortfarande på profilen som "Föreslaget nästa". Det kräver att listans ordning ändras, och den väntar. |
| Kortet döljs tills första handlingen är gjord | Nej, inte i dag. Sedan frågan togs bort är Kom igång-arket stället som listar allt, och i telefon är kortet den enda synliga vägen dit. |
| Står som det är | Nej. Det är en motsägelse på första skärmen. |

`GUIDE` på prissidan och listorna rörs inte. Testerna för `komIgangRadText` kan behöva följa med.

Samma regel bör gälla betalande ("Du har Premium. Kom igång." med bara antalet). Beslutet 23 november om att inte röra raden var saas-leads, så det avgör saas-lead.

## 2. E-postraden som klipps i 412

**Två rader i telefon, samma lydelse, samma höjd. Bygg i dag.**

- **Lydelsen ändras inte:** "Bekräfta din e-post för att spara dokument permanent." Den handlar om lagring, och sådan text ändras bara med ägaren.
- **Under 640 px:** texten får brytas på högst två rader, 13 px med 17 px radhöjd. Det ryms i radens 44 px, så ingenting flyttar sig och ingen annan höjd behöver räknas om.
- **Under 360 px:** den korta lydelsen som redan finns för betalande, "Bekräfta din e-post". Den långa blir tre rader där.
- **Vinst på köpet:** svaren efter "Skicka igen" klipps också i dag ("Kunde inte skicka mejlet. Försök igen."). Två rader löser dem med.
- **Tryckytan:** "Skicka igen" är bara textens höjd, cirka 20 px. Ge knappen radens fulla höjd, 44 px.

Radbredderna är räknade på teckenantal, inte mätta. Byggaren kontrollerar i 412, 360 och 320.

## 3. Är "Börja med ditt CV" rätt första skärm?

**Ja som huvudhandling tills vidare. Lägg en länk till testerna på väggen i dag.**

- **Varför CV:t står kvar:** tre av fyra rum bygger på det (analysen, breven, matchningen), och sex respektive fem av tio gick till Ditt CV och breven.
- **Varför testerna måste synas:** åtta av tio öppnade dem, och åtta av tio köp kom från testrummet. I telefon finns vägen dit bara som en ikon i bottenmenyn och en rad långt ned på golvet.
- **Formen:** en tredje textlänk under knappen, i samma form som de två som står där. Det är ingen fråga och ingen spärr.

Lydelse, sist av de tre länkarna: **Har du ett rekryteringstest på gång? Kolla din nivå**. Den leder till `/dashboard/tester`. Orden är de som redan står i raden längre ned (`KORS.aldrigMattFraga` och `aldrigMattTitel` i `src/lib/rum/copy.ts`).

Att tänka på i bygget:
- Länken blir två rader under cirka 380 px. Den ska få brytas, inte klippas.
- Väggen har fast höjd (`hojd={566}`, `hojdMobil={480}` i `NyVy`). Båda behöver cirka 44 px till, annars krockar länken med panelen under.
- Mät klicket, helst med samma `KorsKlick` som raden längre ned, så att avläsningen 15 december kan skilja länken från bottenmenyn.
- "Har du redan sökt en tjänst? Logga den" står kvar. Den hör till Jobbsökets omgång 2 och har en egen stoppregel 19 december.

**Väntar till 15 december:** frågan om nolläget ska visa de fyra rummen lika. Min hållning inför den: fyra lika rum är den borttagna frågan i ny form. En huvudhandling och en synlig väg till testerna är bättre, men det ska avgöras på avläsningen.

## 4. Annat på skärmen

**I dag:** inget utöver punkt 1 till 3.

**Väntar till 15 december:**
- **Skärmen är full men har en tydlig ordning.** En kopparknapp, och den ligger mitt på skärmen. Vägens illustration tar cirka 170 px mellan texten och knappen i telefon. Den kan krympas om avläsningen visar att få trycker.
- **Kortet ligger över panelen under** och en "Exempel"-bricka sticker fram under det. Det hör till frågan om kortet ska synas vid noll provade.
- **Gratislistans ordning** (profilen först). Avgörs tillsammans med nolläget.
- **Raden om testerna längre ned på golvet** blir en dubblett av den nya länken. Ta bort den när länken har mätts.

---

## Bygg nu
1. Det svävande Kom igång-kortet utan "Nästa:": "0 av 6 provade".
2. E-postraden: två rader under 640 px, kort lydelse under 360 px, "Skicka igen" med 44 px tryckyta.
3. Tredje länken på väggen i nolläget: "Har du ett rekryteringstest på gång? Kolla din nivå", mätt, med väggens höjd justerad i telefon och på dator.

Skärmdump i 412 och 1440 av nolläget efter bygget, och e-postraden i 360 och 320.

## Vänta till 15 december
- De fyra rummen lika eller en huvudhandling.
- Gratislistans ordning och om kortet ska döljas vid noll provade.
- Illustrationens höjd i telefon och dubbletten av testraden på golvet.

## Filer jag läst
- `C:\Users\chris\cvbrev-publikt3\docs\design\premium-ordinarie-2026-11-23\beslut-landning-utan-fraga-2026-12-02.md`
- `C:\Users\chris\cvbrev-publikt3\src\lib\onboarding\komigang.ts` (listorna rad 54 till 108, `komIgangRadText` rad 488)
- `C:\Users\chris\cvbrev-publikt3\src\components\dashboard\KomIgangRad.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\dashboard\email-verification-banner.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\jobb3\oversikt\OversiktVy.tsx` (`NyVy` från rad 355)
- `C:\Users\chris\cvbrev-publikt3\src\lib\jobbsok\attGora.ts` (läget `utan_cv`, rad 453)
- `C:\Users\chris\cvbrev-publikt3\src\lib\rum\copy.ts` (`KORS`, rad 387)
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\DashboardShell.tsx` (rad 335 och 385)
