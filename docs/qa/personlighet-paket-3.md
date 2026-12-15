# P3, resultatet efter 50 och 120: not

Gren feat/personlighet-resultat, 2026-12-15, Opus 5.5.

## Byggt

- `src/components/personlighet/resultat/`: `ResultatVy` (serverkomponent, ersätter `ResultsView` för båda testtyperna och alla versioner), `Topp` (vägg, rubrik, jämförelseraden, färgkortet till höger på desktop, mittemellanraden, de tre med staplarna ur A4), `DragLista` och `DragOppnat` (mätaren från P2, nära gräns-raden, utfällning med `<details>`: scenen, ljus och skugga, den andra sidan), `Rekryterare` (C2), `Fragor` och `FragorSuddade` (C3, C3b), `SaSvaradeDu`, `Yrken` och `YrkenSuddade` (C4, C4b), `OmTestet` (C5), `FargAvsnitt` (E1 till E4, planet, två färger, mittemellan, alla fyra), `Premiumkort` (C6, C7), `Skiljer` (D1), `Delar` (D1, D2), `Arbetsstil` (D3), `Dela` (dold tills P6), `ResultatSaknas`, `Bilder` och `Diagram` (ritade av ur skissens symboler och skript), `Matning`, `resultat-copy.ts`, `vy.ts` (`byggResultatVy`, ren funktion: allt vyn får).
- `src/lib/personlighet/resultat-sida.server.ts`: `lasResultatSida` (sessionen via `lasOchFrys` och behörigheten parallellt, gamla v1 fryses vid första visningen) och `arbetsstilFor` (ur `deriveCandidateOwnReport`, utan övningar och råpoäng).
- `src/lib/personlighet/jamforelse.ts`: jämförelsetexten väljs ur normversionen. `prior-2026-12a`: bara svenska svar (skissens text ordagrant). `prior-2026-12b`: dessutom egna användares svar för Utåtriktning och Vänlighet. Månadsnorm (skrivs bara med egna svar): egna användares svar. Snabbtestets ruta om bandet (P2) använder samma val; provnormen är priorn, så den säger nu bara svenska svar. `ProvSvar` fick fältet `jamforelse`.
- Resultatsidorna för grund och avancerad renderar `ResultatVy` ur servern; tvillingarna under `src/app/app/` omexporterar som förut. `ResultsView`, `BigFiveChart`, `DimensionCard`, `InterviewTipsCard`, `KravprofilerCard`, `FacetsBreakdown` och `lasPersonlighetResultat` borttagna (ingen annan använde dem).
- `/dashboard/arbetsstil`: intervjuträningen (`InterviewPractice`) visas inte längre; komponenten ligger kvar. Låsta förhandsvisningens ruta "Intervjuträning" heter "Du behöver för att prestera" (en sektion som finns på sidan).
- Mätningen: `personality_result_viewed` (antal, version, farg_typ, nara_grans), `paywall_shown` och `betalvagg_visad` när C3b, C4b och kortet kommer i bild (bara med pris), `paywall_cta_clicked` på knapparna. Nya `BetalvaggPlats`-värden för alla fem ytorna i 6.7 (två används i P4), variant `personlighet`, tacksidans klassning `tester`.
- CSS: `.pers-res`-blocket sist i `globals.css`, skissens mått, mörkt läge med rummens mönster.
- Sara i skissen: Vänlighet 1,3 bytt mot 1,6 (åtta ställen), så att hon inte ligger nära gränsen 1,25.

tsc grönt. Berörda vitest gröna: resultatvyn (23), Premiumkortet (5), arbetsstilen på servern (2), personlighet och personalityTest, publikt och artiklarna (provets kontrakt), startskärmen, onboarding, analytics, paywall, arbetsstil, bli upptäckt.

## Avvikelser och beslut, med skäl

1. **Låst innehåll** lämnar aldrig servern för den som saknar Premium: tre hela frågor utan exemplet, två som fyra ord och antal ord, de sex yrkesområdena utan skälrad, tre namn utan "Brukar kräva" och utfall. Delar, det som skiljer dig och arbetsstilen finns inte i vyns data. Testat på vyns JSON och på HTML.
2. **120 utan Premium i dag** (Premium har gått ut): visas på gratisnivån med Premiumkortet och pris. Premium efter 50 får kortet utan pris och utan mätning, knappen till Fördjupat.
3. **Bildparen för ljus och skugga:** skissen har ritat dem bara för Vänlighet (gruppen, samtalet som väntar) och för grön (flygplanet, flaggan). Övriga fyra personlighetsdrag och tre färger visar halvorna utan bild tills paren är ritade; scenen i "I jobbet" är skissens mötesscen för alla. Ingenting är nyritat. Fråga till art-director.
4. **Etiketterna i skillnadsbilden** är dragets höga polord och delens namn ur innehållet (Strukturerad, Ordning). Skissen har handskrivna etiketter för Sara ("Håller det du lovar", "Behov av ordning"); de står kvar ordagrant i Premiumkortets exempel.
5. **Ordningen i Dina fem personlighetsdrag:** de som sticker ut först, sedan resten i fast ordning (skissen C1 har Öppenhet före Stabilitet). Löfte 4 och raden om de som ligger som de flesta följer samma ordning.
6. **C3b:s antal:** efter 50 finns inga delar, så rubriken säger "Din profil väcker fler frågor än de här tre" och texten "alla, tio till tretton" (innehall-fragebank avsnitt 1). Löfte 1 säger "Tio till tretton frågor" och "Två av dina frågor". Skissens "+10" ritas inte.
7. **Så svarade du:** texterna för hållmed- och ytterlägena utöver skissens två är skrivna i copyfilen (innehållsfilen för svarsstilen finns inte). Länken "Se påståendena som var ställda åt andra hållet" är inte byggd: den har ingen vy att leda till.
8. **Energin i arbetsstilen:** `energyBudget` delar inte upp i ger och tar, så varje rad får batteriet utan rubriken "Ger energi." eller "Kostar energi.". Spektrana är ordning och samarbete (c2, e2), som i skissen.
9. **Avgjort efter 120:** raden "Förra gången låg du nära en gräns här. Med 120 påståenden blev det: …" under personlighetsdraget. Egen formulering.
10. **Om testet:** version a är skissens text ordagrant. Version b och månadsnormens text är mina, i samma ton.
11. **Dela** ritas inte förrän P6 sätter `DELNING_FINNS`; färgkortets delningsknapp likaså. PDF-knappen efter 120 kommer med P5:s rutt.
12. **Exempelrapporten** länkas till publika sidans ankare (samma som snabbtestet) tills P5:s visning finns; `report_example_opened` läggs i P5.

## Att veta för nästa paket

- P4: `personlighet_dashboard` och `personlighet_start` finns i `BetalvaggPlats`. `LofteIllustration` i `resultat/Bilder.tsx` har de fem bilderna för H4b och H3/H5. Rekryterarraden för H3 finns som `COPY.rekryterare.rad`.
- P5: `byggResultatVy` och `resultat/__tests__/personer.ts` (Sara med Vänlighet 1,6, Amir, Elin) kan återanvändas för rapporten och exempelrapporten. `EXEMPEL_RAPPORT_HREF` i `resultat-copy.ts` byts mot visningen. PDF-knappen läggs i `ResultatVy` för `behorighet === 'premium'`. Publika sidans text om jämförelsen tar `jamforelse.ts`.
- P6: `Dela.tsx` och färgkortets `hoger`-plats väntar på dialogen.
- Klicktestet (7.3) har inte sett vyn i en webbläsare: utfällningarna, desktopens två spalter (`:has` döljer telefonens färgkort), Premiumkortets breda läge och mörkt läge.
