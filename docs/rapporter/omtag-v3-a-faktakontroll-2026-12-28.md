# Omtag v3, agent A: faktakontroll av a1 till a7 och index (2026-12-28)

Skisserna ligger i docs/design/skiss-omtag-tester-v3-2026-12-28/. Inget är ändrat på sajten. Källorna lästes 28 dec 2026.

## 1. Röda fält mot primärkällor

| Påstående | Skiss | Resultat | Källa |
|---|---|---|---|
| Schmidt och Hunter 1998: generell kognitiv förmåga 0,51 | a2, a4 | **Belagt.** Originalets sammanfattning är låst hos APA (PsycNet laddar inte, Semantic Scholar saknar abstract). Siffran står i samma författares uppföljning, se raden nedan | Schmidt och Hunter (1998), Psychological Bulletin 124(2), https://doi.org/10.1037/0033-2909.124.2.262 |
| Sackett med flera 2022: kognitiv förmåga 0,31, strukturerade intervjuer 0,42 (högst) | a2, a4 | **Belagt.** 0,31 och 0,42, och att kognitiv förmåga sjönk 0,20 från 0,51 | Sackett, Zhang, Berry och Lievens (2022), Journal of Applied Psychology, https://doi.org/10.1037/apl0000994; samma författare (2023), Industrial and Organizational Psychology 16(3), 283 till 300, https://doi.org/10.1017/iop.2023.24 |
| Arbetsförmedlingen 2022: sökande som invänt fick göra nytt test | a4 | **Belagt via Publikt, och omskrivet.** Beslutet gällde fyra sökande, med hänvisning till IMY om samtycke. Men Arbetsförmedlingen skriver i dag att de kan återanvända testresultat om du söker ett annat jobb hos dem inom sex månader, på grunden allmänt intresse. Punkten "Inte i nästa rekrytering utan ditt samtycke" var därför för stark och är omskriven till "Fråga om resultatet sparas och används igen", med båda uppgifterna | Publikt 1 feb 2022, https://www.publikt.se/nyhet/far-ratt-att-gora-om-tester-vid-rekrytering-24067; Arbetsförmedlingen, https://arbetsformedlingen.se/om-oss/jobba-hos-oss/var-rekryteringsprocess |
| Publikt: drygt 60 myndigheter svarade, över 80 procent testar i vissa eller alla rekryteringar | a4 | **Belagt.** Årtalet 2021 är tillagt | Publikt 22 juni 2021, https://www.publikt.se/fordjupning/pa-djupet/tester-kan-avgora-vem-som-far-jobbet-23565 |
| OCEAN som förkortning för de fem faktorerna | a3 | **Belagt** i en universitetslärobok. Ingen formulering från APA hittades | University of Saskatchewan, Introduction to Psychology, https://openpress.usask.ca/introductiontopsychology/?p=867 |
| NEO-PI: upphov och utgivare | a3 | **Belagt och omskrivet:** NEO-PI-3 av Costa och McCrae, utgivet av PAR, fem domäner och 30 underskalor. "Ett av de mest använda i forskningen" är **struket**, eftersom det inte gick att belägga | PAR, https://www.parinc.com/products/NEO-PI-3 |
| HEXACO: sex dimensioner med ärlighet och ödmjukhet | a3 | **Belagt.** Kibeom Lee och Michael Ashton, Honesty-Humility som sjätte dimension | https://hexaco.org/ |
| Leverantörsraderna | a1, a2, a5 | **Infört ur C:s faktakontroll** (omtag-v3-c-faktakontroll-2026-12-28.md), se avsnitt 5 | |
| Kontrolltest på plats (a2, steg 5 och FAQ om fusk) | a2 | **Struket.** C hittade inget belägg. Steg 5 är borta, och FAQ-svaret om fusk är omskrivet utan påståendet | |

**Fynd utanför skisserna:** dagens arbetspsykologiska-tester på sajten (FAQ och brödtext, rad 24, 462 och 526 i MDX) säger "Inte utan ditt samtycke", vilket Arbetsförmedlingens nuvarande sida inte stöder. Det rättas i omskrivningen 19 jan enligt a4.

## 2. D1-procenten

Talet 495 stämmer. Det är 0 till 3 rätt: 42 + 49 + 172 + 232 = 495, alltså 43,4 procent av 1 140. I skissen står "4 av 5 rätt: du fick fler rätt än 43,4 procent", och den som har 4 rätt har fler rätt än alla med 0 till 3. Med samma logik ger 5 rätt "fler än 68,4 procent" (780 av 1 140) och 3 rätt "fler än 23,1 procent" (263 av 1 140). Staplarna (3,7, 4,3, 15,1, 20,4, 31,3 och 25,3 procent) stämmer också mot fördelningen. Inget ändrat. Alla tal är gula och räknas om med skriptet.

## 3. Grundtesten och komponenten för priset

**Grundtestens längd** är inskriven i a1 ur `src/app/dashboard/tester/testConfig.ts` på origin/main (`totalQuestions` och `minutes` för nivån grund):

| Typ | Uppgifter | Tid |
|---|---|---|
| Matrislogik | 15 | cirka 20 min |
| Figurserier | 15 | cirka 20 min |
| Deduktiv | 12 | cirka 15 min |
| Talserier | 15 | cirka 12 min |
| Spatial | 15 | cirka 12 min |
| Ordförråd | 20 ord | cirka 8 min |
| Verbalt | 40 påståenden | cirka 20 min |
| Numeriskt | 20 | cirka 25 min |

`minutes` är ungefärlig tid och ingen hård gräns (kommentaren i filen), därför står "cirka".

**Priset före första H2 på alva-labs-personlighetstest** är `SidoPaketKort` i `src/components/artiklar/reklam/ArtikelReklam.tsx` (rad 434 till 477, priset i `.ar-sido-pris`). Det renderas i sidospalten av `src/components/artiklar/ArtikelRam.tsx` (rad 152 till 155). I HTML står det efter artikeln, men på dator syns det bredvid öppningen. Sidan får inget InlineKort, eftersom `injectClusterCta` i artikelsidan hoppar över sidor som bäddar in personlighetsprovet. Allt är inskrivet i a6:s grå ruta.

## 4. Index

index.html länkar nu till A:s, B:s och C:s faktakontrollfiler. C:s länk fungerar när filen finns.

## 5. C:s faktakontroll införd (28 dec)

Alla fält märkta "[C kontrollerar]" i a1, a2 och a5 är ersatta med C:s belagda värden och källor med URL.
- **a2, testtabellen:**
  - Matrigma: adaptiv 12 minuter, klassisk 40 minuter och används mer sällan. "30 uppgifter" är struket.
  - Alva: 20 uppgifter, två minuter var, högst 40 minuter.
  - SHL Verify: induktivt och numeriskt 18 minuter med högst 15 respektive 10 frågor, deduktivt 20 minuter med högst 18 frågor.
  - Aon: 5 till 12 minuter per modul, minuspoäng för fel.
  - Talogy: Intermediate 50 frågor på 12 minuter, Advanced 30 frågor på 20 minuter.
  - I-provet: sex kategorier och niogradig skala, enligt B:s källor (Pliktverket och Polistidningen).
  - Resultatkolumnen för SHL, Aon och Talogy är inte belagd och visar "Se [sidan]".
- **a2, kontrolltestet:** steget och påståendet i FAQ:n är strukna.
- **a1, testföretagen:** SHL med fyra typer, Aon och Talogy enligt C. Predictive Index, GIA och Saville visar bara testnamn och företag.
- **a5, personlighetstesten:**
  - MAP: femfaktormodellen och 18 språk. "200 påståenden, ingen tidsgräns" är struket.
  - ADEPT-15: 100 påståenden, cirka 30 minuter. "Sex arbetsstilar, 15 aspekter" är struket. Dagens artikel säger 25 minuter och rättas när avsnittet flyttar in.
  - OPQ32r: 104 frågor med tvångsval, ingen tidsgräns, 15 till 25 minuter i snitt, 32 egenskaper.
  - NEO-PI-3 är belagt via PAR.
  - Hogan och Thomas visar bara namn och företag, och 16PF är struket. FAQ-svaret om tid bygger nu bara på belagda tider. Meningen om att Thomas PPA bygger på DISC är struken.
