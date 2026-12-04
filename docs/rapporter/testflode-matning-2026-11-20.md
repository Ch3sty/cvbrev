# Testflödet: mätkontroll efter sessionsramen

Datum: 2026-11-20, avläst cirka 09:00. Etapp 7 i `docs/plan-testflode-2026-11-20.md` (avsnitt 8 och 9). Källor: PostHog projekt 148688 (`scripts/posthog-query.ts`), Supabase (`logic_test_v4_sessions`, `user_activities`). Ägarens konto (kohort 248676) och QA-konton (`jobbcoach-qa`, raderade QA-konton) är bortfiltrerade.

## När etapperna gick live

| Etapp | Commit | Live (push, svensk tid) |
|---|---|---|
| 1, ramen på figurserier | `fe390a12`, `3c4418a8` | 2026-11-20 03:12 |
| 2, ord och text, siffror och tabeller | `fe9d7e4b` | 04:25 |
| 3, figurer och mönster, deduktiv | `f445750f` | 05:23 |
| 4, talserier, spatial, ordförråd, I-provet, personlighet | `51ec6be7`, `716c8a9a`, `799a0d9a` | 05:33 till 06:01 |
| 6, Nivåkollen i alla åtta typer | `235f0033` | 06:50 |
| 5, städning och Testklar | `604cd61d` | 08:12 |
| 7, betalväggarna och mätningen | se byggnoterna | 2026-11-20 |

## Baslinjen (före ramen)

Slutförande, Supabase 22 aug till 20 nov (saas-leads förslag avsnitt 0): figurer och mönster grundnivå 91 %, Nivåkollen matris 70 %, ord och text grundnivå 63 %, Träna matris 83 %, siffror och tabeller grundnivå 33 % (11 av 27 utan ett svar), figurserier grundnivå 92 %, ord och text expertnivå 0 av 9, deduktiv, talserier, spatial och ordförråd grundnivå 100 %. 18 % av testkontona kom tillbaka en andra dag.

Betalväggarna, PostHog 30 dagar till 2026-11-20: 199 visningar, 20 klick, 10 % per visning; dator 12 %, mobil 7 %. Per plats senaste 60 dagarna (visningar / klick på köpknappen): `test_tak` 46 / 0, `dag2` 46 / 0, `testresultat` 35 / 0, `matning` 27 / 0 (köpknappen på Nivåkollens resultat mättes inte före ramen; ett köp med plats `matning` kom 2026-11-15), `riktat` 16 / 0, `testniva` 6 / 2, `ommatning` 3 / 0, `generalrepetition` 1 / 0. Köp med plats senaste 90 dagarna: `matning` 1, `testniva` 1, `test_tak` 1, `kvot` 1.

De bevarade händelserna, veckan före (13 till 19 nov, riktiga användare): `betalvagg_visad` 52 hos 16, `milstolpe_nadd` 46, `nivamatning_klar` 26 hos 23, `pass_klart` 17 hos 13, `nivamatning_startad` 17 hos 12, `paywall_shown` 14, `feature_blocked` 9, `vet_inte_tryckt` 8, `kalibreringsfraga_svarad` 7, `pass_startat` 6, `paywall_cta_clicked` 5, `generalrepetition_klar` 4. `test_completed` i `user_activities`: 3 till 15 per dag.

## Första dygnets siffror (03:12 till cirka 09:00)

- **Inga riktiga användare har startat en testsession sedan etapp 1.** Supabase: alla sessioner i `logic_test_v4_sessions` sedan 03:12 tillhör QA-konton. Fönstret är natt och tidig fredagsmorgon; samma fönster förra fredagen hade inte heller någon av händelserna i 8.1.
- PostHog: alla `test_*`-händelser (8.2) sedan 03:12 kommer från QA-konton (etapp 5:s premiumkonto och etapp 7:s gratiskonton), och alla serverhändelser (`nivamatning_klar`, `pass_klart`, `ommatning_klar`, `generalrepetition_klar`, `provpaket_klart`, `kalibreringsfraga_svarad`, `milstolpe_nadd`) från QA-konton som är raderade. Ingen gammal händelse har alltså tappat volym; det finns ingen riktig volym att jämföra ännu.
- Händelserna kommer fram med rätt egenskaper. Kontrollerat i riktig Chrome med `navigator.webdriver` avstängt (posthog-js skickar inget annars) och `capture`-anropen fångade, på dator och Pixel 7, mot ett lokalt produktionsbygge med och utan Black Week-klocka:
  - `test_start_viewed` med `test_kind`, `lage`, `niva`, `format`, `fortsatt_tillganglig`, `sparrad` på alla startskärmar (alla åtta typer i Träna, Nivåkollen, nivåtest, övningsprov, I-provet, personlighet).
  - `betalvagg_visad` en gång per vägg med `plats` och, från etapp 7, `test_kind` och `lage`; `paywall_shown` med `price_shown: true` och `kampanj`; `paywall_cta_clicked` med `plats`, `kampanj`, `test_kind` och `lage`.
  - `nivamatning_startad` med `test_kind` och `betalvagg_visad` plats `matning` på Nivåkollens resultat.
- `test_completed` skrivs fortfarande i `user_activities` (13 rader 20 nov, varav 3 från etapp 7:s QA), så adminens Tratt räknar som förut.
- Observation: QA-kontona ligger inte i kohort 248676, så deras händelser hamnar i PostHog. Dashboarden och frågorna ovan filtrerar på e-postens `jobbcoach-qa`; serverhändelser från raderade QA-konton saknar e-post och filtreras bara bort i Supabase-kontrollen. Vid avläsningen: räkna på Supabase för slutförande, som planen säger.

## Dashboarden

"Testflödet" i PostHog: https://eu.posthog.com/project/148688/dashboard/1134121 (beskrivning i `docs/rapporter/posthog-dashboard-testflodet.md`). Tratten startskärm, startad, slutförd per `lage` och per `test_kind`, tabellen per läge och typ, och betalväggarna per plats och enhet och per läge och typ.

## Avläsning

Enligt planen avsnitt 8.3, aldrig tidigare:

| Avläsning | Datum | Vad |
|---|---|---|
| 14 dagar efter sista etappen | **2026-12-04** | Slutförande per dörr mot baslinjen (Supabase, samma fråga), avbrutna utan svar, betalväggen klick per visning per plats och enhet (målet: minst 10 % totalt, mobil i nivå med dator; under 8 % på 100 visningar utreds), återkomst andra dagen |
| Fyra veckor efter | **2026-12-18** | Samma, med större volym |
| Vaktpunkt, dagligen första veckan | 21 till 27 nov | Matrisens slutförandegrad grundnivå, inte under 90 % (etapp 3) |

Black Week (23 till 29 nov) och Cyber Monday (30 nov) ligger i första fönstret och höjer sannolikt klicken per visning; jämför dag för dag och läs december för sig. Black Week-avläsningarna 1 och 20 dec påverkas inte.

## Mätning tillagd 2026-12-04

Utredningen av vägen till betalväggen (4 dec) visade att flera prisytor inte skickade någon händelse och att ett par mätte fel sak. Inget synligt ändrades; det här är bara mäthakar. Händelserna finns från deployen av grenen `feat/betalvagg-svep-2026-12` (tidigast 2026-12-04). Den exakta första dagen är den första förekomsten av `betalvagg_i_bild` i PostHog; räkna aldrig de nya serierna från ett tidigare datum.

**Köpradens visningar är oförändrade.** `betalvagg_visad` med plats `matning` på Nivåkollens resultat (`NivakollKop`) skjuts fortfarande när raden laddas, med samma egenskaper som förut. Avläsningen 18 december läser tryck per visning på den serien precis som baslinjen räknades.

Nytt:

| Händelse | Egenskaper | Var |
|---|---|---|
| `betalvagg_i_bild` (ny) | Samma som `betalvagg_visad`: `plats`, `dagar_kvar`, och där de finns `test_kind`, `lage`, `kalla`, `rum`, `konto_kalla`, `mitt_test` | När minst halva ytan (eller halva fönstret för en högre yta) är i bild, en gång per visning. Aldrig när ytan inte syns. Skjuts på alla ytor nedan och på köpraden (plats `matning`, `lage` nivakoll) |
| `betalvagg_visad` med `kalla: 'gratisrad'` | `plats: 'testniva'`, `dagar_kvar: null` | Gratisraden i Alla tester (sist på sidan, inte överst). Plats testniva, eftersom knappen leder till köpsteget med den platsen |
| `paywall_cta_clicked` med `kalla: 'gratisrad'` | `variant: 'testniva'`, `plats: 'testniva'`, `cta: 'primary'`, `kampanj`, `surface` sidans adress | Tryck på gratisradens knapp (mättes inte alls förut) |
| `betalvagg_visad` med `kalla: 'premiumkort'` | `plats: 'mall'`, `dagar_kvar: null` | Premiumkortet i CV-mallarna, bara kopian som syns (kortet står två gånger, en per skärmbredd) |
| `paywall_cta_clicked` får `kalla: 'premiumkort'` | Som förut (`variant: 'mall'`, `plats: 'mall'`, mallen) | Trycket mättes redan, men gick inte att skilja från mallväggens knapp |
| `betalvagg_visad` med `kalla: 'kopruta'` | `plats: 'analys'`, `dagar_kvar: null` | Köprutan i CV-analysens genomgång. `paywall_shown` (surface genomgang) fanns redan och står kvar |
| `paywall_cta_clicked` får `kalla: 'kopruta'`, och länken "Se vad som ingår" skjuter `cta: 'secondary'` | `plats: 'analys'`, `surface: 'genomgang'` | Köprutans två knappar |
| `betalvagg_visad` med ny plats `efter_pass` | `test_kind: 'matris'`, `lage: 'trana'`, `dagar_kvar: null` | Texten med pris efter gratispasset i matrisens Träna. Bara visning: texten har ingen knapp, så platsen har inga tryck och inga köp |
| Egenskapen `rum` på plats `kvot` | `brev`, `tester` eller `cv` på `betalvagg_visad` och `paywall_cta_clicked` | Platsen kvot betyder brevens veckokvot, testernas dagskvot och CV-byggarens förslag. Värdet `kvot` är kvar; rader före deployen saknar `rum` |

Ändrat i hur något räknas:

- **Jobbträffarnas vägg** monteras på tre ställen, två av dem dolda med CSS beroende på skärmbredd. `paywall_shown`, `betalvagg_visad` (plats `jobbtraffar`) och `feature_blocked` (`job_matches_all`) skjuts nu bara för kopian som syns. Förut räknades också de dolda kopiorna: på dator alltid (väggen under listan), på telefon när en dold träff var vald eller en annons öppen. Serien sjunker alltså från deployen utan att något hänt hos användarna.
- **Platserna testniva, mall och analys** får från deployen också rader från prisytorna ovan, märkta med `kalla`. Den gamla serien per plats är raderna utan `kalla` (`kalla: 'provrad'` finns sedan förut, men bara på plats provlage). Dashboardens "klick per visning per plats" blandar dem om den inte filtreras.

Mäts fortfarande inte (utanför uppdraget): köpraden i Ditt CV (tryck mäts, visning inte), Hems gratisrad (bara `kvot_slut_visad`, och trycket nu med `rum`) och de låsta brevkorten per kort (en visning per lista, som förut). Köpsteget (`/dashboard/valj-spar`) vet inte rummet för plats kvot, eftersom länken bara bär platsen.

## Säljkortet ersätter köpraden (från deployen av `feat/betalvagg-svep-2026-12`)

Säljkortet (`src/components/session/delat/Saljkort.tsx`, brief-nivakoll-saljkort-2026-12-04) ersätter tre prisytor i testrummet för den som inte har Premium: köpraden under Nivåkollens resultat (`NivakollKop`, borttagen), statusradens köpknapp på grundnivåtestets resultat (`StatusKop`, borttagen) och texten med pris efter gratispasset i matrisen. Kortet står direkt under nivån, före genomgången, också på telefon.

**Bytet sker i samma deploy som grenen `feat/betalvagg-svep-2026-12`.** Mätningen från avsnittet ovan (deployad 2026-12-04, baslinjen) är "före" för de här platserna, kortet är "efter". Den första dagen med kortet är den första förekomsten av `betalvagg_visad` med `kalla: 'saljkort'` i PostHog. Från den dagen skjuter köpraden och statusradens köpknapp inga händelser längre, så serierna för platserna `matning`, `testresultat` och `efter_pass` byter yta vid den dagen. Raderna utan `kalla` på de tre platserna är raden, raderna med `kalla: 'saljkort'` är kortet. Släpps kortet före avläsningen 18 december har raden färre dagar att räkna på än planerat (beslutet om släppet är saas-leads).

Samma platser och samma mekanik som raden, så att serierna går att läsa över bytet:

| Händelse | När | Egenskaper |
|---|---|---|
| `betalvagg_visad` | När kortet är ritat, en gång per visning (som köpraden: vid laddningen) | `plats` (`matning` på Nivåkollen, `testresultat` på grundnivåtestet, `efter_pass` efter gratispasset), `dagar_kvar`, `kalla: 'saljkort'`, `test_kind`, `lage` (`nivakoll`, `nivatest`, `trana`), `yta: 'kort'`, `kort_variant` (`gratispass`, `nasta`), `bredd` (`mobil` under 1024 px, annars `dator`), `kampanj` (nyckel eller null), `niva_heltal`, `trappsteg` (1 Grund, 2 Provets nivå, 3 Expert; 1 på grundnivåtestet) |
| `betalvagg_i_bild` | När minst halva kortet (eller halva fönstret) är i bild, en gång per visning | Samma som ovan |
| `betalvagg_visad` och `betalvagg_i_bild` med `yta: 'fot'` | Första gången telefonens fot med samma erbjudande glider upp (läget `nasta`, när kortets köpknapp har rullat ur bild) | Samma som ovan, `yta: 'fot'`. Räkna visningar per konto med `yta: 'kort'`; fotens rader är en andra yta, inte en andra visning |
| `paywall_cta_clicked` | Tryck på kortets eller fotens köpknapp | `variant: 'testniva'`, `cta` (`primary`, eller `secondary` i läget `gratispass` där Träna är kopparknappen), `plan`, `plats`, `kampanj`, `test_kind`, `lage`, `kalla: 'saljkort'`, `yta`, `kort_variant`, `trappsteg`, `bredd` |
| `saljkort_trana` (ny) | Tryck på Träna under matrisens Nivåkoll när kortet står i läget `gratispass` | `test_kind`, `bredd`. Visar om kortet tränger undan gratispasset |
| `kop_utan_samtycke` (ny) | Tryck på "Till betalning" i köpsteget utan ikryssat samtycke | `plan`, `plats` (köpstegets `?plats=`), `gang` (1, 2, 3 ... i samma visning), `kampanj` |
| `consent_checked` | Rutan kryssas | Som förut; efter ett besked om rutan också `efter_besked: true` och `ms_efter_besked` |

Platsen `efter_pass` hade förut bara visningar (texten saknade knapp). Kortet har en köpknapp, så platsen får tryck och köp (`betalvagg:efter_pass` som source) från bytet. Briefen föreslog en ny plats `trana_klar`; den behövs inte, eftersom mätningens plats för samma yta redan heter `efter_pass`.

Kortets läge `gratispass` avgörs av `Traningsstatus.grundpassIdag`, som räknas med samma beslut som passets spärr (`tillgangFor` i `motor.server.ts`). En visning i läget `gratispass` betyder alltså att passet gick att starta när kortet ritades.
