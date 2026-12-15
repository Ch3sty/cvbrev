# Klicktest i riktig webbläsare, SEO-svepet 2026-12

Datum: 2026-12-15. Gren: `feat/svep-serp-2026-12`. Server: produktionsbygget lokalt på `http://localhost:3100`, aldrig live.
Verktyg: puppeteer 24.18 med Chrome, en webbläsare åt gången. Utloggad, ny användare. Vyer: Pixel 7 (412 × 915, touch, mobil user agent) och dator (1440 × 900). Under klicktestet var cookiesamtycket satt så att bannern inte låg över sidan. Prestandan mättes utan samtycke, alltså som en helt ny besökare.

Flöden enligt `docs/design/skiss-gallerisystem-2026-12-14.html` vy F (sök, hubb, yrke, byt mall, använd) och `docs/design/skiss-brevmallar-och-exempelbilder-2026-12-14.html` version 4.

## Omtest 2026-12-15, efter rättningarna: godkänt

Servern på 3100 är ombyggd med 3acc9817 (F1), 5ecc5589 (F2 och menyn) och e9bb9d5a (skarp CV-bild). En webbläsare i taget, stängd efter varje omgång. Inga nya fel.

**F1, provet på /verktyg/rekryteringstester: rättat.**
- Alla fem uppgifterna spelades med vanliga klick på 1024, 1440, 1920 och Pixel 7. Svara och "Visa resultatet" träffas i sin egen mitt (`elementFromPoint` ger knappen), och provet går 1, 2, 3, 4, 5 och sedan till resultatet. Inga konsolfel, ingen horisontell scroll.
- Nivåraden vid lågt resultat (1024, 1920 och Pixel 7, skarpt): "0 av 5 rätt", 0 %, Låg markerad, "Du hade 0 av 5 rätt. Med 4 rätt eller fler blir nivån hög."
- Nivåraden vid högt resultat (1440): 5 av 5 gick inte att nå skarpt utan facit, så rättningens svar skrevs om i webbläsaren till 5 av 5 (fel tomt, variant noll, som `valjOppetFacit`). Resultatet visar "5 av 5 rätt", 100 %, Hög markerad, "Du hade 5 av 5 rätt, och nivån räknas som hög från 4 rätt." Facitkortet under visade då "Fel" för uppgift 1, men det kommer av simuleringen (bara sammanfattningen skrevs om), inte av sidan.
- IP-gränsen (tre prov per dygn) slog till under omtestet. Meddelandet "Du har gjort tre prov idag. Skapa ett gratiskonto så tränar du vidare direkt." visas tydligt ovanför Svara. Den egna lokala raden i `public_rate_limits` (::1-hashen, scope `anon_test`, 2026-12-15) nollställdes två gånger med update, enligt ägarens ja från 2026-11-20. Inga andra rader rördes.

**F2, yrkessidorna på Pixel 7: rättat.** Med `overflow-anchor: none` på html (som Safari) byttes Björk, Kalksten, Terrakotta, Koppar och Björk igen i remsan, i panelen efter "Visa alla 40" och i bladet "Byt mall", på larare, underskoterska, brev/student och brev/civilingenjor. scrollY, hjältens höjd och knappraden (114 px, knappen staplad över "Se mallarna") var oförändrade i alla 60 byten. Knappen är 56 px hög och texten klipps inte ("Använd exemplet i Terrakotta" ryms). Den fasta raden är 57 px.

**Förhandsvisningen på /cv-mallar, Pixel 7 med deviceScaleFactor 3: skarp.** `currentSrc` är `/mallar/v2/koppar-xl.webp` och `/mallar/v2/linne-xl.webp` (filerna är 900 × 1273, `srcset` 300w och 900w). `naturalWidth` rapporteras som 292, men det är webbläsarens omräkning mot `sizes` (100vw minus 120 px) och inte filens storlek. Skärmdumpen visar läsbar text. Ingen xl-bild hämtas innan dialogen öppnas. LCP på /cv-mallar är 0,59 s (0,87 / 0,59 / 0,58), samma element (`img.gk-fram` linne-stor.webp) och CLS 0,0005. Före rättningen var den 0,58 s.

**Menyn:** "Personligt brev-exempel, 86 yrken att utgå från". "89 yrken" finns inte längre i sidans HTML.

**Snabbt varv** på båda vyerna: /cv-mallar, /personligt-brev-mallar, /cv-exempel, /personligt-brev-exempel, /cv-exempel/kategori/vard, /cv-exempel/underskoterska, /personligt-brev-exempel/student, de tre nya artiklarna, /verktyg/rekryteringstester och /verktyg/personlighetstest. Alla svarar 200 eller 304, utan konsolfel, trasiga bilder, horisontell scroll eller överlapp. De tre artiklarna har sina nya delningsbilder (`<slug>-v2-og.jpg`).

## Resultat, första omgången

**Inte godkänt.** Ett blockerande fel: provet på `/verktyg/rekryteringstester` går inte att spela på dator. Ett fel med lägre allvar: yrkessidorna flyttar scrollY 58 px på telefon när en mall med långt namn väljs. Allt annat fungerar på båda vyerna.

## Fel

### F1. Svara går inte att klicka i provet på rekryteringstesthubben (dator)

- **Sida:** `/verktyg/rekryteringstester`, provet "Gratis rekryteringstest utan konto".
- **Vy:** dator. Uppmätt på 1024, 1280, 1440 och 1920 px bredd. Pixel 7 fungerar.
- **Steg:** välj ett alternativ i uppgift 1 (Svara blir aktiv), klicka på Svara.
- **Vad hände:** ingenting. Provet står kvar på "Uppgift 1 av 5" hur många gånger man än klickar. Provkortet är högre än sin sektion, och nästa sektion (`section.p3-lyft-sekt` med `div.p3-lyft`, "Gör ett prov direkt, utan konto") ritas ovanpå kortets nederkant. `elementFromPoint` i Svara-knappens mitt ger `DIV.p3-lyft`. Sektionens överkant ligger 170 till 245 px ovanför knappen. Ett klick via JavaScript på knappen går fram (provet går då till "Uppgift 2 av 5"), så det är bara lagren och höjden som är fel, inte logiken.
- **Vad borde hända:** Svara registrerar svaret och provet går vidare till uppgift 2, och efter fem uppgifter visas andel rätt och nivå, som på telefonen.

### F2. Sidan flyttar sig 58 px när en mall med långt namn väljs i mallremsan (telefon)

- **Sidor:** alla fyra testade yrkessidor: `/cv-exempel/larare`, `/cv-exempel/underskoterska`, `/personligt-brev-exempel/student`, `/personligt-brev-exempel/civilingenjor`.
- **Vy:** Pixel 7. Datorn påverkas inte (scrollY oförändrat).
- **Steg:** rulla till `#mallar`, klicka på Kalksten i mallremsan, klicka sedan på Björk.
- **Vad hände:** scrollY går från 1327 till 1385 (+58) med Kalksten och tillbaka till 1327 med Björk. Orsaken är hjältens knapp: texten blir "Använd exemplet i Kalksten", knappen blir så bred att länken "Se mallarna" bryts till en egen rad, och `.p3-knapprad` växer från 56 till 114 px (hjälten 646 till 704 px). Chrome kompenserar med scroll anchoring, så remsans knapp står still på skärmen (y 225 före och efter). I en webbläsare utan scroll anchoring, som Safari på iPhone, hoppar sidan 58 px. Med Granit (kortare namn) händer inget.
- **Vad borde hända:** scrollY oförändrat och hjälten lika hög oavsett mallens namn.

## Det som fungerar

### /cv-mallar och /personligt-brev-mallar (båda vyerna)

- Filtren ger rätt antal kort och `aria-pressed=true` på valt filter. CV: Gratis 2, Sidospalt 5, Rubriker i marginalen 4, Konstnärlig 14, Alla 40. Brev: dessutom Word 26 och En spalt 17. Word, Foto och Enkla på CV-sidan är länkar till egna sidor.
- Förhandsvisningen (`dialog`, "Förhandsvisning av Koppar") öppnas från kortet, fokus flyttas in, Escape och Stäng stänger den.
- Växeln i förhandsvisningen: på brevsidan byter "CV i samma design" bilden till CV:t och "Brevet" byter tillbaka. CV-sidan har samma växel åt andra hållet.
- "Använd" i förhandsvisningen pekar på `/cv-mallar/prova?mall=koppar` respektive `/skapa-brev/start?mall=koppar`. "Använd mallen" på kortet Linne landar på `/cv-mallar/prova?mall=linne` ("Se ditt CV i våra mallar") respektive `/skapa-brev/start?mall=linne` ("Skriv ditt personliga brev"), status 200.

### /cv-exempel och /personligt-brev-exempel (båda vyerna)

- Sökfältet filtrerar medan man skriver: "sjuksk" ger en träfflista med två yrken ("2 av 86 yrken. Enter öppnar det första."), och träffen leder till yrkessidan. Utan träff visas "Inget yrke matchar. Prova ett närliggande yrke eller välj en bransch."
- Branschchippen (44 px höga) leder till kategorisidan, till exempel Vård 16 till `/cv-exempel/kategori/vard`.
- Yrkeskorten leder till yrkessidan (`/cv-exempel/larare`, `/personligt-brev-exempel/larare`).

### Kategorisidorna

`/cv-exempel/kategori/vard`, `/personligt-brev-exempel/kategori/vard` och `/personligt-brev-exempel/kategori/utbildning`: renderar utan fel, korten leder till yrkessidan (till exempel undersköterska). `/cv-mallar/word` likaså.

### Yrkessidorna (fyra sidor, båda vyerna, utom F2)

- Mallremsan byter mall på plats: `aria-pressed` följer valet, och hjältens knapp byter text och adress ("Använd exemplet i Kalksten", `mall=kalksten`). Adressen får ingen `?mall=`.
- "Visa alla 40 mallar" visar 40 mallar utan att sidan flyttar sig och byter till "Visa färre mallar". Tusch ur hela listan väljs utan hopp.
- Telefon: den fasta raden är dold i toppen, dold medan hjältens knapp fortfarande syns delvis och syns först när knappen rullats ur bild. "Byt mall" öppnar bladet (41 knappar), Stäng och Escape stänger det. Val av Granit i bladet byter knapp och rad utan att sidan flyttar sig.
- Växeln CV/brev leder till samma yrke i det andra dokumentet, med rätt flik markerad.
- "Använd exemplet i Linne":
  - Brev: landar på `/skapa-brev/start?yrke=student&mall=linne` med H1 "Skriv ditt personliga brev som student" och "Mallen du valde: Linne". Likadant för civilingenjör.
  - CV: `/verktyg/skapa-cv/start?yrke=L%C3%A4rare&mall=linne` skickar enligt `route.ts` en utloggad vidare till `/register?redirect=/dashboard/skapa-cv?fran=registrering&mall=linne&titel=Lärare&borja=1`. Mall och yrke följer med i redirect, så det räknas som rätt. Inget konto skapades.

### Testsidorna

- `/verktyg/rekryteringstester` på telefon: provet spelas till slut och visar "0 av 5 rätt", 0 % och nivån Låg med de fem uppgifterna markerade och facit för första missen. På dator: se F1.
- `/verktyg/personlighetstest` (båda vyerna): de nya avsnitten syns som H2: Exempel på påståenden i testet, Bygger på femfaktormodellen (Big Five), De fem faktorerna och vad rekryteraren ser i dem, Vad resultatet säger om dig, Det här sparas och det här ser ingen annan, Personlighetstestet du får i en rekrytering, Vanliga frågor om personlighetstestet. Provet startar, och fyra svar flyttade det från påstående 1 till 5 av 20.

### Artiklarna (båda vyerna)

`/artiklar/jobbansokan`, `/artiklar/alva-labs-personlighetstest`, `/artiklar/logiskt-test-figurer`, `/artiklar/matrislogik-test-guide` och `/artiklar/hur-skriver-man-cv` renderar med status 200, utan konsolfel och utan trasiga bilder. Figursidan har fem figurer (SVG, 729 × 250 på dator, 380 × 531 på telefon), matrisguiden fem (tre matriser, en bild, ett diagram). Inga markdowntabeller som rå text.

### Generellt

- Inga konsolfel och inga hydreringsfel (#418 eller liknande) på någon testad sida i någon vy. Det enda nätverksfelet var `videos/tester-v3-916.mp4 net::ERR_ABORTED`, som är webbläsaren som avbryter videoladdningen, inget fel.
- Inga trasiga bilder (`naturalWidth` 0) efter att hela sidan rullats igenom.
- Ingen horisontell scroll på 412 px, varken på sidorna, med förhandsvisningen öppen, med bladet öppet eller efter "Visa alla 40".
- Inga element över knappar, utom F1. Tre träffar i mätningen var inget fel: länkar i stängda FAQ-svar (`details`), innehållsförteckningen för dator på hur-skriver-man-cv som ligger under hjälten med höjd 0, och sidhuvudet över innehåll innan sidan rullats till toppen.

## Iakttagelser (inte fel, att ta ställning till)

1. **Förhandsvisningens CV-bild är för liten.** `/mallar/v2/<mall>-stor.webp` är 300 × 424 px men visas cirka 420 CSS-px bred på dator och cirka 345 CSS-px på Pixel 7 (2,6 i pixeltäthet). Texten blir suddig. Brevets bild är 480 px bred.
2. **Huvudknappen följer inte växeln i brevmallarnas förhandsvisning.** När växeln står på "CV i samma design" pekar "Använd Koppar" fortfarande på `/skapa-brev/start?mall=koppar`. Kanske avsiktligt, eftersom CV-länken står som egen knapp.
3. **Antalet yrken skiljer sig.** Hubbarna säger 86 yrken (H1 "CV-exempel för 86 yrken", sökningens "av 86 yrken"), menyn säger "Personligt brev-exempel, 89 yrken att utgå från".
4. **Raden under resultatet kan läsas som en motsägelse.** Efter "0 av 5 rätt" och nivån Låg står "4 rätt av 5 ger nivån hög." Den förklarar gränsen men står direkt under ett annat resultat.
5. **Små knappar.** "Använd mallen" på grannyrkenas kort längst ned på yrkessidan (`.gk-yk-anv`) är 38 px hög, under 44 px.
6. **CV-knappens adress.** Hjältens knapp skickar yrkets namn (`yrke=L%C3%A4rare`), grannkorten slugen (`yrke=barnskotare`). `route.ts` hanterar båda, så det fungerar.

## Prestanda

Pixel 7, CPU strypt 3x, nätverk som LTE (70 ms latens, 12 Mbit/s ned, 3 Mbit/s upp), samma värden som `scripts/perf-inloggat.ts`. Ny besökare utan cookiesamtycke, ny webbläsarkontext per körning, tre körningar per sida, median.

| Sida | LCP (median) | LCP, tre körningar | CLS | LCP-element |
|---|---|---|---|---|
| /cv-mallar | 0,58 s | 0,90 / 0,58 / 0,54 | 0,0005 | `img.gk-fram` /mallar/v2/linne-stor.webp |
| /personligt-brev-mallar | 0,92 s | 0,91 / 0,94 / 0,92 | 0,0003 | `img.gk-fram` /mallar/brev/linne.webp |
| /cv-exempel | 0,56 s | 0,77 / 0,56 / 0,56 | 0 | `img` /images/exempel/kort/cv/butiksbitrade.webp |
| /personligt-brev-exempel | 0,67 s | 0,68 / 0,57 / 0,67 | 0 | `img` /images/exempel/kort/brev/receptionist.webp |
| /cv-exempel/underskoterska | 0,86 s | 0,86 / 0,86 / 0,77 | 0 | H1 "CV för undersköterska: exempel och mall" |
| /personligt-brev-exempel/larare | 0,76 s | 0,76 / 0,70 / 0,76 | 0 | H1 "Personligt brev för lärare: exempel" |

TTFB 71 ms och FCP 0,56 till 0,86 s på alla. CLS på de två mallsidorna är under brusgränsen 0,002 i `perf-inloggat.ts` (subpixelavrundning från filterknapparna) och räknas som 0. Budgeten för publika sidor (CLS 0) håller.

## Bilder

### Exempelbilderna på yrkessidorna (commit fa84f959)

`scripts/yrkessida/exempelbilder.ts` ritar nu bilderna med mallmotorn i Chrome i stället för som SVG med uppskattad teckenbredd. Skriptet anropar samma `ritaCv` och `ritaBrev` som yrkessidan använder när mallen byts (`src/components/publikt/yrkessida/rita.ts`, alltså `renderMallHtml` och `renderBrevHtml`, samma renderare som PDF:en), med mallen Linne, och fotograferar första A4-sidan (794 × 1123 CSS-px, dubbel upplösning, nedskalad till 800 × 1131). Typsnitten serveras ur `public/` i webbläsaren, så ingen server behövs. Rader som inte ryms ovanför sidans nedre marginal döljs som vid en sidbrytning, och en ensam rubrik sist döljs också.

- 172 bilder (86 CV, 86 brev) på samma adresser `/images/exempel/a4/{cv|brev}/<slug>.webp`, 800 × 1131, samma alt-text (`bildAlt` i `bild.ts` är orörd). Totalt 14,9 MB mot 13,9 MB förut, största 111 kB.
- Stickprov granskade visuellt: CV för lärare, undersköterska, äldreboende, köksbiträde och socionom, brev för undersköterska, butiksbiträde, lärare och truckförare.
- Brevet bär dagens datum (15 december 2026), som i mallvisaren. Kör om skriptet när exemplen skrivs om.

### Artikelbilderna (commit dd86dafb)

Ritade med `scripts/artikelbild/artikelbild.ts`, bytta med `byt-artiklar.mjs`, delningsbilden `-v2-og.jpg` med `delningsbild.ts`, registret uppdaterat. Alla tre gröna i skriptets kontroll, med minst 33 px luft, och granskade visuellt.

| Artikel | Mall | Innehåll | Alt |
|---|---|---|---|
| jobbansokan | brev, varianten steg | Steg 1 till 5 ordagrant ur H2:orna, steg 1 i orange; Ett konkret exempel per krav, Högst en A4-sida, PDF med ditt namn i filnamnet | Jobbansökan steg för steg från annonsen till referenserna, bredvid tre råd för ansökan |
| alva-labs-personlighetstest | tester, påstående med skala | "Jag behåller lugnet när planen spricker i sista stund." på skala 1 till 5; Vänj dig vid formatet, Tänk på dig själv på jobbet, Ta första instinkten | Påstående på femgradig skala i samma format som Alva Labs personlighetstest, med tre råd |
| logiskt-test-figurer | tester, figurserie | Artikelns uppgift 1 (`figurer-u1`, pilen som vrids); Välj en egenskap, Jämför grannarna, Säg regeln innan du tittar | Figurserie där en pil vrids mot en tom ruta, bredvid tre steg ur metoden |

Underlagen i `docs/qa/artikelbilder/underlag/` var skrivna för mallen Karriär (fråga, svar, grepp), men koden väljer mall ur taggarna: brev för jobbansökan och tester för de två andra. Flera rader stod inte heller ordagrant i artiklarna. Underlagen skrevs därför om till rätt mallars fält med ordagranna rader. Alva-bildens etikett blev "Så förbereder du dig" (artikelns H2): leverantörsnamnet i etiketten kräver SEO-strategens undantag enligt `scripts/design-standard.md`, och "Alva Labs personlighetstest" var dessutom 27 tecken mot högst 26. Bytet står i `scripts/seo-baslinje/artikelbilder-v2-2026-12-15-undantag.json` (BILD_BYTT).

Servern på port 3100 byggdes före bilderna. En ny build behövs för att se dem där.
