# Innehåll: texter per personlighetsdrag och läge

Datum 2026-12-15. Innehållsagent (Opus 5.5). Underlag: skissen version 8 (`skiss-personlighet-resultat-2026-12-15.html`), textfacit (`copy-personlighet-2026-12-15.md`), saas-leads beslut (`beslut-premium-personlighet-2026-12-15.md`), `research-big-five-resultat.md` och dagens `LASNING`/`INTERVJU` i `src/lib/personlighet/smakprov-tolkning.ts`. Ingen kod ändrad.

Allt under rubriken **Användartext** är färdig text. Allt under **Anteckning** är till bygget och visas aldrig.

---

## 0. Regler för texterna

1. **Inget läge är bättre än ett annat.** Varje läge har en egen styrka och en egen baksida. Lägena "mindre" beskrivs med sitt eget polord (rak, eftertänksam, flexibel, praktisk, känslig för stämningar), aldrig som "lite" eller "låg" av något.
2. **Texterna skiljer sig mellan alla fem lägen.** "Något mer" och "tydligt mer" är inte samma mening i olika styrka; de beskriver olika saker. Det är vårt skydd mot Barnum-texter (Forer 1949, Dickson & Kelly 1985, se research-big-five 3.4).
3. **Rekryterarraden säger "kan", aldrig "kommer".** Mönstret är "Kan läsas som {kanLasasSom}. Var beredd på en fråga om {fragaOm}." (textfacit C2). Lägen "som de flesta" har ingen frågerad i läsningen, eftersom de sällan väcker följdfrågor (skissen C2).
4. **Bara det testet mäter.** Ingen text om personlighetsdraget säger något om ett annat personlighetsdrag. Exempel: Öppenhetens texter säger inget om noggrannhet, Stabilitetens inget om omtanke.
5. **Stabilitet vänds.** Högt är alltid "lugn under press", även i delarna. Det känsliga läget beskrivs med vardagsord, aldrig med kliniska ord.
6. **"I jobbet" fortsätter etiketten.** Texten börjar med gemen och verbet ("märker du ..."), eftersom den står direkt efter etiketten I jobbet i C2. Rapporten (F1 sida 4) använder `iJobbetRapport`, som står ensam och börjar med versal.
7. **Inga siffror om personen.** Inga procent, inga tal av 100, inga "6 av 10".

### Lägesnycklar och hur de visas

| Nyckel | Stanine (research B) | Chip i resultatet | Rubrikmönster |
|---|---|---|---|
| `tydligtMindre` | 1 till 2 | Tydligt mer än de flesta (vid lågpolens ord) | Tydligt mer {lagPol} |
| `nagotMindre` | 3 till 4 | Något mer än de flesta (vid lågpolens ord) | Något mer {lagPol} |
| `somDeFlesta` | 5 | Som de flesta | Som de flesta |
| `nagotMer` | 6 till 7 | Något mer än de flesta | Något mer {hogPol} |
| `tydligtMer` | 8 till 9 | Tydligt mer än de flesta | Tydligt mer {hogPol} |

Anteckning: nycklarna följer personlighetsdraget (Vänlighet, inte "rak"). Visningen följer polordet som gäller. En person i `tydligtMindre` på Vänlighet ser alltså "Rak · Tydligt mer än de flesta" och rubriken "Tydligt mer rak". Samma mönster som skissen B1 ("Troligen mer rak").

---

## 1. Personlighetsdragen och polorden

| Nyckel | Namn | Undertext (B1, C1) | lagPol | hogPol | Delningsform lagPol | Delningsform hogPol |
|---|---|---|---|---|---|---|
| `agreeableness` | Vänlighet | Hur du är mot andra | Rak | Omtänksam | Rak | Omtänksam |
| `extraversion` | Utåtriktning | Var du får energi | Eftertänksam | Utåtriktad | Eftertänksam | Utåtriktad |
| `conscientiousness` | Samvetsgrannhet | Hur du tar dig an uppgifter | Flexibel | Strukturerad | Flexibel | Strukturerad |
| `openness` | Öppenhet | Hur du ser på nytt | Praktisk | Nytänkande | Praktisk | Nytänkande |
| `stability` | Stabilitet | Hur du tar press | Känslig för stämningar | Lugn under press | Känslig för stämningar | Lugn under press |

Gemener för löptext: rak, omtänksam, eftertänksam, utåtriktad, flexibel, strukturerad, praktisk, nytänkande, känslig för stämningar, lugn under press.

### 1.1 "Vad orden betyder" (delningssidan G4 och fliken Ord som beskriver mig)

En rad per polord. Tre av dem är skissens ordagranna rader.

| Polord | Användartext |
|---|---|
| Omtänksam | Märker hur andra har det och gör det lätt att samarbeta. (skissen G4) |
| Rak | Säger vad hen tycker och håller fokus på sakfrågan. |
| Eftertänksam | Lyssnar klart och säger hellre en genomtänkt sak än tre snabba. (skissen G4) |
| Utåtriktad | Får energi av människor och skapar kontakt snabbt. |
| Strukturerad | Gör det som lovats utan påminnelser. (skissen G4) |
| Flexibel | Ställer om snabbt när förutsättningarna ändras. |
| Nytänkande | Ser nya lösningar och lär sig nytt gärna. |
| Praktisk | Håller fast vid det som fungerar och vill se resultat. |
| Lugn under press | Behåller huvudet kallt när det blir mycket. |
| Känslig för stämningar | Märker tidigt när något skaver i en grupp. |

### 1.2 "Den andra sidan" (raden under styrka och baksida i C2)

Visas under det öppnade personlighetsdraget. Nyckeln är den sida personen ligger på; texten beskriver motsatta sidan.

| Personlighetsdrag | Personen är mer {hogPol} | Personen är mer {lagPol} |
|---|---|---|
| Vänlighet | Den som är rak har andra styrkor, som tydlighet och snabba beslut. Inget läge är bättre än ett annat. (textfacit C2) | Den som är omtänksam har andra styrkor, som att hålla ihop en grupp och få folk att öppna sig. Inget läge är bättre än ett annat. |
| Utåtriktning | Den som är eftertänksam har andra styrkor, som fokus och att lyssna klart. Inget läge är bättre än ett annat. | Den som är utåtriktad har andra styrkor, som att skapa kontakt och sätta fart på en grupp. Inget läge är bättre än ett annat. |
| Samvetsgrannhet | Den som är flexibel har andra styrkor, som att ställa om snabbt och improvisera. Inget läge är bättre än ett annat. | Den som är strukturerad har andra styrkor, som framförhållning och jämna leveranser. Inget läge är bättre än ett annat. |
| Öppenhet | Den som är praktisk har andra styrkor, som att få det beprövade att fungera varje dag. Inget läge är bättre än ett annat. | Den som är nytänkande har andra styrkor, som att hitta nya lösningar. Inget läge är bättre än ett annat. |
| Stabilitet | Den som är känslig för stämningar har andra styrkor, som att märka tidigt när något skaver. Inget läge är bättre än ett annat. | Den som är lugn under press har andra styrkor, som att hålla huvudet kallt. Inget läge är bättre än ett annat. |

För `somDeFlesta`: "Du ligger där de flesta jobbsökare ligger. Inget läge är bättre än ett annat."

---

## 2. Texterna per personlighetsdrag och läge

Fält per läge:

- `rubrik`: rubriken i C2 och rapporten
- `iJobbet`: fortsätter etiketten I jobbet (gemen först)
- `iJobbetRapport`: samma sak som egen mening (rapportens sida 4)
- `styrkan`
- `baksidan`
- `kanLasasSom`: fyller "Kan läsas som ..."
- `fragaOm`: fyller "Var beredd på en fråga om ...". `null` för som de flesta.

### 2.1 Vänlighet (`agreeableness`)

#### agreeableness.tydligtMer
- rubrik: Tydligt mer omtänksam
- iJobbet: märker du hur andra har det och gör det lätt att samarbeta. Du är den som frågar hur det gick på mötet.
- iJobbetRapport: Märker hur andra har det och gör det lätt att samarbeta.
- styrkan: Grupper fungerar bättre när du är med.
- baksidan: Det obekväma samtalet kan få vänta för länge.
- kanLasasSom: någon som håller ihop gruppen
- fragaOm: när du senast sa emot

Anteckning: ordagrant ur skissen C2 och rapportens sida 4 (Sara).

#### agreeableness.nagotMer
- rubrik: Något mer omtänksam
- iJobbet: tänker du på hur ett beslut tas emot innan du driver det. Du hjälper gärna till, men du håller koll på ditt eget också.
- iJobbetRapport: Tänker på hur ett beslut tas emot innan du driver det.
- styrkan: Folk tar gärna upp saker med dig, eftersom du lyssnar utan att döma.
- baksidan: Du säger ifrån, men ibland lindar du in det så mycket att budskapet tappar skärpa.
- kanLasasSom: en lagspelare som är lätt att ha att göra med
- fragaOm: hur du hanterar en kollega du inte drar jämnt med

#### agreeableness.somDeFlesta
- rubrik: Som de flesta
- iJobbet: väger du hänsyn mot rakhet efter läget. Du kan stötta en kollega och säga nej när det behövs.
- iJobbetRapport: Väger hänsyn mot rakhet efter läget.
- styrkan: Du samarbetar utan att ge upp det du tycker.
- baksidan: Sällan någon tydlig. Det här personlighetsdraget väcker få frågor.
- kanLasasSom: någon som samarbetar utan att ge upp sin ståndpunkt
- fragaOm: null

#### agreeableness.nagotMindre
- rubrik: Något mer rak
- iJobbet: säger du vad du tycker utan långa omvägar, och du lägger mer vikt vid sakfrågan än vid stämningen.
- iJobbetRapport: Säger vad du tycker utan långa omvägar.
- styrkan: Ett möte med dig slutar oftare med ett beslut.
- baksidan: Den som behöver mer mjukhet kan uppfatta dig som kort i tonen.
- kanLasasSom: någon som säger som det är
- fragaOm: hur du tar hand om relationen efter ett tufft samtal

#### agreeableness.tydligtMindre
- rubrik: Tydligt mer rak
- iJobbet: är du den som ställer den obekväma frågan på mötet. Du litar på argument mer än på stämningen, och du ger dig inte för att det blir tyst i rummet.
- iJobbetRapport: Ställer den obekväma frågan och ger dig inte för att det blir tyst.
- styrkan: Problem kommer upp på bordet tidigt, inte när det är för sent.
- baksidan: Du kan vinna diskussionen och ändå tappa folk på vägen.
- kanLasasSom: någon som driver sin linje och tål motstånd
- fragaOm: hur du får med dig människor som inte håller med

### 2.2 Utåtriktning (`extraversion`)

#### extraversion.tydligtMer
- rubrik: Tydligt mer utåtriktad
- iJobbet: får du energi av människor och tempo. Du tar ordet, drar igång samtal och märks i rummet.
- iJobbetRapport: Får energi av människor och tempo.
- styrkan: Du får en grupp att röra sig och skapar kontakt snabbt.
- baksidan: Långa pass ensam med en uppgift tar mer energi än de ger, och andra kan få svårt att komma till tals.
- kanLasasSom: någon som tar plats och får energi av människor
- fragaOm: hur du lämnar utrymme åt andra

#### extraversion.nagotMer
- rubrik: Något mer utåtriktad
- iJobbet: trivs du när det händer saker runt dig och tar gärna kontakt, men du behöver inte stå i centrum.
- iJobbetRapport: Trivs när det händer saker och tar gärna kontakt.
- styrkan: Du är lätt att nå och för gärna samtalet framåt.
- baksidan: Du kan börja prata innan du tänkt klart.
- kanLasasSom: någon som är lätt att komma i kontakt med
- fragaOm: när du senast jobbade ensam länge, och hur det gick

#### extraversion.somDeFlesta
- rubrik: Som de flesta
- iJobbet: fungerar du både i rummet och vid skrivbordet. Du väljer efter vad uppgiften kräver.
- iJobbetRapport: Fungerar både i rummet och vid skrivbordet.
- styrkan: Du kan ta ordet när det behövs och jobba ostört när det behövs.
- baksidan: Andra kan ha svårt att veta var du helst vill vara.
- kanLasasSom: någon som fungerar både i rummet och vid skrivbordet
- fragaOm: null

#### extraversion.nagotMindre
- rubrik: Något mer eftertänksam
- iJobbet: hämtar du energi i lugnare stunder och tänker innan du talar.
- iJobbetRapport: Hämtar energi i lugnare stunder och tänker innan du talar.
- styrkan: Du säger en genomtänkt sak hellre än tre snabba.
- baksidan: Dina idéer kan gå förlorade i stora möten.
- kanLasasSom: en lyssnare som tänker först
- fragaOm: hur du gör dig hörd

Anteckning: ordagrant ur rapportens sida 4 och C2 (Sara).

#### extraversion.tydligtMindre
- rubrik: Tydligt mer eftertänksam
- iJobbet: gör du ditt bästa arbete när det är lugnt runt dig. Du lyssnar klart, väljer dina ord och söker inte sällskap för sällskapets skull.
- iJobbetRapport: Gör ditt bästa arbete när det är lugnt runt dig.
- styrkan: Du kan fördjupa dig länge och hör det som andra pratar förbi.
- baksidan: Många möten och mycket mingel tar på krafterna, och andra kan ta din tystnad för ointresse.
- kanLasasSom: någon som jobbar självständigt och fokuserat
- fragaOm: hur du bygger relationer i ett nytt team

### 2.3 Samvetsgrannhet (`conscientiousness`)

#### conscientiousness.tydligtMer
- rubrik: Tydligt mer strukturerad
- iJobbet: planerar du långt fram, gör klart det du börjat och håller tiden utan att någon behöver fråga.
- iJobbetRapport: Planerar långt fram och gör klart det du börjat.
- styrkan: Den som lämnar över ett ansvar till dig behöver inte följa upp det.
- baksidan: När planen spricker kan det kännas som att allt spricker, och det kan vara svårt att släppa kontrollen.
- kanLasasSom: någon som tar ansvar och planerar långt fram
- fragaOm: när du fick släppa kontrollen över något

#### conscientiousness.nagotMer
- rubrik: Något mer strukturerad
- iJobbet: gör du det du lovat, utan påminnelser.
- iJobbetRapport: Gör det du lovat, utan påminnelser.
- styrkan: Leveranser ingen behöver jaga.
- baksidan: Planen kan bli viktigare än målet.
- kanLasasSom: någon som levererar utan påminnelser
- fragaOm: när planen fick ge vika

Anteckning: ordagrant ur rapportens sida 4 och C2 (Sara).

#### conscientiousness.somDeFlesta
- rubrik: Som de flesta
- iJobbet: planerar du när det behövs och släpper när det inte gör det.
- iJobbetRapport: Planerar när det behövs och släpper när det inte gör det.
- styrkan: Du klarar både rutiner och ändrade förutsättningar.
- baksidan: Stora uppgifter utan tydliga delmål kan dra ut på tiden.
- kanLasasSom: någon som planerar när det behövs och släpper när det inte gör det
- fragaOm: null

#### conscientiousness.nagotMindre
- rubrik: Något mer flexibel
- iJobbet: tar du saker som de kommer och ändrar dig gärna när läget ändras. Planen är ett utkast, inte ett kontrakt.
- iJobbetRapport: Tar saker som de kommer och ändrar dig när läget ändras.
- styrkan: Du ställer om snabbt när förutsättningarna ändras.
- baksidan: Detaljer och den sista putsen kan glida när något nytt dyker upp.
- kanLasasSom: någon som trivs med tempo och ändrade planer
- fragaOm: hur du håller en deadline

#### conscientiousness.tydligtMindre
- rubrik: Tydligt mer flexibel
- iJobbet: jobbar du bäst med frihet och kort framförhållning. Du improviserar hellre än planerar och är på plats när något oväntat händer.
- iJobbetRapport: Jobbar bäst med frihet och kort framförhållning.
- styrkan: När läget är oklart och ingen plan finns kommer du igång direkt.
- baksidan: Långa projekt, rutiner och pappersarbete kräver ett system som inte kommer av sig självt.
- kanLasasSom: någon som improviserar och löser det som dyker upp
- fragaOm: hur du ser till att saker blir klara i tid

### 2.4 Öppenhet (`openness`)

#### openness.tydligtMer
- rubrik: Tydligt mer nytänkande
- iJobbet: dras du till nya idéer och frågar varför saker görs som de görs. Du tycker om att tänka i nya banor.
- iJobbetRapport: Dras till nya idéer och frågar varför saker görs som de görs.
- styrkan: Du ser möjligheter som andra går förbi och lär dig nytt snabbt.
- baksidan: Tionde varvet av samma uppgift kan kännas tungt, och idéer kan stanna på idéstadiet.
- kanLasasSom: någon som gärna prövar nytt
- fragaOm: hur du får en idé att fungera i vardagen

#### openness.nagotMer
- rubrik: Något mer nytänkande
- iJobbet: är du nyfiken på nya sätt att jobba och tar gärna till dig en ny idé, om den håller.
- iJobbetRapport: Nyfiken på nya sätt att jobba, om de håller.
- styrkan: Du för in nya grepp utan att kasta det som redan fungerar.
- baksidan: Du kan tröttna på en rutin innan den hunnit sätta sig.
- kanLasasSom: någon som tar till sig nytt
- fragaOm: en förändring du drev, och vad den gav

#### openness.somDeFlesta
- rubrik: Som de flesta
- iJobbet: prövar du nytt när det finns ett skäl.
- iJobbetRapport: Prövar nytt när det finns ett skäl.
- styrkan: Du är både nyfiken och jordnära.
- baksidan: Sällan någon. Det här personlighetsdraget väcker få frågor.
- kanLasasSom: någon som väljer nytt när det ger något
- fragaOm: null

Anteckning: ordagrant ur rapportens sida 4 (Sara), med textfacits rättning av baksidan.

#### openness.nagotMindre
- rubrik: Något mer praktisk
- iJobbet: litar du på det beprövade och vill se att något fungerar innan du byter.
- iJobbetRapport: Litar på det beprövade och vill se att det fungerar innan du byter.
- styrkan: Du väljer lösningar som går att använda direkt.
- baksidan: Ett nytt arbetssätt kan kännas som ett hinder innan du sett vad det ger.
- kanLasasSom: någon som är jordnära och vill se resultat
- fragaOm: hur du tog emot en förändring du inte valt själv

#### openness.tydligtMindre
- rubrik: Tydligt mer praktisk
- iJobbet: föredrar du det konkreta framför det abstrakta. Du vill ha tydliga metoder och tycker att ett arbetssätt som fungerar är värt att vårda.
- iJobbetRapport: Föredrar det konkreta och vårdar arbetssätt som fungerar.
- styrkan: Du låter dig inte distraheras av varje ny idé.
- baksidan: Det kan ta tid innan du ger en ny idé en ärlig chans.
- kanLasasSom: någon som håller sig till det beprövade
- fragaOm: hur du lärde dig ett nytt system

### 2.5 Stabilitet (`stability`)

Anteckning: motorn mäter särbarhet. Lägena här gäller den visade Stabiliteten (100 minus särbarhet), så `tydligtMer` är det lugnaste läget.

#### stability.tydligtMer
- rubrik: Tydligt mer lugn under press
- iJobbet: behåller du lugnet när det stormar. Kritik och motgångar fastnar sällan, och du är samma person en tung dag som en lätt.
- iJobbetRapport: Behåller lugnet när det stormar.
- styrkan: Andra lugnar sig när de ser att du är lugn.
- baksidan: Du kan missa att en kollega är pressad, eftersom du själv inte känner trycket på samma sätt.
- kanLasasSom: någon som behåller lugnet när det stormar
- fragaOm: hur du märker när andra är pressade

#### stability.nagotMer
- rubrik: Något mer lugn under press
- iJobbet: tar du motgångar ganska lätt och hämtar dig snabbt när något går fel.
- iJobbetRapport: Tar motgångar ganska lätt och hämtar dig snabbt.
- styrkan: Du håller huvudet kallt i perioder med högt tryck.
- baksidan: Du kan underskatta hur mycket en stressig period tär på gruppen.
- kanLasasSom: någon som klarar press
- fragaOm: den mest pressade perioden du haft på jobbet

#### stability.somDeFlesta
- rubrik: Som de flesta
- iJobbet: hanterar du press ungefär som de flesta. Det märks när det blir mycket, och du hämtar dig.
- iJobbetRapport: Hanterar press ungefär som de flesta.
- styrkan: Du märker stämningar tidigt.
- baksidan: Långa perioder av press tar mer än du visar.
- kanLasasSom: någon som reagerar på press men hämtar sig
- fragaOm: null

Anteckning: ordagrant ur rapportens sida 4 (Sara).

#### stability.nagotMindre
- rubrik: Något mer känslig för stämningar
- iJobbet: märker du tidigt när något håller på att gå snett, och du tar jobbet på allvar.
- iJobbetRapport: Märker tidigt när något håller på att gå snett.
- styrkan: Du ser riskerna innan de blir problem.
- baksidan: Höga krav under lång tid tar på krafterna, och en jobbig dag kan följa med hem.
- kanLasasSom: någon som tar jobbet på allvar och bär det med sig
- fragaOm: hur du sätter gränser när det blir mycket

#### stability.tydligtMindre
- rubrik: Tydligt mer känslig för stämningar
- iJobbet: känner du av stämningar starkt och bryr dig om att det blir rätt. Du märker direkt när något skaver.
- iJobbetRapport: Känner av stämningar starkt och märker direkt när något skaver.
- styrkan: Din känsla för stämningar gör att problem kommer upp tidigt.
- baksidan: Kritik och hård press kan sätta sig, och du behöver återhämtning för att orka länge.
- kanLasasSom: någon som känner starkt för jobbet
- fragaOm: vad du gör när trycket blir högt

---

## 3. Läsningen i C2: hur raderna sätts ihop

Användartext per personlighetsdrag som inte ligger som de flesta:

> **{Namn}.** Kan läsas som {kanLasasSom}. Var beredd på en fråga om {fragaOm}.

De personlighetsdrag som ligger som de flesta samlas i en rad:

- ett: "{Namn} ligger som hos de flesta och väcker sällan följdfrågor."
- två eller fler: "{Namn1} och {Namn2} ligger som hos de flesta och väcker sällan följdfrågor." (textfacit C2)
- alla fem som de flesta: "Alla fem personlighetsdrag ligger som hos de flesta. En jämn profil väcker sällan följdfrågor om ett enskilt personlighetsdrag. Var i stället beredd på en fråga om vad du väljer när du får välja."

Dashboardkortet H3 ("Så ser en rekryterare dig") tar `kanLasasSom` för det personlighetsdrag som sticker ut mest: "Kan läsas som {kanLasasSom}." Om alla ligger som de flesta: "Kan läsas som någon som anpassar sig efter läget."

---

## 4. Snabbtestet: tre lägen med "troligen"

Lägen: `mindre` (stanine 1 till 3 med bredare mitt enligt skissen B1), `somDeFlesta`, `mer`. Raden är den rekryterarrad som publika sidan lovar ("en rad per faktor"). Den ersätter dagens `LASNING`, som säger "kommer att fråga".

| Nyckel | Rubrik | Raden |
|---|---|---|
| agreeableness.mer | Troligen mer omtänksam | Kan läsas som någon som håller ihop gruppen. Var beredd på en fråga om när du senast sa emot. |
| agreeableness.somDeFlesta | Troligen som de flesta | Kan läsas som någon som samarbetar utan att ge upp sin ståndpunkt. |
| agreeableness.mindre | Troligen mer rak | Kan läsas som någon som säger som det är. Var beredd på en fråga om hur du tar hand om relationen efter ett tufft samtal. |
| extraversion.mer | Troligen mer utåtriktad | Kan läsas som någon som tar plats och får energi av människor. Var beredd på en fråga om hur du lämnar utrymme åt andra. |
| extraversion.somDeFlesta | Troligen som de flesta | Kan läsas som någon som fungerar både i rummet och vid skrivbordet. |
| extraversion.mindre | Troligen mer eftertänksam | Kan läsas som en lyssnare som tänker först. Var beredd på en fråga om hur du gör dig hörd. |
| conscientiousness.mer | Troligen mer strukturerad | Kan läsas som någon som levererar utan påminnelser. Var beredd på en fråga om när planen fick ge vika. |
| conscientiousness.somDeFlesta | Troligen som de flesta | Kan läsas som någon som planerar när det behövs och släpper när det inte gör det. |
| conscientiousness.mindre | Troligen mer flexibel | Kan läsas som någon som trivs med tempo och ändrade planer. Var beredd på en fråga om hur du håller en deadline. |
| openness.mer | Troligen mer nytänkande | Kan läsas som någon som gärna prövar nytt. Var beredd på en fråga om hur du får en idé att fungera i vardagen. |
| openness.somDeFlesta | Troligen som de flesta | Kan läsas som någon som väljer nytt när det ger något. |
| openness.mindre | Troligen mer praktisk | Kan läsas som någon som håller sig till det beprövade. Var beredd på en fråga om hur du lärde dig ett nytt system. |
| stability.mer | Troligen mer lugn under press | Kan läsas som någon som behåller lugnet när det stormar. Var beredd på en fråga om hur du märker när andra är pressade. |
| stability.somDeFlesta | Troligen som de flesta | Kan läsas som någon som reagerar på press men hämtar sig. |
| stability.mindre | Troligen mer känslig för stämningar | Kan läsas som någon som tar jobbet på allvar och bär det med sig. Var beredd på en fråga om hur du sätter gränser när det blir mycket. |

Rubriken överst i snabbtestet: "Troligen {polord1}, {polord2} och {polord3}" för de tre som sticker ut (skissen B1). Ligger ett av de tre som de flesta används bara de som inte gör det; ligger alla som de flesta: "Troligen en jämn profil".

---

## 5. Källor och vad de bär

| Påstående i reglerna | Källa |
|---|---|
| Fem lägen ur stanine, tre för snabbtest och delar, mätfelet styr antalet | research-big-five 1.4, 3.3 (SEM-beräkning); Assessio MAP feedbackmanus [P i researchen] |
| Båda polerna har styrkor, neutrala polord i båda ändar | Alva Labs tolkningsguide [P i researchen]; Hogan HPI "högt är inte alltid bättre" [A i researchen] |
| "Kan", inte "kommer"; ett underlag av flera; konstruktiv återkoppling | ITC Guidelines on Test Use v1.2, 2.8.4 och 2.8.10 [P i researchen] |
| Texter ska skilja sig mellan lägen | Forer (1949), Dickson & Kelly (1985) om Barnum-effekten [A i researchen] |
| Rekryterare följer upp avvikelser och det som är relevant för rollen | SHL Universell kompetensrapport, Assessio MAP [P i researchen] |

Själva beskrivningarna (I jobbet, styrkan, baksidan) är copy som tolkar vad varje pol innebär i vardagen. De är skrivna mot IPIP-NEO:s domän- och delbeskrivningar (Johnson 2014, Kajonius & Johnson 2019, se researchens källista) och påstår inget om hur vanligt ett beteende är.
