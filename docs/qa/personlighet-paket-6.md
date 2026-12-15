# P6, delningen och snabbtestet i appens ram: not

Gren feat/personlighet-resultat, 2026-12-15, Opus 5.5.

## Byggt: delningen (skissen G1 till G7, ägarens förenkling)

- **Ren logik** `src/lib/personlighet/delning.ts`: token (16 slumpbyte som base64url, 22 tecken, inget konto-id), `ordVal` (ett polord per personlighetsdrag som inte ligger som de flesta, åt personens håll, ur innehållets `delningsord`; de som sticker ut först och förvalda, Stabilitet aldrig förvald men valbar), `kontrolleraVal` (två eller tre, olika, personens egna, rätt håll; färgen tas alltid ur resultatet), `delatInnehall` (det mottagaren ser: ordet och "Vad orden betyder", eller färg, typnamn, djur och färgens korta text). I databasen bara nycklar (`agreeableness:mer`, `gron`, `mitt`).
- **Databasen** `delning.server.ts` (enda läsaren och skrivaren av `personality_shares`, med admin-klienten efter inloggningskontroll, villkorat på user_id): aktiv länk, skapa (en aktiv per konto, 23505 ger den befintliga), ta bort (nollar `words` och `color`, sätter `revoked_at`, token står kvar), läs för token. `delning-rad.ts` är proxyns lilla statusläsning (bara `revoked_at`).
- **Rutter**: `GET/POST/DELETE /api/personlighet/delning`; `GET /api/personlighet/delning/bild` ("Spara bild", 1080 × 1350 för det som är valt, inget sparas, valet kontrolleras som vid länken, privat); `GET /api/og/personlighet/[token]?format=link|4x5|9x16` (404 för borttagen eller okänd, `public, max-age=300, s-maxage=300`, noindex). Proxyn hoppar redan över `/api/og`.
- **Bilderna** `components/personlighet/delning/DelningsBild.tsx` (satori, skissens cqw i pixlar, Schibsted Grotesk 500 och 800): ordmotivet på indigo med skissens kulle, färgmotivet på färgens ljusa ton med djuret ur `Djur.tsx` (som bild via `svgStrang.ts`, eftersom satori inte löser upp komponenter i en svg). Stories 1080 × 1920 finns i rutten men inte i dialogen (spec 1: granskas på riktig bild först). Granska: `npx tsx scripts/personlighet/delningsbilder.tsx <utmapp>` ritar fem fall i tre format. Jag har tittat på ord, långa ord (Känslig för stämningar), grön, röd och mittemellan.
- **Dialogen** `Delningsdialog.tsx` på `Sheet` (bottenark på telefon, dialog på dator): G1 med flikarna, ordchips (högst tre, minst två), förhandsbilden i html (`Forhandsbild.tsx`, samma texter), Spara bild och Kopiera länk, raden "Bara det du valt syns. Du kan ta bort länken när du vill." G1b när länken finns (också när man öppnar Dela igen), G6 utan brödtext, efter borttagning tillbaka till G1. Laddas först när den öppnas (`next/dynamic`).
- **Knapparna**: kortet C6 (`resultat/Dela.tsx`) och knappen i färgkortet (`Fargkort` `hoger`, förvald färg). Syns när resultatsidan gett vyn `delning` (`lasResultatSida`: sessionen, orden att välja bland, färgen; inga nivåer).
- **Sidan** `src/app/(public)/personlighet/delat/[token]/page.tsx`: G4 för ord ("Någon delade sina styrkor i jobbet", orden, Gör testet själv, gratis, Vad orden betyder, foten) och färg ("Någon delade sin färg och sitt djur", färgkortet med "Mitt djur", vad färgen betyder), G7 för borttagen och okänd. Länken "Gör testet" och adressen jobbcoach.ai/verktyg/personlighetstest. `force-dynamic`, `revalidate = 0`, noindex i metadata och `X-Robots-Tag` (next.config och proxyn), og:image 1200 × 630, inte i sajtkartan, ingen robots.txt-spärr.
- **Proxyn**: `/personlighet/delat/<token>` går före `updateSession`: ingen sessionsförnyelse, ingen attributionscookie, alltså ingen Set-Cookie. 410 för borttagen, 404 för okänd (rewrite till samma sida med status), alltid `X-Robots-Tag: noindex` och `private, no-store`. RSC-hämtningar går rakt igenom.
- **Kontoradering**: `personality_shares` står bland de lösa raderna i `raderaKonto` (tas bort före `deleteUser`, även för adminens radering) och räknas för loggen före raderingen. Cascade finns kvar som reserv.
- **Integritetspolicyn**: den godkända meningen ordagrant som eget stycke sist i avsnitt 4. Datumet högst upp är satt till 2026-12-15 (spec P6: sätts till deploydagen; policyn lovar ett uppdaterat datum). Inget annat i policy eller villkor.
- **Mätningen**: `share_created`, `share_revoked`, `share_image_saved` (format), `share_page_viewed`, `share_cta_clicked`, bara typen (`words`, `color`, `borttagen`).

## Byggt: snabbtestet för inloggade i appens ram

- "Börja med snabbtestet" (kortet H1 och Hems ruta) leder till `/dashboard/tester/personlighet-grund?snabbtest=1` i stället för det publika provet. Proxyn skriver om till `/app/tester/...` i appen, med frågan kvar.
- Startskärmen i snabbtestets läge (bara när inget är påbörjat eller klart och inget hämtat prov finns): eyebrow "Personlighetstest Snabbtest · steg 1 av 3", rubrik "Personlighetstest Snabbtest", reglerna 20 påståenden och tre minuter, inget rätt eller fel, "Efter 20 ser du". Knappen skapar en vanlig grund-v2-session.
- **Ordningen**: alla grund-v2-sessioner har nu snabbtestets 20 först (i provets ordning med hämtat prov, annars seedad på sessionen), sedan de 30. Avvikelse från spec 4.2 ("utan snabbtest: alla 50 blandade"), nödvändig för att de 20 första ska vara snabbtestet. Inga grund-v2-sessioner finns i produktion än (grenen är inte deployad), så ingen ordning byts under någon.
- **Delresultatet**: när påstående 20 besvaras första gången i en grund-v2-session utan provtoken visas i sessionsramen "Ditt snabbtest", rubriken med troligen, det som sticker ut troligen, färgkortet "Din färg, troligen", "Dina 20 svar följer med. Du fortsätter på påstående 21 av 50." och knappen "Fortsätt på påstående 21" i foten (‹ går tillbaka till 20). Räknas på servern (`GET /api/personalityTest/delresultat`, `lib/personlighet/delresultat.ts`) mot provnormen som snabbtestet; inga tal i svaret. `personality_result_viewed` med antal 20, version grund-v2. Den som kommer från det publika provet (sessionen bär token, börjar på 21) får inget delresultat.

## Kontroller

- `npx tsc --noEmit`: grönt.
- Vitest, berörda: nya `delning.test.ts` (15, med en vakt att bara delningens filer och kontoraderingen nämner tabellen), `delning-route.test.ts` (7), `delad-sida.test.tsx` (4), `delningsdialog.test.tsx` (4), `delat-proxy.test.ts` (3), `delresultat.test.ts` (2), `delresultat-vy.test.tsx` (2), resultatvyn (2 nya), startskärmen (2 nya), `itemsGrundV2` (1 ny). Uppdaterade: `raderaKonto.test.ts` (raden för delningarna), `testkort.test.tsx` (snabbtestets adress). Svepet över personlighet, personalityTest, tester-v4, tests, session, dashboard/tester, mobilapp och api: 75 filer, 642 test gröna; konto och analytics separat gröna.

## Att veta för QA (7.3) och push

- Inget av det här har setts i en webbläsare: dialogen på Pixel 7 och dator, förhandsbilden (container queries), Spara bild (blob-nedladdning; i Android-appen kan WebView kräva en annan väg), Kopiera länk (urklipp), G4 och G7, delresultatet i ramen, snabbtestets startskärm.
- `curl -I` mot en aktiv, en borttagen och en okänd delningslänk: 200, 410 och 404, `X-Robots-Tag: noindex`, ingen `Set-Cookie`, ingen CDN-träff. Rewrite till samma sökväg med status är testad i vitest men inte mot en byggd server.
- LinkedIn Post Inspector mot en länk i produktion (ägaren eller agenten), en gång.
- Integritetspolicyns datum: sätt till deploydagen om den inte är 2026-12-15.
- Stories-bilden (9x16) finns i rutten men visas inte i dialogen förrän den granskats på riktig bild.
- Mätpunkten "hämtade prov som når 50" påverkas inte: sessioner från snabbtestet i appen har ingen `snabbtest_token`.
