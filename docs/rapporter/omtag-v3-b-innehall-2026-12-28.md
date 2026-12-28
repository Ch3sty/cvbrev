# Omtag v3, agent B: innehåll och egen data per befintlig sida (2026-12-28)

Underlag till C:s plan v3. Inget är ändrat på sajten. Läst: plan v2, mina rapporter omtag-tester-b-*.md, C:s sökordskarta (omtag-v3-c-sokordskarta-2026-12-28.md), artiklarna på origin/main (56d419d5) och verktygssidan för personlighetstestet. Sju nya aggregerade SELECT mot produktionen (ägaren och testkontona undantagna via `admin_undantagna_konton()`, inga personuppgifter hämtade, en fråga åt gången).

Märkning: **mätt** (våra data), **Google** (Googles dokumentation), **etablerat** (bred samsyn), **bedömning** (mitt omdöme).

---

## 1. Svaret först

1. **Jag håller med C om att taken ska bort och ersättas av täckningslistor.** Men flera av C:s "saknade" underteman finns redan på sidorna: syllogismer (deduktivt-induktivt-test har två avsnitt), Ravens progressiva matriser (matrislogik har ett avsnitt), mönstring och polisens prövning (i-prov har båda som H2) och femfaktormodellen (verktygssidan har ett helt avsnitt och MBTI-jämförelsen). Problemet där är inte innehållet utan att ordet saknas i titel, H1 eller H2, eller att avsnittet ligger för långt ned (mätt i koden). Åtgärden är omdisponering och rubriker, inte mer text. Då blir det inte utfyllnad.
2. **Längden ska följa det vi kan fylla med verkligt värde.** Det som har värde: ritade uppgifter med lösning, leverantörens egna uppgifter i tabell med källa per rad, myndigheternas uppgifter, och vår egen data där den håller tröskeln. Det som blir utfyllnad: veckoplaner, tidsstrategi i flera avsnitt, "om det gick dåligt", "vanliga misstag" och allmänna råd på varje sida. Med den regeln landar matrigma-test på 2 500 till 3 000 ord, inte 3 500 (avsnitt 3).
3. **Egen data: inget nytt räcker för C:s nya underteman.** Syllogismer per undertyp (33 avslutade deduktiva test från cirka 20 personer), Big Five-fördelning (59 inloggade test från 46 personer plus 20 publika), mönstringens deltest (8 prov från 2 personer) och Ravens (vi har inga Raven-uppgifter, bara egna matriser) ligger alla under tröskeln eller är fel sak att mäta (mätt). De nya avsnitten bärs av egna ritade uppgifter och primärkällor, inte av siffror.
4. **D1 är enklare än planen tror.** Gratisprovet i matris har 1 140 prov i bankversion v3 (14 okt till 28 dec) och bara 8 i v1, ingen v2. Fördelningen 0 till 5 rätt: 42, 49, 172, 232, 357, 288. Snitt 3,47, 25,3 % alla fem rätt (mätt). Versionsfrågan i plan v2 löses genom att publicera v3 ensam.
5. **Ny begränsning i dataregeln:** gratisproven (prov_utfall) sparar inget konto och ingen IP, så antal personer går inte att räkna där (mätt, tabellens kolumner). Femregeln kan bara prövas på inloggade data. Metodraden för D1 och D6 till D8b ska säga "prov, inte personer; samma person kan ha gjort provet flera gånger".

---

## 2. Dataläget efter dagens frågor (mätt, 28 dec)

| Fråga | Resultat | Slutsats |
|---|---|---|
| Gratisprov per typ och bankversion | matris v3 1 140 (snitt 3,47), v1 8; talserie 56 (2,70); I-prov 54 (3,28 av 6); figurserie 42 (2,76); deduktiv 30 (3,07); spatial 27; numerisk 21; ordförråd 19; verbal 17 | D1 publiceras på v3 ensam. Övriga som i plan v2. Talserie, deduktiv och spatial har inga nya prov sedan 11 till 18 dec, så de växer inte förrän trafiken kommer tillbaka |
| Deduktiv inloggat per nivå | grund 9 test/6 personer, nivåkoll 13/13, pass 10/4, expert 1/1. Totalt cirka 33 test | Undertyp (syllogism, villkor, sanningssägare) per uppgift: **för litet**. D12 (mediantid 64 s, 34 test) står kvar som i v2 |
| Big Five | Inloggade 59 avslutade, 46 personer (21 maj till 28 dec). Publika 20 med resultat, 18 IP-hashar | Fördelning: **för litet** (under 100). Snitt per faktor är över 30 men blandar normversioner och självvalda jobbsökande, och poängen är redan normerade mot en annan grupp. Det säger inget läsaren kan använda. **Publiceras inte.** Publika prov har ett utgångsdatum (`expires_at`), så underlaget växer inte av sig självt. Det är en fråga om datalagring som jag inte rör |
| I-prov inloggat | iprov-prov 8 test, 2 personer | Mönstringsdata per deltest: **för litet** |
| Matris inloggat | cirka 500 avslutade test i sju varianter, grundtestet ensamt 191 test/147 personer | D2 till D5 håller femregeln med god marginal. Ravens-avsnittet länkar till D2-tabellen men kallar aldrig siffrorna Raven-data |

---

## 3. Per sida i prio 1

Format per sida: C:s förslag och min ställning, vad bara vi har, fakta att verifiera mot primärkälla, svaga påståenden i dag, konvertering.

### 3.1 matrigma-test (tar emot adaptive-matrigma, matrigma-exempel-med-facit, assessio-test)

**Längd: håller med om att taket ska bort, invänder mot 3 500.** 2 500 till 3 000 ord löptext plus de tio uppgifterna (bedömning).
C:s åtta teman, prövade mot vad vi kan fylla:

| Tema (C) | Verkligt värde? | Form |
|---|---|---|
| Gratis och öva | Ja: provet och de tio ritade uppgifterna med lösning | Provet först, uppgifterna som eget H2 |
| Assessio test | Ja: vad inbjudan innehåller, Bloom och Ascend som namn i mejlet, ordning Matrigma före MAP | H2 "Assessio test: …", 250 till 400 ord, länk till MAP |
| Adaptiv Matrigma | Ja: manualens beskrivning, tidsgräns per uppgift, varför det känns svårt | H2 med "adaptiv Matrigma", 300 till 450 ord. Behåll tabellen klassisk mot adaptiv |
| Facit och exempel | Ja, de tio uppgifterna | Ingår ovan |
| Tid, 12 minuter | Delvis: en tabellrad och två meningar | Ingen egen rubrik |
| Problemlösningstest | Nej, det är ett namn | En mening i svaret först |
| Fusk | Ja, kort: manualens råd om övervakat omtest och vad som räknas som fusk | H3 eller FAQ, högst 120 ord |
| Resultat och C-skalan | Ja: manualens fördelning per steg | Behåll tabellen, kortare text, länk till stanine |

Stryks som utfyllnad: veckoplanen och dess HowTo-dubblett, "Tidsstrategi", "Om det gick dåligt", "Vanliga misstag", "Gå in i Matrigma förberedd", länklistan.

**Bara vi har:** tio egna ritade matriser med steg-för-steg-lösning; D3 som en avgränsad mening; D4 (svåraste uppgiften, 12 av 28 rätt) ritad, facit bara enligt ägarbeslut 1; tabellen klassisk mot adaptiv ur manualen med omtestdatan (97 studenter, 20,5 till 20,9 rätt). Ingen svensk konkurrent har både uppgifter med lösning och manualens siffror (bedömning, ur rapporten 2026-12-21).

**Verifiera mot Assessio (kandidatsidan, hjälpcentret, tekniska manualen):**
- Att den adaptiva versionen slutar när tolv minuter gått, eller efter ett fast antal uppgifter (FAQ:n säger det förra).
- "Instruktionerna finns på ett knappt trettiotal språk".
- Psykologiförlaget grundat av Sveriges Psykologförbund 1954.
- "Resultat kan inte återanvändas mellan företag av dataskyddsskäl" och "lagras vanligen två år". Det är Assessios villkor, inte våra, men citatet ska stämma ordagrant.
- Citaten från Petri Kajonius och Anders Sjöberg i Chefstidningen: länk och ordalydelse. Kan de inte beläggas, stryks de.

**Svagt eller fel i dag:**
- "MAP-formatet kan du prova i vårt personlighetstest" är fel. Vårt test bygger på IPIP-påståenden, inte på MAP:s format. Ska bli "ett personlighetstest på samma modell", och bara om Assessio själva skriver att MAP bygger på femfaktormodellen (verifieras).
- "Så gick det på provet" (ProvUtfall) ska bort enligt plan v2.

**Konvertering:** första uppmaningen efter provet: "Spara resultatet och lägg in ditt provdatum" (test_planer med mitt_test=matrigma, 43 av 89 planer gäller Matrigma, mätt). Det är den naturliga nästa handlingen för den som har en inbjudan. Andra uppmaningen i slutet: hela simuleringen med konto.

### 3.2 alva-labs-logiktest

**Längd: delvis enig.** 1 800 till 2 200 ord, inte 2 500. Alvas egna källor (hjälpcentret, produktsidan) räcker för format, skala 1 till 10, omtest och 24 månader, inga diagonaler. Utöver det bär ritade uppgifter längden. Mer text om Alva blir omskrivning av samma hjälpartiklar (bedömning).

**Bara vi har:** tre ritade uppgifter i Alvas format (rader och kolumner, aldrig diagonalt) med lösning i stället för dagens textexempel; Alvas regler i en tabell med källa per rad; D3-meningen avgränsad.

**Verifiera mot Alvas hjälpcenter:** description säger "20 matrisuppgifter med två minuter var" medan brödtexten säger att testet är adaptivt. Båda kan stämma, men antal, tid per uppgift och om antalet är fast ska stå exakt som hjälpartikeln. Skalan 1 till 10, giltighet och omtest: ordagrant mot hjälpcentret.

**Stryks:** "Tips inför", "Vanliga misstag", "Testet är en del av helheten".

**Konvertering:** provet (matris) och provdatum med mitt_test=alva (19 planer).

### 3.3 logiska-tester (tar emot logiktest-tips, logiktest-arbetsintervju)

**Enig med C:** 1 800 till 2 500 ord, "Logiktest" först i titel och H1, eget avsnitt om logiskt tänkande.
**Logiskt tänkande med verkligt värde:** en definition och tre korta egna uppgifter i olika typer (talserie, villkor, matris) med lösning. Inga råd om "träna hjärnan" utan källa.

**Bara vi har:** D1 med v3-siffrorna ovan (n=1 140 prov, 14 okt till 28 dec 2026). Citerbar mening: "Av 1 140 gratisprov i matrislogik på jobbcoach.ai fick 25,3 procent alla fem rätt (14 oktober till 28 december 2026)." Metodraden säger prov, inte personer. Tabellen testtyp × leverantör × tid × skala med länkar.

**Verifiera:** varje rad i leverantörstabellen mot leverantörens egen sida (inte mot våra andra artiklar). Schmidt och Hunter: hänvisa till originalet (1998) eller stryk siffror som inte står där.

**Stryks:** "Öva gratis hos oss", "Gratis logiktest: här kan du öva", "Övningsguider per testtyp" som länklista, ProvUtfall-blocket (ersätts av D1-figuren).

**Konvertering:** provet direkt, sedan nivåkoll med konto.

### 3.4 aon-cut-e-test (tar emot aon-personlighetstest)

**Längd: enig med C, 2 500 till 3 000.** Modulerna är verkligt olika test, och sidan har redan ett avsnitt och ett eget exempel per modul (scales numerical, verbal, switchChallenge, gapChallenge 4x4 och 5x5, induktiva scales). Det som stryks är förberedelseplanen, "Vanliga misstag" och "Testet är en del av helheten", inte modulerna.

**Med villkor:** MapTQ och ADEPT-15 får bara den text som Aons egna sidor bär. ADEPT-15 har underlag på den omdirigerade sidan (sex arbetsstilar, 15 aspekter, cirka 25 minuter) och kan flyttas som ett H2 på 300 till 400 ord. MapTQ ska bara stå med om Aon själva beskriver testet offentligt; annars en tabellrad.

**Bara vi har:** egna exempeluppgifter per modul, gapChallenge 5x5 med lösning, DNV-certifieringen per modul och språkversion (redan granskad i november).

**Verifiera:** lokförarvinkeln bygger på Järnvägar.nu (branschsajt). Byt till Transportstyrelsens föreskrift om yrkespsykologisk kompetens eller utbildarens egen sida, eller skriv det som det är: "enligt branschsajten". Att lokförartestet är just Aons ska bara stå om en primärkälla säger det.

**Konvertering:** modulprovet där vi har motsvarande typ, och provdatum med mitt_test=aon. Lokförar-raden i kontot ("Mitt test: Lokförare") är en naturlig uppmaning i det avsnittet.

### 3.5 i-prov

**Längd: enig med C, 2 500 till 3 000, men av ett annat skäl.** Sidan har redan avsnitten om mönstring, polisens prövning, kraven, IQ-frågan och UNIQ, med myndighetskällor (mätt). Det som saknas är ordningen: "Mönstringens tester" ligger efter alla sex deltester. Flytta det direkt efter svaret först och provet, med "mönstring" i H2. Skriv inte mer om mönstringen än Plikt- och prövningsverket och Pliktguiden belägger.

**IQ test mönstring (140 + 110 + 70):** svaret finns redan i "Är I-provet ett IQ-test?". Lägg till en mening om att skalan är 1 till 9 och att kravnivån sätts per befattning, med källa. Hitta inte på krav per befattning om myndigheten inte publicerar dem.

**Bara vi har:** det publika I-provet med en uppgift per deltest i provets ordning, D7 (54 prov, snitt 3,28 av 6, 10 nov till 26 dec), och en löst uppgift per deltest.

**Svagt i dag:** formatfakta från andrahandskällor: Nyheter24 (tio till sex deltest), taktisk.se (70 minuter, linjärt), en uppsats vid Örebro universitet och Kvalitetsmagasinet (adaptivt). Sidan säger själv att uppgifterna går isär. Sök först Plikt- och prövningsverkets egna sidor och årsredovisningen. Finns ingen primärkälla, stå kvar med "uppgifterna går isär" och ange vem som säger vad.

**Verifiera:** Riksrevisionens 78 och 82 procent (rapportens nummer och sida), polisen.se om spärr- och giltighetstider, rutan om 2027 mot Polisens pressmeddelande 14 dec.

**Konvertering:** I-provets smakprov finns, sedan I-provets provläge med konto.

### 3.6 deduktivt-induktivt-test

**Enig om definitionen först. Invänder mot att syllogismer "saknas".** Sidan har "Alla, några och ingen" och "Syllogism: inga och några i samma uppgift" (mätt i koden). Gör om rubriken till "Syllogismer: …" med en definition i första meningen, och flytta den högre. 1 500 till 2 000 ord.

**Ingen ny data:** undertyp per uppgift är för litet (avsnitt 2). D8b och D12 som i plan v2, märkta "litet underlag".

**Verifiera:** vilka deduktiva test SHL och Aon har, mot deras egna sidor (SHL Verify Deductive Reasoning, Aon scales lst).

### 3.7 matrislogik-test-guide (datahem)

**Enig med C om Ravens, men som rubrik på befintligt innehåll.** "Progressiva matriser: formatet bakom testen" nämner redan John C. Raven. Byt till en rubrik med "Ravens progressiva matriser" och lägg till de tre formerna (Standard, Advanced, Coloured) och utgivaren, belagt med utgivarens egen sida eller Ravens originalpublikation. Vi har inga Raven-uppgifter och säger det rakt ut.

**Bara vi har:** D2 till D5, när analysskriptet är granskat. Det är sidans stora tillgång: andel rätt och mediantid per mönsterfamilj på cirka 500 test.

### 3.8 rotation-test-guide (spatial förmåga)

**Enig med C** om att "vad betyder" och "hög" ska stå kvar. **Invändning om "nedsatt spatial förmåga":** det är ett hälsoämne. Antingen en kort mening med en vårdkälla (1177 eller motsvarande) och hänvisning till vården, eller ingenting. Plan v2 strök 1177 som utfyllnad; den ska bara tillbaka om avsnittet om nedsatt förmåga står kvar. 1 200 till 1 600 ord.

**Ingen egen data** (spatial 27 gratisprov och 26 inloggade test, under tröskeln).

### 3.9 /verktyg/personlighetstest (tillägg, prio 1)

**Enig om prio 1. Invänder mot att avsnittet behöver skrivas.** Sidan har redan "Bygger på femfaktormodellen (Big Five)", faktorerna med engelska namn, IPIP-källan, MBTI-jämförelsen och frågan "Finns det ett gratis Big Five-test på svenska?" (mätt i koden). Det som saknas är ordet i titel och H1. Förslag: titel och H1 med "Big Five" eller "femfaktormodellen" (ägarbeslut, titeln byttes 15 dec), och rubriken på avsnittet blir en definition: "Femfaktormodellen: de fem faktorerna". Inga nya stycken behövs.

**Bara vi har:** ett svenskt Big Five-test på IPIP, 20 påståenden utan konto och 50 med konto. Ingen egen fördelning (avsnitt 2).

**Verifiera:** "samma modell som MAP" och att Alva Labs personlighetstest bygger på femfaktormodellen, mot Assessios och Alvas egna sidor. Exempelpersonen Sara ska vara tydligt märkt som påhittat exempel i vyn (koden räknar den ur exempelrapporten; jag har inte sett hur märkningen ser ut renderad).

**Konvertering:** finns och är rätt: 20 påståenden, sedan 50 med konto.

### 3.10 Övriga sidor

| Sida | Ställning till C | Bara vi har | Verifiera eller stryk |
|---|---|---|---|
| cubiks-logiks-test | **Invänder mot hel mall.** Talogys egna sidor räcker för cirka 1 200 till 1 500 ord med tre egna lösta uppgifter. Säker volym cirka 500 | Tre egna uppgifter, en per del | Frågor och tider för Intermediate och Advanced mot Talogy |
| map-test-personlighetstest | Enig, varsam | Inget eget utöver länken till vårt test | Att MAP bygger på femfaktormodellen, mot Assessio |
| personlighetstest-jobb-guide | Enig, 1 200 till 1 500, ankaret "Big Five-test" till verktyget | Tabellen över arbetsgivarnas test | Egna exempelpåståenden, aldrig leverantörernas |
| arbetspsykologiska-tester | Enig, 1 500 till 2 000, med ett kort exempel per typ som länkar till typsidan | Rättigheter och DNV-certifiering i tabell | Inget nytt |
| talserier, ordforstaelse-test, logiskt-test-figurer | Enig, varsam | D6 och D8 som i v2 | Inget nytt |
| verbalt, numeriskt | Enig | D10 på verbalt | Numeriskt utan data |
| logiktest-exempel-med-losningar | Enig | 20 graderade uppgifter | Inget nytt |

---

## 4. Konvertering i innehållet, gemensamt

- **Provet är konverteringen.** På leverantörssidorna är nästa steg efter resultatet "lägg in ditt provdatum" (test_planer finns och används: 89 planer, mätt), inte ett pris.
- Högst två uppmaningar, ingen Premium-rad före första H2, som plan v2.
- Nämn inte Premium i löptext i avsnitt som svarar på en sakfråga (till exempel lokföraravsnittet i dag: "resten ingår i Premium"). Det hör till uppmaningen i slutet.

## 5. Prio 2 och 3: har vi något som gör en ny sida unik?

| Förslag | Vad vi har | Min ställning |
|---|---|---|
| SHL-sida (prio 2) | Deduktivt, numeriskt och verbalt prov som motsvarar Verify-delarna | Enig med C om prio 2. Unikt bara om sidan har egna uppgifter per del; SHL:s fakta ur deras kandidatsidor |
| IQ och Mensa (prio 2 eller 3) | Matrisbanken, D1 på 5 uppgifter | **Ett ärligt IQ-tal kan vi inte ge.** Det kräver normgrupp och standardiserat urval (etablerat). Det vi ärligt kan ge: ett längre tidsatt matrisprov (D20, kräver bygge) med resultatet som placering mot andra som gjort samma prov på jobbcoach.ai, med raden "det här är inget IQ-tal", och en förklarande del om vad ett IQ-tal är och vad Mensas antagningsprov kräver (verifieras mot Mensa Sverige). Fördelningen får visas först efter 100 prov. Intentionen är ett tal, så sidan riskerar att inte tillfredsställa sökningen. Prio 3, efter D20 och ägarens SERP-avläsning |
| Färgtest utan konto (prio 3) | Färgen räknas i dag ur Big Five-svaren bakom konto (`raknaFarg`); 8 inloggade test med färg (v2) | Produktmässigt möjligt eftersom 20 påståenden utan konto redan ger Big Five-poäng. Ingen egen färgdata att visa. Färgsidorna är kontroll, så efter nästa kärnuppdatering. Egna påståenden, inga DISC-frågor |
| Big Five-statistik | 59 + 20 test | Nej, under tröskeln |
| Predictive Index, Thomas GIA | Inga motsvarande prov i det formatet | Inte före D20 eller ett blandprov |

## 6. Där jag är oenig med C

1. Syllogismer, Ravens, mönstring och femfaktormodellen finns redan som innehåll. Åtgärden är rubrik, ordning och titel, inte nya avsnitt.
2. matrigma-test 2 500 till 3 000, inte 3 500. Tre av C:s åtta teman (tid, problemlösningstest, fusk) bär bara en mening till ett kort stycke.
3. alva-labs-logiktest 1 800 till 2 200, inte 2 500, eftersom Alvas källor tar slut före det.
4. cubiks-logiks-test: inte hel mall, 1 200 till 1 500.
5. "Nedsatt spatial förmåga" är ett hälsoämne: vårdkälla eller ingenting.
6. Gratisprovens n kan aldrig räknas i personer. Metodraden måste säga det, och femregeln gäller bara inloggade data.

## Säkerhet

- Hög: siffrorna i avsnitt 2 (mätt i dag).
- Hög: att underteman redan finns på sidorna (läst i koden på origin/main).
- Medel: ordspannen (bedömning, beroende av vad SERP-avläsningen visar).
- Låg: om en IQ-sida utan IQ-tal kan tillfredsställa sökningen.
