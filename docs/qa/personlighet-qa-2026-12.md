# QA: det nya personlighetsresultatet

Gren `feat/personlighet-resultat`, 2026-12-15, Opus 5.5. Plan: `docs/plan-personlighet-resultat-2026-12.md` avsnitt 7. En gång, på allt ändrat. Ingen push.

## Kort

Grenen är redo att pushas. Nio fel hittades och rättades i tio commits (listan nedan). tsc, hela vitest (480 filer, 6 011 test gröna) och bygget går igenom. Klicktestet gick hela vägen på Pixel 7 och 1440 × 900, köpet i Stripes testläge låste upp Fördjupat, PDF:en har 17 sidor och ser rätt ut sida för sida. Perf inom budget, SEO-diff Fel 0. Allt QA-data är raderat per id och token.

## Miljö

- Arbetskopian, `.next` i kopian, `next start -p 3461`, en server och en webbläsare åt gången (puppeteer med systemets Chrome, headless). Förladdningen (`Next-Router-Prefetch`) avbröts i varje sida.
- `.env.local` i kopian var rotens med testlägets Stripe-nycklar och priser ur `.env.test.local`, `NEXT_PUBLIC_SITE_URL=http://localhost:3461`, PostHog till en död adress och en ogiltig Resend-nyckel. Båda filerna togs bort efteråt.
- `npm run build` (Turbopack) faller lokalt på junctionen till rotens `node_modules` ("Symlink node_modules is invalid"), som i tidigare omgångar. Bygget kördes med `next build --webpack` och `NODE_OPTIONS=--max-old-space-size=7168` (typkontrollen tog slut på 4 GB minne). Vercel bygger med Turbopack utan junction.
- Gatewayens logg (edge_logs) under passen: högst 1 046 anrop per fem minuter (under perf), annars 200 till 450. Inga svar över 5 s, inga 504.
- Sidladdningar: Pixel 7-passet 39 (fyra av dem omkörningar av köpskriptet mot Stripes kassa), desktop- och apppasset 26.

## Testkonton och data (alla raderade)

| Vad | Id eller token | Varför |
|---|---|---|
| Konto 1, `qa-personlighet-ny-1797358087711@jobbcoach-qa.test` | `7822e6fb-17b8-45ff-a7af-3ffcf283409b` | Hela vägen: snabbtest, konto, 50, köp, 120, delning, PDF |
| Konto 2, `qa-personlighet-app-1797360552568@jobbcoach-qa.test` | `b4a266ff-23f3-4c08-8b77-b2a1ee10e706` | H1 och snabbtestet i appen kräver ett konto utan hämtat prov och utan påbörjat test, det läget har konto 1 aldrig |
| Konto 3, `qa-personlighet-app2-1797360940920@jobbcoach-qa.test` | `073289b5-f834-43ff-9903-948d64f643ce` | Omtest av delresultatet efter 20 (konto 2 fastnade i laddningen, se fel 8); konto 2:s session fick jag inte radera mitt i testet |
| Sessioner | grund `2ef5673f-14f9-4a86-9159-e6b563f888fe`, fördjupat `20e0c398-705e-473c-a44b-3f026b21df74`, konto 2 `3388bcac-…`, konto 3 `6bd3c56e-…` | |
| Delningar | `aTeKywC3J9-AzxsuPPui4w`, `H4H9rr_Edupe8h95MBpscw` | Pixel 7 och desktop, båda borttagna i dialogen |
| Prov-token | `91b5bcbf-…`, `8f73617d-…`, `32772bfb-…`, `88c399a3-…`, `3d2260a8-…`, `e629a8b2-…` | Sex snabbtest: två på Pixel 7, ett desktop, tre för att hitta och kontrollera fel 9 |
| Stripe testläge | kund `cus_VodXZhSwM7ZCEQ`, prenumeration `sub_1Un0PHPWMWdjmTDji4i1CVSF` | Köpet från Premiumkortet |

Städningen, räknat före med samma villkor och sedan raderat exakt de raderna: `personality_shares` 2, `personality_test_sessions` 4, `user_personality_profile` 1, `user_activities` 86, `email_schedule` 3, `email_confirmations` 1, `anon_personality_samples` 6 (per token). Kontona med `auth.admin.deleteUser` per id, profilerna efteråt: 0. Prenumerationen avslutad i testläget (status canceled). Den egna IP-raden (`anon_personality`, `::1`-hashen, dygnet 2026-12-15) nollställd med update, fyra gånger under passet och en gång sist.

## Bygge och tester

| Kontroll | Utfall |
|---|---|
| `npx tsc --noEmit` | grönt, före och efter rättningarna |
| `npx vitest run`, hela | först 1 rött (`paketnamn.test.ts`, fel 1), efter rättningarna 480 filer och 6 011 test gröna |
| `next build --webpack` | grönt, tre gånger (start, efter rättningsomgång 1 och 2) |

## Klicktestet

Pixel 7 (412 × 915) och 1440 × 900, konsolfel 0 och inga 4xx/5xx utom de avsedda (410 för G7, 500 på `send-confirmation` som beror på den ogiltiga Resend-nyckeln).

| Steg | Utfall |
|---|---|
| B0 på `/verktyg/personlighetstest` | Ingången står före påstående 1, båda bredderna. |
| B1, B2 | Fem drag med troligen, mätare, poler och rekryterarrad, färgen suddad, frågan som fyra ord, tre suddade yrkesnamn, kontoknappen i bild. Svaret från `/api/public/personlighetsprov` har nycklarna token, rubrik, drag, band, fargDold, fraga, yrken, jamforelse, expiresAt; ingen färg, inget djur, inga utfall. Väggens rubriker var grå på publika sidan (fel 9), rättat och kontrollerat (färgen rgb 245, 246, 252). |
| Skapa konto | Landar på startskärmen med `?fran=`: "Här är din färg och ditt djur", Röd, Pådrivaren, lejonet, 20 av 50, Fortsätt på påstående 21 inom viewport. |
| 21 till 50 | Påstående 21 först, avbrott efter 30 och återupptagning på 31, Lämna in med bekräftelse, resultatet. |
| Resultatet efter 50 | Alla avsnitt (topp, färg, de fem, färgavsnittet, rekryteraren, tre frågor och suddade, Så svarade du, sex yrkesområden och tre suddade, Om testet, Premiumkortet med pris, dela). Färgen blev blå med 50 svar ("Med alla 50 svar blev det blå."). HTML:en har bara de tre frågorna och fyra ord av de två suddade, sex "Brukar kräva", inga skälrader för de suddade, ingen arbetsstil. Hård omladdning fungerar. Mörkt läge granskat på 120. |
| Delning | G1 med båda flikarna, förhandsbilderna, Kopiera länk ger 201 och G1b. Sidan utloggad: G4 med orden. `curl`: 200 aktiv, 404 okänd, 410 borttagen, alla `X-Robots-Tag: noindex` och `Cache-Control: private, no-store, max-age=0`, ingen `Set-Cookie` på GET, `<meta name="robots" content="noindex, follow">`, og:image 1200 × 630. Ta bort, G6, tillbaka till G1. G7 ritad. Bilden `/api/og/...` för borttagen: 404. Urklippet gick inte att läsa i headless Chrome (fokus), så själva kopieringen är inte kontrollerad. |
| Dashboardkortet | H1 (konto 2): trappan, "Börja med snabbtestet" till `/dashboard/tester/personlighet-grund?snabbtest=1`. Klar (konto 1) på Pixel 7 och 1440: Om dig, rekryteraren, krocken, Fördjupat-raden (fel 2). Efter 120: trappan klar, ingen Fördjupat-rad. Läget pågående och H2 är bara sedda i text (H2 på startskärmen B3), skärmdumpen av pågående togs av misstag på Hem. |
| Snabbtestet i appen | Webben: startskärmen "Personlighetstest Snabbtest · steg 1 av 3", 20 svar, delresultatet (rubrik, det som sticker ut, Blå, Iakttagaren), Fortsätt på 21 till påstående 21. Appens ram (app-UA): `/app/tester/alla` visar personligheten som en rad i listan, startskärmen ritas i ramen. |
| Köp | Premiumkortets knapp till köpsteget med `plats=personlighet_resultat_kort`, `source: betalvagg:personlighet_resultat_kort` i kassan, 4242-kortet, webhooken postade alla händelser med 200, profilen premium/active/allt. Tacksidan pratade om provets nivå och "Fortsätt träna" (fel 3). |
| Fördjupat | Startskärmen, 110 svar med fetch mot svarsrutten från sidan (inga fel, answeredCount 110), sidan börjar på 111, tio i webbläsaren, Lämna in. |
| Resultatet efter 120 | Det som skiljer dig, delarna, arbetsstilen (fel 5), färg mittemellan, alla frågor med varför, 21 yrkesområden med underlag, rutan om svarsstilen (svaren gick fort, skriptat; fel 6 i länken), PDF-knappen, dela. |
| PDF | 200 på 3,4 till 3,9 s lokalt, `Personlighetsrapport-2026-12-15.pdf`, `private, no-store`, noindex; 401 utan inloggning. 17 sidor ritade med pdf.js och granskade en och en: omslag, innehåll, sammanfattning, drag, skiljer, delar, färg, rekryteringstest, arbetsstil, frågor (3), yrkesområden (4), om testet. Inget utanför sidan, svenska tecken rätt, typsnitten laddade. |
| Exempelrapporten utloggad | Pixel 7: arket, pilar, prickar, svep (4 till 5), "Exempel. Sara är påhittad." på varje sida. 1440: dialogen med uppslag, piltangenter (1 till 7 och 8). Escape till `/verktyg/personlighetstest#exempelrapport`. noindex i metadata och huvud. |

## Fel som hittades och rättades

| # | Fel | Rättning | Commit |
|---|---|---|---|
| 1 | `paketnamn.test.ts` föll: identifieraren `premium` i kortet och yrkesområdena såg ut som gement "premium" i användartext. | Bytt till `harPremium`. | 1308ab23 |
| 2 | Rubriken "Med Personlighetstest Fördjupat ser du också" i kortets Fördjupat-rad var nästan svart på mörk vägg. | `color: var(--vagg-ink)`. | 3e75ff40 |
| 3 | Tacksidan efter köp ur personligheten sa "Provet ligger på avancerad nivå" och huvudknappen "Fortsätt träna" ledde tillbaka till resultatet efter 50. | Köp med `kalla=personlighet_*` räknas som personlighet (ingen provrad); när sidan köpet kom från är en personlighetssida går huvudknappen till "Gör det fördjupade testet". Test tillagt. Sett i webbläsaren. | 3ce51b73 |
| 4 | Startskärmarnas "Så läser du din profil" sa "fem dimensioner" och "facetter" (ägarens ord är personlighetsdrag och delar). | Ny text i `testConfig.ts` och `PersonalityHubPage.tsx`. | 7ae9fad2 |
| 5 | Arbetsstilen sa "Strukturerad analytiker, tänker nytt" för någon som är något mer flexibel och praktisk: arketypen väljs ur de två högsta råpoängen, utan norm. | När något av arketypens två drag ligger under de flesta i det frysta resultatet står en neutral rubrik, "Så tar du dig an jobbet". `workStyle.ts` och rekryterarvyn orörda. Gäller resultatet och PDF:en. Test tillagt. Sett i båda. | 31504b56 |
| 6 | Länken "Gör testet igen" i rutan om svarsstilen bröt raden mitt i meningen (44 px inline-flex). | Inline i rutan. | 1bd4d30c |
| 7 | Delningsdialogen hade ingen synlig Stäng på dator (bara dimman och Escape). | Stängknapp från 640 px, med copyns befintliga `stang`. Inte sedd på skärmdump efter bygget. | c91b801b |
| 8 | Delresultatet efter 20 stod kvar i "Vi räknar fram ditt snabbtest" med Fortsätt låst, en gång av två. Rutten svarade på 0,3 s när jag frågade den direkt, och omtestet med konto 3 gick på 0,1 s, så orsaken är inte hittad. | Anropet ger upp efter tio sekunder, felraden visas och Fortsätt på 21 öppnas. Typkontrollerat och testat, inte klicktestat (efter sista bygget). | 903e91b1 |
| 9 | Snabbtestets väggar på `/verktyg/personlighetstest`: "Troligen …", "Svara på 30 till …" var grå på mörkblått. Publika sidans regel `:is(.p3-kort, .p3-lyft, …) :is(p, …) { color: var(--ink-2) }` vann över provets egna klasser. | Regeln gäller inte inne i `.pp-ram.pers` (`:where`, så specificiteten för övriga sidor är oförändrad). Kontrollerat i webbläsaren. | a8c53d7e |

`scripts/perf-inloggat.ts` fick rutterna för Fördjupats startskärm och resultaten efter 50 och 120 (i commit 903e91b1).

## Prestanda

`perf-inloggat`, Pixel 7, 3x CPU, LTE, median av tre, med samtycke:

| Sida | Budget | LCP | CLS |
|---|---|---|---|
| Startskärmen personlighet-grund | 1 500 | 820 | 0 |
| Startskärmen Fördjupat | 1 500 | 712 | 0 |
| Resultatet efter 50 | 1 500 | 1 492 | 0 |
| Resultatet efter 120 | 1 500 | 1 048 | 0 |
| Testsidan (`tester/alla`) | 1 500 | 1 052 | 0 |
| Påståendet (session) | 2 000 | 1 116 | 0 |

Resultatet efter 50 ligger 8 ms under budget. Värt att följa i produktion.

`perf-publikt` lokalt (tre körningar): `/verktyg/personlighetstest` 716 ms, `/personlighet/exempelrapport` 616 ms (1 442 kB, bilderna), `map-test-personlighetstest` 964 ms, CLS 0. Live i dag (en körning): 1 064 och 780 ms. Ingen försämring.

## SEO-diff

`scripts/seo-diff-artiklar.ts` mot baslinjen från P5 (`docs/qa/seo-diff/personlighet-2026-12-fore-live.json`), efter-avtrycket `docs/qa/seo-diff/personlighet-2026-12-efter.json`: **Fel 0** på `/verktyg/personlighetstest`, `map-test-personlighetstest` och `personlighetstest-jobb-guide`. Title, description, H1 och kanonisk adress oförändrade, inga förlorade rubriker eller länkar. Tillåtna skillnader: två nya h2 (exempelresultatet, exempelrapporten), två nya FAQ-frågor, FAQPage-svaret, en ny intern länk, ord i main 2 074 till 2 454.

## Jämfört med skissen

Sedda mot skissens avsnitt C, D och G: resultatets ordning, mätarna, skillnadsbilden (personlighetsdragets höga polord som etikett, också när personen ligger åt andra hållet, som skissens "Utåtriktad"), delarna i tre lägen, arbetsstilens spektra och energi, dialogen och bilderna stämmer. Skissen har bara mobil för D och G; dialogen på dator och resultatets två bredder på dator (smalare spalt för det som skiljer dig och arbetsstilen) är inte ritade där.

## Det som inte gick att testa, och varför

- **Kopiera länk till urklipp och Spara bild** (blob-nedladdning): headless Chrome läser inte urklippet utan fokus. Länken skapades (201) och visades.
- **Premiumkortet C7 med pris på dator**: kontot hade redan köpt när desktoppasset kördes. Med pris sett på Pixel 7.
- **PDF i Vercels lambda** (mål under 20 s): bara lokalt, 3,4 till 3,9 s.
- **LinkedIn Post Inspector**: kräver en länk i produktion.
- **Ett konto med flera gamla v1-resultat**: inget sådant QA-konto skapades; frysningen av v1 är täckt av vitest.
- **Simulerat nätverksfel på ett svar**: inte kört i det här passet.
- **Fel 7 och 8 efter rättningen** i webbläsaren: rättade efter sista bygget.

## Iakttagelser, inte ändrade

- Med en profil där inget yrkesområde är en styrka säger kortets rad "Här är din profil en styrka" följd av krocken, och "Jobb där din profil är en styrka" listar bara orange rader, ofta med samma fråga ("hur du håller ordning och håller tider") på alla. Logiken följer specen 3.10.
- Stripes testläge visar produktnamnet "Hela paketet" i kassan (testprodukten är inte omdöpt; live är det inte grenens sak).
- Rapportens yrkesområde "Yrken med social inriktning" har underlaget "… ingen metaanalys för socialt arbete hittad", som läses som en arbetsanteckning.
- På publika sidan får exempelresultatets eyebrow (`.pers-kort-ey` utanför provet) fortfarande p3-regelns grå. Syns knappt, lämnat.
- Integritetspolicyns datum är redan 2026-12-15 (dagens datum). Byts om deployen blir en annan dag.
