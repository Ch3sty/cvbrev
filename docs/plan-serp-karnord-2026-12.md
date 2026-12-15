# Plan: kärnorden i sökresultatet, december 2026 till februari 2027

Skriven 2026-12-14. Ersätter avsnitt 2 och 3 i `docs/plan-huvudord-2026-12.md` (2026-11-08) där de skiljer sig, och bygger vidare på sammanslagningarna som gick live 4 december (`docs/plan-301-paket-2026-12-03.md`).

**Underlag**

- Search Console, 90 dagar (14 sep till 12 dec), per sida och per fråga. 28 dagar (15 nov till 12 dec) för de enskilda orden.
- Veckotrender för de berörda sidorna och för hela sajten.
- Semrush-utdrag från ägaren 14 dec: topporden för jobseeker.com/sv, cv.se och cvkungen.se, och sökordsöversikter för logiska tester, rekryteringstester och personlighetstest.
- Genomgång av sex av konkurrenternas vinnande sidor 14 dec. cv.se:s sida om jobbansökan gav 404.
- Live-HTML för /cv-mallar, /cv-exempel och /personligt-brev-exempel 14 dec.

**Ram från ägaren**

- Vi lyfter bara det vi har. Inget om färgtester eller DISC som något vi erbjuder.
- Sidor som drar trafik i dag får inte skadas, och testsidor ändras bara genom tillägg.
- Sammanslagningar till ett galleri är godkända, om galleriet är tillräckligt bra för att ranka själv.

---

## Läget efter pushen 2026-12-15

Fas 0 till 3 nedan gick live i ett svep 2026-12-15 (main 6628319f). Hubbens titel på /verktyg/rekryteringstester byttes samma dag på ägarens order (ba679235), alltså inte 14 dagar senare. Avläsningen av hubben visar därför provet och titeln tillsammans.

**Indexering i Search Console** (ungefär tio adresser per dag; pilotadresserna under /cv-mallar utgår, de omdirigeras):

| Datum | Adresser | Status |
|---|---|---|
| 15 dec | /verktyg/rekryteringstester, /personligt-brev-mallar, /artiklar/jobbansokan, /artiklar/alva-labs-personlighetstest, /artiklar/logiskt-test-figurer, /cv-mallar | Begärd |
| 16 dec | /cv-exempel, /personligt-brev-exempel, /verktyg/personlighetstest, /artiklar/matrislogik-test-guide, /personligt-brev-exempel/barnskotare, /cv-exempel/saljare, /personligt-brev-exempel/student, /personligt-brev-exempel/aldreboende, /cv-exempel/butikssaljare, /cv-exempel/larare | Väntar |
| 17 dec | /artiklar/personlighet-farg, /artiklar/bla-personlighet, /artiklar/rod-personlighet, /artiklar/gron-personlighet, /artiklar/gul-personlighet, /cv-exempel/underskoterska, /cv-exempel/barnskotare, /cv-exempel/ingenjor, /personligt-brev-exempel/butikssaljare | Väntar |
| När som helst | /sitemap.xml skickas in igen under Sajtkartor | Väntar |

Färgsidorna (personlighet-farg och de fyra färgerna) är nya och gick live 2026-12-15 (df478543), se `docs/plan-artiklar-personlighet-2026-12.md`; de står först den 17 december eftersom de inte är indexerade alls. /personlighet/exempelrapport och delningssidorna är noindex och ska inte begäras. Yrkessidorna är valda efter flest visningar på 90 dagar i `docs/qa/seo-svep-2026-12/nollpunkt-gsc.json`, med visningarna för de sammanslagna /cv-mallar-sidorna inräknade. Övriga sidor hittas via sajtkartan.

**Avläsningar:** logiska-tester 18 till 22 dec, svepet 29 dec och 12 jan, helheten 23 feb.

---

## Gällande ordning (samlad 2026-12-14 kväll)

Den här listan går före tidplanen i avsnitt 6. Underlaget finns i:

- `docs/analys-logiska-tester-2026-12-14.md`
- `docs/analys-yrkessidor-2026-12-14.md`
- `docs/plan-personlighetstest-innehall-2026-12-14.md`
- skissen `docs/design/skiss-brevmallar-och-exempelbilder-2026-12-14.html`, version 4, godkänd av ägaren 2026-12-14
- helhetsskissen av gallerisystemet `docs/design/skiss-gallerisystem-2026-12-14.html`, som pågår.

**Fas 0, vecka 51 (15 till 21 dec): små och säkra steg. Logikklustret rörs inte.**

Ägaren:
- Begär indexering av de fem pilotadresserna under /cv-mallar.
- Tar fram sökvolym i Semrush för yrkena gånger fyra sökmönster.
- Söker fem kärnord och fem yrkesord i ett privat fönster på mobilen, för att se AI-översikt och bildkarusell.

Bygge:
- /exempel får noindex, och brödsmulorna går via kategorin.
- Alt-text på alla bilder i exempelhubbarna.
- Bildsajtkarta.
- Sajtkartans lastmod ska visa sidans riktiga datum, inte byggdatumet.
- /personligt-brev-exempel/stadare läggs in i sajtkartan.
- Ny titel och nivåtabell på sprak-i-cv.

Avläsningar:
- 18 dec: sammanslagningarna från 4 dec.
- 18 till 22 dec: logiska-tester.

**Fas 1, julen: byggs nu, går live efter avläsningarna.**

- /personligt-brev-mallar enligt den godkända skissen, med 301 från personligt-brev-mall-gratis.
- Omställningen av /cv-mallar: galleriet först och ItemList över designmallarna.
- Hubbarna /cv-exempel och /personligt-brev-exempel får nya kort, bilder och kategorier med antal, enligt helhetsskissen.

**Fas 2, januari: yrkessidorna och sammanslagningarna.**

Yrkessidorna, enligt avsnittet om arkitektur i analysen av yrkessidorna:
- H1 och titlar genereras i kod.
- Mallarna visas på sidan, och mallväljaren byter mall på plats.
- En bild av exemplet.
- Hemtjänst och hemtjänstpersonal slås ihop, liksom kundtjänst och kundtjänstmedarbetare.

/cv-mallar/{yrke} slås ihop till /cv-exempel/{yrke} med 301, i tre omgångar:
- Starten avgörs av pilotens avläsning 12 jan, eller 26 jan.
- De 21 sidor som har klick byter titel 14 dagar senare än de övriga.

Artikelsammanslagningar (avsnitt 4 B, C och E):
- cv-exempel-yrken
- personligt-brev-exempel-generella
- personligt-brev-jobbansokan
- skriva-cv-guide

Övrigt:
- Provet på /verktyg/rekryteringstester går live tidigast 7 jan. Titeltestet görs cirka 14 dagar senare och kräver ägarens ja.
- Personlighetstestet får sina tillägg och tolv interna länkar.

**Fas 3, februari: nya ytor och helhetsavläsning.**

- Pillarsidan om jobbansökan och dess stödsidor, med volym verifierad i Semrush.
- Figursidan för logiska tester.
- matrislogik-test-guide byggs om.
- Avläsning 9 feb, helhet 23 feb.

**Avgjort av ägaren 2026-12-14:** brevfunktionen och Jobbcoachens prompt ändras inte i den här planen.

**Ägaren 2026-12-14, senare samma kväll:**

- **Personlighetstestet, punkt 4.5:** lydelsen är godkänd i den här formen:
  - Utan konto sparas svaren i sju dygn och raderas sedan.
  - Hämtar man provet till ett gratiskonto sparas profilen.
  - Hela testet sparas i kontot och kan göras om.
  - Ingen arbetsgivare ser resultatet, om man inte själv väljer Bli upptäckt.
  
  Den sista meningen kontrolleras mot `src/app/dashboard/bli-upptackt` innan den publiceras.
- **Titeltestet på hubben för rekryteringstester ändras.** Titeln får inte innehålla "logiktest". "Gratis logiktest" ägs av logiska-tester, som redan ligger på plats 13 till 17, och två sidor på samma ord vore att kannibalisera själva. Hubbens titel siktar på dess egna ord: rekryteringstester (643 visningar, plats 27), rekryteringstest, öva på rekryteringstester och begåvningstest gratis. Ägarskapet prövas igen vid avläsningen 9 feb.

**Ägaren 2026-12-14, sista beslutsrundan:**

1. **Nedladdning:** brevet får samma regel som CV, alltså en gratis nedladdning per konto i Linne och Björk. Underlaget finns i `docs/analys-nedladdning-kvot-2026-12-14.md`. Textfelet "Gratis, även som Word." i brevvisaren rättas så att det stämmer med den nya regeln.
2. **Hubbens titel för rekryteringstester:** SEO-strategen bestämmer titel och tidpunkt. Förslaget står i `docs/seo-avstamning-2026-12-14.md`.
3. **Studentbrevet** skrivs om från sommarjobb till extrajobb.
4. **Granskare** på yrkessidorna är en av de befintliga författarna i `src/lib/authors.ts`.
5. **Allt byggs i ett svep och pushas:** skisserna, yrkessidorna, brev- och CV-exemplen med struktur, titlar, bilder och alt-texter.

**Öppet:**

- **Nedladdning av brev i Linne och Björk** (avgjort ovan, punkt 1; texten nedan är bakgrund). Ägaren väntade sig att den skulle vara gratis inom kvoten. I koden kräver nedladdningen `letter_download` (Premium) i alla mallar (`src/app/api/letters/download/route.ts` rad 322), enligt `docs/plan-paket-och-onboarding.md` avsnitt 3 och konverteringsomgången i september: gratis att skapa, betalt att ta ut. Kvoten gäller att skriva brev. Att ändra det är ett prisbeslut och väntar på ägaren. Tills dess skriver galleriet ärligt: "gratis att skriva och spara, nedladdning ingår i Premium".

## 0. Kort om kanoniska taggar

Nej, en kanonisk tagg löser inte det här. Tre skäl:

1. **Kanonisk är en hint, inte en order.** Google följer den bara när sidorna är i stort sett dubbletter. Våra artiklar och gallerier har olika innehåll, så Google bortser från taggen. Det har redan hänt oss: /verktyg/cv-mallar hade kanonisk till /cv-mallar, Google struntade i den och vi fick göra en 301 den 16 november (se kommentaren i `next.config.ts`).
2. **Följs den, försvinner artikeln helt** ur index, med alla dess långsvansord. Ingenting av innehållet följer med till galleriet.
3. **Signalerna samlas inte.** Det som flyttar styrka är 301 plus att innehållet flyttas in i målsidan. Den vägen gick vi 4 december med cv-mall-gratis-guide, och /cv-mallar har sedan dess gått från cirka 90 till 467 visningar i veckan.

Regeln i den här planen är därför:

- **Samma jobb som galleriet:** artikeln slås ihop med 301, och det som är unikt flyttas in.
- **Eget jobb:** artikeln får en titel mot sitt eget ord och länkar upp till galleriet.
- **Ingen sökavsikt alls:** noindex (gäller bara /exempel).

---

## 1. Läget i siffror

Sajten fick 3 835 klick på 90 dagar. Nästan alla kom från tester och intervjuer: alva-labs-logiktest 356, logiska-tester 336, matrigma-test 276, styrkor-svagheter-intervju 247, map-test-personlighetstest 153. **CV- och brevorden, där volymen finns, gav tillsammans färre än 30 klick.**

| Ord (volym/mån, Semrush) | Konkurrent i topp | Vår bästa sida (90 d) | Våra sidor som delar på ordet (visningar på just ordet, 90 d) |
|---|---|---|---|
| cv mall (22 200), gratis cv mall (8 100), cv mall gratis (5 400) | cvkungen 2–5, jobseeker 14, cv.se 11 | /cv-mallar, pos 24,5, 1 603 visn, 5 klick | /cv-mallar 233, cv-mall-gratis-guide 174 (301 sedan 4 dec), /exempel 91, skriva-cv-guide 63, /cv-mallar/enkla 49, /verktyg/cv-mallar 48 (301) |
| cv exempel (4 400), exempel cv (590) | cv.se 3, cvkungen 2–3 | /cv-exempel, pos 32,5, 1 505 visn, 1 klick | /cv-exempel 369, /exempel 258, cv-exempel-yrken 89, skriva-cv-guide 66 |
| personligt brev exempel (4 400), exempel på personligt brev (1 300) | jobseeker 4–5, cvkungen | /personligt-brev-exempel, pos 23,4, 1 306 visn, 5 klick | /personligt-brev-exempel/student 232, hubben 198, generella 178, personligt-brev-jobbansokan 117, skriva-personligt-brev-guide 114, situationer 45 |
| personligt brev mall (3 600), mall gratis (720), cv personligt brev (590) | jobseeker 2–8 med ett mallgalleri | ingen målsida | skriva-personligt-brev-guide 329 (pos 38), personligt-brev-mall-gratis 119 (pos 17), /personligt-brev-exempel 100, /verktyg/personligt-brev 87 (pos 20) |
| personligt brev (8 100) | cvkungen 3, jobseeker 13 | skriva-personligt-brev-guide, pos 16,9 | personligt-brev-jobbansokan 118 (pos 26) |
| skriva cv | – | ingen sida på sida 1–3 | skriva-cv-guide 205 (pos 67), vad-ar-ett-cv 103 (pos 47), hur-skriver-man-cv 51 (pos 76) |
| personlighetstest (4 400) och varianter (12 100) | – | /verktyg/personlighetstest: 201 visn, 10 klick, 2 visningar på huvudordet | personlighetstest-jobb-guide 1 025, map-test 1 428 |
| jobbansökan (1 300) | cv.se 6 | inget | soka-jobb-via-mail 2 207 visn, 20 klick, pos 8,9 |
| språkkunskaper cv (210) | jobseeker 1 | sprak-i-cv, pos 9,7, 1 715 visn, **5 klick** | – |

Vad tabellen säger:

1. **Galleriorden växer redan.** Sedan omgången 23 november har /cv-mallar gått från 91 till 467 visningar i veckan. /cv-exempel har gått från position 42 till 23 och /personligt-brev-exempel från 34 till 19. Riktningen är rätt, men vi står på sida 2 och 3.
2. **Uppdelningen är kvar.** Varje galleriord visas fortfarande med fyra till sex av våra sidor, och flera av dem har noll klick på 90 dagar.
3. **Våra gallerier är sämre byggda än konkurrenternas.** Detaljerna står i avsnitt 2.

---

## 2. Vad konkurrenterna har som vi saknar

Från genomgången av cvkungen /cv-mallar, /cv-exempel och /exempel-personliga-brev, jobseeker /personligt-brev/mallar och /personligt-brev/exempel, och cv.se /cv-exempel:

| Mönster hos konkurrenterna | Hos oss i dag (live 14 dec) |
|---|---|
| Mallgalleriet ligger direkt under H1, med 38 (cvkungen) eller 12 (jobseeker) designmallar över vecket | /cv-mallar börjar med "CV-mallar för ditt yrke", cirka 70 yrkesrubriker (H3). De 40 designmallarna kommer först i nästa avsnitt. Sidan har 5 900 ord |
| Alt-text på varje miniatyr: "{kategori} cv-mall {namn}", "Mallar till personligt brev - {namn}" | /cv-mallar har bra alt-text ("CV-mallen Linne"). **/cv-exempel: 92 av 92 bilder har tom alt. /personligt-brev-exempel: 93 av 93 tomma** |
| Filter för stil (Enkla, Foto, ATS, En kolumn, Två kolumner, Klassisk) som länkar till stilsidor | Stilsidorna finns (enkla, foto, word) men inte som filter högst upp |
| Yrken grupperade i kategorier med antal ("Hälsa och medicin (11)") | En platt lista med 89 H3 |
| Ett helt exempel att läsa direkt på samlingssidan (cvkungen: ett brev med kopieringsknapp, "Allmänt cv-exempel") | Bara kort som länkar vidare |
| Mallgalleri för personligt brev som egen sida (jobseeker) | Saknas. Våra 40 brevmallar visas bara inloggat |
| ItemList-schema över de faktiska mallarna | /cv-mallar:s ItemList listar yrkesmallarna, inte de 40 designmallarna |

Det vi har och de saknar: samma 40 mallar för CV och brev, så att CV och brev kan se likadana ut. Mallarna är svenska och har rekryterarens tips per yrke. Det ska synas på båda mallsidorna.

---

## 3. Skydd: det som drar trafik i dag

De här sidorna rörs bara genom tillägg och ingen titel ändras. Om en sida tappar mer än 30 % klick på 14 dagar backas ändringen, samma regel som i `feedback_testsidor_bara_tillagg`.

| Sida | Klick 90 d | Berörs av planen? |
|---|---:|---|
| /artiklar/alva-labs-logiktest | 356 | Nej |
| /artiklar/logiska-tester | 336 | Ja, se 3.1 |
| /artiklar/matrigma-test | 276 | Nej |
| /artiklar/styrkor-svagheter-intervju | 247 | Nej |
| /artiklar/map-test-personlighetstest | 153 | Ja, får en länk till personlighetstestet (tillägg) |
| /artiklar/logiktest-exempel-med-losningar | 103 | Nej |
| /verktyg/rekryteringstester | 71 | Ja, får en länk till personlighetstestet (tillägg) |
| /artiklar/motivationsbrev-exempel | 61 | Nej. Den ligger nära brevklustret men har en egen avsikt |
| /artiklar/uppsagningsbrev-mall | 61 | Nej |
| /artiklar/soka-jobb-via-mail | 20 (pos 8,9) | Ja, bara tillägg, se G |

### 3.1 Logiska tester tappar just nu, och det måste utredas först

- **Klick per vecka:** 36 och 33 (16 och 23 nov), sedan 22 och 18 (30 nov och 7 dec). Det är ungefär −40 %.
- **Sajten i stort** låg stilla eller ökade under samma veckor: 423, 479 och 402 klick (den sista veckan har 6 dagar).
- **Ändringar 3 dec:** bara tillägg, en uppgift i verbal logik och "Så gick det på provet". Titeln är orörd.
- **Positionen på huvudorden blev bättre:** "logiska tester" gick från 9,0 till 6,3 och "logiskt test" från 14,8 till 9,0. Visningarna föll ungefär 30 %.
- **En del av klicken flyttade internt.** I hela logikklustret: logiktest-exempel-med-losningar 6 → 12 klick, logiska-tester 22 → 9, alva-labs 19 → 11.

Tappet passerar alltså backningsgränsen, men datan pekar inte på att tilläggen är orsaken, eftersom positionen förbättrades. **Åtgärd före allt annat i planen:** titta på sökresultatet för de fem största orden (AI-översikt, video, nya konkurrenter) och jämför veckan 14–20 dec. Finns ingen yttre förklaring backas tilläggen från 3 dec enligt regeln. Ingen titeländring på sidan i den här planen.

---

## 4. Åtgärder per kluster

### A. CV-mallar → /cv-mallar

Mål: topp 10 på "cv mall", "gratis cv mall" och "cv mall gratis" till slutet av februari (i dag 26–31).

1. **Galleriet först.** "Alla våra CV-mallar" (40 designmallar) flyttas till direkt under H1. På mobil ska första raden mallar synas utan att man scrollar. Yrkesblocket flyttas ner och blir en kompakt lista grupperad i kategorier med antal, utan en H3 per yrke.
2. **Filter för stil högst upp,** som vanliga länkar så att de kan crawlas: Enkla, Med foto, Word, plus de stilar som faktiskt finns i katalogen. Inga filter för egenskaper vi inte har.
3. **Kortare text.** Från 5 900 ord till 1 200–1 800 efter galleriet. Det som inte handlar om att välja en mall flyttas till stödartiklarna eller stryks. FAQ behåller 8–10 frågor av 21.
4. **ItemList-schemat** ska lista de 40 designmallarna (namn, bild, url). Yrkesmallarna får en egen lista.
5. **Brödsmulor:** Hem › CV-mallar, inte via /exempel.
6. **Varje mallkort** får namn, stil, Gratis eller Premium (ärligt), PDF/Word, "Använd mallen" och en länk till samma mall för personligt brev.
7. **/cv-mallar/enkla** skärps mot "enkel cv mall", där den redan ligger på 19–23. Titel och H1 börjar med "Enkel CV-mall", och ordet "gratis" i titeln ger vi till /cv-mallar.
8. **Titeln ligger kvar:** "CV-mall: 40 mallar att fylla i och ladda ner, 2 gratis". Den är sann. Klickfrekvensen spelar ingen roll förrän vi är på sida 1, och då testar vi en variant.

Interna länkar är inte flaskhalsen. 43 artiklar länkar redan hit, 16 av dem med ankartexten "CV-mallar". Ingen stor länkomgång behövs.

### B. CV-exempel → /cv-exempel

Mål: topp 10 på "cv exempel" (i dag 30,5).

1. **Alt-text på alla 92 bilder:** "CV-exempel {yrke}". Görs först, eftersom det är minst insats med störst brist.
2. **cv-exempel-yrken slås ihop med 301 till /cv-exempel.** Den har 388 visningar, 0 klick och position 55, och gör samma jobb som galleriet. Rådet per bransch (vård, butik, lager) flyttas in under respektive kategori.
3. **Kategorier som H2 med antal** ("Vård och omsorg (14)"), med länk till /cv-exempel/kategori/… som redan finns.
4. **Ett helt CV att läsa på sidan:** "Så ser ett bra CV ut", ett allmänt exempel som text med korta kommentarer i marginalen. Det svarar på "exempel på bra cv" (72 visn) och "bra cv exempel" (70).
5. **FAQ:** fyra av 13 frågor handlar om mallar ("Vad är en CV-mall…", "Hur väljer du rätt CV-mall…", "Vad gör en CV-mall ATS-optimerad", "Är CV-mallar gratis?"). De flyttas till /cv-mallar och ersätts med frågor om exempel.

### C. Personligt brev exempel → /personligt-brev-exempel

Mål: topp 10 på "personligt brev exempel" och "exempel på personligt brev" (i dag 28–31).

1. **Alt-text på alla 93 bilder:** "Personligt brev exempel {yrke}".
2. **personligt-brev-exempel-generella slås ihop med 301 till hubben.** Den har 899 visningar, 0 klick och position 44. Dess allmänna brev blir avsnittet "Ett allmänt personligt brev att utgå från", med hela brevet som text på sidan och knappen "Öppna i brevverktyget". Vi använder ingen kopieringsknapp, eftersom vi står för att man inte ska kopiera rakt av. Det avsnittet blir vårt svar på cvkungens kopieringsbrev.
3. **personligt-brev-jobbansokan slås ihop med 301 till hubben.** Den har 1 796 visningar och 0 klick. Orden den visas för är brevexempel ("personligt brev exempel" pos 18,7, "bra personligt brev exempel" 16,7, "ansökningsbrev exempel" 15,5). Det som gäller ansökan som helhet flyttas till jobbansökningsguiden (G).
4. **Kategorier som H2 med antal,** som för CV.
5. **FAQ:** fyra av 13 frågor handlar om mallar. De flyttas till den nya /personligt-brev-mallar.
6. **Behålls som egna sidor:**
   - /personligt-brev-exempel/student (1 231 visn, pos 32). Den ska länka upp till hubben med "fler exempel på personligt brev".
   - personligt-brev-exempel-situationer (pos 18,7). Titeln skärps mot praktik, utan erfarenhet och spontanansökan.
7. **Ankartexter:** sju av 27 länkar säger "exempel på personliga brev". Länkarna i de tio mest besökta artiklarna ändras till "personligt brev exempel" eller "exempel på personligt brev".

### D. Ny sida: /personligt-brev-mallar

Mål: topp 20 på "personligt brev mall" inom åtta veckor och topp 10 till april.

**Vi har redan allt som behövs:**

- 40 brevmallar i katalogen (`src/lib/letters/brevmall/katalog`), samma namn som CV-mallarna.
- Två gratismallar: Linne och Björk.
- Statiska miniatyrer i webp, 480×679, under `/mallar/brev/{id}.webp`.
- Antalet mallar med Word-stöd finns i katalogen (`BREV_WORD_ANTAL`).

**Sidan:**

- H1 "Mallar för personligt brev", med antal och gratis i underrubriken, siffrorna lästa ur katalogen.
- Galleri med alla 40 mallar direkt under H1, samma kort och filter som /cv-mallar.
- Avsnittet "CV och brev i samma mall", som tar "cv personligt brev" (590) och "cv och personligt brev mall".
- Strukturen i fyra delar från personligt-brev-mall-gratis, som flyttar in.
- FAQ med de fyra mallfrågorna från exempelhubben plus nya, 8–10 totalt.
- Schema: ItemList, BreadcrumbList och FAQPage. Inloggade skickas till `/dashboard/mina-brev/mallar`, som på /cv-mallar.

**Omdirigering:** personligt-brev-mall-gratis (395 visn, 0 klick) slås ihop med 301 till den nya sidan. De åtta artiklar som länkar dit pekas om.

**Stödartiklar.** Vi behöver inga nya för att börja. De här finns och länkar till galleriet med "mallar för personligt brev" eller "personligt brev mall":

- personligt-brev-mall-word: pos 13–18 på Word-orden, behålls för "personligt brev mall word".
- cv-och-personligt-brev-samma-mall: pos 12,4.
- personligt-brev-layout, personligt-brev-format-guide, rubrik-for-personligt-brev, hur-langt-ska-personligt-brev-vara, personligt-brev-struktur-innehall.
- skriva-personligt-brev-guide: får 329 visningar på "personligt brev mall". Den får en länk högt upp men behåller sin titel, som inte innehåller "mall".
- /verktyg/personligt-brev: pos 20 på "personligt brev mall gratis".
- Alla 89 yrkesbrev: varje sida får "Byt mall" med länk till galleriet.

43 artiklar länkar i dag till /verktyg/personligt-brev. Där ankartexten handlar om mallar pekas länken om till galleriet.

**Senare, efter avläsningen:** /personligt-brev-mallar/word, som /cv-mallar/word, om galleriet har etablerat sig och Word-artikeln då kan gå in i den.

### E. Skriva CV: två guider blir en

- **Ihop:** skriva-cv-guide (2 834 visn, 0 klick, pos 56) slås ihop med 301 till **hur-skriver-man-cv** (712 visn, 2 klick, pos 29).
- **Varför den sidan blir kvar:**
  - Den har bättre position.
  - Den har den gamla prefixlösa adressen med externa länkar (/hur-skriver-man-cv i redirectlistan).
  - Den ligger redan på 3 för "hur skriver man ett cv?" och "cv arbetslivserfarenhet ordning".
- **Ny seoTitle:** "Skriva CV: så skriver du ett CV steg för steg (2026)". Den bär både "skriva cv" och "hur skriver man ett cv".
- **Innehållet:** det som är unikt i skriva-cv-guide flyttas in, bland annat avsnittet som svarar på "vilken är den bästa sidan för att skapa ett cv?" (pos 7,4, 84 visn). Ingen sida på 7 000 ord: båda har cirka 3 500 ord i dag, och målet är högst 4 500.
- **Länkar:** 16 filer länkar till sammanslagningssidorna i B, C och E. Alla pekas om i samma commit som respektive 301.
- **vad-ar-ett-cv** behålls för "vad är ett cv", "vad betyder cv" och "curriculum vitae" (pos 11 på "curriculum betyder").

### F. Personlighetstest → /verktyg/personlighetstest (bara det vi har)

**Vad vi har och får säga:**

- 20 påståenden utan konto.
- Fem faktorer enligt femfaktormodellen (Big Five): samvetsgrannhet, utåtriktning, stabilitet, vänlighet och öppenhet.
- Ett bandord och en tolkning per faktor.
- Hela testet med 50 påståenden gratis i kontot.

**Vad vi inte säger:** färger, DISC, typer eller "vilken färg är jag". Orden "personlighetstest färg" (590) och "disc test" lämnar vi helt tills ett sådant test finns.

**Läget:** sidan har varit live sedan 24 september, ungefär 80 dagar. Den har fått 201 visningar och 10 klick, men bara två visningar på "personlighetstest". Klickfrekvensen är 5 % när den syns, så sidan fungerar. Den syns bara inte. **Bara tre artiklar länkar till den.**

**Åtgärder, bara tillägg:**

1. **Fler länkar, från 3 till cirka 12 sidor:** map-test-personlighetstest, personlighetstest-jobb-guide, arbetspsykologiska-tester, alva-labs-logiktest, matrigma-test, aon-cut-e-test, personliga-egenskaper-intervju, styrkor-svagheter-intervju, /verktyg/rekryteringstester och /for-rekryterare/insikter/personlighet-i-urval. Ankartexterna ska vara "gratis personlighetstest" eller "personlighetstest". På de skyddade sidorna läggs länken till som en ny mening eller ruta, och ingen befintlig text skrivs om.
2. **Nytt avsnitt på sidan:** "Bygger på femfaktormodellen (Big Five)", som tar "big five personlighetstest" (260). personlighetstest-jobb-guide syns redan på "big five test svenska" (43 visn).
3. **Nytt avsnitt:** "Så skiljer sig det här från MAP, Alva Labs och Assessio", med länkar till testartiklarna. Det knyter ihop klustret där vi redan har trafik (map-test 1 428 visn, pos 5,7).
4. **FAQ-tillägg:** "Är personlighetstestet gratis?", "Hur lång tid tar det?" och "Vad ser rekryteraren?".
5. **personlighetstest-jobb-guide** behåller målet "personlighetstest rekrytering" (223 visn, pos 47). Den rörs bara med en tydligare länk till testet.

Titeln ändras inte nu. Avläsning efter 28 dagar. Om huvudordet fortfarande har under 100 visningar i månaden prövar vi "Big Five" i titeln.

### G. Jobbansökan: ett nytt kluster

Det här är det kluster där vi kan arbeta mest fritt. Vi har nästan ingen trafik att förlora: klustret "ansökan" har 595 visningar och 1 klick på 90 dagar.

**Ny pillarsida: /artiklar/jobbansokan,** "Jobbansökan: så skriver och skickar du den, med exempel". Den täcker hela kedjan:

- Läsa annonsen.
- CV.
- Personligt brev.
- Mejl eller formulär.
- Ansökningssystem.
- Referenser.
- Uppföljning.

Den får det som handlar om ansökan som helhet från personligt-brev-jobbansokan (se C3). Den länkar ut till varje stödsida och får länkar tillbaka från dem.

**Befintliga stödsidor:**

- soka-jobb-via-mail: skyddad, pos 8,9, 20 klick. Får bara ett tillägg: ett färdigt exempel på ansökningsmejl, för "jobbansökan mail exempel" (pos 10).
- personligt-brev-spontanansokan: "spontanansökan mall", 67 visn.
- uppfoljning-efter-intervju.
- referenser-cv.

**Kandidater till nya stödsidor.** Volymen kontrolleras i Semrush före skrivning, och ägaren drar listan:

- ansökningsbrev / ansökningsbrev exempel: 45 visn, pos 15,5, i dag på en sida som slås ihop.
- intresseanmälan jobb / intresseanmälan mall: soka-jobb-via-mail ligger på 41–63.
- jobbansökan exempel.
- ansöka via rekryteringssystem eller formulär.
- hur många jobb ska man söka.

### H. Snabb vinst: språkkunskaper i CV

sprak-i-cv har 1 715 visningar, 5 klick och position 9,7. "språkkunskaper cv" har 167 visningar på position 10,4 och **0 klick**. Med 5 klick på 90 dagar finns inget att förstöra.

- **Ny seoTitle:** "Språkkunskaper i CV: nivåerna och exakt hur du skriver dem". Ny description med modersmål, flytande, goda kunskaper och grundläggande.
- **Tillägg högt upp:** en tabell över nivåerna (JSX-tabell, se `reference_table_markup`). Den kan ta utdraget i sökresultatet, där sidan redan ligger på 3,3 för "språknivåer cv".

Avläsning efter 14 dagar.

### I. Bilder i sökresultatet (gäller A–D)

Konkurrenterna har bildikonen på nästan alla mall- och exempelord.

- **Bildsajtkarta:** `src/app/sitemap.ts` har i dag inga bilder. Lägg till miniatyrerna för /cv-mallar (40), /personligt-brev-mallar (40) och exempelsidorna per yrke.
- **Alt-text enligt mönstren i B1, C1 och A6.**
- **Fasta mått (CLS 0)** och lazy-laddning utom första raden, inom prestandabudgeten.

### J. /exempel får noindex

/exempel har 1 800 visningar och **0 klick** på 90 dagar, med position 39–49 på "cv exempel" (258) och "cv mall" (91). Den delar galleriernas signaler och har ingen egen sökavsikt.

- noindex, follow och ut ur sajtkartan.
- Sidan finns kvar för navigeringen. Fem komponenter länkar dit.
- Brödsmulorna på galleriorna går inte längre via /exempel.

---

## 5. Kraven på galleriorna

Ett galleri som ska ranka på "cv mall" måste vara bättre än cvkungens, inte bara lika bra. Kraven gäller /cv-mallar och /personligt-brev-mallar, och i tillämpliga delar de två exempelhubbarna.

1. **Över vecket på Pixel 7:** H1, en mening och första raden mallar.
2. **Riktiga miniatyrer** av de faktiska mallarna, ritade av samma motor som PDF:en, så att man ser det man får. Klick ger stor förhandsvisning (helskärmens sidbilder finns redan).
3. **Ärliga etiketter:** Gratis eller Premium, PDF eller Word. Titel och H1 lovar inte mer än katalogen har, och talen läses ur katalogen.
4. **Ett steg till verktyget:** "Använd mallen" öppnar byggaren med mallen vald. Där behåller vi utan konto det som redan går att göra utan konto.
5. **CV och brev hänger ihop:** varje mallkort länkar till samma mall för den andra dokumenttypen.
6. **Text efter galleriet:** 1 200–1 800 ord, 8–10 FAQ-frågor och inget som upprepar stödartiklarna.
7. **Schema:** ItemList över mallarna, BreadcrumbList och FAQPage.
8. **Prestanda:** budgeten för publika sidor. LCP mäts på mobil före och efter.
9. **SEO-diffen som grind:** samma kontroll som vid publikt omgång 3. Fel 0 innan push.
10. **Granskning före push:** art-director och testansvarig godkänner galleriet i riktig webbläsare, Pixel 7 och desktop.

---

## 6. Ordning och tidplan

Implementation görs av Opus 5.5, en agent åt gången mot produktion.

| Vecka | Steg | Varför i den ordningen |
|---|---|---|
| 51 (15–21 dec) | 3.1 utredningen av logiska-tester; J /exempel noindex; B1 och C1 alt-text; I bildsajtkartan; H sprak-i-cv | Skyddet först. Sedan det som är litet, säkert och inte rör sidor som har klick |
| 51 | Avläsning 18 dec av sammanslagningarna från 4 dec | Redan bokad. Vi slår inte ihop mer i CV-mallklustret förrän den är gjord |
| 52 till 1 (22 dec–4 jan) | D /personligt-brev-mallar plus 301 av personligt-brev-mall-gratis; A omställningen av /cv-mallar | De två galleriorna byggs tillsammans, så att korten och filtren blir samma komponent |
| 1–2 (5–18 jan) | B2–B5, C2–C7, E: sammanslagningarna och hubbarnas nya avsnitt | Efter galleriorna, så att de 301:or som pekar på dem landar på färdiga sidor |
| 2–3 | F personlighetstestet: länkar och avsnitt | Bara tillägg. Kan köras parallellt med innehållsarbete om bara en agent rör produktion |
| 3–5 (19 jan–8 feb) | G jobbansökan: pillarsida, mejlexemplet och de nya stödsidorna med verifierad volym | Fritt fält, inget att förlora |

**Avläsningar:** 14 och 28 dagar efter varje steg, samt en helhetsavläsning 23 februari. Vid varje avläsning läser vi:

- Vilken sida Google visar per huvudord. Målet är en sida per ord.
- Position och klick på orden i avsnitt 1.
- Klick på de skyddade sidorna i avsnitt 3.

**Mål till 23 februari:**

- /cv-mallar, /cv-exempel och /personligt-brev-exempel under position 10 på sina huvudord.
- /personligt-brev-mallar under 20.
- /verktyg/personlighetstest över 1 000 visningar i månaden.
- Ingen skyddad sida under backningsgränsen.

---

## 6b. Tillägg 2026-12-14 kväll (ägarens beslut och SEO-strategens bedömning)

- **logiska-tester rörs inte.** Ingen backning och ingen flytt. Senaste ändringen gick live 4 dec. Googles core update i november pågick 10 till 24 nov, och decemberuppdateringen är aviserad men hade inte startat 11 dec. Avläsning 18 till 22 dec med 14 dagars data. Startar decemberuppdateringen väntar vi tills den är klar plus en vecka. Analysen ligger i `docs/analys-logiska-tester-2026-12-14.md`. Dess rekommendation att backa är upphävd av ägaren.
- **Noindex på prova- och startsidorna ligger kvar** (/verktyg/rekryteringstester/prova, /cv-mallar/prova, /skapa-brev/start, /verktyg/skapa-cv/start). SEO-strategen gjorde en ny bedömning 14 dec och kom fram till att besluten från 10 och 14 nov håller.
- **Rekryteringstester: hubben blir testsidan (väg a).** Provet görs direkt på /verktyg/rekryteringstester, med uppgift 1 renderad på servern och andel rätt och nivå i slutet. Allt läggs till som tillägg, och H1, rubriker och text står kvar. /prova ligger kvar som noindex för artiklarnas länkar.
  - Hubben äger rekryteringstester, rekryteringstest, begåvningstest gratis och gratis rekryteringstest.
  - logiska-tester behåller sina gratisord.
  - Byggs under julen och går live tidigast 7 jan, eller cirka 12 jan om logiska-tester backas 22 dec.
  - Titeltestet ("Gratis logiktest och rekryteringstester: öva på åtta testtyper") görs som eget steg cirka 14 dagar senare och kräver ägarens ja.
  - Egna testsidor per typ tas upp tidigast 9 feb, och bara om hubben inte är i topp 30 på "gratis logiktest".
- **Mallgalleriet för brev:** ägaren vill ha "CV och brev i samma design", inte "samma mall", så att ingen tror att de ligger i ett och samma dokument. Visningen av svaga och starka formuleringar ritas om (röda och gröna rutor är underkända). Det öppna beslutet är hur funktionen där Jobbcoachen skriver brevet åt användaren ska lyftas i galleriet. Gratismallarna Linne och Björk är gratis att skriva och spara brevet i, men nedladdningen är Premium. Ägaren avgör om formuleringen ska stå så eller om villkoret ska ändras.
- **Personlighetstestet:** detaljerna står i `docs/plan-personlighetstest-innehall-2026-12-14.md`. Avsnittet om vad som sparas kräver ägarens godkännande.

## 7. Det vi inte gör

- Inga kanoniska taggar mellan sidor med olika innehåll (avsnitt 0).
- Inget om färgtester, DISC eller typer.
- Ingen satsning på "cv" (27 100) eller "cv maker" (5 400) som egna mål i den här planen. cv.se har sitt namn som domän, och "cv" följer av att galleriorna och guiderna växer. "cv maker" är ett engelskt ord, och vi skriver svenska facktermer i gränssnittet.
- Inga titeländringar på sidor som har klick, utom sprak-i-cv där det inte finns några att förlora.
- Bakåtlänkar ingår inte här. De avgör mycket på "cv mall", där cvkungen har resume.io-nätverket bakom sig. Det är ett eget spår för ägaren.
