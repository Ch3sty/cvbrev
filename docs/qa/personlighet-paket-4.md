# P4, dashboardkortet och de låsta startskärmarna: not

Gren feat/personlighet-resultat, 2026-12-15, Opus 5.5.

## Byggt

- `src/lib/personlighet/kort.ts` (ren): kortets lägen och de tre svaren ur det frysta resultatet. Om dig (orden, färgen, djuret), Så ser en rekryterare dig ("Kan läsas som …" för personlighetsdraget som sticker ut mest, annars störst |z|), Här är din profil en styrka (två av de sex med alla krav, ett, krocken "I {område} brukar rekryteraren fråga hur du {fras}. Ha ett svar redo." eller "Inget av de sex yrkesområdena krockar med din profil."). Krock betyder ett krav där personen ligger åt mindre-hållet; ett hög-krav där man ligger som de flesta är ingen krock.
- `src/lib/personlighet/kort.server.ts`: `lasPersonlighetKort`, en fråga mot `personality_test_sessions` (båda testen, `resultat`, ingen räkning) parallellt med kontots senaste hämtade prov. Prov inom 90 dagar ger H2 med färgen "troligen" och rubriken ur provnormen (som startskärmen B3). Ett v1-resultat utan `resultat` fryses vid första läsningen med `frysOmSaknas`, som resultatsidan. Ersätter `lasPersonlighet` i `hamta.server.ts`; `TesterV4Data.personlighet.kort` bär läget.
- `src/components/personlighet/kort/PersonlighetsKort.tsx`: det breda kortet med minitrappan (v7) i lägena ny (H1), fran_snabbtest (H2), pagaende (samma form utan färg) och klar (H3/H5). `Svar3` återanvänds på startskärmen. Fördjupat-raden med Premiumkortets tre illustrationer; utan Premium `paywall_shown` och `betalvagg_visad` när den kommer i bild och `paywall_cta_clicked` vid tryck, yta och plats `personlighet_dashboard`, inget pris på raden. Premium ser "Ingår" och ingen mätning. Raden försvinner när 120 är klart.
- `TesterVy`: kortet tar en hel rad, efter rutnätets första rad på telefonen och sist från 768 px (`order`), som H1 och H5. `TypKort3` exporterar det nya kortet som `PersonlighetKort3`.
- Hem (`TesterIngang`): personlighetens ruta i minikatalogen följer samma lägen i kort form (Gör snabbtestet, 20 av 50, Fortsätt, färgen och Se din profil). Rutnätet på Hem är tre små rutor i rad, så där blir det inget brett kort.
- H4b: `Startskarm` fick `regler: null` och `vaggBild`; `PaywallCard` fick `utseende="personlighet"` med löftena, knappen "Gör det fördjupade testet", "Ingår i {paketMedPris}" (kampanjpriset med märket när det gäller) och länken till exempelrapporten. Samma köp (`kopstegHref` med platsen `personlighet_start`), samma mätning, `matYta="personlighet_start"`. Kortet ligger i ett omslag så att knappen står i kortet som i skissen, inte i en fot.
- Startskärmen i läget klar visar den senaste profilen i tre korta svar och Se din profil i stället för `PersonalityProfileCard` med talen 0 till 100. Fördjupat upplåst har eyebrow "Personlighetstest Fördjupat · steg 3 av 3". Den låsta raden under kortet säger "Personlighetstest med 50 påståenden ingår i ditt konto." i stället för "grundtestet".
- CSS: `.pers-pk-*` och `.pers-h4b-*` sist i `globals.css`.
- **Bildparen för ljus och skugga** (`resultat/LjusSkugga.tsx`): alla fem personlighetsdrag på var sida (mindre, som de flesta, mer) och gul, blå, röd och mittemellan, ritade i skissens formspråk (80 × 80, solen i ljuset, månen, stjärnorna och #2B3470/#6F78B0 i skuggan, skissens figurer). Skissens två par står kvar. `VyDrag` fick `sida`; `DragOppnat` och `FargAvsnitt` ritar alltid båda bilderna. Renderade och granskade mot ljus och mörk bakgrund före commit. Blå har inga listor eller linjaler, grön inget ankare eller någon klippa.

tsc grönt. Berörda vitest gröna (89 filer, 843 test i tester-v4, lib/tester, personlighet, paywall, session, mobilapp, tests, dashboard/tester, personalityTest), plus nya `kort.test.ts` (9), `ljus-skugga.test.tsx` (3), fyra lägen i `testkort.test.tsx` och H4b och läget klar i `personlighet-start.test.tsx`.

## Avvikelser och beslut, med skäl

1. **Bildpar per sida, inte per personlighetsdrag.** Skissens par för Vänlighet (gruppen, samtalet som väntar) hör till den omtänksamma sidan. Med ett par per drag fick den som är rak bilden av en grupp med ett hjärta, alltså en egenskap texten inte säger. Därför 15 par för dragen: 14 nya plus skissens. Baksidan för "som de flesta" i Vänlighet och Öppenhet ("väcker få frågor") delar en bild.
2. **Snabbtestet för inloggade** finns bara som det publika provet. "Börja med snabbtestet" (H1) leder till `/verktyg/personlighetstest#provet`; provet ger inloggade en länk till startskärmen (P2). I appens ram (`/app/tester/alla`) lämnar länken ramen. Fråga till QA om det duger.
3. **Fördjupat-raden leder till startskärmen H4b**, inte till kassan, eftersom raden saknar pris. Köp därifrån räknas på `personlighet_start`; `personlighet_dashboard` mäter visning och klick på raden.
4. **"13 frågor"** står som "Tio till tretton frågor" (samma som Premiumkortet i P3): antalet efter 120 beror på det som skiljer dig, som inte finns efter 50.
5. **Två läsningar, inte en.** Kortet läser sessionerna och, parallellt, det hämtade provet (`anon_personality_samples`). Provets färg räknas bara i läget H2. Testet kontrollerar att `personality_test_sessions` läses en gång.
6. **Läget pågående** är inte ritat i skissen; det har H2:s form utan färg, "Fortsätt där du slutade" och "Fortsätt på påstående n". Har kontot ett klart resultat visas klart före pågående.
7. **Minitrappans steg 1** står som Klart i lägena pågående och klar, också för den som gjort 50 utan snabbtest: de 20 ingår i de 50.

## Att veta för nästa paket

- P5: `EXEMPEL_RAPPORT_HREF` ligger nu i `src/components/personlighet/kort/lankar.ts` (resultat-copy exporterar den vidare). Byt där, så följer kortet, H4b, Premiumkortet och snabbtestet med. H4b-länken har `data-exempelrapport="personlighet_start"`; `report_example_opened` läggs i P5.
- QA (7.3): kortet på testsidan i fyra lägen på Pixel 7 och 1440 (H5 från 1280 px), Hems ruta, H4b på telefon (ingen fot, knappen i kortet) och dator, startskärmen klar, bildparen i resultatet i ljust och mörkt läge. Inget av det har setts i en webbläsare.
- `PersonalityProfileCard.tsx` används inte längre men ligger kvar.
