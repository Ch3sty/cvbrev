# Personlighetstestet: innehåll och länkar för att ranka på "personlighetstest"

Datum: 2026-12-14. Fördjupar avsnitt F i `docs/plan-serp-karnord-2026-12.md`.

Underlag: koden i grenen `docs/plan-serp-karnord`, Search Console 2026-09-14 till 2026-12-12 (90 dagar, `dataState: all`), aggregerade siffror ur Supabase (ägare och testkonton borttagna via `admin_undantagna_konton()`), PostHog 90 dagar och tre sökningar på hur konkurrenterna ser ut. Inga personuppgifter.

Ramar från ägaren som gäller allt nedan:

- Vi lyfter bara det testet faktiskt gör. Inget om färger, DISC, typer, "vilken färg är jag", MBTI eller andra modeller.
- /verktyg/personlighetstest och testartiklarna som rankar ändras bara genom tillägg. Ingen befintlig mening skrivs om, och ingen titel ändras på sidor som har klick.

---

## 1. Facit: vad funktionen gör

Det här avsnittet bestämmer vad sidan får lova. Allt som inte står här lovar vi inte.

### 1.1 Provet utan konto (20 påståenden)

| Sak | Värde | Källa |
|---|---|---|
| Antal påståenden | 20, fyra per faktor | `src/lib/personlighet/smakprov-pastaenden.ts` rad 23–44 |
| Skala | Fem steg: Stämmer inte alls, Stämmer dåligt, Varken eller, Stämmer ganska bra, Stämmer helt | samma fil rad 49–55 |
| Omvända påståenden | Tio av tjugo, två per faktor. Vilka som är omvända lämnar aldrig servern före kontot | `src/lib/personlighet/smakprov-facit.ts` rad 1–45 |
| Ordning | Blandad per besök, två påståenden om samma faktor står aldrig intill varandra | `smakprov-pastaenden.ts` rad 109–145 |
| Instruktion | "Tänk på hur du är på jobbet, och svara med första rimliga svaret." | `personlighetsprov-copy.ts` rad 22 |
| Tid | Sidan säger "ungefär två minuter". Uppmätt median 2,5 minuter (kvartiler 2,0 och 3,4), 41 avslutade prov i PostHog | PostHog `sample_completed.duration_ms` |
| Faktorer | Samvetsgrannhet, Utåtriktning, Stabilitet, Vänlighet, Öppenhet. Stabilitet är 100 minus särbarhet | `smakprov-tolkning.ts` rad 28–34, 46–49 |
| Band | Låg under 40, Mitt emellan 40–69, Hög från 70 | `src/lib/personalityTest/insights.ts` rad 11–15 |
| Kvot | Tre prov per IP och dygn utan konto | `src/app/api/public/personlighetsprov/route.ts` rad 33 |
| Sparas | Svaren sparas i sju dygn utan konto. Hämtas provet till ett konto sparas det för gott | `personlighetsprov-copy.ts` rad 31, `smakprov-rad.ts` rad 8 och 88–89 |

Exempel på påståenden i provet (ordagrant):

- "Jag gör klart det jag lovat även när ingen följer upp."
- "Jag tar gärna ordet först på ett möte med nya människor."
- "Jag testar gärna ett nytt arbetssätt även när det gamla fungerar."
- "Jag märker när en kollega har det tungt och frågar hur det är."
- "Jag behåller lugnet när planen spricker i sista stund."

**Vad besökaren ser direkt, utan konto:**

1. De fem faktorerna med bandord (Hög, Mitt emellan, Låg) och en femdelad mätare. Inga poängtal.
2. Det tydligaste draget, det vill säga faktorn längst från mitten.
3. En mening per faktor om hur rekryteraren läser den. Femton meningar finns, en per faktor och band (`smakprov-tolkning.ts` rad 65–91, `LASNING`). Exempel för hög samvetsgrannhet: "Rekryteraren ser någon som levererar utan påminnelser, och kommer att fråga när strukturen kostade dig flexibilitet."
4. Raden "I arbetet" per faktor (sidans `FAKTORER`, `page.tsx` rad 74–80).

**Låst bakom ett gratiskonto** (visas på `/dashboard/intervju/profil/[token]` efter att provet hämtats):

1. Profilen mot sex kravprofiler: Ekonomi och administration, Sälj och kundkontakt, Vård och omsorg, IT och utveckling, Ledarskap och projektledning, Lager, produktion och drift. Utfallet i ord: "Passar profilen", "Räkna med en fråga om ...", "Kräver ett bra svar om ... och ..." (`smakprov-tolkning.ts` rad 191–258).
2. Vad du kan säga på intervjun, ett råd per faktor (`INTERVJU`, rad 98–129).
3. Vilka tio påståenden som var omvända och om svaren hängde ihop inom varje faktor (`faktorKonsekvent`, rad 283).

**Får inte stå på den publika sidan** (testet `src/components/publikt/__tests__/personlighetsprov-resultat.test.tsx` rad 126–130 vaktar det): intervjuråden i `INTERVJU`, kravprofilernas `vagerTungt`-rader och vilka påståenden som är omvända. Kravprofilernas namn och Saras exempel står redan på sidan och är tillåtna.

### 1.2 Hela testet i kontot (50 påståenden, gratis)

| Sak | Värde | Källa |
|---|---|---|
| Antal | 50, tio per dimension, fem av dem omvända | `src/lib/personalityTest/itemsGrund.ts` rad 1–10 |
| Bas | IPIP-NEO-50, fri källa från International Personality Item Pool, svensk översättning | samma fil rad 1–3 |
| Pris | Gratis med konto. Nivåspärren släpper fritt på grundnivån, det fördjupade kräver Premium | `testConfig.ts` rad 474–504, `src/app/api/personalityTest/session/route.ts` rad 30–35, `src/lib/plans/gratis-copy.ts` rad 36 och 55 |
| Tid enligt sidan | 10 minuter | `testConfig.ts` rad 485 |
| Uppmätt tid | 5 till 7 minuter i snitt per månad | `personality_test_sessions.time_spent` |
| Resultat | Huvudmening ("Högst på X, lägst på Y. Ingen profil är bättre än en annan."), stapeldiagram, ett kort per dimension med rubrik, beskrivning, Styrkor, Att vara medveten om och I arbetslivet, samt intervjutips för profilen | `src/components/personalityTest/ResultsView.tsx` rad 124–160, `DimensionCard.tsx`, `InterviewTipsCard.tsx` |
| Poäng | Visas som tal av 100 per dimension | `DimensionCard.tsx` rad 38–44 |
| Sparas | Varje session sparas i `personality_test_sessions` och kan öppnas igen | `src/lib/personalityTest/sparade.server.ts` |

Exempel ur hela testet (fri IPIP-källa, ordagrant): "Jag är den som ofta drar igång samtal.", "Jag bryr mig genuint om hur andra mår.", "Jag är alltid förberedd när jag ska göra något viktigt.", "Jag oroar mig lätt över saker.", "Jag har ett rikt ordförråd och gillar att uttrycka mig."

### 1.3 Fördjupade testet (120 påståenden, Premium)

- 120 påståenden, fyra per delfaktor, 30 delfaktorer, sex per dimension (`itemsAvancerad.ts` rad 1–6, `types.ts` rad 11–47).
- Delfaktorernas svenska namn, till exempel Ordning, Självdisciplin, Självhävdelse, Tillit, Stresskänslighet, Fantasi (`insights.ts` rad 329–365).
- Resultatet lägger till de fem starkaste och fem minst framträdande delfaktorerna och alla 30 grupperade per dimension (`FacetsBreakdown.tsx`).
- Sidan Din arbetsstil (`/dashboard/arbetsstil`) bygger på det fördjupade testet och har intervjuträning med "frågorna en rekryterare får som intervjuguide för din profil" (`ArbetsstilClient.tsx` rad 245).
- `testConfig.ts` säger 25 minuter. Uppmätt snitt är 11 till 12 minuter (tre avslutade test).

### 1.4 Användningen i siffror

| Mått | Värde |
|---|---|
| Sidvisningar /verktyg/personlighetstest, 90 d (PostHog, bara de som godkänt mätning) | 34 visningar, 29 personer |
| Startade prov på sidan | 23 (22 personer) |
| Avslutade prov på sidan | 22 |
| Avslutade prov i artiklarna | map-test-personlighetstest 17, personlighetstest-jobb-guide 2 |
| Prov hämtade till konto, totalt sedan september | 10 personer (4 från verktygssidan, 6 från MAP-artikeln) |
| Av dem som hämtade provet och sedan gjorde hela testet | 6 av 10 |
| Hela testet avslutat, sedan maj | 51 gånger, 42 personer. 5 påbörjade och inte klara |
| Fördjupade testet avslutat | 3 gånger |

Tolkning: den som kommer till sidan gör provet (cirka tre av fyra av de mätta besökarna), nästan alla som börjar avslutar, och ungefär var fjärde som avslutar skapar konto. Sidan konverterar. Det som saknas är trafik. Ohämtade prov raderas efter sju dygn, så Supabase kan inte visa hur många som gjorde provet utan att registrera sig. PostHog är källan för det.

---

## 2. Search Console: vad folk söker och vart det landar

90 dagar, alla frågor som innehåller personlighet, big five, big 5, femfaktor, persontest, mbti, personality, ipip, karaktärstest och liknande. 58 sökord, cirka 3 800 visningar, 22 klick. MBTI, 16 personalities och karaktärstest gav inga visningar alls.

### 2.1 Fyra avsikter

**A. Ta ett test nu (gratis).** Huvudordet hör hit. Vi syns knappt.

| Fråga | Visn | Klick | Pos | Landar på |
|---|---|---|---|---|
| personlighetstest | 3 | 0 | 20 | verktyget 2, guiden 1 |
| personlighetstest gratis | 11 | 0 | 27 | verktyget |
| personlighetstest rekrytering gratis | 7 | 0 | 15 | verktyget 5 |
| gratis personlighetstest | 2 | 0 | 54 | verktyget |
| map test gratis | 246 | 10 | 3,9 | map-test (inte verktyget) |
| femfaktormodellen test gratis | 1 | 0 | 9 | guiden |

**B. Förstå testet i rekrytering.** Störst volym hos oss, och splittrad på tre sidor.

| Fråga | Visn | Klick | Pos | Landar på |
|---|---|---|---|---|
| personlighetstest rekrytering exempel | 526 | 5 | 33 | guiden 270, arbetspsykologiska 128, logiska-tester 76 |
| personlighetstest rekrytering | 364 | 0 | 49 | guiden 223, rekryterarinsikten 134, verktyget 5 |
| personlighetstest jobb | 164 | 0 | 57 | guiden 74, rekryterarinsikten 45, verktyget 37 |
| rekrytering personlighetstest | 150 | 0 | 63 | guiden 77, rekryterarinsikten 46, rekryteringstester 25 |
| personlighetstester vid rekrytering | 104 | 0 | 62 | guiden 77, rekryterarinsikten 27 |
| personlighetstester rekrytering | 77 | 0 | 61 | guiden 63, rekryterarinsikten 14 |
| personlighetstest för rekrytering | 25 | 0 | 18 | rekryterarinsikten 12, guiden 10, verktyget 3 |
| vad är personlighetstest | 13 | 0 | 19 | rekryterarinsikten, guiden |

**C. Ett visst leverantörstest.** Här rankar vi bra.

| Fråga | Visn | Klick | Pos | Landar på |
|---|---|---|---|---|
| map personlighetstest | 821 | 3 | 11 | map-test 691, guiden 101 |
| personlighetstest map | 478 | 3 | 7,7 | map-test |
| map personlighetstest exempel | 301 | 8 | 4,8 | map-test |
| alva personlighetstest | 170 | 0 | 7,6 | alva-labs-logiktest |
| alva labs personlighetstest | 140 | 2 | 9,7 | alva-labs-logiktest |
| map personality test | 91 | 0 | 34 | map-test |
| alva personlighetstest tips | 60 | 1 | 5,7 | alva-labs-logiktest |
| assessio personlighetstest | 55 | 0 | 9,8 | map-test |
| personlighetstest alva labs | 43 | 0 | 8,7 | alva-labs-logiktest |
| aon personlighetstest | 20 | 0 | 6,8 | aon-cut-e-test |

Alva-frågorna om personlighetstestet summerar till cirka 415 visningar på position 6 till 10 med 3 klick. De landar i en artikel om logiktestet, där personlighetstestet bara har ett kort avsnitt ("Personlighetstestet i samma utskick").

**D. Big Five.** Liten egen volym, men Semrush säger 260 i månaden för "big five personlighetstest".

| Fråga | Visn | Pos | Landar på |
|---|---|---|---|
| big five test svenska | 43 | 42 | guiden |
| personlighetstest big five | 2 | 61 | guiden |
| personlighetstest femfaktormodellen | 2 | 10,5 | guiden |
| big five personlighetstest, big 5 personlighetstest, vilka är big five, big five personality test svenska | 1 var | 5 till 41 | guiden |

### 2.2 Sidornas egna siffror

| Sida | Visn | Klick | Pos | Kommentar |
|---|---|---|---|---|
| /verktyg/personlighetstest | 201 | 10 | 16 | 76 visningar på frågor, resten anonymiserat. Toppfrågan är "personlighetstest jobb" (37, pos 44) |
| /artiklar/personlighetstest-jobb-guide | 2 056 | 28 | 26 | Bär avsikt B och D |
| /artiklar/map-test-personlighetstest | 5 112 | 153 | 6,1 | Bär avsikt C. Provet ligger inbäddat och ger flest hämtade prov |
| /for-rekryterare/insikter/personlighet-i-urval | 368 | 0 | 52 | B2B-sida som fångar jobbsökarfrågor den inte ska vinna |

### 2.3 Slutsatser ur datan

1. Huvudordet "personlighetstest" ger oss tre visningar. Google ser inte verktyget som svaret på frågan, och det finns nästan inga interna signaler som säger det.
2. Avsikt B ska ägas av guiden, inte av verktyget. Verktyget ska ta A och D, och "personlighetstest jobb". Splittringen mellan guiden och rekryterarinsikten löser vi med länkar, inte med omskrivningar.
3. Det största enskilda glappet där vi redan rankar är Alva Labs personlighetstest (avsnitt 6.1).

---

## 3. Konkurrenterna

Svenska SERP:en för "personlighetstest" och "big five test" domineras av sidor där testet startar direkt på sidan, med Big Five-förklaring, frågeantal, tid och FAQ. Typtesterna (16personalities och liknande) tar en del av huvudordet. Dem matchar vi inte, enligt ägarens ramar.

**JobCannon, /sv/tests/big-five** (rankar för "big five personlighetstest" på svenska). Ungefär 1 700 ord. Rubriker: "Vad är Femfaktormodellen (OCEAN)?", "Vad testet visar", en B2B-ruta, "Vanliga frågor" med åtta frågor (pris, träffsäkerhet, varifrån frågorna kommer, vad OCEAN betyder, skillnaden mot MBTI, om resultatet ändras, kulturell snedvridning, konto), sedan relaterade test. 50 frågor, cirka 4 minuter, inget konto. Den visar inga exempelpåståenden och inget exempelresultat. Resultatet beskrivs med Låg, Medel och Hög per dimension.

**ledigajobb.se och peoplemanagingpeople.com** (rankar för "personlighetstest rekrytering"). Textartiklar om format, 10 till 30 minuter och femgradig skala. Inga riktiga påståenden.

**Det vi kan matcha och slå med det vi har:**

| De har | Vi har redan | Vi saknar på sidan |
|---|---|---|
| Ett avsnitt om femfaktormodellen | Etikett och FAQ-svar, ingen rubrik | Ett eget H2-avsnitt "Bygger på femfaktormodellen (Big Five)" |
| Frågeantal och tid | Brickor i hjälten | Tid för hela testet uttryckt rätt (se fynd 8.3) |
| Beskrivning av resultatet | Saras exempelprofil, kravprofilväljaren | Alla femton läsningarna i en tabell, och ett exempel på kortet i hela testet |
| FAQ om pris, konto, källa | Sex frågor | Tid, vad som sparas, vad rekryteraren ser, varifrån påståendena kommer, hur ofta man kan göra det |
| | | Exempelpåståenden. Ingen av konkurrenterna visar dem, så det är vår skillnad |

---

## 4. Tillägg på /verktyg/personlighetstest

Allt nedan är nya avsnitt eller nya FAQ-rader. Ingen befintlig text, rubrik, title eller description ändras. All text skrivs av copywritern i vi-form utan tankstreck, med svenska facktermer.

### 4.1 Sidans ordning efter tilläggen

Befintliga avsnitt står kvar i samma ordning. Nya avsnitt markeras med **NY**.

1. Hjälten (befintlig)
2. Provet (befintlig)
3. **NY 4.2: "Exempel på påståenden i testet"**
4. Så fungerar det (befintlig)
5. **NY 4.3: "Bygger på femfaktormodellen (Big Five)"**
6. De fem faktorerna och vad rekryteraren ser i dem (befintlig, med kravprofilväljaren och "Frågor rekryteraren lär ställa")
7. **NY 4.4: "Vad resultatet säger om dig"**
8. Hela testet: tre steg i en trappa (befintlig)
9. **NY 4.5: "Det här sparas, och det här ser ingen annan"**
10. **NY 4.6: "Personlighetstestet du får i en rekrytering"** (MAP, Alva Labs, Aon)
11. FAQ (befintlig, med nya frågor sist)

Skälet till ordningen: den som söker "personlighetstest" vill börja direkt, så provet står kvar högt. Exempelpåståendena följer direkt efter, eftersom de svarar på "vad är det för frågor" för den som tvekar. Big Five kommer före faktorerna, eftersom faktorerna är modellens fem delar. Resultatavsnittet ligger efter faktorerna, där läsaren redan vet vad faktorerna är.

### 4.2 NY: Exempel på påståenden i testet

- **Syfte:** visa exakt vad man möter. Ägarens önskan, och ingen konkurrent gör det.
- **Sökord:** "personlighetstest exempel", "personlighetstest frågor", sekundärt "personlighetstest rekrytering exempel" (som guiden äger, så avsnittet länkar dit).
- **Rubrik (H2):** "Exempel på påståenden i testet"
- **Innehåll:**
  - Fem påståenden ur hela testet med 50, ett per faktor, med faktorn utskriven. Använd raderna ur `itemsGrund.ts` i avsnitt 1.2 (fri IPIP-källa). Ta inte provets egna tjugo med faktor utskriven, eftersom kopplingen mellan påstående och faktor ingår i facit som är låst (`smakprov-facit.ts` rad 1–12).
  - Skalan med sina fem ord, ritad som i provet.
  - En mening om att hälften av påståendena är formulerade åt andra hållet och att det är så testet ser om du svarar konsekvent. Inga exempel på vilka.
  - Instruktionen ur provet: tänk på hur du är på jobbet, ta första rimliga svaret.
  - Länk: "Fler exempel, med vad det betyder om du instämmer, finns i [guiden om personlighetstest vid rekrytering](/artiklar/personlighetstest-jobb-guide)."
- **Format:** en lista eller tabell i JSX, aldrig markdown-tabell.

### 4.3 NY: Bygger på femfaktormodellen (Big Five)

- **Syfte:** ta "big five personlighetstest" (260), "big five test svenska" och "femfaktormodellen test" utan ny sida.
- **Rubrik (H2):** "Bygger på femfaktormodellen (Big Five)"
- **Innehåll:**
  - Två eller tre stycken: att femfaktormodellen är den modell forskningen och de flesta svenska rekryteringstest bygger på, och att den beskriver personlighet på fem dimensioner med en skala, inte i typer. Formuleras som fakta om modellen, utan jämförelse med typtester vid namn.
  - En rad per faktor med det engelska namnet inom parentes (Conscientiousness, Extraversion, Neuroticism som visas som Stabilitet, Agreeableness, Openness). Det ger "big five"-orden på sidan utan att rubriken blir engelsk.
  - Varifrån påståendena i hela testet kommer: International Personality Item Pool (IPIP), fritt för forskning, översatt till svenska. Det är sant enligt `itemsGrund.ts` och `itemsAvancerad.ts` och svarar på JobCannons FAQ om källan. Länka till ipip.ori.org.
  - Varför vi visar Stabilitet i stället för Neuroticism: samma skala vänd, så att högt betyder lugn under press.
  - Länk till [guiden](/artiklar/personlighetstest-jobb-guide) för den som vill läsa mer om modellen.
- **Källor:** ange en forskningskälla om modellen när avsnittet skrivs, till exempel IPIP:s egen sida, enligt artikelstandarden.

### 4.4 NY: Vad resultatet säger om dig

- **Syfte:** ägarens punkt "vad testet säger om en". Ger sidan text som ingen konkurrent har: alla läsningar.
- **Sökord:** "personlighetstest resultat", "personlighetstest tolkning", långsvans.
- **Rubrik (H2):** "Vad resultatet säger om dig"
- **Innehåll:**
  - En tabell med fem rader (faktorerna) och tre kolumner (Hög, Mitt emellan, Låg) med de femton meningarna ur `LASNING` (`smakprov-tolkning.ts` rad 65–91). De visas fritt i provets resultat och är tillåtna. Läs dem ur konstanten, skriv inte av dem.
  - En mening om att provet visar bandord och inte poäng, och att hela testet med 50 påståenden visar ett tal av 100 per dimension (se fynd 8.2 innan raden skrivs).
  - "I hela testet får du också": rubrik och beskrivning per dimension, Styrkor, Att vara medveten om, I arbetslivet, och intervjutips för profilen. Visa gärna ett av korten som bild, till exempel öppenhet låg ("Praktiskt sinne och fokus på det beprövade" med styrkorna "Stabil och förutsägbar i ditt arbete", "Bra på att utföra etablerade processer"), ur `DIMENSION_TEXTS` i `insights.ts`.
  - "I det fördjupade testet": 30 delfaktorer med namn, sex per faktor, som en kompakt lista. Det säger konkret vad Premium tillför.
- **Får inte stå:** intervjuråden i `INTERVJU` och kravprofilernas `vagerTungt` (vaktas av testet, avsnitt 1.1).

### 4.5 NY: Det här sparas, och det här ser ingen annan

- **Syfte:** ta bort tvekan före provet, och visa vad kontot ger.
- **Rubrik (H2 eller ruta):** "Det här sparas, och det här ser ingen annan"
- **Innehåll, bara det som är sant enligt koden:**
  - Utan konto sparas svaren i sju dygn så att du kan hämta tolkningen. Sedan raderas de.
  - Hämtar du provet till ett gratiskonto sparas profilen, och den finns under Inför intervjun.
  - Hela testet med 50 påståenden sparas i kontot, och du kan göra om det och se tidigare resultat.
  - Ingen arbetsgivare ser resultatet. Det delas bara om du själv väljer att bli upptäckt. Exakt vilka delar Bli upptäckt visar kontrolleras i `src/app/dashboard/bli-upptackt` innan meningen skrivs.
- **Grind:** avsnittet nämner lagring. Enligt ägarens regel om datalagring läggs lydelsen fram för ägarens ja innan den publiceras.

### 4.6 NY: Personlighetstestet du får i en rekrytering

- **Syfte:** plan F punkt 3. Knyter ihop klustret där vi redan rankar och ger testsidan länkar till artiklarna med trafik.
- **Rubrik (H2):** "Personlighetstestet du får i en rekrytering"
- **Innehåll:** tre korta kort, ett per leverantör, med vad testet är, längd enligt leverantören (siffrorna står redan i artiklarna: MAP 20 till 40 minuter, Alva cirka 15 minuter, ADEPT-15 cirka 30 minuter) och länk.
  - [MAP-testet från Assessio](/artiklar/map-test-personlighetstest)
  - [Alva Labs personlighetstest](/artiklar/alva-labs-logiktest), till den nya artikeln om den görs (avsnitt 6.1)
  - [Aon och cut-e](/artiklar/aon-cut-e-test)
  - Avslutas med en mening om att formatet är detsamma som i vårt prov: påståenden, femgradig skala, inga rätt eller fel. Det är sant (MAP och Alva använder femgradig skala enligt artiklarna).
- **Får inte stå:** att vårt test är detsamma som eller ger samma resultat som leverantörernas.

### 4.7 FAQ-tillägg

Befintliga frågor står kvar. Plan F föreslog "Är personlighetstestet gratis?", men den finns redan (`page.tsx` rad 87–89). Nya frågor sist i listan:

| Fråga | Svar ska säga |
|---|---|
| Hur lång tid tar personlighetstestet? | Provet två till tre minuter. Hela testet med 50 påståenden de flesta runt sex minuter. Fördjupade testet runt en kvart. Se fynd 8.3 innan tiderna skrivs, så att FAQ och trappan säger samma sak |
| Vad ser rekryteraren av mitt resultat? | Inget. Resultatet är ditt. Rekryterarens eget test, till exempel MAP, gör du i rekryteringen. Vårt visar hur en rekryterare brukar läsa en sådan profil |
| Varifrån kommer påståendena? | Provets tjugo är skrivna för arbetslivet. Hela testet och det fördjupade bygger på IPIP, en fri samling påståenden för femfaktormodellen, översatta till svenska |
| Kan jag göra testet flera gånger? | Provet tre gånger per dygn utan konto. Hela testet går att göra om i kontot, och tidigare resultat sparas. Profilen rör sig långsamt, så det är mest värt inför en ny rekrytering. Kontrollera mot `checkTestSessionAccess` om grundnivån har en dagsgräns innan svaret skrivs |
| Vad är skillnaden mellan provet och hela testet? | 20 mot 50 påståenden, bandord mot tal, en rad per faktor mot fullständiga kort med styrkor och intervjutips |

Samma frågor läggs i `FAQ`-konstanten, så att FAQPage-schemat följer med automatiskt.

### 4.8 Schema

- **FAQPage:** finns och byggs ur `FAQ`. Följer med tilläggen.
- **WebApplication:** finns. Lägg till `isAccessibleForFree: true` och `inLanguage: "sv"`. Tillägg, ingen ändring.
- **BreadcrumbList:** sidan har brödsmulor men schemat är avstängt (`page.tsx` rad 187, "ändras bara med SEO:s ja"). Vi föreslår att det slås på. Brödsmulorna står redan på sidan, så det är ett rent tillägg.
- **Inget HowTo, inget Quiz:** Google visar inte HowTo längre, och Quiz-schemat gäller utbildningsfrågor med rätt svar.

### 4.9 Title och description

Ändras inte nu (plan F). Avläsning 28 dagar efter att tilläggen gått live. Har huvudordet fortfarande under 100 visningar i månaden prövar vi "Big Five" i title, till exempel "Personlighetstest gratis (Big Five): vad rekryteraren läser ut".

---

## 5. Interna länkar

I dag länkar tre artiklar till verktyget: map-test-personlighetstest (rad 171), personlighetstest-jobb-guide (rad 144) och arbetspsykologiska-tester. Plus /verktyg/rekryteringstester, navigationen, /priser och /funktioner.

Alla tillägg nedan är en ny mening eller en ny ruta. Ingen befintlig mening skrivs om.

| # | Sida | Var | Ankartext | Tillägg |
|---|---|---|---|---|
| 1 | /artiklar/personlighetstest-jobb-guide | Direkt efter tabellen med tio exempel i "Exempel på frågor i ett personlighetstest vid rekrytering" (rad 64 och framåt) | "gratis personlighetstest" | "Vill du svara på riktiga påståenden i samma format kan du göra vårt [gratis personlighetstest](/verktyg/personlighetstest), tjugo påståenden utan konto." Guiden äger "personlighetstest rekrytering exempel" (526 visn) |
| 2 | /artiklar/personlighetstest-jobb-guide | Sist i avsnittet "Big Five mot typtester" (rad 160) | "Big Five-test" | "Vårt [Big Five-test](/verktyg/personlighetstest) mäter samma fem faktorer, gratis." Ger verktyget avsikt D |
| 3 | /artiklar/map-test-personlighetstest | Ny ruta direkt före `<Personlighetsprov />` (rad 139) | "personlighetstest" | En rad om att provet nedan är vårt eget [personlighetstest](/verktyg/personlighetstest) på samma femfaktormodell som MAP, inte MAP självt. Den befintliga länken på rad 171 står kvar |
| 4 | /artiklar/alva-labs-logiktest | Sist i avsnittet "Personlighetstestet i samma utskick" (rad 247) | "gratis personlighetstest" | "Vill du känna på formatet innan kan du göra ett [gratis personlighetstest](/verktyg/personlighetstest) på samma femgradiga skala." |
| 5 | /artiklar/arbetspsykologiska-tester | Efter stycket om MAP (rad 278) | "personlighetstest" | Kontrollera att befintlig länk står i löptext. Annars en ny mening med ankaret "göra ett personlighetstest gratis" |
| 6 | /artiklar/matrigma-test | Efter rådet på rad 277 om att göra MAP efteråt | "personlighetstest" | "MAP-formatet kan du prova i vårt [personlighetstest](/verktyg/personlighetstest), utan konto." |
| 7 | /artiklar/aon-cut-e-test | Efter meningen på rad 438 om personlighetsformuläret | "gratis personlighetstest" | En ny mening med länk |
| 8 | /artiklar/personliga-egenskaper-intervju | Sist i avsnittet "Vad forskningen säger om personlighet och framgång" (rad 49) | "personlighetstest" | "Vill du se var du själv hamnar på de fem dragen kan du göra vårt [personlighetstest](/verktyg/personlighetstest) gratis." Sidan rankar för "personlighetsdrag lista" pos 12 |
| 9 | /artiklar/styrkor-svagheter-intervju | Där sidan handlar om att hitta sina styrkor | "gratis personlighetstest" | "Har du svårt att sätta ord på dina styrkor kan ett [gratis personlighetstest](/verktyg/personlighetstest) ge dig ord på dem." Sant: hela testet har rutan Styrkor per dimension. Sidan har 247 klick, så en mening räcker |
| 10 | /artiklar/logiska-tester | I meningen efter rad 216, eller i listan på rad 241–243 | "personlighetstest" | Ny listrad: "[Gratis personlighetstest utan konto](/verktyg/personlighetstest)" |
| 11 | /for-rekryterare/insikter/personlighet-i-urval | Sist i "Så ser hederlig användning ut i praktiken" (rad 53) | "personlighetstest" | B2B-ton: "Vill ni se formatet från kandidatens sida finns ett [personlighetstest](/verktyg/personlighetstest) på femfaktormodellen som kandidater kan göra gratis." Lägg också en länk till guiden med ankaret "personlighetstest vid rekrytering ur kandidatens perspektiv", så att sidan lämnar över jobbsökarfrågorna till guiden |
| 12 | /verktyg/rekryteringstester | Har redan knapp "Gör provet utan konto" (rad 1178). Lägg en textlänk i personlighetskortet (rad 534) | "personlighetstest" | Ny textlänk, ingen knappändring |
| 13 | /artiklar/i-prov | Där personlighetsdelen nämns, om den gör det | "personlighetstest" | Bara om avsnittet redan handlar om personlighet. Sidan syns på "personlighetstest polis" (4 visn), så låg prioritet |

Länkar från verktyget ut (ingår i avsnitt 4): till guiden (4.2, 4.3), till MAP, Alva och Aon (4.6). Det gör att sidan också skickar vidare den som egentligen söker en leverantör.

Ankartexter fördelas så att "personlighetstest" och "gratis personlighetstest" dominerar, med en "Big Five-test". Inget ankare med färg, typ eller DISC.

---

## 6. Nya stödsidor

### 6.1 Gör: "Alva Labs personlighetstest"

- **Data:** "alva personlighetstest" 170, "alva labs personlighetstest" 140, "alva personlighetstest tips" 60, "personlighetstest alva labs" 43 och några enstaka. Cirka 415 visningar på 90 dagar, position 6 till 10, 3 klick. Alla landar i alva-labs-logiktest, som handlar om logiktestet och inte matchar frågan.
- **Mönster:** samma som MAP-artikeln, som tar 153 klick på motsvarande frågor. Vad testet mäter enligt Alva, format, tid, hur resultatet används mot kravprofilen, hur man förbereder sig, provet inbäddat.
- **Risk:** alva-labs-logiktest har 356 klick och får inte tappa. Artikeln riktar in sig på personlighetsfrågorna, och logikartikeln får bara en tillagd länk i "Personlighetstestet i samma utskick". Inget i logikartikeln skrivs om.
- **Stoppregel:** tappar alva-labs-logiktest mer än 30 % klick på 14 dagar backar vi länken och utvärderar.
- **Fakta:** allt om Alvas test hämtas ur Alvas egna sidor med källa, som i logikartikeln.

### 6.2 Gör inte nu

| Idé | Varför inte |
|---|---|
| Egen sida "Big Five förklarat" eller "Femfaktormodellen" | Guiden har redan avsnittet och rankar på "big five test svenska". En tredje sida skulle splittra ännu mer. Avsnitt 4.3 tar ordet på verktyget. Prövas om verktyget inte rör sig på 28 dagar |
| Egen sida "Exempel på frågor i personlighetstest" | Guiden äger "personlighetstest rekrytering exempel" (526 visn) med en egen tabell. Vi stärker guiden med länk 1 i stället |
| Egen sida "Personlighetstest rekrytering" | Guiden har målet. Tre sidor delar redan på ordet |
| Egen sida "Assessio personlighetstest" | MAP-artikeln tar det på position 5 till 10 |
| Aon personlighetstest | 20 visningar. aon-cut-e-test räcker |
| Färgtest, DISC, "vilken färg är jag", MBTI, 16 personligheter, typtest, HEXACO, enneagram | Ägarens ramar. Inget av det finns i funktionen. Inga visningar på MBTI eller 16 personalities hos oss |
| "Personlighetstest polis" | 4 visningar, och vi har inget polisspecifikt |
| "Karaktärstest" | Inga visningar, och ordet lovar något testet inte gör |

---

## 7. Mätning och avläsning

- **Nollpunkt:** verktyget 201 visn, 10 klick, pos 16 på 90 dagar. Huvudordet 3 visningar. 22 avslutade prov och 4 hämtade prov från sidan på 90 dagar.
- **Avläsning 28 dagar efter live:** visningar på "personlighetstest", "personlighetstest gratis", "big five personlighetstest" och "personlighetstest jobb" på verktyget. Avslutade prov och hämtade prov per källsida (PostHog `sample_completed`, `signup_gate_shown`, Supabase `anon_personality_samples.source_slug`).
- **Mål (plan F):** verktyget över 1 000 visningar i månaden.
- **Skydd:** map-test, guiden och alva-labs-logiktest ska inte tappa mer än 30 % klick på 14 dagar. Annars backar vi det tillägg som berör sidan.

---

## 8. Fynd i funktionen

Det här hindrar SEO eller konvertering, eller gör att sidan lovar fel. Inget är rättat här.

**8.1 Sidan lovar kravprofiler i hela testet, men resultatet har dem inte.**
Trappan på verktyget listar "Profilen mot sex kravprofiler" under Hela testet (`page.tsx` rad 462). Resultatet för hela testet (`ResultsView.tsx` rad 143–149) visar kort per dimension och intervjutips, men inga kravprofiler. Kravprofilerna finns bara för det hämtade provet med 20 påståenden (`/dashboard/intervju/profil/[token]`). Antingen byggs kravprofilerna in i resultatet för hela testet (bäst, `kravUtfall` fungerar på samma `BigFiveScores`), eller så flyttas punkten. Det första är ett tillägg i produkten och ändrar ingen text.

**8.2 Två olika språk för samma resultat.**
Provet visar Stabilitet och bandord utan tal. Hela testet visar "Känslomässig särbarhet" med tal av 100 (`insights.ts` rad 58–64, `DimensionCard.tsx` rad 38–44). Den som går från provet till hela testet ser sin "Stabilitet: Hög" bli "Särbarhet: 22". Det förvirrar och gör det svårt att skriva sidans avsnitt 4.4 utan att förklara skillnaden. Förslag: visa Stabilitet (100 minus särbarhet) och bandordet bredvid talet i hela testet, som ägarens beslut 3 redan säger för "allt nytt".

**8.3 Tiderna stämmer inte med verkligheten.**
`testConfig.ts` säger 10 minuter för hela testet och 25 för det fördjupade. Uppmätt är det runt 6 respektive 11 till 12 minuter. Trappan på verktyget och FAQ läser talen ur konfigurationen. För högt angiven tid skrämmer bort folk. Förslag: sätt 7 och 15 minuter, efter ett beslut om hur vi avrundar.

**8.4 Resultatet går inte att dela eller ladda ner.**
Varken provet eller hela testet har delningsknapp, länk eller nedladdning. Konkurrenten JobCannon säljer en PDF. En delbar bild av profilen ("Mitt tydligaste drag: hög samvetsgrannhet") skulle ge länkar och besök. Delningen måste vara användarens eget val och visa bandord, aldrig poäng. Det kräver ett beslut om integritet och läggs fram för ägaren.

**8.5 Det hämtade provet och hela testet lever i två olika rum.**
Det hämtade provet hamnar under Inför intervjun (`getInforIntervjunData.ts`). Hela testet hamnar under Tester. 6 av 10 som hämtade provet gjorde sedan hela testet, så vägen fungerar, men den som letar efter sin profil under Tester hittar den inte. Lägg en länk mellan de två.

**8.6 Tankstreck i användartext.**
Intervjutipsen i hela testet har tankstreck (`insights.ts`, `interviewTips` från rad 391, 13 förekomster i filen). Det bryter skrivreglerna och kommer att synas om resultatet visas som exempel på sidan. Rättas av copywritern.

**8.7 Provet som är inbäddat i MAP-artikeln presenterar sig inte.**
MAP-artikeln ger flest hämtade prov (6 av 10), men provet saknar en rad om att det är vårt test och inte MAP. Länk 3 i avsnitt 5 löser det som tillägg.

**8.8 Ingen mätning av ohämtade prov i databasen.**
Ohämtade prov raderas efter sju dygn, och bara PostHog (med samtycke) räknar starter och avslut. Det räcker för avläsningen, men siffrorna är golv. Säg det i varje analys.

---

## 9. Ordning för genomförandet

1. Avsnitt 4.2, 4.3, 4.4, 4.6 och FAQ 4.7 på verktyget, plus schemat 4.8. En deploy.
2. Länkarna 1 till 12 i avsnitt 5. Samma deploy eller dagen efter.
3. Avsnitt 4.5 efter ägarens ja på lagringstexten.
4. Fynd 8.1, 8.2 och 8.3 före eller samtidigt med 4.4, så att sidan inte beskriver ett resultat som ser annorlunda ut i kontot.
5. Artikeln Alva Labs personlighetstest (6.1) som egen deploy, så att effekten på alva-labs-logiktest går att läsa av.
6. Avläsning 28 dagar efter steg 1.
