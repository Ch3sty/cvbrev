# Beslut: första dagen som Premiumkund (saas-lead, 2026-11-23)

Copyn är skriven av svensk-ux-copywriter och granskad av saas-lead mot koden. Inga priser, kvoter eller gränser ändras. Gratiskontots lydelser står kvar överallt.

## 1. Kortet "Kom igång"

Fil: `src/lib/onboarding/komigang.ts`, visas av `src/components/dashboard/KomIgangRad.tsx` och `KomIgangArk.tsx`.

| Läge | Flytande raden på mobil | Arkets rubrik | Rad under arkets rubrik |
|---|---|---|---|
| Gratis utan val | "Kom igång" (oförändrat) | "Kom igång" | ingen (oförändrat) |
| Gratis med val | "Kom igång", raden "2 av 7 provade, allt ingår gratis" (oförändrat) | "Kom igång" | "Allt här ingår gratis." (oförändrat) |
| Premium | "Du har Premium. Kom igång." | "Kom igång" | "Du har Premium. Allt här är öppet." |
| Köpt ett dygn (koden: `lage.dagspass`) | "Du har Premium. Kom igång." | "Kom igång" | befintliga `KOM_IGANG.dygnRad`, oförändrad, i stället för raden ovan |
| CV-paketet, Träningspaketet | samma mall: "Du har {paketnamn}. Kom igång." | "Kom igång" | "Du har {paketnamn}. Allt här är öppet." |

- Mallen är `Du har ${namnI(paket)}. Kom igång.` i `komIgangRubrik`. Arket slutar anropa `komIgangRubrik` och får fast "Kom igång" (samma namn som i profilmenyn, sidomenyn och på prissidan).
- Radens undertext är oförändrad: "0 av 12 provade. Nästa: fyll i profilen."
- Sidomenyns variant på dator ("Kom igång", "2 av 8 provade") är oförändrad.
- Inga konton har i dag scope `cv` eller `tester`. Därför ingen särlösning för de gamla paketen. "Du har Träningspaketet. Kom igång." kan klippas; det accepteras.
- Se över `aria-label` i `KomIgangRad.tsx` rad 59 (`${rubrik}. ${rad}` ger dubbel punkt med nya rubriken).
- Brickan Nivåkollen (`matris_grund`): alla betalande får "Cirka åtta minuter, sedan träning på din nivå". "Gratis, cirka åtta minuter, …" står kvar bara för gratis.
- `KOM_IGANG.ingarI` ("Ingår i Premium, utan tak") används inte av någon komponent. Ta bort den, eller om ett test håller i den: "Ingår, utan tak" för betalande.
- Tester som måste följa med: `src/lib/onboarding/__tests__/komigang.test.ts` (rad 118 till 121, 198, 259 till 263) och `kop-fix.test.ts`.

## 2. "Ett prov om dagen ingår gratis"

Villkoret är funktionen, inte "premium": `scopeHasFeature(scope, 'interview_unlimited')` (scope `tester` och `allt`).

- Hemskärmen utan CV, `src/components/jobb3/oversikt/OversiktVy.tsx` rad 419 (`NyVy`, kortet "Förbereder intervjun"). Scope finns i `data.summering?.paket?.scope`.
  - Utan tak: "Öva på frågorna du kommer att få. Vi säger vad rekryteraren hör och vad som saknas. Du har intervjuprovet utan tak."
  - Gratis: oförändrat.
- Inför intervjun, `src/app/dashboard/intervju/infor-intervjun-copy.ts`:
  - `TOM.textFor` hanterar redan läget rätt. Ingen ändring.
  - `SIDA.beskrivningUtanTak`: "Öva på frågorna du kommer att få, och se vad rekryteraren läser ut av din profil. Du har {paketnamn}, så du övar utan tak."
  - `NASTA.helaTestet.text` visas i dag med "…och den ingår gratis." för alla (`src/components/jobb3/intervju/IntervjuHubb.tsx` rad 85). För betalande (`data.scope` satt): "Smakprovet gav en riktning. Femtio påståenden ger profilen rekryteraren faktiskt jämför med, och den ingår." Gratis oförändrat.
- `src/app/jobb3-kit/page.tsx` rad 957 är en kit-sida och rörs inte.

## 3. Mer som säger fel sak första dagen: bygg nu

1. Tacksidan för köparen som redan har ett CV (`valkommenMedCv` i `komigang.ts`, visas av `src/app/dashboard/vecka/start/VeckaStartClient.tsx`). "Poäng 62 med gratisnivån." antyder att poängen blir en annan med Premium. Den räknas likadant för alla (`senasteAnalysPoang`).
   - Rad under filnamnet: "Uppladdat {datum}. Poäng {poäng} av 100." Utan poäng: "Uppladdat {datum}."
   - Ingress: "{filnamn} ligger här sedan tidigare. Vi föreslår att du börjar i CV-analysen. Nu är alla åtgärder öppna där, med färdiga formuleringar, och Jobbcoachens förslag hämtar du så ofta du vill."
   - Knapp: "Öppna CV-analysen" (i stället för "Kör hela CV-analysen"). Rubrik och sekundärknapp oförändrade.
2. Bli upptäckt, kortet "Dina verifierade resultat" (`src/app/dashboard/bli-upptackt/components/VerifiedResultsCard.tsx` rad 67, visas för alla utan villkor). Med `tests_above_base`: "Resultat en rekryterare kan lita på, i stället för påståenden i ett brev. Du har testerna utan tak, på alla nivåer." Gratis oförändrat. Komponenten saknar scope i dag; hämta det ur `useDashboardData().summary?.paket?.scope` i `BliUpptacktClient.tsx` och skicka ned.
3. E-postraden överst (`src/components/dashboard/email-verification-banner.tsx` rad 90, renderas i `src/app/dashboard/DashboardShell.tsx` rad 333). "Bekräfta din e-post för att spara dokument permanent." gäller inte en betalande: koden spärrar bara obetalda obekräftade konton. För betalande: "Bekräfta din e-post". Gratis oförändrat.
4. Mallraden på Ditt CV (`src/app/dashboard/profil/cv/DittCvClient.tsx` rad 949 till 950 och 970 till 972; texter i `src/components/cv/rum3/texter.ts`, `ANNAN_MALL`). Raden säger "Du provar fritt och betalar först när du laddar ner." även till den som betalat. För `data.harBetalt`: visa "Du har {mall}. Så här ser ditt CV ut i {n} andra." på både dator och mobil (befintlig lydelse minus sista meningen), och visa inga "Gratis"/"Premium"-taggar på mallarna (samma mönster som `DRAR_NER` redan har med `data.analysFull`).

## Osäkert (byggaren kontrollerar)

- Fyra konton har `premium_scope = 'allt'` men `subscription_tier = 'free'`. Bekräfta att ett utgånget konto får scope null i `summary.paket.scope`, annars får de "Du har Premium."
- Skärmdump i 412 px av raden "Du har Premium. Kom igång." (bör rymmas på en rad) och av kortet "Förbereder intervjun".

## Väntar (byggs INTE nu)

Tacksidan efter köpets källa, ordningen i Kom igång, övriga rader i CV-rummet, städning av PurchaseConfirmation, `arPremium` i OversiktVy.
