# Internlänkningen i omtaget av testklustret (2026-12-29)

Granskat: origin/main 46faf9b98 (omtaget live 29 dec). Koden lästes ur en kopia av origin/main, Läs vidare räknades fram med sajtens egen funktion (`valjLasVidare`) och omdirigeringarna lästes ur `next.config.ts` (214 st). Live: sajtkartan, /artiklar/shl-test, /artiklar/matrigma-test och /verktyg/rekryteringstester, fyra anrop. Search Console: sidadresser med # under 28 sep till 27 dec.

Märkning: **mätt** (koden, live-HTML, sajtkartan eller Search Console) och **bedömning** (vårt omdöme).

## Slutsats

**Ja, med två rättelser på hubben.** Internlänkningen är korrekt i allt som kan gå sönder: ingen länk i hela sajten går till en 301-källa, ingen går till en artikel som inte finns, alla hopplänkar mot klustret träffar en rubrik, sajtkartan är ren och shl-test har inlänkar (mätt). Ankarregeln hålls i alla 156 artiklar och 13 insikter (mätt). Brottet mot regeln sitter på hubben, där kortet "Personlighetstest" leder till guiden och inte till verktyget, och SHL-kortet på hubben pekar fortfarande på deduktivt-induktivt-test, fast planen 5.14 säger shl-test (mätt).

Svagheten är inte fel utan tunnhet. Typsidorna verbalt, numeriskt och spatial har en till två utlänkar var, och navet logiska-tester får länkar från bara 6 av de 16 logiksidorna (mätt). Det åtgärdas genom att länka ord som redan står i texten (avsnitt 3).

## 1. BLOCKERANDE fel

| # | Fel | Fil och rad (origin/main) | Exakt åtgärd | Märkning |
|---|---|---|---|---|
| B1 | **Ankarregeln 3.4.** Hubbens kort i GUIDER har rubriken "Personlighetstest" och texten börjar med "Femfaktormodellen". Hela kortet är en länk till /artiklar/personlighetstest-jobb-guide. Båda orden ägs av /verktyg/personlighetstest. Det är exakt den förväxling som planen tog bort när "Big Five" ströks ur guidens titel. Kortet fanns före omtaget. | `src/app/(public)/verktyg/rekryteringstester/page.tsx` rad 612 | Byt `rubrik: 'Personlighetstest'` till `rubrik: 'Personlighetstest vid rekrytering'` och texten till en som inte bär verktygets ord, till exempel `'Testen svenska arbetsgivare använder, exempel på påståenden och hur du svarar.'`. Adressen står kvar. | mätt (regeln), bedömning (effekten är liten men går rakt emot Big Five-beslutet) |

Inga andra blockerande fel i klustret (mätt):
- **301-källor:** noll länkar till de sex källorna, eller till någon annan av sajtens 210 exakta omdirigeringar, i MDX, insikter, /cv-exempel, /rakna-ut och komponenter. Ingen omdirigering har en av de sex som mål, och det finns inga kedjor.
- **404:** noll länkar till artiklar eller insikter som saknas.
- **Hopplänkar:** alla interna #-länkar mot klustret träffar ett id: sju inom sidorna och 17 mellan sidorna, varav två från hubben, bland dem `#adaptive-matrigma`, `#assessio-test`, `#matrigma-exempel-med-facit`, `#infor-provet`, `#logiktest-vid-rekrytering`, `#adept-15` och `#testet-for-lokforare`. Id:na finns också i live-HTML för matrigma-test.
- **Självlänkar:** inga.
- **Ankare som "klicka här" eller "läs mer" mot klustret:** inga.

**Fel utanför omtaget, som fanns före det och inte blockerar det:**
- `content/artiklar/personligt-brev-utbildning.mdx` rad 407. Hopplänken `#ladda-ned-vart-fardiga-exempel--personligt-brev-for-utbildning` har två bindestreck, men rubrikens id får ett. Rätta adressen till `#ladda-ned-vart-fardiga-exempel-personligt-brev-for-utbildning` (mätt).
- `content/artiklar/vad-ar-en-jobbcoach.mdx` rad 32. Länken går till `https://jobbcoach.ai` utan www och får därför en 308. Byt till `/` (mätt).

## 2. Saknas enligt planen (rättas i samma omgång)

| # | Vad | Fil och rad | Åtgärd | Märkning |
|---|---|---|---|---|
| P1 | Plan 5.14: "Hubbens text som kallar deduktivt-induktivt-test för SHL-sidan blir en länk hit." SHL-kortet i "Vilket test ska du göra?" länkar fortfarande till deduktivt-induktivt-test med texten "Deduktivt och induktivt test". | `src/app/(public)/verktyg/rekryteringstester/page.tsx` rad 570 | `artikel: { text: 'Så fungerar SHL-testet', href: '/artiklar/shl-test' }`. Deduktivt-induktivt-test har ändå två andra länkar från hubben (Våra prov och guidekorten). | mätt |
| P2 | Plan 4.2: gamla id:n behålls när rubriken behandlar samma sak. 48 hopplänkar som hade visningar i Search Console finns inte längre, med sammanlagt 17 062 visningar under 91 dagar. Störst är logiska-tester#vad-ar-ett-logiskt-test (2 371), #darfor-anvander-arbetsgivare-logiska-tester (1 806), alva-labs-logiktest#vad-ar-alva-labs-logiktest (1 733), matrigma-test#tre-exempeluppgifter-i-matrigma-stil-losta-steg-for-steg (1 664) och logiska-tester#logiktest-vid-rekrytering-nar-kommer-det-och-hur-gar-det-till (1 489). Flera av dem bytte id för att rubriken skulle ta emot en 301, och då krockar regeln med villkoret om stabila id i avsnitt 4. Planens stora id, matrigma-test#kan-man-ova-pa-matrigma-gratis, finns kvar. | matrigma-test, logiska-tester, alva-labs-logiktest, numeriskt, arbetspsykologiska | **Ingen åtgärd.** Det är inte trasiga internlänkar. En gammal hopplänk i sökresultatet landar högst upp på rätt sida, och Google läser in de nya id:na vid nästa genomsökning. | mätt (id och visningar), bedömning (åtgärden) |

## 3. Förbättringar som bara lägger till länkar (ingen text eller rubrik ändras)

Planen (avsnitt 7) låser omtagets sidor efter släppet. Släppet gick live i dag, och Google har inte läst om sidorna än. Bedömning: gör de här länkarna nu, i samma omgång. Annars väntar de till efter nästa kärnuppdatering. I varje fall länkas ord som redan står på sidan.

| # | Sida, rad | Ord som får länk | Mål | Varför |
|---|---|---|---|---|
| F1 | verbalt-test-guide, rad 155, 161 och 167 (tabellen över leverantörer) | "SHL", "Aon, tidigare cut-e", "Talogy, tidigare Cubiks" | shl-test, aon-cut-e-test, cubiks-logiks-test | Typsidan länkar i dag inte till någon leverantör, men alla tre har ett verbalt deltest. Sidan har en enda utlänk (mätt) |
| F2 | numeriskt-test-guide, rad 198 | "Talogy, tidigare Cubiks" | cubiks-logiks-test | Aon och SHL är redan länkade på rad 215. Cubiks får sin första länk från en typsida (mätt: 2 sidor in i dag) |
| F3 | matrislogik-test-guide, rad 29 | "logiska tester" | logiska-tester | Exakt huvudord mot ägaren. Navet saknar länk från matrislogiksidan |
| F4 | talserier, rad 47 | "logiktest vid rekrytering" | logiska-tester#logiktest-vid-rekrytering | Samma ankare som arbetspsykologiska-tester använder |
| F5 | logiskt-test-figurer, rad 39 | "begåvningstest" | /verktyg/rekryteringstester | Ankaret ägs av hubben enligt 3.4 |
| F6 | alva-labs-logiktest, rad 64 | "logiktest" (i "ett personlighetstest och ett logiktest") | logiska-tester | Navet saknar länk från Alva-sidan |
| F7 | Hubben, GUIDER (tillagt kort) | nytt kort "Logiktest med exempel och lösningar" | logiktest-exempel-med-losningar | Övningsarket är den enda logiksidan som hubben inte länkar till (mätt i live-HTML) |
| F8 | logiskt-test-figurer, frontmatter `tags` | lägg till "logiktest" | ingen länk, men Läs vidare | Sidan har inga taggar gemensamma med någon annan sida. Därför fyller Läs vidare på med alva-labs-personlighetstest, bla-personlighet och rod-personlighet, alltså personlighetssidor under en figurseriesida (mätt). Med taggen väljs logiksidor. Taggen syns som ämnesetikett |

**Följer efter kärnuppdateringen, eftersom ett ord måste läggas till:** rotation-test-guide, numeriskt-test-guide, verbalt-test-guide, shl-test, aon-cut-e-test, i-prov och ordforstaelse-test saknar länk till navet. Ordet "logiktest" står inte i deras brödtext. shl-test saknar också länk till logiskt-test-figurer (Verify har ett induktivt deltest) och till verbalt-test-guide. cubiks-logiks-test saknar länk till logiskt-test-figurer (Logiks har en abstrakt del). Varje länk kräver en tillagd mening (bedömning).

## 4. Tabell per sida

**Kolumnerna**
- **In, artiklar:** antal andra artiklar med en länk i brödtexten (antal länkar). Det står i parentes hur många av dem som ligger utanför klustret.
- **Hubben:** länkar från /verktyg/rekryteringstester i live-HTML.
- **LV:** hur många artiklars Läs vidare som visar sidan.
- **Ut:** antal mål i klustret plus närliggande sidor.
- **Nav** och **Hubb:** om sidan själv länkar till logiska-tester respektive hubben i brödtexten.

Hubben står i menyn och i Läs vidare-blockets verktygslista på varje sida (mätt), så alla sidor har en länk dit genom mallen.

| Sida | In, artiklar | Hubben | LV | Ut | Nav | Hubb | Saknas / fel |
|---|---|---|---|---|---|---|---|
| matrigma-test | 9 (13), 2 utanför | 2 | 5 | 6 | ja | mall | Inget. Tar emot tre 301:or. Alla gamla länkar är bytta till #-id (mätt) |
| logiska-tester (navet) | 8 (10), 2 utanför | 3 | 1 | 17 | – | ja | Får länkar från bara 6 av 16 logiksidor. F3, F4 och F6 |
| alva-labs-logiktest | 6 (6), 1 utanför | 3 | 2 | 4 | nej | mall | F6 |
| aon-cut-e-test | 6 (7), 1 utanför | 3 | 1 | 8 | nej | mall | Länk till navet först efter kärnuppdateringen |
| cubiks-logiks-test | **2 (3)**, 0 utanför | 1 | 4 | 5 | ja | mall | Få inlänkar men inte noll. Rapportens krav (länk från logiska-tester) är uppfyllt. F1 och F2 ger två till |
| shl-test (ny) | **4 (5)**, 0 utanför | 1 | 5 | 4 | nej | mall | P1. F1. Har inlänkar från deduktivt, logiska-tester, numeriskt och personlighetsguiden. Står i sajtkartan |
| map-test-personlighetstest | 7 (7), 3 utanför | 2 | 2 | 5 | – | mall | Inget |
| matrislogik-test-guide | 8 (10), 0 utanför | 2 | 2 | 5 | nej | mall | F3 |
| deduktivt-induktivt-test | 5 (7), 0 utanför | 3 | 1 | 5 | nej | mall | Inget som går att lägga till utan ny text |
| rotation-test-guide | 3 (4), 0 utanför | 2 | 4 | **1** | nej | mall | Tunn ut (bara i-prov). Länk till navet efter kärnuppdateringen |
| numeriskt-test-guide | 7 (8), 0 utanför | 2 | **0** | 2 | nej | mall | F2 |
| verbalt-test-guide | 6 (7), 0 utanför | 2 | **0** | **1** | nej | mall | F1 |
| talserier | 8 (9), 0 utanför | 2 | 7 | 4 | nej | mall | F4 |
| ordforstaelse-test | 6 (7), 1 utanför | 2 | 1 | 5 | nej | ja | Inget |
| logiskt-test-figurer | 3 (3), 0 utanför | 1 | 1 | 5 | ja | ja | F5 och F8. Ingen länk till någon leverantör |
| logiktest-exempel-med-losningar | 7 (7), 0 utanför | **0** | 2 | 8 | ja | mall | F7 |
| i-prov | 9 (13), 3 utanför | 4 | 4 | 7 | nej | mall | Inget |
| arbetspsykologiska-tester | **2 (2)**, 1 utanför | 1 | 4 | 16 | ja | ja | Få inlänkar i brödtext. Sidan är jämförelsegrupp i planen, så inga tillägg på den. Inlänkar se avsnitt 5 |
| personlighetstest-jobb-guide | 15 (15), 8 utanför | 2 | 3 | 7 | – | mall | B1 (hubbkortet med fel ankare) |
| alva-labs-personlighetstest | 5 (5), 3 utanför | 0 | 2 | 7 | – | ja | Länkas från /verktyg/personlighetstest |
| tester-hos-myndigheter | 4 (5), 2 utanför | 2 | 2 | 7 | ja | mall | Inget |
| /verktyg/rekryteringstester | 31 (32), 26 utanför | – | – | 23 artiklar | – | – | B1, P1, F7 |
| /verktyg/personlighetstest | 15 (19), 10 utanför, plus menyn | 0 artiklar ut till den, länk i text på rad 1300 | – | 4 artiklar | – | – | Inget. Ankarna "guiden om personlighetstest vid rekrytering", "MAP-testet från Assessio" och "Alva Labs personlighetstest" följer regeln |

**Systersidor (mätt)**
- Leverantör till testtyp:
  - Matrigma och Alva länkar till matrislogik.
  - Aon länkar till numeriskt, verbalt, deduktivt, talserier och matrislogik.
  - Cubiks länkar till verbalt och numeriskt.
  - SHL länkar till deduktivt och numeriskt.
  - I-prov länkar till ordförståelse, spatial och talserier.
- Testtyp till leverantör:
  - Deduktivt länkar till Aon och SHL.
  - Numeriskt länkar till Aon och SHL.
  - Matrislogik länkar till Matrigma, Alva och Aon.
  - **Verbalt och figurer länkar inte till någon leverantör** (F1, och det som väntar till efter kärnuppdateringen).

**Ankarregeln, gränsfall (bedömning, inga fel):**
- `tester-hos-myndigheter` rad 185, "personlighetstestet": länken går till guiden. Det är inte det exakta huvudordet, och raden fanns före omtaget.
- `map-test-personlighetstest` rad 205, "personlighetstest i jobbsammanhang": länken går till guiden. Ankaret är beskrivande.

Båda kan stå kvar.

## 5. Länkar in från resten av sajten

**Mätt:**
- Hubben har inlänkar från 26 artiklar utanför klustret, de flesta intervjuartiklar.
- /verktyg/personlighetstest har inlänkar från tio sådana artiklar: färgsidorna, intervjuartiklarna och en insikt.
- Navet logiska-tester har bara två: nyexad-ai-forsta-jobbet och stanine.
- arbetspsykologiska-tester har en: ai-rekrytering-sverige.
- Inga CV- eller brevsidor och ingen /cv-exempel- eller /rakna-ut-sida länkar in i klustret. Där finns inget naturligt ämne, så vi föreslår inga länkar (bedömning).

**Kan läggas till nu (inte kontrollsidor och inte testsidor):**
- `verifierade-testresultat-vs-cv`, rad 59 ("öva innan, i övningsläge"): lägg till en mening med länken "logiktest" till logiska-tester. Det är också en av de åtta artiklarna utan inlänkar i den tekniska rapporten, så den behöver själv en länk in, till exempel från arbetspsykologiska-tester efter kärnuppdateringen (bedömning).
- `jobbcoach-online` rad 373 och `vad-ar-en-jobbcoach` rad 657 räknar upp testtyperna i löptext. Ordet "matrislogik" kan länkas till matrislogik-test-guide. Värdet är lågt, eftersom det är varumärkessidor (bedömning).
- Insikten `kognitiva-tester-rekrytering-forskning` skrivs för rekryterare. En länk till kandidaternas övningssidor passar inte tonen där. Vi avstår (bedömning).

**Kontrollsidor, efter nästa kärnuppdatering (ändra inget före):**

| Sida | Förslag |
|---|---|
| olika-intervjutyper-tekniker, rad 259 | "logiska förmågetester" kan bli en länk till logiska-tester, helst med ankaret "logiktest". Det är navets enda naturliga inlänk från en stark intervjuartikel |
| stanine-testresultat, rad 167 | Ankaret "Tips inför logiktest: vad forskningen säger om övning" är den gamla sidans titel men pekar nu på logiska-tester#infor-provet. Korta till "inför logiktestet" |
| arbetsintervju-guide eller kompetensbaserad-intervju-star-metoden | En mening om att tester ofta kommer före eller efter intervjun, med länken "arbetspsykologiska tester" till arbetspsykologiska-tester. Den har i dag bara en inlänk i brödtext |
| färgsidorna | Länkar redan till guiden, MAP, Alvas personlighetstest och verktyget. Inget behövs |
| krav-for-att-bli-polis | Länkar redan till i-prov fyra gånger och till ordförståelse och myndigheter. Inget behövs |

## 6. Brödsmulor och BreadcrumbList

- **Artiklarna (mätt):** den synliga brödsmulan (`ArtikelHjalte`) och BreadcrumbList (`artiklar/[slug]/page.tsx` rad 671) är båda Hem › Artiklar › sidans H1. I live-HTML för shl-test står de i serverns HTML och stämmer. Strukturen är platt för alla artiklar, och planen 3.1 säger att schemat inte ändras i släppet. Ingen åtgärd. En nivå "Rekryteringstester" i smulan vore en strukturändring och kan prövas efter kärnuppdateringen (bedömning).
- **Verktygssidorna (mätt):** den synliga smulan är Hem › Verktyg (/funktioner) › Rekryteringstester respektive Personlighetstest, och den stämmer. Men **BreadcrumbList saknas i serverns HTML på hubben**. `src/components/Breadcrumb.tsx` är en klientkomponent som lägger in JSON-LD med `next/script`, så den kommer först efter hydreringen. Google renderar JavaScript och ser den troligen, men det säkra är serverns HTML. Felet är inte blockerande och fanns före omtaget. Förbättring: rendera `<script type="application/ld+json">` direkt i en serverkomponent (bedömning om effekten).

## 7. Sajtkartan (mätt live, 420 adresser)

- Alla 21 artiklar och båda verktygssidorna finns med, och shl-test har lastmod 2026-12-28.
- Ingen av de sex 301-källorna finns med.
- Ingen adress i sajtkartan finns bland sajtens omdirigeringar.

## Avläsning

- 2 feb, samtidigt med planens avläsning: kontrollera i Search Console under Länkar att shl-test och cubiks-logiks-test har interna länkar registrerade.
- Kontrollera i URL-inspektionen att hubbens BreadcrumbList syns i den renderade HTML:en.
