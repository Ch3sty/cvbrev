# P2, snabbtestet och vägen in: not

Gren feat/personlighet-resultat, 2026-12-15, Opus 5.5.

## Byggt

- `src/lib/personlighet/prov-svar.ts`: snabbtestets publika svar ur `raknaProv` mot provnormen (`hamtaNorm(admin, 'prov')`): rubriken med "troligen", fem personlighetsdrag i |z|-ordning med tre lägen, z avrundat till en decimal, polord, chip för de som sticker ut, rekryterarraden, bandet (1,05 och 0,74), `fargDold: true`, frågan som fyra ord och antalet ord, tre yrkesområdesnamn. Ingen färg, inget djur, ingen hel fråga, inga utfall.
- `POST /api/public/personlighetsprov`: svarar med `provSvar`; `lockedCounts`, `mening` och `faktorer` borta. Kvot och idempotens som förut. Inloggad får `href` till startskärmen.
- `Personlighetsprov.tsx` och copyfilen: B0 (bilden med kort, klocka och fyra djur bakom frågetecken, ingångsraden) före påstående 1, B1 (vägg med rubriken, suddat färgkort, de fem med mätare, poler och rekryterarrad, rutan om bandet), B2 (stapeln 20 av 50, stort suddat färgkort, frågan som fyra ord och grå linjer, tre namn med grå bedömning, spannbilden, kontoknappen, raden om 20 svar, länken till exempelrapporten, Gör om provet). Samma komponent i artiklarna och på publika sidan.
- `src/components/personlighet/`: `Djur.tsx` (de fyra djuren ritade av ur skissens symboler med ett skript, inte nyritade), `Fargkort.tsx`, `FargkortSuddat.tsx`, `Matare.tsx` (skissens mätare som ren svg, serverrenderbar), `Spannbild.tsx`. P3 återanvänder dem.
- Claim och den gamla tolkningssidan leder till `/dashboard/tester/personlighet-grund?fran=<token>` (`fortsattHref` i `lankar.ts`). Proxyns 404 för okänd token står kvar; sidan gör anspråket och redirectar.
- Startskärmen (`PersonalityHubPage`): läget `fran_snabbtest` ger färgkortet "troligen" över kortet (ny prop `fore` i `Startskarm`, bara inline), H4:s regler, 20 av 50, "Fortsätt på påstående 21" som skapar sessionen med `franSnabbtest`, och bandet efter 20 och 50 under kortet. Med `?fran=` som matchar provet: B3:s rubrik, kortets rubrik och raden om smalare band. `snabbtest_gammal` ger den grå rutan och start på 1. `sparade.server.ts` räknar provets färg och toppens z på servern, bara i läget fran_snabbtest (kontot finns).
- Grundtestets regler på startskärmen i alla lägen: provets instruktion och "När du svarat klart ser du" (H4). Fördjupat orört (P4).
- Händelser: `personality_result_viewed` (antal 20, version prov, utan farg_typ) och `personality_start_viewed` (lage, test). `sample_*`, `signup_gate_shown`, `signup_started`, `draft_claimed` som förut.
- Registreringens panel för personlighet: "Ditt snabbtest", "Skapa konto och se din färg och ditt djur". Statusraden om sju dagar orörd.
- CSS: `pers-`-klasser och färgtoken sist i `globals.css`, mörkt läge med rummens mönster.
- Tester: `prov-server-kontrakt` (nycklarna, inga låsta fält, ingen färg eller djurtext, högst fyra ord, tre namn, claim till startskärmen), `personlighetsprov-kontrakt` (B0 före påstående 1, kontoknappens text, inloggad till startskärmen), `personlighetsprov-resultat` (vakten för INTERVJU, vagerTungt, hela frågor, färg, djur och utfall står kvar mot nya vyn), ny `personlighet-start.test.tsx` (B3, H4, grå rutan, sessionens kropp). `startlage.test.ts` från P1 täcker 89 och 91 dagar.

tsc grönt. Berörda vitest gröna: publikt (3 filer), personlighet (13), registrering, valkommen (hämtkedjan), session/betalväggar, nya startskärmstestet.

## Avvikelser och beslut, med skäl

1. **Snabbtestets tre yrkesnamn** följer innehållet (samordnaren): `suddadeYrkesnamn`, de tre översta i Premiumsorteringen som inte är bland de sex. Skissens B2 visar namnen bland de sex; de används inte.
2. **Rekryterarraden** är innehållets `troligen.rad` ("Kan läsas som … Var beredd på en fråga om …"), inte `LASNING`. Innehållet säger att raden ersätter LASNING, som säger "kommer att fråga". LASNING står kvar för publika sidans exempel.
3. **Jämförelsen** (samordnaren): rutan om bandet säger nu "Vi jämför med hur jobbsökare brukar svara: svenska svar på ett liknande test och våra egna användares svar." Obs: provnormen är fortfarande priorn (prior-2026-12a, n_egen 0) tills den första månadsnormen räknats ur grund-v2-sessionernas 20 provpåståenden; delen om egna användare blir sann från den första månadsnormen. **Samma rättelse ska göras i Om testet (C5, P3) och i publika sidans text om jämförelsen (P5)**, där P1:s prior-2026-12b gör att grund-v2 redan lutar på egna svar för Utåtriktning och Vänlighet.
4. **Sara, Vänlighet 1,4:** finns inte i P2:s kod (exempelprofilen byggs i P5). Men 1,4 ligger 0,15 från gränsen 1,25 och räknas fortfarande som nära en gräns (< 0,25, spec 3.4). För att Sara inte ska vara nära där krävs minst 1,5. P5 bör välja 1,5 eller 1,6, eller så ska samordnaren bekräfta 1,4 med raden om nära gräns för Vänlighet.
5. **Den suddade siluetten** är alla fyra djuren, samma för alla. Skissen B1 visar Saras eget djur suddat; spec 3.6 punkt 4 säger generisk bild, och då vet varken bilden eller datan något.
6. **Mätarnas z skickas** (spec P2), avrundade till en decimal. Färgen går i princip att uppskatta ur två mätare, som skissen ritar dem; datan innehåller ingen färg, inget djur och ingen typ.
7. **B3 och H4 är samma startskärm.** B3:s lista "När du svarat på de 30 ser du också" ersätts av H4:s tredje regel med samma löften; B3:s rubrik, kortrubrik och raden om bandet visas bara när `?fran=` matchar provet.
8. **Artiklarnas panelhuvud:** eyebrow "Personlighetstest Snabbtest", ingressen ("ungefär två minuter", "fem faktorerna") borta och ersatt av B0-raden i panelen. Allt inom provets komponent; inget annat i artiklarna eller på publika sidan är ändrat. Publika sidans egen ingress ("Inget konto, ungefär två minuter.") är P5:s.
9. **Fotnoten** "Svaren sparas i sju dagar så att du kan hämta hela tolkningen." står kvar ordagrant: det är en text om datalagring. "Hela tolkningen" stämmer inte längre ordagrant; frågan går till ägaren.
10. **Exempelrapporten:** länken går till `/verktyg/personlighetstest#resultatet` tills P5:s visning finns; `report_example_opened` läggs i P5.
11. **Kvar efter claim, utanför P2:** Inför intervjun (`IntervjuHubb`) visar fortfarande provets gamla band och länken "Hela tolkningen", som nu leder till startskärmen. `PROFILSIDA` i `infor-intervjun-copy.ts` och `Segmentrad.tsx` används inte längre. Grundtestets "Så läser du din profil" (levelBlurb med Big Five) står kvar i lägena ny och klar; P4 rör startskärmarna.

## Att veta för nästa paket

- P3: `Fargkort`, `Matare` (prop `prov` ger två gränser), `Spannbild`, `Djur` finns. `--pers-*`-token och `pers-`-klasserna i `globals.css`. `personality_result_viewed` finns i events med `farg_typ` och `nara_grans` för antal 50 och 120.
- P4: `personality_start_viewed` skjuts redan av `PersonalityHubPage` för båda testen; H4b:s låsta läge ger `lage: 'last'`.
- Klicktestet (7.3) ska se B0, B1, B2 och B3 på riktigt: mätarnas höjd, väggkortet i artiklarna och det fasta arket på verktygssidan har inte setts i en webbläsare.
