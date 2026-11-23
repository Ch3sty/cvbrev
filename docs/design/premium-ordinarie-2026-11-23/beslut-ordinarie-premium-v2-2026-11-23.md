## Slutbeslut: säljytorna i ordinarie läge, version 2 (saas-lead med UX, 2026-11-23)

Bygg enligt art directorns version 2 och bygglista (`rapport-art-director-ordinarie-premium-v2-2026-11-23.md`), med ändringarna här. Bygget går ut i tre släpp. Under kampanjveckan släpps bara köpknappens färg och två småsaker i köpsteget, tillsammans med tacksidan. Allt annat väntar till 1 och 2 december.

Inga priser, kvoter eller gränser ändras. Samtyckets, villkorens och policyns lydelser rörs inte.

---

### (a) UX-beskedet, punkt för punkt

| Punkt | Beslut |
|---|---|
| 1. Remsan i köpsteget under 440 px | Ja. Den ska gälla ända ned till 320 px. |
| 2. Samma ordning i lappen på dator (namn, pris, knapp, delarna) | Ja |
| 3. Lappen på längden vid 700 till 999 px och på prenumerationssidans dator | Ja, med UX rättning: på prenumerationssidan ligger lappen på längden bara när den själv är minst cirka 900 px bred. Annars stående lapp som i telefon. |
| 4. "Allt i Premium" i talongen på prenumerationssidan | Ja |
| 5. LinkedIn-sidans glasknapp | **Texten ändras inte nu.** Knappen blir glasknapp som ritat och heter fortsatt "Optimera min profil". Här går jag emot UX huvudförslag och tar UX reservutgång. Skäl: "Optimera min profil" står fem gånger på sidan (hjälten, demon, två sektioner, den fasta knappraden), så ett byte i en av fem gör sidan motsägelsefull, och hela bytet rör hjälten som SEO har låst i den här omgången. Egen liten omgång efter 1 december, alla fem på en gång, med SEO och copywritern. |
| 6. Telefonknappens plats på prissidan | Ja |
| 7. Fast färg på klacken i mörkt läge | Ja, och väggens kopparkant får samma färg. |
| 8. Prissidans h1 | Ja. SEO-villkor 2 gäller: textinnehållet är exakt `paketMedPris(SALD_PLAN)`, med test. |
| 9. De sju rättningarna i bygget utan ny ritning | Ja till alla sju, med skärmdump enligt (c). |
| 9. Ny ritning senare: verktygsön i kampanjläge, prenumerationssidan under kampanj | Ja. Ritas före nästa kampanj, inte nu. |
| 9. Verktygsöns nya markup får inte gå live under en kampanj | Ja. Den ligger i släpp 2. |
| 9. Kan vänta: prislappen utan väg till prissidan | Väntar. En ny länk bryter SEO-villkor 6, och inget köp kommer kallt från en verktygssida. |
| 9. Kan vänta: "Grundnivå" klipps i artikelns slutkort vid 360 | Väntar. Finns redan i dag. |

Köpknappen i full färg är beslutad, med de villkor som står i bygglistan: ett tryck utan kryss kryssar aldrig rutan och öppnar aldrig kassan.

Rutan "Första steget: ladda upp CV:t" finns inte längre i köpsteget (den tas bort i tacksidans bygge). Den byggs inte tillbaka i någon bredd, fast den syns i en del av skissens bilder.

---

### (b) Bygglistan, tre släpp

**Frys:** köpsteget och kassan rörs inte i produktion från lördag 28 november 18.00 till 1 december 00.00. Ingen driftsättning alls 30 november mellan 06 och 12, kampanjmejl 2 går 07.00.

#### Släpp 1: kampanjveckan, i samma push som tacksidan

Bara det här, och bara om tacksidans testköp (steg 7 i den specen) går rent. Hinner det inte med i den pushen flyttas det till släpp 2. Köpsteget får inte en egen, andra driftsättning under kampanjen.

1. **Köpknappen i full färg** (`ValjSparClient.tsx`, `kopsteg.css`): `aria-disabled` i stället för `disabled`. Ett tryck utan kryss anropar aldrig `setSamtycke` och aldrig `tillKassan`. Det sätter fokus på kryssrutan och påminnelseläget (`kop-pamind`) på foten. Raden `KOPSTEG.samtyckeSparr` står kvar i `aria-live`. Ett test för just detta. Gäller både kampanjläget och ordinarie läget.
2. **Samtycket i 14/20 px** under 1024 px. Lydelsen orörd.
3. **Mörkt läge i köpsteget:** klackens fasta färg `#A8491A`, väggens kopparkant samma färg, och en synlig kant på den tomma kryssrutan.

Skäl till att just det här får gå ut nu: knappen ser avstängd ut i årets största köpvecka, ändringen är liten, och den delar testköp med tacksidan som ändå rör samma fil. Allt annat i köpsteget syns bara i ordinarie läge och ger ingenting före 1 december.

#### Släpp 2: natten mot 1 december, efter 00.00

Allt publikt, och det inloggade som bara syns i ordinarie läge.

Publikt (art directorns punkt 1 till 8, SEO-villkor 1 till 9):

1. `src/components/publikt/v3/Premium.tsx`: `PremiumO` med lappen som val per anrop (`ob-o`), gratisvarianten (`ob-gratis`) med knappraden utanför köpdelen och omslutningen `ob-sida`. Topp och talong genom `KampanjVarianter` med bara `ord`. `PrisRad` i ny form per anrop. `{' '}` mellan alla textbitar, även i dagens `149 kr<small>`. Toppen `div`/`b`, talongen `span`, remsan `aria-hidden`.
2. `src/components/publikt/v3/v3.css`: förslagets regler med `html:not([data-kampanj])`. `kampanj.css` rörs inte. Skissens vakt `:has(.ob)` och allt med `data-vy` byggs inte.
3. `Startsidan.tsx`: lappen på. Knappen står kvar som länk till `/priser` med samma ankartext.
4. `FunktionerSida.tsx`: lappen på, köpknappen och "Se vad som ingår" oförändrade.
5. `priser/page.tsx` och `priser.css`: h1 med `pr-h1-pris` och `pr-h1-belopp`, test på textinnehållet. `PriserKopKnapp` som första barn efter värdemeningen, bara under 1000 px, `data-primar` på den synliga, 15 px text under 360 px. Lappens prisrad i ny form. Sista ön utan lapp. `priser-schema.ts` orört.
6. De fem verktygssidorna (jobbmatchning, personligt-brev, rekryteringstester, cv-analys, skapa-cv): gratisvarianten, etiketten bara "Jobbcoach Premium", texter och adresser oförändrade enligt art directorns lista. Personligt brevs knapprad läses ur filen. JSON-LD orört.
7. `verktyg/linkedin-optimering/page.tsx`: köplapp med `PriserKopKnapp`. De två länkarna kvar till vänster med oförändrade texter, den första som glasknapp. Noten flyttar till vänster.
8. `ArtikelReklam.tsx` och `reklam.css`: bara prisraden i slutkortet. Sidokortet och `/cv-mallar` ser ut som i dag.

Inloggat:

9. **Köpstegets ordinarie form** (`ValjSparClient.tsx`, `kopsteg.css`): prisraden med period och pill, rutan runt delarna från 1024 px, remsan under 440 px ned till 320.
10. **Prenumerationssidan** (`PrenumerationClient.tsx`): lappen ersätter `PaketKort` i gratisläget och spårläget, `PaketKort.tsx` tas bort, kommentaren i `globals.css` städas. Knappen leder som i dag till `kopstegHref(SALD_PLAN, 'prenumeration')`. I spårläget står kundens egen rubrik och textrad mellan pris och knapp, och `KONTO.bytPrisrad` står kvar intill knappen.
11. **`/kassa`** blir ren omdirigering till köpsteget.

Efter driftsättningen: SEO-villkor 7 (en hämtning per sidtyp, ingen `data-kv`, inget "Black Week" eller "Cyber Monday" i HTML, startsidans ankartext "Köp Premium, 149 kr i månaden") och ny baslinje mot live, en sekventiell körning.

Skäl till att prenumerationssidan väntar, fast den är inloggad och utan SEO-påverkan: sidan visar 149 kr också under kampanj, och den nya lappen gör det priset mycket större medan köpsteget tar 99 kr. Kampanjläget för sidan är inte ritat. Den går ut när kampanjen är slut.

#### Släpp 3: onsdag 2 december, när släpp 2 är kontrollerat i produktion

12. **Registreringens steg 3 bort:** `ForslagSteg.tsx` och `SparKort.tsx` tas bort. Den som valt område landar direkt i sitt verktyg (`INTENTS[intent].landning`). Spåret och valet sparas som förut via `/api/onboarding/track`. Kontrollera först `SparKort` i `ArtikelRam.tsx` och `ArtikelReklam.tsx`.
13. **Nya konton utan paket landar på frågan** "Vad vill du börja med?" (`gratisval`), inte på köpsteget (`intent.ts`, `ValkommenClient.tsx`, `valj-spar/page.tsx`). Köpsteget visas bara för den som bett om köp.
14. **Adminens trattsteg** "Såg förslaget" märks som avslutat med datum, i stället för att visa noll.

Skäl till att registreringen väntar till efter kampanjen och får ett eget släpp: det är det största ingreppet i trattens början, vi har ingen data om vad förslaget är värt vid 99 och 49 kr, Black Week ska kunna läsas av rent, och ett eget släpp dagen efter gör att ett fel går att knyta till rätt ändring.

#### Inte i något av släppen

- LinkedIn-sidans knapptext (egen omgång efter 1 december, alla fem förekomsterna).
- Verktygsön i kampanjläge och prenumerationssidan under kampanj (ritas före nästa kampanj).
- Artiklarnas sidokort, ensamma prisrader, För rekryterare.
- En väg från verktygsöns prislapp till prissidan.

---

### (c) Skärmdumpar och grindar

Allt lokalt eller i Stripes testläge. Ingen testlast mot produktionen. Byggaren kör matrisen en gång per släpp, när allt är klart, och städar sina testkonton per id.

**Släpp 1**

- Grindar: `tsc`, berörd vitest med det nya testet, och tacksidans testköp i kampanjläge. I samma köp provas tre lägen: knappen med tom ruta, ett tryck utan kryss (kassan öppnas inte, fokus hamnar på rutan), och kryssad ruta (kassan öppnas med kampanjpriset, samtyckets metadata står kvar på sessionen). Tangentbord: Enter på knappen utan kryss ger samma sak som ett tryck.
- Skärmdumpar: köpsteget i kampanjläge i 412 och 1440, ljust och mörkt, i de tre lägena.

**Släpp 2**

- Grindar:
  - SEO-grinden före och efter lokalt, samma dag och i samma kampanjläge, Fel 0 utan nya undantag. Hela sidlistan `scripts/seo-baslinje/publikt-omgang3-sidor.txt`, eller minst SEO-utlåtandets urval.
  - Testet på prissidans h1.
  - En Lighthouse-körning lokalt (mobil) på start, priser, jobbmatchning, rekryteringstester och en artikel: CLS, att LCP på prissidan fortfarande är h1, och att `scrollWidth` är lika med `clientWidth` vid 320, 360 och 412.
  - Bygge och full vitest en gång. `perf:inloggat` en gång för prenumerationssidan och köpsteget.
  - Ett testköp i Stripes testläge i ordinarie läge (kampanjen avslagen lokalt): prenumerationssidan, köpsteget, kassan, tacksidan.
- Skärmdumpar:
  - Köpsteget i ordinarie läge: 320, 360, 412, 768 och 1440 ljust, 412 och 1440 mörkt. Remsan ska synas vid 320.
  - Prenumerationssidan i gratisläge: 360, 412, 1024, 1280 och 1440 ljust, 412 och 1440 mörkt. Spårläget i 412 med låtsasdata, om det går utan nytt testkonto.
  - Start: 360, 412, 768, 1440.
  - Prissidan: toppen i 320, 360, 412 och 1440, och telefonknappen i 320.
  - Funktioner: 412 och 1440.
  - De fem verktygssidorna: 412 och 1440 var.
  - LinkedIn: 412, 768, 1440.
  - Artikelns slutkort: 360, 412, 1440.
  - `/cv-mallar` i 412 och 1440 som kontroll att sidan ser ut som i dag.

**Släpp 3**

- Grindar: `tsc`, vitest för `intent.ts` (nya fall för `landningsgren`), och klicktest av registreringen som ny användare i 412 och 1440, med skärmdump per steg, på fyra ingångar:
  1. Bar `/register`: kontot, sedan frågan "Vad vill du börja med?", sedan verktyget för valet. Ingen prisskärm på vägen.
  2. `/register?borja=tester`: kontot, sedan direkt till testerna. Spåret och valet står i profilen efteråt.
  3. `/register?paket=all_month`: kontot, sedan köpsteget.
  4. En smakprovsingång (testprovet): hämtkedjan fungerar som förut.
- Google-vägen går inte att klicka lokalt. Den täcks av testerna för `googleCallbackMal` och `landningsgren`.
- Skärmdump av adminens Tratt med steget märkt som avslutat.

---

### (d) Avläsningar

| När | Vad |
|---|---|
| 2 december | SEO: URL-granskning av `/priser` och `/verktyg/jobbmatchning`, ordinarie läge, ingen kampanjtext |
| 7 december | Black Week och Cyber Monday för sig: köp, köpstegets tratt under kampanjen, och knappen i full färg (kryssade samtycket och gick till kassan, mot 6 och 4 av 19 före) |
| 8 december | SEO: `/priser` på varumärkes- och prisfrågor |
| 15 december | Två veckor i ordinarie läge, som lista per köpare: köpstegets tratt per plats, köp per källa, första skärm och första handling för nya konton (baslinje 4 av 12 via köpsteget, 28 av 30 via testerna). SEO: verktygssidorna på frågor med "gratis" |
| 29 december | SEO: 28 dagar efter mot 28 dagar före, Core Web Vitals |
| 30 december | Stoppregeln för steg 3, fyra veckor efter släpp 3: under 3 köp per 100 nya konton (baslinje 8 av 135) utan att fler gör en första handling ger en Premiumrad tillbaka i landningen |
| 5 januari | En full faktureringsmånad: förnyelser och intäkt. Samtidigt: beställ ritningen av verktygsön och prenumerationssidan i kampanjläge om en kampanj är planerad |
| 12 januari | SEO: sista jämförelsen |

Raderade konton faller ur i efterhand, julnedgången i jobbsök nämns i varje avläsning, och volymen (tre till sex köp i månaden) gör att allt läses som listor, inte som andelar.

Raden står i tidslinjen i `C:\Users\chris\cvbrev-publikt3\.claude\agents\saas-lead.md`.

---

### Osäkert

- Jag har sett sju av renderingarna (verktygsön, LinkedIn, prenumerationssidan och köpsteget i 412), inte alla 57.
- Köpstegets plattor ritas bara i ordinarie läge (läst i `ValjSparClient.tsx` rad 401 till 414: kampanjen visar klockan i stället). Felet vid 360 px gäller alltså inte live under kampanjen, och remsan kan vänta till släpp 2.
- Jag har inte kontrollerat hur byggaren slår av kampanjen lokalt för testköpet i ordinarie läge.
- Att ägaren har lämnat alla frågor om skisserna till mig och UX har jag fått genom dig. Köpknappens färg ändrar hur samtycket visas, inte vad det säger, och jag har behandlat den som en del av det uppdraget. Den ska stå i rapporten till honom.
- Släpp 2 är stort för en natt. Går grinden inte rent går det inloggade (punkt 9 till 11) före det publika, som då faller tillbaka på dagens ordinarie form.
