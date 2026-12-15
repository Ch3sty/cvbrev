# Personlighetstestet: vad som är gratis, vad som kräver konto och hur Premium säljs

Datum 2026-12-15. Beslutat av saas-lead (Opus 5.5) på ägarens mandat. Inga andra agenter startade. Underlag: skissen version 5 (scratchpad\skiss-personlighet-resultat.html, avsnitt A till I), beslut-personlighet-2026-12-15.md, de två researchfilerna, docs/plan-personlighetstest-innehall-2026-12-14.md och koden på origin/main (`src/app/(public)/verktyg/personlighetstest/page.tsx`, `src/app/dashboard/tester/testConfig.ts`). Inget i repot ändrat, ingen databas skriven, inga priser satta.

Gäller före allt nedan (ägarens ramar, ändras inte): tre steg med namnen Personlighetstest Snabbtest (20), Personlighetstest (50, gratiskonto, fortsätter från 21) och Personlighetstest Fördjupat (120, Premium). Färg och djur ur samma svar, ett resultat utan växel, ingen intervjuträning, delning utan namn, Big Five bara i Om testet. Prioritet: konvertering före användare före besökare.

---

## 0. Varför vi ändrar: siffrorna

| Mått | Värde | Källa |
|---|---|---|
| Avslutade Personlighetstest (50) sedan maj | 51 | plan 2026-12-14 |
| Avslutade Fördjupat (120) sedan maj | 3 | samma |
| Personer som sett betalväggen för Fördjupat, 90 dagar | **2** (paywall_shown på /dashboard/tester/personlighet-avancerad) | PostHog, körd 2026-12-15 |
| Klick på den betalväggen, 90 dagar | **0** | samma |
| Snabbtest till konto | ungefär 1 av 4 | plan 2026-12-14 |
| Hämtat snabbtest som gör hela testet | 6 av 10 | samma |

Slutsats: Premium säljs inte dåligt, det **visas nästan inte**. Av 51 som läst ett färdigt resultat har två sett vad det fördjupade kostar. Problemet har två delar och båda åtgärdas: (1) Premium står inte i resultatet där läsaren är som mest intresserad, och (2) när det står, lovar det funktionsnamn ("sex delar per drag") i stället för nytta. Samtidigt är gratiskontot generöst på de två saker som faktiskt säljer det fördjupade, frågorna och jobben, och det stramar vi.

---

## 1. Gränserna, del för del

Grundregel för var gränsen går:

- **Publikt** ger det som får besökaren att vilja ha mer om sig själv: de tre som sticker ut och en rad per drag om hur en rekryterare läser det. Allt som är svaret på "vem är jag" i ett ord (färg, djur) väntar bakom kontot, för det är det färgsökarna kom för och det är kontots starkaste skäl.
- **Gratiskonto** ger en hel, användbar profil: säker nivå, färg och djur, och ett **smakprov** på de två delar som gör det fördjupade värt pengarna (frågorna och jobben). Smakprovet är riktigt och personligt, men inte komplett.
- **Premium** ger det som gör en skillnad inför en riktig intervju: alla frågor profilen väcker, alla yrkesområden med skäl, det som skiljer en från andra på samma nivå, och rapporten.

| Del av resultatet | Publikt (Snabbtest, 20) | Gratiskonto (Personlighetstest, 50) | Premium (Fördjupat, 120) |
|---|---|---|---|
| **De tre som sticker ut** | Ja, med "troligen" | Ja | Ja, plus de tre spänningarna under |
| **Fem drag med nivå** | Ja, tre nivåer ("troligen mer omtänksam", "troligen som de flesta") | Ja, fem nivåer | Ja, fem nivåer med smalast band; där 50 låg nära en gräns säger resultatet vilken sida du hamnade på |
| **Färg** | Framräknad, suddad. Syns med konto | Ja, med text, "I jobbet" och baksidan | Ja, samma. Nära en färggräns: det säkrare svaret |
| **Djur** | Siluett, suddad | Ja | Ja |
| **I jobbet, styrka, baksida per drag** | Nej i resultatet (sidans egna allmänna "I arbetet"-rader står kvar) | Ja, alla fem drag, text per nivå | Ja, plus en rad per del (30 delar) |
| **Så läser en rekryterare dig** | En rad per drag, fem rader (de 15 befintliga läsningarna; sidans hjälte lovar dem) | Hela avsnittet C2: jämförelsen, varför glättade svar syns, de drag som sticker ut med "räkna med en fråga om" | Samma, plus läsningen av spänningarna: var två personer på samma nivå skiljer sig och var rekryteraren följer upp |
| **Frågor du kan förvänta dig** | En fråga som tonar bort mitt i meningen (B2), ur besökarens egna svar | **Tre frågor**, en per drag som sticker ut, med "varför" och "rekryteraren lyssnar efter". Under dem två frågor till ur samma profil, suddade | **Tio till tretton:** två per drag (tio) plus en per spänning (upp till tre), var och en med varför, vad rekryteraren lyssnar efter och vilket slags exempel du bör ha redo |
| **Hur profilen passar olika jobb** | Tre yrkesområden med namn, bedömningen suddad | **Sex yrkesområden** (de sex kravprofiler som finns i dag) med utfall i ord | **Alla 21 av Arbetsförmedlingens yrkesområden**, sorterade efter din profil, med skälen per drag och, där det avgör, per del |
| **Så svarade du** | Nej | Ja | Ja |
| **Delning** | Nej (kräver konto) | Ja, ord eller färg och djur | Ja, samma |
| **Delarna och spänningarna** | Nej | Ett märkt exempel (Saras) i Premiumkortet. Inga egna, 50 påståenden räcker inte | Ja, 30 delar i tre nivåer, upp till tre spänningar |
| **Din arbetsstil** | Nej | Nej | Ja, arketyp, två spektra och energibudget |
| **Rapporten som PDF** | Nej | Nej | Ja |
| **Exempelrapporten (Sara)** | Ja, hela, på publika sidan och efter snabbtestet | Ja, i Premiumkortet | Behövs inte |

### Motivering per gräns

**De tre som sticker ut och fem drag publikt.** Det är det som gör att 3 av 4 besökare gör snabbtestet och att var fjärde skapar konto. Det är kroken och den ska vara gratis. Tre nivåer och "troligen" gör att kontot har något att lova: en säker profil.

**Färg och djur bakom konto.** Färgklustret är cirka 3 000 sökningar i månaden mot 3 600 för huvudordet. Den som söker "vilken färg är jag" vill ha ett ord, och det ordet är den enklaste anledningen att skapa konto som vi har. Villkor för att det inte ska kännas som ett lockbete: **på ingången står det före första påståendet att färgen och djuret syns med ett gratiskonto.** Den som vet det i förväg och ändå gör testet har redan sagt ja. Den som får veta det efter tjugo svar känner sig lurad, och då förlorar vi både kontot och förtroendet.

**En rekryterarrad per drag publikt.** Sidans hjälte lovar redan "en rad per faktor om hur en rekryterare läser den", och raderna finns live. Att ta bort dem vore att göra en rankande sida osann eller skriva om hjälten. Raderna är korta och väcker frågan "vad ska jag svara då?", som kontot och Premium svarar på.

**Frågorna: tre gratis, alla i Premium.** Frågorna är det mest konkreta värdet inför en intervju och därför den starkaste anledningen att köpa. Version 5 gav tre kompletta frågor gratis och lovade "fler frågor" i Premium utan att visa vilka. Nu visar gratiskontot tre kompletta (det räcker för att lita på kvaliteten) och två suddade under (det visar att det finns fler, och att de är personens egna). Frågorna per drag räknas ur dragens nivå, så de två suddade går att räkna fram redan efter 50 svar. Det fördjupade kan flytta en nivå, och därför står det "ur din profil som den ser ut nu".

**Jobben: sex gratis, 21 i Premium.** Sex kravprofiler finns live gratis i dag och är beskrivna på den publika sidan, så de stannar. Premium får det som saknas: hela bredden, sorterad efter just ens profil, med skälen. Det svarar på ägarens fråga "vilka tjänster passar" utan att lova mer än vi kan backa. Formuleringen är fortsatt "där dina drag brukar vara en styrka" och "där du behöver ett svar redo", aldrig "du passar" eller "du passar inte".

**Delning gratis med konto.** Delningen är vår enda organiska spridning från resultatet och kostar inget. Att låsa den ger ingen intäkt.

**Så svarade du gratis.** Det är förtroende för resultatet. Utan det tror man mindre på allt annat, också på det man ska betala för.

**Arbetsstil och PDF bara Premium.** Oförändrat från version 5, men de är inte längre huvudlöftet. De är bärare: arbetsstilen ger orden, rapporten är formen man tar med sig.

**Exempelrapporten helt publik.** Sara är påhittad och visar inget om besökaren. Att se en färdig rapport är det enda sättet att förstå vad "rapporten" betyder innan man betalar. Den kostar oss inget att ge bort.

---

## 2. Vad Premium lovar

### Löftena, i den ordning de visas

Arbetsrubriker. Slutlig copy skriver svensk-ux-copywriter (Opus 5.5) med de här som direktiv. Varje löfte har en riktig, personlig förhandsvisning bredvid sig, inte en ikon.

| # | Löftet i nytta (arbetsrubrik) | Vad det står för i resultatet | Förhandsvisning i gratisresultatet |
|---|---|---|---|
| 1 | **Vet vilka frågor din profil väcker, och vad rekryteraren vill höra** | Tio till tretton frågor med varför, lyssnar efter och vilket exempel du ska ha redo | Två av dina egna frågor, suddade, plus antalet: "tio till tretton frågor för din profil" |
| 2 | **Se var din profil är en styrka, i 21 yrkesområden** | Alla AF:s 21 yrkesområden sorterade, skäl per drag och del | Tre yrkesområden utöver de sex, namnen synliga, bedömningen suddad |
| 3 | **Förstå det som skiljer dig från andra med samma profil** | Spänningarna och de 30 delarna | Saras spänning, märkt exempel (som i C6) |
| 4 | **Få ett säkert svar där du ligger på gränsen** | Smalare band, nivå avgjord, färg avgjord | Personligt: nämner just de drag (högst två) och i förekommande fall färgen där personens band går in i grannnivån. Visas bara när det är sant |
| 5 | **Ta med allt till intervjun** | Rapporten som PDF, med arbetsstilen som ord för hur du jobbar bäst | Miniatyr av rapporten och länken "Se ett exempel på rapporten" |

Regler för löftena:

- **Funktionsnamn står aldrig som löfte.** "Sex delar per drag", "Din arbetsstil", "tolv sidor" och "120 påståenden" får stå i den lilla raden under knappen eller i jämförelsen, aldrig som löftets rubrik.
- **Sidantal nämns inte.** Rapporten växer med fler frågor och yrkesområden; "tolv sidor" är ett mått, ingen nytta.
- **Löfte 4 visas bara när det gäller personen.** Om inget drag och ingen färg ligger nära en gräns visas fyra löften. Ett löfte om säkrare svar till den som redan har ett säkert vore osant.
- **Inget löfte om att vi vet vad som står i rekryterarens intervjuguide.** Vi säger "frågor din profil sannolikt väcker", aldrig "frågorna i rekryterarens intervjuguide".
- **Ingen träning.** Inga fält, ingen övning, ingen länk till intervjuträningen. "Vilket exempel du ska ha redo" är förberedelse i ord.

### Mer innehåll i Premium än i dag: ja, två tillägg, inget nytt mätt

Det fördjupade blir värt sitt pris först när det svarar på de två frågor ägaren pekar på: vad jag ska säga och vilka jobb det gäller. Båda byggs ur det testet redan mäter (fem drag och 30 delar). Vi mäter ingenting nytt och påstår ingenting om validitet utöver det vi redan säger.

| Tillägg | Vad | Grund | Insats | Beroende |
|---|---|---|---|---|
| **Frågebanken** | Två frågor per drag och riktning (hög, låg) plus en per spänningstyp. Varje fråga har varför, lyssnar efter och exempeltyp | Dragens och delarnas nivå, samma regel som de tre frågorna i dag | M (copy, regel finns) | svensk-ux-copywriter skriver, saas-lead granskar mot sanningskravet |
| **21 yrkesområden** | Ett kravprofilsobjekt per AF-yrkesområde i samma form som de sex i `smakprov-tolkning.ts` (krav per drag, "vägertungt"), utökat med del där det avgör | Varje krav ska ha en källa (metaanalys per yrkesgrupp eller motsvarande). Område utan källa tas inte med; hellre 15 med källa än 21 utan | M till L (research plus copy plus regel) | Researchagent (Opus 5.5) tar fram källor per område före copy. Om färre än 15 får källa: löfte 2 säger det faktiska antalet |

Rapporten får avsnittet Frågor du kan förvänta dig utökat till alla frågor och ett nytt avsnitt Yrkesområden. Designern bestämmer sidantalet.

---

## 3. Var Premium visas

Grundregel: **en fråga i taget.** Den som inte har konto blir ombedd att skapa konto, inte att köpa. Den som har konto och läser sitt resultat får se Premium där det fördjupade svarar på det hen just läst. Testerna ostört gäller: personlighetens egna steg får visas i testrummet, inga andra rum (inte brev, inte CV, inte Dina matchningar).

| Yta | Vad som visas | Hur mycket förhandsvisas | Ändring mot version 5 |
|---|---|---|---|
| **Snabbtestets ingång** (publik, före påstående 1) | En rad: vad snabbtestet visar, att färg och djur syns med gratiskonto | Inget | Ny rad |
| **Snabbtestets resultat** (publik, B1 och B2) | Bara kontot säljs. Trappans tredje steg står som en rad i trappan. Under knappen: länken "Se ett exempel på rapporten" | Ingen Premiumförhandsvisning. Den tonade frågan och de suddade jobben är kontots förhandsvisning | Oförändrat utom exempellänken |
| **Resultatet efter 50, inline** (C1) | "Det fördjupade testet ger ett säkrare svar här" vid högst två drag | Inget suddat, bara raden | Oförändrat |
| **Resultatet efter 50, efter frågorna** (C3) | Två frågor till, suddade, och en rad om att det fördjupade tar fram tio till tretton för din profil. Knapp till Premiumkortet | Frågornas första rad syns i en kort glimt och tonar bort, som i B2 | **Ny** |
| **Resultatet efter 50, efter jobben** (C4) | Efter de sex: tre yrkesområden till med namn, bedömningen suddad, och raden om alla 21 | Namnen synliga, bedömningen suddad | **Ny** |
| **Premiumkortet** (C6, sist i resultatet före Dela) | Löftena 1 till 5 med varsin förhandsvisning. Knapp enligt PaywallCard-mönstret, med paketnamn och pris ur `PLANS` via `paketMedPris`. Länk "Se ett exempel på rapporten" | Personliga förhandsvisningar där de går att räkna fram (1, 2, 4), Saras märkta exempel för 3, rapportminiatyr för 5 | **Omgjort.** Funktionslistan bort, löften med förhandsvisning in, knappen säljer (version 5 hade ingen köpknapp och inget pris) |
| **Dashboardkortet, inget gjort** (H1) | Trappan i tre steg, Fördjupat som tredje steg | Inget | Oförändrat |
| **Dashboardkortet, snabbtest hämtat** (H2) | Fortsätt på 21 | Inget Premium | Oförändrat |
| **Dashboardkortet, 50 klart** (H3) | Se avsnitt 3.1 | En rad Premium, personlig | **Omgjort** |
| **Startskärmen för Fördjupat, låst** (H4) | PaywallCard med löftena 1, 2 och 5 i stället för dagens funktionstext | Inget suddat | Copy ny, komponent samma |
| **Publika sidan** | Trappans tredje steg (befintligt) och tillägget Exempelrapporten (avsnitt 4) | Exempelrapporten | Nytt tillägg |

### 3.1 Dashboardkortet efter 50 (H3)

Ägarens kritik: kortet lyfter inte det som är relevant. Kortet blir **resultatet i tre korta svar**, inte en rubrik och en knapp.

1. **Om dig:** de tre orden, färgen och djuret (finns i version 5).
2. **Så ser en rekryterare dig:** en mening, den rekryterarläsning som hör till personens tydligaste drag ("Kan läsas som någon som håller ihop gruppen").
3. **Där din profil är en styrka:** de två yrkesområden bland de sex där alla krav möts, som namn. Finns inget: "Inget av de sex yrkesområdena krockar med din profil" eller det yrkesområde som kräver ett svar, i vardagsord. Copywritern skriver varianterna.

Under de tre: knappen "Se din profil" (vit). Sist en rad för det fördjupade, personlig efter samma regel som C1: "{antal} frågor din profil väcker, alla 21 yrkesområden och rapporten" plus markeringen Premium. Ingen länk till Dina matchningar eller andra rum (testerna ostört).

På desktop (H5): de tre svaren i tre spalter, Fördjupat-raden under i full bredd.

### 3.2 Mätning

Från deploy, alla med `surface`:

| Händelse | surface |
|---|---|
| paywall_shown, paywall_cta_clicked | `personlighet_resultat_fragor`, `personlighet_resultat_jobb`, `personlighet_resultat_kort`, `personlighet_dashboard`, `personlighet_start` |
| report_example_opened (ny) | `publik_sida`, `snabbtest_resultat`, `premiumkort` |
| checkout_started, subscription_paid | som i dag, med `surface` vidarebefordrad |

Utgångsläge: 2 paywall_shown och 0 klick på 90 dagar för det fördjupade. Mål fyra veckor efter deploy: **paywall_shown hos minst 80 procent av dem som läser ett färdigt 50-resultat** (i dag cirka 4 procent), klick från minst 1 av 10 som ser kortet, och första köpet med `surface` personlighet. Avläsning tidigast fyra veckor efter deploy och vid minst 30 lästa 50-resultat; före det säger vi inget om köp.

---

## 4. Exempelrapporten

| Sak | Beslut |
|---|---|
| Innehåll | Hela Saras rapport, alla sidor, samma mall och samma motor som den riktiga, med de två nya avsnitten (alla frågor, yrkesområden). Sara är samma persona som i skissen och på sidan i dag |
| Märkning | Varje sida bär ett band i sidhuvudet: "Exempel. Sara är påhittad." Omslaget säger det i klartext. Ingen riktig persons namn eller bild |
| Format | Bläddringsbar visning på webben (ark på mobil, dialog på desktop), inte en nedladdningsbar PDF. Skäl: en publik PDF indexeras som eget dokument, kan citeras utan sammanhang och tävlar med sidan. Visningen är `noindex` om den ligger på egen adress |
| Var, publikt | (1) **Publika sidan**: nytt tillägg direkt efter trappan, med fyra uppslag synliga (omslaget, sammanfattningen, en sida frågor, en sida yrkesområden) och knappen "Bläddra i hela exemplet". (2) **Snabbtestets resultat**: länken under kontoknappen. Länken är sekundär och tar inte fokus från kontot |
| Var, inloggat | (3) **Premiumkortet** C6 och (4) PaywallCard på startskärmen för Fördjupat |
| Antal sidor | Alla. Den som funderar på att köpa ska få se precis vad hen får, i formen hen får det |
| Mätning | report_example_opened med surface, plus antal sidor bläddrade (`pages_viewed`) |
| Insats | S om rapportmotorn tar en fast exempelprofil som indata, annars M |

---

## 5. De tre krockarna på den publika sidan

Regeln: sidor som rankar ändras bara genom tillägg, men fel information ska bort. Allt nedan är minsta möjliga ändring av ord som annars blir fel, och backningsregeln (−30 procent klick på 14 dagar) gäller som vanligt. **Ändringarna går live samma deploy som det nya resultatet, inte före**, eftersom flera av dagens meningar är sanna tills dess.

### 5.1 Tider

En sanning: `TESTTAL` i `testConfig.ts` styr alla tider på sidan, i appen och i skissen. Avrundning: uppmätt median, avrundad till hel minut, sagd som "ungefär".

| Steg | Uppmätt | Beslutad tid | Ändring |
|---|---|---|---|
| Snabbtest (20) | median 2,5 min, kvartiler 2,0 och 3,4 (41 prov) | **ungefär 3 minuter** | Hjältens "ungefär två minuter" och siffran i faktaraden ("2 min") blir 3. Trappans "Två minuter." blir "Tre minuter." Det är fel information i dag för mer än hälften. FAQ:ns "två till tre minuter" är sann och står kvar |
| Personlighetstest (50) | 5 till 7 min i snitt per månad | **ungefär 6 minuter**, och för den som fortsätter från 21: **ungefär 4 minuter kvar** | `TESTTAL.personlighetGrund.minuter` 7 blir 6. Skissens "ca 6 min till" efter snabbtestet är fel (30 påståenden i samma takt tar cirka 4) och blir "ungefär fyra minuter" i B2, B3, H2 och H4 |
| Fördjupat (120) | 11 till 12 min, tre test | **ungefär 12 minuter** | `TESTTAL.personlighetFordjupad.minuter` 15 blir 12. Mäts om vid 20 avslutade; ligger medianen då över 13 går vi tillbaka till 15 |

När grund-v2 är live mäts fortsättningen från 21 för sig; tiden justeras efter fyra veckor om medianen avviker mer än en minut.

### 5.2 "Ett tal av 100"

Båda ställena blir fel när det nya resultatet går live: avsnittet "I hela testet får du också" och FAQ-svaret om skillnaden mellan provet och hela testet. **Beslut: bara bisatsen byts**, resten av meningarna står kvar.

- "visar ett tal av 100 per faktor" blir **"visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta"**.
- FAQ-svaret ändras på samma sätt och följer med i FAQPage-schemat.
- Samtidigt, samma princip: "intervjutips för just din profil" och "det du kan säga på intervjun" stämmer fortfarande med de tre frågorna och står kvar.

### 5.3 Stegnamnen

Sidan säger Provet, Hela testet och Fördjupade testet. Appen kommer att säga Snabbtest, Personlighetstest och Fördjupat. En besökare som klickar från sidan och möter ett annat namn i appen tappar tråden mitt i en konvertering.

**Beslut:**

- **Trappans tre stegrubriker** byts till de nya namnen: Personlighetstest Snabbtest, Personlighetstest, Personlighetstest Fördjupat (kort form i trappan: Snabbtest, Personlighetstest, Fördjupat). Det är etiketter, inte rubriker som rankar, och felet är verkligt.
- **Löptext där "provet" eller "hela testet" är vanliga substantiv står kvar.** "Gör provet nu", "Provet med tjugo påståenden" och H2 "Femtio påståenden, gratis i kontot" är begripliga och sanna. Ingen omskrivning för konsekvensens skull.
- **Tilläggen** (exempelresultatet, raden om färg och djur, exempelrapporten, de två FAQ-raderna) använder de nya namnen, eftersom de pekar mot appen.
- H1, title och meta orörda.

### 5.4 En fjärde osann mening, hittad i granskningen

Sidan säger på två ställen att det fördjupade ger "frågorna rekryteraren har i sin intervjuguide" (avsnittet Frågor rekryteraren lär ställa, och trappans tredje steg). Vi vet inte vad som står i en rekryterares intervjuguide, och övningen som stödde "att öva på i förväg" tas bort. **Beslut:** "frågorna rekryteraren har i sin intervjuguide, att öva på i förväg" blir "fler frågor din profil sannolikt väcker, och vad rekryteraren lyssnar efter", och "frågorna i rekryterarens intervjuguide" i trappan blir "fler frågor din profil väcker". Samma deploy.

---

## 6. Till copywritern och designern

**svensk-ux-copywriter (Opus 5.5)** skriver, i den här ordningen:

1. Premiumkortet C6: rubrik, de fem löftena med underrad, raden under knappen. Funktionsnamn bara i raden under knappen.
2. C3-raden om fler frågor och C4-raden om 21 yrkesområden.
3. Dashboardkortet H3: de tre svaren med varianter (styrkeområden finns, inga, krock).
4. PaywallCard-texten för Fördjupat (löftena 1, 2, 5).
5. Snabbtestets ingångsrad om färg och djur med konto.
6. Frågebanken, när researchen för yrkesområdena är klar.
7. De publika ändringarna i avsnitt 5, ordagrant, och tilläggets text för exempelrapporten.

Gränser: inga em-dash, "kan" aldrig "kommer", ingen träning, "sannolikt" vid frågor, inget pris i löptext (priset kommer ur `PLANS` i knappen), aldrig "Lås upp", aldrig "du passar inte".

**art-director (Opus 5.5)** ritar, inom version 5:s form:

1. C6 omgjort: fem löften i rader, varje rad med sin förhandsvisning till höger (desktop) eller under (mobil); löfte 4 villkorat.
2. C3 och C4 med suddade fortsättningar, samma suddningsstil som B2.
3. H3 och H5 med tre svar.
4. Exempelrapporten: band på varje sida, bläddringsarket, tillägget på publika sidan med fyra uppslag.
5. Rapportens två nya avsnitt (alla frågor, yrkesområden).

Gränser: en orange yta per vy, textminimum 12 px, touch 44 px, inga skuggor, rounded-xl max, Sparkles aldrig.

---

## 7. Insatser och ordning

| # | Vad | Insats | Beroende | Förväntad effekt |
|---|---|---|---|---|
| 1 | Premiumkortet C6 med löften, köpknapp och exempellänk | S till M | copy 1, design 1 | Premium syns för alla som läser 50 (från 4 till över 80 procent) |
| 2 | Suddade fortsättningar i C3 och C4 | S | copy 2, design 2, 21-områdeslistan för namnen | Fler klick på Premium där intresset är högst |
| 3 | Dashboardkortet H3 | S | copy 3, design 3 | Återbesök till profilen; Premiumraden syns vid varje besök i testrummet |
| 4 | Exempelrapporten publikt och i kortet | S till M | rapportmotorn med fast profil | Köparen ser vad hen får; mäts med report_example_opened |
| 5 | Frågebanken (10 till 13 frågor) | M | copy 6 | Löfte 1 håller |
| 6 | 21 yrkesområden med källor | M till L | research före copy | Löfte 2 håller; svarar på "vilka jobb passar" |
| 7 | Publika krockar (5.1 till 5.4) och TESTTAL | S | samma deploy som nya resultatet | Inga osanna meningar |

Punkt 1 till 4 och 7 kan gå live med det nya resultatet. Om 5 eller 6 inte är klara då, visas löfte 1 respektive 2 inte; vi lovar aldrig ett innehåll som inte finns.

## 8. Vad som väntar på ägaren

Inget beslut. Pris i knappen kommer ur `PLANS` som i dag; vilket paket som visas avgörs av vilket paket som har `tests_above_base`, ingen ändring där.
