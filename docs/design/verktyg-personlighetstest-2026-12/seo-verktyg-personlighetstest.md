# /verktyg/personlighetstest: SEO-avstämning inför omdesignen

Datum 2026-12-15. SEO-agenten (Opus 5.5). Inget i repot ändrat.

**Underlag:** live-HTML hämtad 2026-12-15 (title, H1 till H3, länkar, JSON-LD, 3 300 ord), koden på origin/main add9c6b3 (`page.tsx`, `layout.tsx`, `personlighetsprov-copy.ts`, `Personlighetsprov.tsx`, `innehall/nivaer.data.ts`), Search Console 2026-09-15 till 2026-12-13 per fråga för verktyget, guiden, MAP, färghubben och rekryteringstester, Keyword Planner fil a och b, `docs/plan-personlighetstest-innehall-2026-12-14.md`, `docs/plan-artiklar-personlighet-2026-12.md` (1b.3 till 1b.5, P8), `docs/plan-personlighet-resultat-2026-12.md`, `beslut-premium-personlighet-2026-12-15.md`, `copy-personlighet-2026-12-15.md` (I1 till I3) och `docs/qa/seo-genomgang-rekryteringstester-2026-12.md` (grenen seo/rekryteringstester-genomgang). Konkurrenter lästa i dag: 16personalities.com/sv, cv-mallen.se/gratis-personlighetstest, utbildning.se/personlighetstest, logiktester.se/personlighetstest, SVT Rapports artikel om kritiken mot personlighetstester (via sökning).

## Kort svar till ägaren

Nej, inte än. Sidan har rätt innehåll för att vara bäst i SERP:en på "personlighetstest", men den gör tre saker fel:

1. **Den beskriver ett resultat som inte längre finns.** Sedan P5 den 15 december visar snabbtestet "troligen mer omtänksam" med ett orange band och raden "Kan läsas som...". Sidan säger på sju ställen att du får "bandord: hög, mitt emellan eller låg", visar ett hjältekort i det gamla formatet, har en tabell med de femton gamla rekryterarraderna och lovar saker efter kontot som nu kräver 30 påståenden till. Sara är dessutom tre olika personer på samma sida.
2. **Den svarar bara på en av de tre avsikterna bakom huvudordet.** Googles AI-översikt delar "personlighetstest" i självinsikt, studie- och yrkesval och förberedelse inför rekrytering. Vår produkt gör alla tre (fem drag med färg och djur, sex och 21 yrkesområden, frågorna), men sidan pratar nästan bara om rekryteraren. Färg nämns först långt ned trots att "personlighetstest färg" är andra förslaget i autocomplete.
3. **Google ser den knappt.** 211 visningar och 10 klick på 90 dagar, position 15,7. Huvudordet (3 600 i månaden) har gett 2 visningar. Det finns inget på sidan som rankar att skydda, så omdesignen är fri att flytta om, men inga ord ska bort.

Den fyller sin roll i klustret när det gäller länkar ut (guiden, MAP, Alva, Aon) men inte länkar in: snabbtestet är inbäddat på sju andra sidor utan att någon av dem säger att det hör hemma här.

---

## 1. Sidans roll i klustret

### 1.1 Sökord sidan ska ta

| Grupp | Volym/mån | Läget i GSC, 90 d | Kommentar |
|---|---|---|---|
| personlighetstest | 3 600 | 2 visn, pos 17 | Huvudordet. Blandad avsikt: göra ett test nu, förstå sig själv, förbereda sig |
| personlighetstest gratis, gratis personlighetstest(er) | 320 + 170 | 16 visn, pos 23 till 54 | Title och H1 har redan "gratis" |
| personlighetstester | 90 | 0 | Plural av huvudordet |
| personlighetstest big five, big five test svenska, femfaktormodellen test | låg, autocomplete | 44 visn på guiden (fel sida, pos 42) | Ska flytta hit. Avsnittet om femfaktormodellen finns |
| personlighetstest jobb | 110 | 37 visn, pos 44 | Delas med guiden; verktyget tar "göra"-avsikten |
| personlighetstest yrke, personlighetstest online, kort personlighetstest, personlighetstest frågor | 10 till 20 var | 0 | Långsvans som yrkesområdena och exempelpåståendena svarar på |
| personlighetstest rekrytering gratis | 20 | 5 visn, pos 9 | Bästa positionen sidan har. Behåll orden "rekrytering" och "gratis" nära varandra |

### 1.2 Sökord sidan ska lämna till andra

| Sökord | Volym | Sidan som äger det | Vad verktyget gör |
|---|---|---|---|
| personlighet färg, personlighetstest färg, personlighetstyper färg, färg personlighetstest, personlighetstest färg gratis | ~2 400 | /artiklar/personlighet-farg | Nämner färg och djur som en del av resultatet, länkar till hubben med ankaret "färgerna och vad de betyder". Ingen rubrik med "färg" som huvudord |
| röd, gul, grön, blå personlighet | 390 till 480 var | färgsidorna | Inga länkar direkt härifrån (hubben fördelar) |
| personlighetstest rekrytering, personlighetstester vid rekrytering, personlighetstest rekrytering exempel | 210 + 30 | personlighetstest-jobb-guide | Avsnittet "Personlighetstestet du får i en rekrytering" står kvar men länkar dit; ingen ny H2 med "vid rekrytering" |
| map personlighetstest, assessio | 70 + 50 + 30 | map-test-personlighetstest | Kortet i leverantörsavsnittet |
| alva (labs) personlighetstest | 140 + 70 | alva-labs-personlighetstest | Kortet i leverantörsavsnittet |
| aon personlighetstest | 40 | aon-cut-e-test | Kortet |
| myers briggs, 16 personligheter, mbti | 140 + 70 | ingen (16Personalities äger) | En jämförelserad och en FAQ, aldrig i rubrik eller title |
| disc test | okänd | ingen nu (hubben tar "disc test färger") | En jämförelserad, aldrig i rubrik |
| rekryteringstester | 70 | /verktyg/rekryteringstester | Länken i FAQ-foten står kvar |

### 1.3 Fyller den rollen i dag?

- **Länkar ut:** ja. Guiden (2), MAP, Alva, Aon, rekryteringstester, exempelrapporten. Länken till färghubben (T7) är gjord på grenen seo/rekryteringstester-genomgang men inte live.
- **Länkar in:** svagt. 38 filer länkar till sidan, men de flesta är navigation och korta omnämnanden. Det tyngsta problemet: `Personlighetsprov` ligger inbäddat på MAP-artikeln (156 klick), guiden, Alva-artikeln, färghubben och fyra färgsidor, utan en enda länk från komponenten till verktyget. Google ser alltså samma test på åtta adresser och inget som säger vilken som är testets hem.
- **Avsikt:** halvt. Hjälten och tre av de fem första avsnitten handlar om hur rekryteraren läser dig. Det är vår vinkel och ska stå kvar, men den som söker huvudordet och möter 16Personalities först vill också veta "vem är jag". Det svarar vi på (färg, djur, fem drag, yrkesområden) men först efter skrollning.
- **Sanning:** nej, se avsnitt 3.1.

---

## 2. Konkurrenter på huvudordet

| | 16Personalities (etta) | cv-mallen.se (källa i AI-översikten) | utbildning.se (källa) | logiktester.se | **Vi** |
|---|---|---|---|---|---|
| Typ av sida | Testets startsida | Landningssida, ~2 000 ord | Kurslista med ~450 ord text om DiSC | Artikel ~1 000 ord, test på egen sida | Verktyg med test i sidan, ~3 300 ord |
| Modell | Egna 16 typer (MBTI-liknande) | Big Five, 30 facetter | DiSC | Big Five (IPIP, 50) | Big Five, IPIP, 30 delfaktorer i Fördjupat |
| Test i sidan | Nej, knapp "Gör testet" | Nej, knapp till registrering | Nej | Nej, länk | **Ja, första påståendet serverrenderat** |
| Konto | Nej | **Ja, för att se resultatet** | | Nej | Nej för 20, gratiskonto för 50 |
| Längd | "10 minuter" | 120 frågor, ~12 min | | 50 | 20 / 50 / 120, 3 / 6 / 12 min |
| Löfte ovanför vecket | "Kusligt exakt beskrivning av vem du är" | "Gratis, och faktiskt fullständigt" + förhandsvisning av fem skalor | | | "Vad rekryteraren läser ut av dig" + exempelprofil |
| Förtroende | Siffror: 3 miljoner test i Sverige, "91,2 % träffsäkerhet" | Ingen källa | | Sex källor | IPIP-källa, länk till ipip.ori.org, inga användartal |
| Resultatet | Typ, beskrivning, karriärpaket mot betalning | Fem skalor, formuleringar för CV, brev och intervju | | Fem skalor, ingen norm | Fem drag mot norm, färg, djur, frågor, yrkesområden, PDF i Premium |
| FAQ | Bara länk | 4: misslyckas, tillförlitligt, skillnad mot begåvningstest, resultat matchar inte jobbet | | 5: rätt svar, MAP, modell, öva, tid | 13 |
| Övrigt | Typillustrationer, stark varumärkesbild | H2 "Varför 120 frågor och inte 12?", jämför 16P, Big Five och DISC, "Välja rätt test för dina karriärmål" | | Källor sist | Exempelpåståenden, alla läsningar, leverantörerna, exempelrapport |

**De har, vi saknar:**

1. **Ett "vem är jag"-löfte ovanför vecket** (16P). Vi har färg och djur, men de syns inte förrän i provets ingång.
2. **En jämförelse av testsorterna** (cv-mallen: 16P, Big Five, DISC). Det är just den uppräkningen AI-översikten gör. Vi har den bara i guiden.
3. **"Är personlighetstest tillförlitliga?" och "Kan man misslyckas?"** som egna frågor (cv-mallen). Vår FAQ har "Kan jag öva" men ingen fråga om tillförlitlighet, och SVT är källan AI-översikten citerar om att tolka försiktigt.
4. **Koppling till yrkesval** (cv-mallen "Välja rätt test för dina karriärmål", Saco och Framtid.se i översikten). Vi har sex och 21 yrkesområden men nämner dem bara i en punktlista i trappan.
5. **Ett tal som förtroendesignal** (16P). Vi har inga användartal att visa och ska inte hitta på. Det vi kan ge är exempelrapporten och "så här ser resultatet ut", vilket ingen konkurrent har.

**Vi har, de saknar:** testet i sidan, inget konto för första resultatet, riktiga exempelpåståenden, alla rekryterarrader öppet, normjämförelse med källa, leverantörerna med tider, en bläddringsbar exempelrapport och ärlighet om vad testet inte är. cv-mallen är närmast i modell (Big Five, 120, gratis men med konto); vår fördel mot dem är att resultatet syns utan konto och att 50 räcker gratis.

---

## 3. Förbättringar i prioritetsordning

### 3.1 Rätta det som är fel (först, oavsett design)

Allt nedan är fel om produkten efter P5. Regeln om bara tillägg gäller inte fel information. Föreslagen ny text står ordagrant; copywritern får putsa men inte ändra sakinnehållet. Datalagringsrutan ("Det här sparas...") rörs inte (ägarens regel).

| # | Var | Står i dag | Ska stå |
|---|---|---|---|
| F1 | Hjältens bild, kortet | "Din profil, exempel / Fem faktorer med bandord" med chippen Hög, Låg, Mitt emellan och femdelad mätare | Snabbtestets riktiga resultat för Sara: "Det här utmärker Sara, troligen" / "Troligen omtänksam, eftertänksam och strukturerad", fem personlighetsdrag med lägesord och orange band, och det suddade färgkortet. Samma komponenter som provet (`Matare`, `FargkortSuddat`) |
| F2 | Hjältens svävande kort | "Ditt tydligaste drag: Hög samvetsgrannhet" och "Rekryteraren lär fråga: Rekryteraren ser någon som levererar..." | "Sticker ut: Troligen mer omtänksam" och "Kan läsas som någon som håller ihop gruppen. Var beredd på en fråga om när du senast sa emot." (ur `NIVAER.agreeableness.troligen.mer`) |
| F3 | "Det här får du", rad 1 | "Profilen direkt / Fem faktorer med bandord: hög, mitt emellan eller låg." | "Profilen direkt / Fem personlighetsdrag, troligen, jämfört med hur jobbsökare brukar svara." |
| F4 | "Det här får du", rad 3 och 4 | "Med ett gratiskonto." | "Med ett gratiskonto och 30 påståenden till." |
| F5 | Så fungerar det, steg 2 | "Du får de fem faktorerna med ett bandord (hög, mitt emellan eller låg) och en mening per faktor om hur en rekryterare läser den." | "Du ser var du skiljer dig mest från andra jobbsökare, alla fem personlighetsdrag med ordet troligen och en rad per drag om hur en rekryterare kan läsa det." |
| F6 | Så fungerar det, steg 3 | "Då ser du profilen läst mot sex vanliga kravprofiler, vad du kan säga på intervjun och vilka påståenden som var omvända." | "Då ser du din färg och ditt djur direkt, och dina 20 svar sparas." |
| F7 | Så fungerar det, steg 4 | "I kontot finns hela testet med femtio påståenden, gratis. Det ger profilen du kan ta med dig till intervjun." | Behåll och lägg till: "Du fortsätter på påstående 21, så det tar ungefär fyra minuter. Då får du ett resultat du kan lita på, tre frågor du sannolikt får på intervjun och sex yrkesområden där din profil kan vara en styrka." |
| F8 | Frågor rekryteraren lär ställa, ingressen | "Vi skriver ut vilka frågor din profil brukar ge och hur du kan svara, faktor för faktor." | "I personlighetstestet med femtio påståenden får du tre frågor din profil sannolikt väcker, varför de kommer och vad rekryteraren lyssnar efter." |
| F9 | Samma kort, bilden | "Fråga 1, hög samvetsgrannhet" följt av en rekryterarrad, inte en fråga | En riktig fråga ur frågebanken, som /priser fick i genomgången: `FRAGOR.drag.conscientiousness.mer[0]` ("Berätta om en gång du släppte planen för att nå målet.") och en för Saras utåtriktning. Rutan "Så svarar du / Rådet för just den här frågan står i tolkningen..." blir "Varför frågan kommer / Det och vad rekryteraren lyssnar efter står i ditt resultat efter personlighetstestet." |
| F10 | Vad resultatet säger om dig, ingressen | "Provet visar ett bandord per faktor, aldrig poäng: hög, mitt emellan eller låg. Till varje bandord hör en mening om hur en rekryterare läser det. Här är alla femton." | "Snabbtestet visar aldrig poäng. Varje personlighetsdrag får ett av tre lägen, till exempel troligen mer omtänksam, troligen som de flesta eller troligen mer rak. Till varje läge hör en rad om hur en rekryterare kan läsa det. Här är alla femton." |
| F11 | Samma avsnitt, tabellen | De femton raderna ur `LASNING` ("Rekryteraren ser någon som...") | De femton raderna som resultatet faktiskt visar, ur `NIVAER[faktor].troligen[sida].rad`, med lägesorden som kolumnrubriker per drag. Läs ur konstanten, skriv inte av |
| F12 | FAQ "Räcker tjugo påståenden för en profil?" | "...Därför visar vi bandord i stället för poäng." | "...Därför står det troligen vid varje personlighetsdrag, och vi visar aldrig poäng." |
| F13 | FAQ "Vad är omvända påståenden?" | "Efter att du skapat ett konto ser du vilka tio som var omvända och hur konsekvent du svarade." | "När du har gjort personlighetstestet med femtio påståenden ser du vilka påståenden som var ställda åt andra hållet och om dina svar hänger ihop." (Kontrollera mot C3 "Så svarade du" i koden innan.) |
| F14 | FAQ "Vad är skillnaden mellan provet och hela testet?" | "Provet har tjugo påståenden och visar ett bandord och en rad per faktor." | "Provet har tjugo påståenden och visar ett troligt läge och en rad per personlighetsdrag. Färg och djur räknas fram och syns med ett gratiskonto." Resten av svaret står kvar |
| F15 | FAQ "Hur lång tid tar personlighetstestet?" | "tar högst 6 minuter för de flesta" | "tar ungefär 6 minuter, och fortsätter du från snabbtestet återstår ungefär fyra" (beslut-premium 5.1 säger "ungefär") |
| F16 | Sara | Hjälten: Vänlighet mitt emellan, tydligast hög samvetsgrannhet. Exempelresultatet: troligen mer omtänksam. Exempelrapporten: tydligt mer omtänksam, grön | En Sara överallt: exempelrapportens profil (`rapport/exempel.ts`). Byt `SARA` i `page.tsx` så att hjälten, kravprofilväljaren och trappan räknas ur samma värden. Läsaren som jämför exemplen ska se samma person |

Kravprofilväljarens chip "Passar kravprofilen" och lägesorden Hög och Låg på mätarnas axel får stå kvar (beslut-premium 5.3, löptext ersätts inte för konsekvensens skull). Med F16 blir de i alla fall sanna för samma Sara.

### 3.2 Ovanför vecket

Den som kommer från Google ska inom en skärm på mobil se: att testet är gratis och utan konto (H1, finns), vad hen får om sig själv, att provet börjar här, och en väg till exemplet.

- **H1 och title orörda.** Ingressen får en mening till om färg och djur.
- **Provets första påstående ska synas, eller börja synas, på en Pixel 7 utan skroll.** I dag skjuts det ned av brickorna och hjältebilden. Hjältebilden kan stå till höger på desktop och efter provet på mobil.
- **Två textlänkar under knappen:** "Se ett exempel på resultatet" (till #exempelresultat) och den befintliga "Så läser rekryteraren profilen".

### 3.3 Exemplet och exempelrapporten upp och ihop

Ägaren har rätt: exemplet efter snabbtestet visar ett enda personlighetsdrag och ett suddat kort, och exempelrapporten ligger efter trappan. Båda är det enda sättet för en besökare att se vad hen får innan hen svarar, och ingen konkurrent har något motsvarande. De ska stå direkt efter "Så fungerar det", som ett avsnitt i två steg: först Saras hela snabbtestresultat (alla fem personlighetsdrag med band och rad, färgkortet suddat, en suddad fråga och tre yrkesområden, precis som provet ser ut), sedan exempelrapportens fyra uppslag med knappen. H2:orna "Så kan resultatet se ut efter snabbtestet" och "Så ser rapporten från det fördjupade testet ut" står kvar som två rubriker i samma band.

Exempelrapporten är noindex, och det är rätt. Länken dit har `?fran=publik_sida` och påverkar inte sidans ranking. Bilderna på sidan ska ha alt-texter som beskriver innehållet (finns i `EXEMPEL_BILDER`).

### 3.4 Nytt: avsnittet som gör sidan till källa i AI-översikten

AI-översikten på "personlighetstest" räknar upp testsorter och slutar med tre användningar: självinsikt, studie- och yrkesval, förberedelse inför jobb och rekrytering. Den citerar en källa per påstående. Vi blir citerbara om vi har (a) en självbärande definition, (b) en uppräkning som går att lyfta rakt av, (c) en ärlig mening om tillförlitlighet med namngiven källa och (d) en koppling mellan användningarna och det testet ger. Ingen sida i översikten har alla fyra.

Föreslaget nytt avsnitt, placerat efter femfaktormodellen (texten är utkast till copywritern, sakinnehållet är bindande):

**H2: Vad kan du använda ett personlighetstest till?**

> Ett personlighetstest beskriver hur du brukar tänka, känna och agera, utifrån hur du svarar på påståenden om dig själv. Det finns inga rätta svar. Ett bra test jämför dina svar med hur många andra har svarat och visar var du skiljer dig.
>
> Vårt test används till tre saker:
>
> - **Självinsikt.** Du ser dina fem personlighetsdrag, din färg och ditt djur, och vad som skiljer dig från de flesta.
> - **Yrkesval.** Resultatet visar sex yrkesområden där din profil kan vara en styrka, och i det fördjupade testet alla 21 av Arbetsförmedlingens yrkesområden.
> - **Förberedelse inför rekrytering.** Du får frågorna din profil sannolikt väcker på intervjun och vet vad du kan få frågor om när arbetsgivarens eget test kommer.

**H3: Olika sorters personlighetstest** (lista, en definitionsmening var)

> - **Femfaktormodellen (Big Five)** mäter fem personlighetsdrag på glidande skalor. Det är den modell forskningen använder och som MAP, Alva Labs och de flesta test i svensk rekrytering bygger på. Vårt test hör hit.
> - **Typtester**, som 16Personalities och Myers-Briggs (MBTI), delar in människor i ett antal typer. De är populära för självinsikt men används sällan i seriös rekrytering.
> - **Färgtester och DISC** beskriver fyra beteendestilar med färger. Vi räknar fram en färg ur två av de fem personlighetsdragen; [färgerna och vad de betyder](/artiklar/personlighet-farg) förklarar skillnaden.
> - **Studie- och yrkestester** matchar intressen mot utbildningar och yrken. De mäter intressen, inte personlighet.

**H3: Hur säkert är ett personlighetstest?**

> Ett test är aldrig säkrare än frågorna och jämförelsen bakom det. Stiftelsen för tillämpad psykologi bedömde enligt SVT Rapport att en stor del av testerna på den svenska marknaden inte håller måttet, och resultat i en rekrytering ska därför tolkas försiktigt och vägas ihop med intervju och referenser. Därför visar vi var du troligen ligger, inte ett exakt tal, och säger hur säkert svaret är efter 20, 50 och 120 påståenden.

Krav: SVT-meningen skrivs först när artikeln är läst i original och siffran (enligt sökresultatet "200 av cirka 250 test") och datum är kontrollerade; källan länkas i löptext. "Används sällan i seriös rekrytering" om typtester har stöd i guiden (Big Five mot typtester); copywritern hämtar källan därifrån. Om meningen inte går att belägga skrivs den om till "används inte i de vanliga rekryteringstesten i Sverige".

Avsnittet är också sidans svar på "personlighetstest yrke", "16 personligheter", "mbti" och "personlighetstest svt" utan att något av dem blir rubrik.

### 3.5 FAQ att lägga till (sist i listan, går in i FAQPage-schemat automatiskt)

| Fråga | Svaret ska säga | Varifrån |
|---|---|---|
| Finns det ett gratis Big Five-test på svenska? | Ja, det här. Tjugo påståenden utan konto, femtio gratis med konto, båda på femfaktormodellen med svenska påståenden ur IPIP. | Autocomplete "personlighetstest big five", T7b i artikelplanen |
| Är det här samma sak som 16 personligheter eller Myers-Briggs? | Nej. De sorterar dig i en typ; vårt test visar var du ligger på fem skalor, som testen i svensk rekrytering. Färgen och djuret är en förenkling av två av skalorna, ingen typ. | Autocomplete "16 personligheter", "mbti" |
| Kan ett personlighetstest visa vilket jobb som passar mig? | Det kan visa var din profil brukar vara en styrka, inte vilket jobb du ska ha. Sex yrkesområden gratis, alla 21 i Fördjupat, med källa för varje krav. Aldrig "du passar inte". | AI-översiktens yrkesval, Saco och Framtid.se |
| Hur tillförlitligt är ett personlighetstest? | Kort version av 3.4: beror på frågorna och normen; vi visar troligt läge och säkerheten per steg; i rekrytering ska resultat tolkas försiktigt. | AI-översiktens SVT-källa, cv-mallens FAQ |
| Kan man misslyckas på ett personlighetstest? | Nej, det finns inga rätta svar. Det som kan gå fel är tillrättalagda svar; hänvisa till svaret om att öva. | cv-mallen, logiktester |
| Kan jag ladda ned mitt resultat? | Med Personlighetstest Fördjupat i Premium laddar du ned resultatet som en rapport i PDF. Exemplet på sidan visar hur den ser ut. Snabbtestet och personlighetstestet med femtio sparas i kontot. | Ägarens önskan om "Ladda ned dina resultat" |

Befintliga 13 frågor står kvar, med rättelserna F12 till F15.

### 3.6 Internlänkar

**Ut från sidan (tillägg):**

- Färghubben, ankare "färgerna och vad de betyder" (T7, finns på grenen, ska med i samma deploy) och i jämförelselistan i 3.4.
- Guiden, ankare "personlighetstest vid rekrytering" i slutet av 3.4 (finns redan två gånger med samma ankare, så det räcker att avsnittet "Personlighetstestet du får i en rekrytering" får en länk dit i inledningen).
- Inga länkar direkt till färgsidorna, inga till DISC- eller 16P-sajter.

**In till sidan:**

1. **Störst effekt:** en rad i `Personlighetsprov` i artikelläget (inte på verktyget, `sida` false), under panelen eller i resultatets fot: "Det här är snabbtestet ur vårt [personlighetstest](/verktyg/personlighetstest)." Ger sju sidor en kontextuell länk med huvudordet, och säger till Google var testet bor. Eget släpp efter omdesignen, eftersom MAP-artikeln har 156 klick och snabbtestet byttes där nyss; backningsregeln gäller MAP och guiden.
2. Rekryteringshubbens personlighetsruta och /priser (gjorda på grenen).
3. Omgångarna i artikelplanen (guiden 5 jan, rekryterarinsikten 12 jan) står som de är.

Ankarfördelning: "personlighetstest" och "gratis personlighetstest" dominerar, ett "Big Five-test" (finns i guiden). Inget ankare med färg mot verktyget.

### 3.7 Schema

- **Behåll:** WebApplication, FAQPage, BreadcrumbList. Inga nya typer: inget HowTo (visas inte), inget Quiz (gäller frågor med rätt svar), ingen Product med betyg (vi har inga omdömen).
- **Tillägg i WebApplication:** `featureList` med fyra rader i klartext ("20 påståenden utan konto", "Fem personlighetsdrag jämförda med svenska jobbsökare", "Färg och djur med gratiskonto", "Rapport som PDF i Premium") och `image` med sidans OG-bild. Ger AI-sammanfattningar fakta i strukturerad form.
- FAQPage måste fortsatt byggas ur samma `FAQ`-lista som visas, så att rättelserna F12 till F15 följer med.

### 3.8 Description (ändring 2, med ägarens ja)

Description nämner varken färg, djur eller att resultatet syns utan konto i klartext. Förslag, 150 tecken: "Gratis personlighetstest på femfaktormodellen. Tjugo påståenden utan konto, din profil direkt och din färg och ditt djur med ett gratiskonto." Title står kvar (beslut i planen 4.9: Big Five i title prövas först vid avläsningen).

---

## 4. Det som INTE ska ändras

- **URL, title, H1:** "Personlighetstest gratis: vad rekryteraren läser ut av dig" och "Personlighetstest, gratis och utan konto".
- **Alla befintliga H2 och H3 i ordalydelse.** De får flyttas. Särskilt: "Exempel på påståenden i testet" (tar "personlighetstest frågor/exempel"), "Bygger på femfaktormodellen (Big Five)" (enda stället med Big Five i en rubrik), "De fem faktorerna och vad rekryteraren ser i dem", "Personlighetstestet du får i en rekrytering", "Vanliga frågor om personlighetstestet", "Femtio påståenden, gratis i kontot".
- **FAQ-frågorna** (rättelser bara i svaren, 3.1).
- **Provet serverrenderat**, med första påståendet och fem svar i HTML:en, och ankaret `#provet`. Ankaret `#exempelrapport` används av exempelrapportens tillbakalänk.
- **Rutan "Det här sparas, och det här ser ingen annan"** ordagrant (godkänd av ägaren, datalagring).
- **Exempelpåståendena ur IPIP och IPIP-länken**, modellavsnittets text, leverantörskorten med tider och länkar, femton rekryterarrader (som innehåll; källan byts enligt F11).
- **GSC säger inget som binder.** Inget avsnitt rankar: sidan har 211 visningar på 90 dagar. Det bästa läget är "personlighetstest rekrytering gratis" pos 9, som bärs av title och H1. Omdesignen riskerar alltså nästan inga klick, men ordantalet ska inte minska (SEO-diffen ska visa ±0 eller plus).

---

## 5. Direktiv till designagenten

### 5.1 Sektionsordning

| # | Avsnitt | Rubrik (H2 om inget annat) | Status | Formen |
|---|---|---|---|---|
| 1 | Hjälten | H1 "Personlighetstest, gratis och utan konto" | Befintlig, F1, F2 | Ingress + mening om färg och djur (nedan). Knapp "Gör provet nu", textlänkar "Se ett exempel på resultatet" och "Så läser rekryteraren profilen". Brickorna 20 / 3 min / 5 får bli en rad. Hjältebilden är Saras riktiga snabbtestresultat |
| 2 | Provet | (ingen rubrik, etikett "Personlighetsprovet") | Befintlig, F3, F4 | Provet först i sidan på mobil. "Det här får du" bredvid på desktop, under på mobil |
| 3 | Så fungerar det | "Så fungerar det" | Befintlig, F5 till F7 + steg 5 | Fem steg på en linje. Steg 5 nytt (nedan). Raden "Vad du ser i varje steg" flyttas in här, under respektive steg, och slutar vara ett eget kort |
| 4 | Trappan | "Femtio påståenden, gratis i kontot" | Befintlig | Direkt efter, som stegens fördjupning: tre kolumner med band. Får slås ihop visuellt med 3 till ett band, men båda H2 står kvar |
| 5 | Exemplet | "Så kan resultatet se ut efter snabbtestet" | Befintlig, utökad | Hela Saras snabbtestresultat (3.3), inte ett drag |
| 6 | Exempelrapporten | "Så ser rapporten från det fördjupade testet ut" | Befintlig, uppflyttad | Fyra uppslag i ett svep, knappen "Bläddra i hela exemplet" framträdande. Samma band som 5 |
| 7 | Exempelpåståendena | "Exempel på påståenden i testet" | Befintlig | Påståendena som fem kort med faktorchip och skalan under, ingen tabell |
| 8 | Faktorerna | "De fem faktorerna och vad rekryteraren ser i dem" | Befintlig, F8, F9, F16 | Kravprofilväljaren och frågekortet |
| 9 | Resultatet | "Vad resultatet säger om dig" | Befintlig, F10, F11 | De femton raderna som fem kort (ett per drag) med tre lägen i en segmentväljare eller tre rader med lägesordet som etikett. Ingen fyrkolumnstabell på mobil. "I hela testet får du också" och "I det fördjupade testet" som två luftiga kort; delfaktorerna som chips |
| 10 | Modellen | "Bygger på femfaktormodellen (Big Five)" | Befintlig | Ingressen synlig, de fem faktorerna som fem rader med engelska namnet i liten text, IPIP- och Neuroticism-styckena under en "Läs mer om modellen"-utfällning. Texten ska finnas i HTML:en (details/summary, inte laddad med JS) |
| 11 | Användningarna | "Vad kan du använda ett personlighetstest till?" | **Ny**, 3.4 | Tre användningar som tre kort med ikon, sedan H3 "Olika sorters personlighetstest" som en lista och H3 "Hur säkert är ett personlighetstest?" som ett textstycke |
| 12 | Leverantörerna | "Personlighetstestet du får i en rekrytering" | Befintlig | Tre kort på rad, länken till guiden i ingressen |
| 13 | Det här sparas | "Det här sparas, och det här ser ingen annan" | Befintlig, ordagrant | Liten ruta |
| 14 | FAQ | "Vanliga frågor om personlighetstestet" | Befintlig + 6 nya (3.5) | Utfällbara, svaren i HTML:en. T7-länken till färghubben under färgfrågan |

### 5.2 Texttillägg ordagrant (copywritern får putsa rytmen, inte sakinnehållet)

**Hjältens ingress, ny mening sist:**
> Din färg och ditt djur räknas fram ur samma svar och syns när du skapar ett gratiskonto.

**Så fungerar det, steg 5 (ny H3):**
> **Ladda ned dina resultat**
> Med Personlighetstest Fördjupat i Premium laddar du ned allt som en rapport: frågorna din profil väcker, yrkesområdena där du står stark och vad en rekryterare ser. [Se ett exempel](#exempelrapport).

Stegbilden: en miniatyr av rapportens omslag (samma bild som i exempelrapporten), märkt Premium.

**Exemplet, ingress när det visar hela resultatet (ersätter inte befintlig, läggs efter):**
> Allt nedan är det besökaren ser efter 20 påståenden. Färgen, djuret, frågan och yrkesområdena syns med ett gratiskonto.

**Användningarna (avsnitt 11):** texten i 3.4.

**Leverantörsavsnittet, mening sist i ingressen:**
> Hur testen används och vad du ska tänka på står i [guiden om personlighetstest vid rekrytering](/artiklar/personlighetstest-jobb-guide).

### 5.3 Formregler för designen

- Text som visas med utfällning, flikar eller segmentväljare ska ligga i den serverrenderade HTML:en. Annars försvinner den för Google och i SEO-diffen.
- Inga markdown-tabeller; tabeller som byts mot kort behåller alla rader och celler som text.
- En rubriknivå per avsnitt som i 5.1; inga rubriker skapas av designen utöver de nya i 3.4 och steg 5.
- Alla tal (minuter, påståenden, 21) läses ur `TESTTAL`, `PERSONLIGHET_PROV_MINUTER`, `ANTAL_YRKESOMRADEN`, inte skrivna för hand.
- Sparkles aldrig, inga tankstreck.

---

## 6. Två snabba ändringar, ordning och avläsning

1. **Ändring 1 (nu, ingen design):** rättelserna F1 till F16, T7-länken från grenen, FAQ-tilläggen i 3.5 och schemat i 3.7. Rör inga rubriker, title, H1. SEO-diff mot live: inga rubriker borta, FAQ-frågor bara tillagda, ordantal plus.
2. **Ändring 2 (omdesignen):** ordningen i 5.1, avsnittet i 3.4, description i 3.8 med ägarens ja. SEO-diff igen, plus renderad kontroll på Pixel 7 och desktop.
3. **Därefter, eget släpp:** länken från `Personlighetsprov` i artikelläget (3.6 punkt 1), med backningsregeln för MAP och guiden.

**Avläsning 28 dagar efter ändring 2:** visningar och position på "personlighetstest", "personlighetstest gratis", "big five"-frågorna och "personlighetstest jobb" för verktyget, och om "big five test svenska" har flyttat från guiden. PostHog: avslutade snabbtest per källa, `report_example_opened` med `surface=publik_sida`, signup från sidan. Mål enligt planen F: verktyget över 1 000 visningar i månaden. Har huvudordet under 100 visningar i månaden prövas "Big Five" i title med ägarens ja (plan 4.9).

**Källor lästa i dag:** [16Personalities](https://www.16personalities.com/sv), [cv-mallen.se](https://www.cv-mallen.se/gratis-personlighetstest), [utbildning.se](https://www.utbildning.se/personlighetstest), [logiktester.se](https://www.logiktester.se/personlighetstest), [SVT: Hård kritik mot personlighetstester](https://www.svt.se/nyheter/inrikes/hard-kritik-mot-personlighetstester).
