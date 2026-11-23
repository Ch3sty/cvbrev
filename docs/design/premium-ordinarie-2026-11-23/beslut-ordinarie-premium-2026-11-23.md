## Beslut: säljytorna för Premium i ordinarie läge (saas-lead, 2026-11-23)

Lappen byggs, men inte som den är ritad på verktygssidorna, och de två gamla köpformerna försvinner på olika sätt: prenumerationssidans gratisläge ritas om, registreringens steg 3 tas bort helt. Kampanjläget rörs inte före 1 december. Inget är byggt. Tidslinjeraden är committad som `0e3db34e` i `C:\Users\chris\cvbrev-publikt3\.claude\agents\saas-lead.md`, inte pushad.

### Datan bakom (lästa ur produktionen, bara läsfrågor)

UX antagande stämmer: köpen kommer vid betalväggen efter att verktyget provats, inte kallt från publika sidor.

- **10 köp 22 sep till 21 nov** (ägare och testkonton undantagna): alla 10 kom inifrån appen. Sista sidan före köpsteget var testrummet för 8, brev för 1 och CV-analysen för 1. Nio hade gjort klart ett test, en analys eller ett brev före köpet; den tionde hade startat ett testpass.
- **7 av 10 köpte inom tre timmar** efter att kontot skapades. 6 landade på en testartikel eller testverktygssidan.
- **Inget köp kom direkt från registreringens steg 3.** Ett köp (september) passerade prenumerationssidan.
- **Alla 10 har ångerrättssamtycke** stämplat inom en timme före köpet, så ingen har köpt genom den oanvända kassarutten.
- **Nya konton 12 okt till 21 nov, 135 stycken:** 12 mötte köpsteget som första skärm efter välkomstsidan. 4 av dem gjorde något, 0 köpte. Av 30 som landade i testerna gjorde 28 något och 4 köpte.
- **Köpstegets tratt i PostHog 14 okt till 22 nov** (persondagar, gamla formen): såg 19, kryssade samtycket 6, gick till kassan 4. Prisvisningar: publik prissida 36, registreringens förslag 18, prenumerationssidan 9.

Talen är små och raderade konton saknas i dem. Riktningen är ändå entydig.

### A. UX-punkterna

| Punkt | Beslut | Skäl |
|---|---|---|
| 1. "Börja gratis i stället" i foten i telefon | Bygg nu, som du föreslår | Regression som gäller live |
| 2. Verktygssidorna | Rita först. Gratisknappen och den befintliga textlänken står utanför lappen, med samma text och adress. Lappen blir en liten prislapp utan knapp och utan ny länk. | UX och SEO går ihop här: inget köp kommer kallt från en verktygssida, och noll länkar ändras |
| 2b. LinkedIn-optimeringen | Rita först. Köplapp med köpknapp som `button` (`PriserKopKnapp`) | Verktyget kräver Premium, schemat säger redan 149 |
| 2c. Samma krock i kampanjläget (99 kr över gratisknappen) | Nej före 1 december | Kampanjytorna är nyss godkända, och krocken försvinner med kampanjen |
| 3. Lappen i telefon: knappen direkt efter priset | Rita först | Gäller under 1000 px |
| 4. Startsidans knapp | Står kvar som länk till `/priser`, oförändrad ankartext. I stället byggs prissidans köpknapp i telefon (se nedan). | SEO-villkor 6 hålls, och köparen når en synlig köpknapp på ett tryck ändå |
| 5. De två gamla formerna | Se B | |
| 6. Rita det som saknas | Rita 768 och 360, mörkt läge i köpsteget, verktygsön, prenumerationssidan. Sidokortet och de ensamma prisraderna ritas inte nu och ska se ut som i dag. | SEO-villkor 5 |

"Kan vänta"-listan:

- **Prissidans köpknapp i telefon:** bygg till 1 december. En `PriserKopKnapp` under värdemeningen, bara under 1000 px. SEO bekräftar i grinden (knapp, ingen länk, ingen rubrik).
- **Sista ön på prissidan:** behåll dagens korta form, ingen lapp där.
- **Plattorna:** rita lägre och utan klack, så de inte ser tryckbara ut.
- **Dubbla etiketten "Jobbcoach Premium":** nej, den står kvar som i skissen. SEO har godkänt den så.
- **Samtyckets text 14 px i telefon:** bygg till 1 december. Bara storlek, lydelsen orörd.
- **Köpknappen i full färg:** väntar på ägarens ja, se D.
- **`/kassa`:** bygg till 1 december som ren omdirigering till köpsteget. Sidan påstår i dag "Du skickas till Stripe om ett ögonblick", vilket inte är sant.
- **`create-checkout-session`:** stäng nu, se D.
- **"Första steget: ladda upp CV:t" i köpsteget:** väntar, egen omgång. 8 av 10 köpare kom från testrummet, så första steget, tacksidan och Kom igång ska följa köpets källa. Spec av en Fable-agent, copy av copywritern, veckan efter 1 december. Det här är den största hävstången som återstår.

### B. Ägarens huvudpunkt: ingen gammal köpform kvar

- **Prenumerationssidans gratisläge ritas om, ingen omstyrning.** `PaketKort` ersätts av lappen i rummens material. Knappen leder som i dag till köpsteget med `plats=prenumeration`. Sidan behövs kvar eftersom den också bär statusen, blockeringslistan och gratisnivån.
- **Registreringens steg 3 tas bort.** `ForslagSteg` och `SparKort` försvinner, och den som valt område landar direkt i sitt verktyg (`INTENTS[intent].landning`). Spåret och valet sparas som förut via `/api/onboarding/track`. 18 personer såg förslaget på sex veckor och inget köp kom därifrån, medan de som landar i testerna både gör något och köper.
- **Ett nytt konto utan paket landar på frågan "Vad vill du börja med?"** (`gratisval`, utan priser), inte på köpsteget. Köpsteget visas bara för den som bett om köp: `paket` i adressen eller en betalvägg.
- **Byggaren ska kontrollera två saker:** `SparKort` förekommer också i `ArtikelRam.tsx` och `ArtikelReklam.tsx` (kan vara ett annat kort med samma namn), och adminens trattsteg "Såg förslaget" ska märkas som avslutat i stället för att visa noll.

### C. Ordning

**Nu, med nästa push (kampanjen rörs inte):**
1. "Börja gratis i stället" i foten i telefon när ankomsten saknar `plats`.
2. `api/stripe/create-checkout-session` stängs (svarar 410).

**23 till 24 november, art directorn ritar:** listan nedan. Jag antar att ägaren ser artefakten före bygge som vanligt.

**25 till 30 november, Opus bygger på gren.** Grinden körs före och efter lokalt i samma kampanjläge, Fel 0 utan nya undantag.

**1 december efter 00.00, ett släpp:** nya ordinarie formen, prenumerationssidan, steg 3 bort, nya konton till frågan, prissidans telefonknapp, `/kassa`, samtycket 14 px. Därefter SEO-villkor 7 (en hämtning per sidtyp, ingen kampanjtext kvar) och ny baslinje mot live.

Hinner inte allt: prenumerationssidan och steg 3 går först. De ligger inloggat och berör inte SEO. De publika ytorna faller då tillbaka på dagens ordinarie form, som fungerar.

Kampanjmejl 2 (30 november 07.00) berörs inte. Mejlen länkar inte till `/kassa`.

### D. Ägarens ja

**Behöver hans ja:**
- **Köpknappen i full färg innan rutan kryssats.** Min rekommendation är ja, med villkoret att ett tryck utan kryss aldrig kryssar rutan och aldrig öppnar kassan. Det flyttar fokus till rutan och visar raden "Kryssa i rutan för att fortsätta". Lydelsen rörs inte.

**Jag har beslutat, han får det i rapporten:**
- Kassarutten stängs. Ingen yta anropar den och inget köp har gått genom den. Den kringgår hans egen regel om samtycke vid varje köp.
- Registreringens steg 3 tas bort. Det var hans godkända design från september, så säg det tydligt i rapporten. Stoppregeln står under E.
- Samtycket i 14 px, och `/kassa` som omdirigering.

Inga priser, kvoter, villkor eller lydelser ändras.

### E. Mätning

- **Köpstegets tratt per plats:** `purchase_step_viewed`, `consent_checked`, `checkout_started`, köp. Baslinje 19, 6, 4 (gamla formen).
- **Nya konton:** första skärm och andel som gör en första handling. Baslinje 4 av 12 via köpsteget mot 28 av 30 via testerna.
- **Köp per 100 nya konton:** baslinje 8 av 135.
- **Köp per källa** ur Stripes `source`, och `paywall_cta_clicked` per yta.
- **Avläsning:** 15 december som lista per köpare, 5 januari efter en full faktureringsmånad. Black Week-köpen redovisas för sig, och julnedgången nämns.
- **SEO:** 2, 8, 15 och 29 december samt 12 januari, enligt utlåtandet.
- **Stoppregel för steg 3:** under 3 köp per 100 nya konton efter fyra veckor, utan att fler gör en första handling. Då läggs en Premiumrad tillbaka i landningen.

---

### Art directorn ritar

1. **Lappen under 1000 px:** pris, knapp, sedan delarna. Plattorna lägre och utan klack. Renderat i 768, 412 och 360. H1 på prissidan provad i 320 och 360.
2. **Verktygsön, fem sidor med gratisknapp:** text, gratisknapp och befintlig länk till vänster. Liten prislapp till höger, underordnad gratisknappen, utan knapp och utan ny länk. Telefon: rubrik, text, gratisknapp, länk, prislapp, lista.
3. **LinkedIn-optimeringen:** köplapp med köpknapp.
4. **Prissidan:** köpknapp under värdemeningen i telefon. Sista ön i dagens korta form.
5. **Prenumerationssidans gratisläge:** lappen i rummens material i stället för `PaketKort`. 412 och 1440, ljust och mörkt.
6. **Köpsteget:** telefon med gratislänken i foten, mörkt läge, samtycket i 14 px, och knappen i två varianter (dagens och full färg) så ägaren kan välja.
7. **Jämförelsebilderna "-idag":** bandet "Jobbcoach PremiumSäg upp när du vill" finns inte live och ska bort ur dem, så ägaren jämför mot rätt nuläge.

Ritas inte nu: artiklarnas sidokort, ensamma prisrader (`/cv-mallar` med flera), För rekryterare.

### Opus bygger nu

1. Gratislänken i köpstegets fot i telefon.
2. `create-checkout-session` svarar 410.

### Opus bygger till 1 december (efter skissen)

1. Lappen på start, prissidans topp, funktioner. Prisraden i artikelns slutkort. Köpstegets två justeringar.
2. Verktygsön och LinkedIn-lappen.
3. Prissidans köpknapp i telefon.
4. Prenumerationssidans gratisläge. `PaketKort` bort.
5. `ForslagSteg` bort, valet leder till verktyget, spåret sparas som förut.
6. Nytt konto utan paket landar på `gratisval`.
7. `/kassa` som omdirigering. Samtycket 14 px.
8. SEO-villkor 1 till 9.

### Väntar

- Köpets källa styr första steget, tacksidan och Kom igång (egen omgång direkt efter 1 december).
- Sidokortet, ensamma prisrader.
- Till nästa kampanj: knappen i lappen köper alltid, mellanrum mellan varianterna, kampanjraden i ramen.

### Ägarens ja

- Köpknappen i full färg innan rutan kryssats.

### Osäkert

- Underlaget är 10 köp och 12 konton. Jag har inte läst hur steg 3 fördelade sig mellan "Börja gratis" och köp i PostHog, bara att inget av de tio köpen kom därifrån.
- `page_viewed` i `user_activities` loggar bara inloggade sidor. Ett köp som börjat på `/priser` av en redan inloggad syns därför som "inifrån appen". Samtliga tio hade ändå en verktygssida i appen direkt före köpsteget.
- Jag har inte sett `gratisval` renderad som första skärm, och inte kontrollerat om prenumerationssidan visar kampanjpris i dag.
- Tidplanen förutsätter att art directorn hinner rita om på två dagar.
- I arbetskopian ligger `tsconfig.json` och `docs/qa/seo-diff/diff.md` ändrade. Det är inte mina ändringar.
