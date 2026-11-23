## Slutrapport: skissen "Premium utan kampanj", version 2 efter rådslaget

**Artefakten (samma adress, nu Version 2):** https://claude.ai/artifact/8bNHyug8jBS1vAXfQyYyNx
**Skissfilen:** `C:\Users\chris\cvbrev-publikt3\docs\design\skiss-ordinarie-premium-2026-11-23.html`, committad som `d35e1ebe` på `design/publikt-omgang3`, inte pushad. Bara den filen ingår i committen.

**Avbrotten (529):** inget gick förlorat. Skissfilen och 57 renderingar låg kvar på disk och ingen headless Chrome var kvarlämnad. Däremot hittade jag efter avbrottet ett eget fel i telefonramarna (alla ramar låg staplade på varandra), så alla telefonbilder är omrenderade.

**Ändrat efter ditt besked om ägaren:** artefakten har ingen fråga till ägaren kvar. Den är en rapport över vad som byggs till 1 december. Punkt (b) heter nu "Beslutat av saas-lead och UX: köpknappen får full färg", med den beslutade varianten i tre lägen och dagens knapp som liten jämförelse.

### Artefaktens topp
- **(a) Det gamla köpsteget**, tre ställen:
  - **Köpsteget:** redan nytt och permanent, med riktig telefonbild från testköpet.
  - **Prenumerationssidan:** ritas om, före och efter i bild.
  - **Registreringens steg 3:** tas bort. Det står uttryckligen att ägaren godkände designen i september och att saas-lead tar bort den. Talen ur beslutet (0 av 10 köp, 18 visningar, 28 av 30 mot 4 av 12) och stoppregeln står med.
- **(b)** Beslutet om full färg.
- **(c)** Fem rader om vad rådslaget ändrade.
- Därefter yta för yta, varje yta märkt "Ändrad sedan i förmiddags", "Ny i dag" eller "Som i förmiddags". Sist "Mätt", "Hittat i mätningen" och "Bygget".

### Punkt 1 till 7
1. **Lappen:** ordningen är namn, pris, knapp och sedan delarna under en perforering, lika i alla bredder och lika som prissidans lapp. Plattorna är ersatta av en sammanhängande remsa i delarnas färger, 40 px hög, utan klack och utan mellanrum. Mellan 700 och 999 px ligger lappen på längden med talongen till höger. Renderad i 768, 412 och 360.
   - **Prissidans h1:** jag bytte bort `nowrap` mot `display: inline-block` på priset och `nowrap` bara på "149 kr". Rubriken kan då inte klippas i någon bredd.
2. **Verktygsön:** text, gratisknapp och befintlig länk till vänster med dagens texter och adresser. Till höger en liten prislapp (priset i 44 px, ingen knapp, ingen länk) och under den listan. I telefon: rubrik, text, gratisknapp, länk, prislapp, lista. Ritad på Jobbmatchning.
3. **LinkedIn-optimeringen:** köplapp med köpknapp som `button`. "Optimera min profil" (`/register`) och "Se hur det fungerar" (`#sa-funkar-det`) står kvar till vänster, den första som glasknapp. Noten "Utan Premium ser du exemplet…" flyttar dit.
4. **Prissidan:** `PriserKopKnapp` direkt under värdemeningen under 1000 px. Sista ön är oförändrad.
5. **Prenumerationssidan:** `PaketKort` blir lappen i rummens material (köpstegets kortform, toppen i indigo, köpstegets knapp). Status, stopplista och gratisnivå står kvar. På dator ligger lappen på längden över golvet, med stopplistan och gratisnivån i två spalter under. Ritad i 412 och 1440, ljust och mörkt.
6. **Köpsteget:** telefon med gratislänken i foten, mörkt läge, samtycket i 14 px och knappen i full färg i tre lägen (tom, tryck utan kryss, kryssad), plus dagens knapp som jämförelse.
7. **"-idag":** bandet låg i skissfilens läge "Ordinarie i dag", inte i artefaktens I dag-bilder, som var live-foton. Växeln är ombyggd så att den hämtade markupen står orörd. Kontrollerat mot live-fotona på sju ytor: samma mått på 1 till 2 px när, inget band.

### Mätt (puppeteer mot file://)
- **Sidledsrullning:** ingen. scrollWidth är lika med clientWidth på följande:
  - start, Funktioner, Jobbmatchning, LinkedIn och prissidans topp i 320, 360, 412, 768 och 1440
  - artikelns slutkort i 320, 360, 412 och 1440
  - prenumerationssidan i 320, 360, 412 och 1440
  - köpsteget i 320, 360, 390, 412 och 1440
- **Prissidans h1:** priset är 315 px brett. Rubriken får 380, 328 och 288 px vid 412, 360 och 320. Tre rader vid 412 och 360, fyra vid 320, där priset bryts efter "149 kr i". Inget klipps.
- **Prissidans telefonknapp:** nederkanten ligger 426, 453 och 495 px ned vid 412, 360 och 320, på en skärm som är 915 px hög.
- **Startön vid 412:** knappen 396 px ned i ön (306 i dag), ön 1 089 px hög (819 i dag).
- **Verktygsön vid 412:** gratisknappen 351 px ned (444 i dag), prislappen 244 px hög.
- **Köpstegets fot:** 273 px vid 412 (269 i dag), 293 vid 360, 313 vid 320. Gratislänken slutar 903 px ned och syns utan rullning. Samtycket är 14/20 px.
- **Kontrast:** allt jag räknade på ligger mellan 5,1:1 och 15,3:1, i ljust och mörkt.

### Hittat i mätningen
- **Köpstegets fyra plattor ryms inte i smala telefoner, som det är byggt.** Två i bredd kräver ungefär 376 px. Vid 360 går högra spalten ut i skärmkanten (16 px över marginalen), vid 320 klipps den. Vid 390 och 412 ryms de. Mätt i skissen med sajtens `kopsteg.css`, inte i en riktig telefon. I skissen ritas delarna därför som remsan under 440 px. Det är mitt tillägg utöver beställningen och behöver saas-leads och UX:s ja.
- **Mörkt läge:** knappens klack och väggens kopparkant följer `--koppar-ink`, som är ljus i mörkt läge, så klacken blir ljusare än knappen. Skissen ger klacken fast färg `#A8491A`.
- **Mörkt läge, dagens knapp:** den halvgenomskinliga knappen blir brun med mörk text.
- **Artikelns slutkort vid 360:** "Grundnivå" i testbilden klipps med tre punkter. Det finns redan i dag och rörs inte.

### Bygglista för Opus
Förslagets CSS ligger sist i skissfilens stilmall, under "ORDINARIE LÄGET AV SÄLJYTORNA". Vakten `:has(.ob)` och allt med `data-vy` är skissens egna och byggs inte.

1. **`src/components/publikt/v3/Premium.tsx`**
   - `PremiumO` får lappen som val per anrop (klassen `ob-o`), och en gratisvariant (`ob-gratis`): knappraden utanför köpdelen, och en omslutning (`ob-sida`) runt köpdel och `Bocklista`.
   - Topp och talong ritas genom `KampanjVarianter` med bara `ord` (SEO 4).
   - `PrisRad` får den nya formen per anrop (SEO 5).
   - `{' '}` mellan alla textbitar, även i dagens `149 kr<small>` (SEO 1).
   - Toppen är `div`/`b`, talongen `span`, remsan `aria-hidden` (SEO 6).
2. **`src/components/publikt/v3/v3.css`:** förslagets regler med `html:not([data-kampanj])`. `kampanj.css` rörs inte.
3. **`src/components/publikt/start/Startsidan.tsx`** (rad ca 575): lappen på. Knappen står kvar som länk till `/priser` med samma ankartext (SEO 6).
4. **`src/app/(public)/funktioner/FunktionerSida.tsx`:** lappen på, köpknappen och "Se vad som ingår" oförändrade.
5. **`src/app/(public)/priser/page.tsx` och `priser.css`**
   - h1 med `pr-h1-pris` och `pr-h1-belopp`. textContent ska vara exakt `paketMedPris(SALD_PLAN)`, med test (SEO 2 och 3).
   - `PriserKopKnapp` som första barn efter värdemeningen, bara under 1000 px, med `data-primar` på den synliga.
   - Lappens prisrad i ny form. Sista ön utan lapp. `priser-schema.ts` orört.
6. **De fem verktygssidornas `page.tsx`** (jobbmatchning, personligt-brev, rekryteringstester, cv-analys, skapa-cv): gratisvarianten. Etiketten blir bara "Jobbcoach Premium". Jobbmatchning och personligt-brev bär priset genom `KampanjVarianter`, rekryteringstester genom `MedKampanjPris`. JSON-LD orört. Texter och adresser oförändrade:
   - Jobbmatchning: "Hitta jobb gratis" till `/register?borja=jobb`, "Se CV-exempel först" till `/cv-exempel`
   - CV-analys: "Analysera mitt CV gratis" till `#mini-analys`, "Se CV-exempel först" till `/exempel`
   - Skapa CV: "Bygg mitt CV gratis" till `/register?borja=cv`, "Se CV-exempel först" till `/cv-exempel`
   - Rekryteringstester: "Starta gratis test" till `/verktyg/rekryteringstester/prova`, "Se hur det fungerar" till `#sa-funkar-det`
   - Personligt brev: läs ur filen, jag har inte läst dess knapprad.
7. **`src/app/(public)/verktyg/linkedin-optimering/page.tsx`:** lapp med `PriserKopKnapp`. De två länkarna kvar till vänster, den första med `p3-knapp-glas`. Noten flyttar till vänster.
8. **`src/components/artiklar/reklam/ArtikelReklam.tsx` och `reklam.css`:** bara prisraden i slutkortet (`ob-vagg`). Sidokortet orört (SEO 5).
9. **`src/app/dashboard/profil/prenumeration/PrenumerationClient.tsx`**
   - Lappen (`pn-lapp` i skissen) ersätter `PaketKort` i gratisläget och spårläget. `src/components/pricing/PaketKort.tsx` tas bort.
   - Knappen leder som i dag till `kopstegHref(SALD_PLAN, 'prenumeration')`.
   - Spårkundens variant (egen rubrik, text och prisrad) är inte ritad och får samma lapp med sin textrad.
   - Kommentaren om PaketKort i `globals.css` (rad ca 339) städas.
10. **`src/app/dashboard/valj-spar/ValjSparClient.tsx` och `kopsteg.css`**
    - Prisraden med period och pill, rutan runt delarna från 1024 px, remsan under 440 px, samtycket 14/20 under 1024 px, klackens fasta färg.
    - Full färg: `aria-disabled` i stället för `disabled`. Ett tryck utan kryss anropar aldrig `setSamtycke` och aldrig `tillKassan`. Det sätter fokus på kryssrutan och ett påminnelseläge (`kop-pamind`) på foten. Raden `KOPSTEG.samtyckeSparr` står kvar i `aria-live`. Lägg ett test för just detta.
11. **Steg 3 bort:** `ForslagSteg.tsx` och `SparKort.tsx` bort, `ValkommenClient.tsx` och `intent.ts` enligt beslutet. Kontrollera `SparKort` i `ArtikelRam.tsx` och `ArtikelReklam.tsx` och adminens trattsteg.
12. **`src/app/kassa/page.tsx`:** omdirigering.
13. **SEO 7 till 9:** grinden före och efter i samma kampanjläge med Fel 0, kontroll efter midnatt 1 december, en lokal Lighthouse-mätning.

### Ägarens ja
Inget. Däremot bör saas-lead och UX ta ställning till det jag avgjorde själv:
- Remsan i köpsteget under 440 px.
- Att lappen har samma ordning även på dator. Beställningen sa under 1000 px.
- Lappen på längden vid 700 till 999 px och på prenumerationssidans dator.
- Att "Allt i Premium" ligger i lappens talong på prenumerationssidan.
- Glasknappen "Optimera min profil" på LinkedIn-sidan. Den leder som i dag till ett konto där verktyget är låst.
- Telefonknappens plats på prissidan: före stycket "Allt är öppet…".
- Verktygsöns kampanjläge behöver ritas om före nästa kampanj, eftersom knappraden lämnar köpdelen.

### Inte kontrollerat
- **Ingen riktig telefon och ingen inloggad sida.** Köpsteget och prenumerationssidan är ritade ur koden med Tailwind-klasserna översatta för hand. Sidomenyn, toppraden och bottennavet är förenklade.
- **Stopplistans rader är exempel.** Illustrationen i "Första steget" är en ersättare, så den riktiga `IlluScenCv` är inte sedd i mörkt läge.
- **Sajtens riktiga topprad vid 320 px är inte mätt.** Skissen har en förenklad kopia.
- **Fyra av fem verktygssidor är inte renderade,** bara Jobbmatchning. Deras längre knapptexter är inte provade i prislappens spalt.
- **Inte ritat:** prenumerationssidan i spårläge och under kampanj, och köpsteget vid 768 px.
- **Testlast:** en ny sidladdning mot produktionen (`/verktyg/linkedin-optimering`), inget bygge och ingen dev-server. Ledigt minne var nere på 0,7 GB under arbetet. Jag körde en headless Chrome åt gången och ingen är kvar.

Arbetsfilerna ligger i `C:\Users\chris\AppData\Local\Temp\claude\dceaf5763afec129\2f505274-a60e-456c-8335-21ea685ee053\scratchpad\ord-skiss` (`bygg.mjs`, `ordinarie.css`, `foto2.mjs`, `artefakt.mjs`, renderingarna i `foto2`, måtten i `foto2\matt.json`).
