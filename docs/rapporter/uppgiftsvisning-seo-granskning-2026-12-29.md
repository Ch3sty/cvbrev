# Övningskortet: SEO-granskning före bygget

seo-expert, 2026-12-29. Underlag: saas-leads rapport och byggbrief (`docs/rapporter/uppgiftsvisning-saaslead-2026-12-29.md`), skissen och `spec.md` i `docs/design/skiss-uppgiftsvisning-2026-12-29/`, koden på `feat/omtag-tester-v3` (= main 46faf9b98) i `C:/Users/chris/cvbrev-omtag`, och ett anrop mot live (matrigma-test med Googlebots user agent).

Märkning: **mätt** (kod, live eller våra data), **Google** (Googles dokumentation eller uttalanden), **bedömning** (mitt omdöme).

## Beslut

**Godkänt att bygga: ja, med villkoren i avsnitt 2.** Konceptet är en ändring av presentationen. Rubriker, brödtext, FAQ, JSON-LD och ankare står kvar, och några få ord tillkommer. Med villkoren är SEO-risken låg (bedömning). Det som kan gå fel ligger i genomförandet, inte i konceptet: text som byter form när den flyttar in i kortet, en summary som byter text, och en klient-ö som får figurdatan som props och gör HTML-filen tyngre.

## 1. Prövningen

### 1.1 Planen och frysregeln

- Avsnitt 7 i planen fryser omtagets sidor fram till nästa kärnuppdatering, utom buggrättningar (mätt, planen rad 534). Det här är ingen buggrättning. Frysregeln finns för att avläsningarna 12 och 26 januari och efter kärnuppdateringen ska gå att tolka, inte för att presentation i sig är riskabel (bedömning).
- Ägaren har redan tagit hela omtaget i ett svep den 29 december och sagt att det inte spelar någon roll om vi vet exakt vad som verkade. Då är det bästa läget att bygga nu, i samma fönster som omtaget, och inte i mitten av januari mitt i avläsningen (bedömning). **Villkor V1** nedan.
- Rubrikträdet ändras inte: H2:orna och H3:orna står kvar i prosan och kortet har inga h-element (mätt i briefen, punkt 5 och avsnitt 3). FAQ ligger i frontmatter (`post.frontmatter.faq` och `generateFaqSchema`) och citation läses ur `granskning.kallor` (mätt, `page.tsx` rad 489 och 667, `artikelSchema.ts` rad 46). Ingen av dem läser MDX-komponenterna, så FAQPage, BlogPosting och citation påverkas inte (mätt).
- De nya orden: "Uppgift N av M", Lätt, Medel, Svår, "Påstående", "Regeln", "Dölj lösning" och frågeraden står i `<p>` och `<span>`, inte i rubriker. De är generiska och tunna i förhållande till sidornas text, och de konkurrerar inte med sökorden (matrigma test, logiktest exempel och så vidare). De ändrar inte sökordsbilden (bedömning). "Lätt/Medel/Svår" stämmer med H3:ornas gradering på matrigma-test (mätt, rad 84, 116 och 154).
- Det som försvinner ur den synliga texten: "Välj ditt svar" och Svarsvals besked ("Rätt, C är rätt svar."), som bara visas efter klick (mätt, `Svarsval.tsx`). Det är UI-text utan sökvärde (bedömning).
- `MatrisFacit` är `aria-hidden` och saknar text (mätt, `MatrisUppgift.tsx`). Att den tas bort ändrar ingen indexerad text, bara en dubbel bild.

### 1.2 Markup och indexering

- Innehåll i `<details>` indexeras. Google har sagt att innehåll i flikar och utfällbara element väger fullt vid mobile-first-indexering (Google). Live har i dag 11 `<summary>Visa lösning` på matrigma-test (mätt). Konceptet behåller samma mönster.
- Facit i luckan är en SVG utan text, `aria-hidden`, som CSS visar efter klick. Det är ingen dold text i spamriktlinjernas mening, eftersom det inte finns någon text att dölja och användaren själv öppnar den (Google: riktlinjerna om dold text gäller text som döljs för att manipulera ranking; bedömning att detta inte är det).
- Ingen cloaking så länge servern skickar samma HTML till alla user agents och klienten inte tar bort eller flyttar innehåll (Google). Klient-ön sätter bara `data-*`-attribut och skriver domen i en `aria-live`-region.
- Sidvikt: matrigma-test är 533 kB HTML, varav 322 kB är RSC-data (`self.__next_f`) (mätt i dag). SVG-strängarna finns alltså redan två gånger. Får `OvningSvar` figurerna som props hamnar de där en tredje gång. **Villkor V5.**
- Klossarna med figurer är `<button>` utan text utöver bokstaven. De behöver ett tillgängligt namn ("Alternativ A") och `aria-pressed` eller motsvarande efter svaret (bedömning, WCAG 4.1.2).

### 1.3 "Lös först, öppna sedan" och MDX-ändringarna

- Meningen står i dag en gång i brödtexten på matrigma-test (mätt). Skrivs den i serverns HTML i varje domplats blir den elva gånger. Det skadar inte ranking (bedömning), men upprepningen ger inget och hamnar i varje utdrag ur kortet. **Villkor V4.**
- Talseriens feta rad (`**4, 9, 14, 19, ?**`) är indexerad text i dag (mätt, logiktest-exempel rad 84). Blir den åtta `<li>` med bara siffror blir textinnehållet "4 9 14 19" utan kommatecken. Sökningar på själva serien är en känd ingång till sådana sidor (bedömning). **Villkor V3.**
- Påståendet i de verbala uppgifterna och frågeraden i figurserierna flyttar in i kortet. Det går bra om de står ordagrant och bara en gång (villkor V2 och V3).

## 2. Villkoren

- **V1. Tid.** Bygg och pusha i en deploy senast 8 januari, så att 12 januari blir baslinje för både omtaget och kortet. Blir det senare skjuts kortet till efter avläsningen 2 februari. Inga fler ändringar i omtagets sidor i samma vända.
- **V2. Texten.** Varje mening i MDX finns kvar ordagrant i serverns HTML, en gång, utanför `aria-hidden`. Det gäller uppgiftsraderna, alternativens text (även de hela meningarna i uppgift 10 till 12 på logiktest-exempel), lösningarna och regeltexten i `UttagenUppgift`. Rubriker, ankare (`[#id]`), FAQ och JSON-LD rörs inte. Inga nya h2 till h6.
- **V3. Serieraden.** Talserien behåller sitt textinnehåll med kommatecken: antingen står den feta raden kvar i prosan och brädet är `aria-hidden`, eller så bär brädets `<li>` avgränsaren i texten (till exempel ett visuellt dolt ", "). Kontroll: textinnehållet innehåller "4, 9, 14, 19" exakt.
- **V4. Domplatsen.** Tom i serverns HTML på alla sidor. "Lös först, öppna sedan." visas bara med CSS-innehåll eller inte alls.
- **V5. Klient-ön.** `OvningSvar` får bara skalära props (antal alternativ, rätt index, id, typ). Figurerna, alternativtexterna och lösningen renderas av serverkomponenten och skickas som children eller nås via DOM. HTML-storleken per sida får växa högst 5 procent mot nuläget. Samma alternativordning på server och klient, och inget hydreringsfel i konsolen.
- **V6. Summary.** Textinnehållet i `<summary>` i serverns HTML är exakt "Visa lösning", som i dag. "Dölj lösning" sätts med CSS eller av klienten efter klick. Annars ändras FAQ-avtrycket i SEO-diffen på varje kort och kräver ett undantag per sida.
- **V7. Bron.** Bara där provrutan står ovanför och provets typ är samma som uppgiftens (inte under sifferserier och verbala uppgifter på logiktest-exempel, där provet är en matris). "Fem" ska stämma med provets längd för den typen. En vanlig `<a href="#...">`. Välj ett ankare: rubrikens befintliga id (till exempel `#kan-man-ova-pa-matrigma-gratis`) räcker och kräver ingen ändring i `ArtikelProv`. `id="prova"` går också, provrutan står en gång per sida (mätt).
- **V8. Tillgänglighet och CLS.** Alternativen är `<button type="button">` med tillgängligt namn, synlig fokusring och låst läge som meddelas. Domen i `aria-live="polite"` med fast höjd. Rörelser av under `prefers-reduced-motion`. CLS 0 i mätningen.
- **V9. Data och provrutan.** `omtag-exempel.json`, `matriser.json`, `serier.json`, `analogier.json`, facit och `ArtikelProv` (utöver ett eventuellt id) ändras inte. Inget pris och ingen Premium i korten.

## 3. Checklistan efter bygget och före push

Kör i `C:/Users/chris/cvbrev-omtag`. Sidorna (13): matrigma-test, alva-labs-logiktest, logiktest-exempel-med-losningar, matrislogik-test-guide, logiskt-test-figurer, rotation-test-guide, aon-cut-e-test, cubiks-logiks-test, deduktivt-induktivt-test, logiska-tester, numeriskt-test-guide, shl-test, verbalt-test-guide. Spara dem som `/artiklar/<slug>`, en per rad, i `scratchpad/sidor.txt`.

1. **Avtryck före.** Bygg 46faf9b98 (eller en ren kopia av main före ändringen) och kör `npm run start -- -p 8300`, sedan
   `npx tsx scripts/seo-diff-artiklar.ts ta --port 8300 --sidor-fil <scratchpad>/sidor.txt --ut <scratchpad>/kort-fore.json`.
   Spara samtidigt HTML: `for s in $(cat sidor.txt); do curl -s localhost:8300$s > fore$(echo $s|tr / _).html; done`.
2. **Avtryck efter.** Bygg grenen med kortet, samma kommandon till `kort-efter.json` och `efter_*.html`.
3. **SEO-diff.** `npx tsx scripts/seo-diff-artiklar.ts jamfor --fore <scratchpad>/kort-fore.json --efter <scratchpad>/kort-efter.json`. Krav: Fel 0. h1, title, description, canonical, h2/h3 med id och ordning, interna länkar, JSON-LD och FAQ oförändrade. Ordantalet får inte sjunka. Enda tillåtna nya länkar är bron (V7). Inga nya undantagsfiler.
4. **Textjämförelse (V2, V3, V4, V6).** Med JSDOM i en tillfällig fil i scratchpad: ta `main`, ta bort `script`, `style`, `[aria-hidden="true"]`, och jämför ordlistorna före och efter per sida. Tillåtna tillägg: Uppgift, av, siffror, Lätt, Medel, Svår, Vilken figur passar i den tomma rutan?, Påstående, Regeln, Alternativ, brons mening. Tillåtna borttag: "Välj ditt svar". Allt annat är fel. Kontrollera också:
   - `grep -c "4, 9, 14, 19" efter__artiklar_logiktest-exempel-med-losningar.html` är minst 1.
   - `grep -o "Lös först, öppna sedan" efter__artiklar_matrigma-test.html` ger samma antal som före.
   - `grep -o "<summary[^>]*>[^<]*" efter_*.html | sort | uniq -c`: textinnehållet är "Visa lösning", lika många som före per sida.
   - `grep -cE "<h[2-6][^>]*class=\"[^\"]*ov" efter_*.html` är 0, och inga h-element inne i `figure.ov`.
   - Lösningstexten står i `<details>` i serverns HTML: antalet `<details` per sida minst lika många som före.
5. **Sidvikt (V5).** `wc -c fore_*.html efter_*.html`: högst +5 procent per sida. Räkna RSC-delen: `grep -o "self.__next_f" efter_*.html | wc -l` och storleken på `__next_f`-skripten, ingen SVG-sträng (`<path` eller `viewBox`) i `OvningSvar`-propsen.
6. **Samma HTML för Googlebot.** Mot localhost: `curl -s -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" localhost:8300/artiklar/matrigma-test` och samma utan user agent. Efter att build-id och nonce tagits bort ska `main` vara identisk.
7. **Prestanda och CLS (V8).** `npm run perf:publikt -- --port 8300 --sidor /artiklar/matrigma-test,/artiklar/logiktest-exempel-med-losningar,/artiklar/alva-labs-logiktest --korningar 3` och samma med `--desktop`. Krav: CLS 0, LCP högst 100 ms över före-körningen, inget hydreringsfel i konsolen.
8. **Tillgänglighet (V8), en gång på matrigma-test.** Tabba igenom ett kort: fokusringen syns på varje kloss och på summary, Enter svarar, domen läses av (aria-live finns i DOM), klossarna är låsta efter svaret.
9. **Bron (V7).** `grep -o 'class="ov-bro"[^>]*href="[^"]*"' efter_*.html | sort | uniq -c`: bara på sidor med provruta ovanför och matchande typ, ankaret finns som id på samma sida.
10. **Typcheck och bygge.** `npx tsc --noEmit`, berörda vitest (`src/components/artiklar/__tests__/omtag-exempel.test.tsx` och nya), `npm run build`.
11. **Efter deploy (ägaren eller en agent, glest anrop).** URL-inspektion i Search Console, "Testa live-URL", på matrigma-test och logiktest-exempel: renderad HTML innehåller en lösningsmening och ett alternativ ur uppgift 10, inga fel i strukturerad data. Ingen ny begäran om indexering utöver den som redan är planerad för omtaget.

## 4. Säkerhet och vad som skulle ändra den

Säkerhet: hög att konceptet i sig inte ändrar ranking (bedömning, stödd av att text, rubriker och schema står kvar, mätt). Medel att genomförandet blir rätt på första försöket, eftersom 13 sidor och cirka 54 komponentanrop på logiktest-exempel byts. Det som skulle ändra bedömningen: att textjämförelsen i punkt 4 visar ändrad eller saknad mening, att HTML-filen växer mer än 5 procent, eller att CLS blir över 0. Då rättas det före push.

Avläsning: positionerna följer planens datum (12 och 26 januari, sedan efter kärnuppdateringen). Konverteringen läses av enligt saas-leads mätning tidigast två veckor efter deploy.
