# Innehåll: färgerna, djuren och de 30 delarna

Datum 2026-12-15. Innehållsagent (Opus 5.5). Underlag: skissen E1 till E4 och D1 till D2, textfacit E1 till E4, `research-farg-djur.md` (mappningen och det vi inte får påstå) och `FACET_META` i `src/lib/personalityTest/insights.ts`.

---

## 0. Regler

1. **Färgen är en bild av två personlighetsdrag: Utåtriktning och Vänlighet.** Inga andra ord om personen än de som följer av de två (research-farg-djur 3.4).
2. **Blå beskrivs aldrig som noggrann, strukturerad, analytisk, ordningsam eller detaljorienterad.** DISC:s C-skala har nästan inget samband med Samvetsgrannhet (.11 och −.02 i de två studierna, research-farg-djur 3.1 och 3.2).
3. **Grön beskrivs aldrig som pålitlig, stabil, lojal eller trygg.** Det skulle tala om Samvetsgrannhet och Stabilitet, som färgen inte mäter (skissens beslut "Grön heter Lyssnaren").
4. **Djuren ger inga egenskaper.** Inget djur beskrivs med djurets rykte. Bävern är aldrig flitig, noggrann eller klok; golden retrievern aldrig lojal eller pålitlig; lejonet aldrig modigt eller kungligt; uttern aldrig lekfull. Djuret nämns, texten handlar om personen.
5. **Inga Eriksontexter, inga Insightsnamn, inget om hur andra färger "ska hanteras".**
6. Ord som strukturerad, noggrann eller lugn under press får stå under färgen bara i raden "Det här visar inte färgen och djuret", och bara när personens egna lägen säger det.

---

## 1. De fyra färgerna

Fält: `namn`, `typnamn`, `djur` (bestämd form för "Ditt djur: ..."), `djurObestamd` (E4), `kort` (E4, en rad), `beskrivning` (E1), `iJobbet`, `baksidan`.

### farg.gron
- namn: Grön
- typnamn: Lyssnaren
- djur: golden retrievern
- djurObestamd: Golden retriever
- kort: Eftertänksam och omtänksam. Låter andra tala till punkt och stöttar.
- beskrivning: Eftertänksam och omtänksam. Du låter andra tala till punkt, lyssnar klart innan du svarar och märker när någon har det tungt. Folk hittar till dig när de behöver någon som verkligen hör vad de säger.
- iJobbet: Den som får nya kollegor att landa.
- baksidan: Du tar sällan striden, även när du borde.

Anteckning: ordagrant ur skissen E1 och E4.

### farg.gul
- namn: Gul
- typnamn: Kontaktskaparen
- djur: uttern
- djurObestamd: Utter
- kort: Utåtriktad och omtänksam. Skapar kontakt och stämning.
- beskrivning: Utåtriktad och omtänksam. Du får energi av människor, tar kontakt först och märker hur andra har det. När du kommer in i ett rum börjar folk prata med varandra.
- iJobbet: Den som får ett nytt team att prata med varandra.
- baksidan: Du kan säga ja till för mycket, så att ingen ska bli besviken.

### farg.bla
- namn: Blå
- typnamn: Iakttagaren
- djur: bävern
- djurObestamd: Bäver
- kort: Eftertänksam och rak. Håller distans och tänker själv.
- beskrivning: Eftertänksam och rak. Du lyssnar först och säger sedan det du tycker, utan omsvep. Du bildar dig en egen uppfattning och dras inte med av stämningen i rummet.
- iJobbet: Den som ställer frågan ingen annan har ställt.
- baksidan: Du kan uppfattas som avvaktande, och din invändning kan komma när de andra redan bestämt sig.

### farg.rod
- namn: Röd
- typnamn: Pådrivaren
- djur: lejonet
- djurObestamd: Lejon
- kort: Utåtriktad och rak. Tar plats och driver på beslut.
- beskrivning: Utåtriktad och rak. Du tar plats, säger vad du tycker och vill att det händer något. När en grupp står och stampar är det ofta du som föreslår vägen framåt.
- iJobbet: Den som får ett beslut fattat.
- baksidan: Du kan köra över dem som behöver längre tid på sig.

### farg.mittemellan
- namn: Mittemellan
- typnamn: Du rör dig mellan färgerna
- djur: lite av alla fyra
- beskrivning: Du ligger nära mitten både i hur utåtriktad och i hur omtänksam du är. Det betyder inte att profilen är tom. Du väljer sätt efter läget i stället för att ha ett som alltid gäller.
- iJobbet: Den som kan ta rollen som saknas i gruppen.
- baksidan: Andra kan ha svårt att veta vilken sida av dig de får i dag.
- avslut: För dig säger de fem personlighetsdragen ovanför mer än färgen. Där syns det som verkligen utmärker dig.
- toppen: Din färg: mittemellan / Läs mer längre ned

Anteckning: beskrivning, avslut och toppen ordagrant ur skissen E3. I jobbet och baksidan är nya; skissen E3 visar dem inte men E1 gör det för alla andra färger.

---

## 2. Två färger, nära en gräns

Två färger visas när punkten ligger nära en axel (skissen E2). Egen färg först, grannfärgen "med inslag av". Djuret och färgmärket följer den egna färgen. Varje färg har två grannar:

| Egen färg | Grannar | Axeln emellan |
|---|---|---|
| Grön | Gul, Blå | Gul: utåtriktning. Blå: omtanke |
| Gul | Grön, Röd | Grön: utåtriktning. Röd: omtanke |
| Blå | Grön, Röd | Grön: omtanke. Röd: utåtriktning |
| Röd | Gul, Blå | Gul: omtanke. Blå: utåtriktning |

I varianten byts beskrivningens första mening och en mening om inslaget läggs till sist. I jobbet och baksidan är den egna färgens.

### tvaFarger.gron.gul
- forsta: Omtänksam och nära mitten i hur utåtriktad du är.
- inslag: Inslaget av gul betyder att du också tar kontakt själv när det behövs.

### tvaFarger.gron.bla
- forsta: Eftertänksam och lika rak som omtänksam.
- inslag: Inslaget av blå betyder att du också säger emot när du inte håller med.

### tvaFarger.gul.gron
- forsta: Omtänksam och nära mitten i hur utåtriktad du är.
- inslag: Inslaget av grön betyder att du också trivs med att lyssna och låta andra ta ordet.

### tvaFarger.gul.rod
- forsta: Utåtriktad och lika rak som omtänksam.
- inslag: Inslaget av röd betyder att du också säger vad du tycker när det behövs.

Anteckning: ordagrant ur skissen E2 (Amir).

### tvaFarger.bla.gron
- forsta: Eftertänksam och nära mitten i hur rak eller omtänksam du är.
- inslag: Inslaget av grön betyder att du också märker hur andra har det och tar hänsyn till det.

### tvaFarger.bla.rod
- forsta: Rak och nära mitten i hur utåtriktad du är.
- inslag: Inslaget av röd betyder att du också tar ordet när något måste avgöras.

### tvaFarger.rod.gul
- forsta: Utåtriktad och nära mitten i hur rak eller omtänksam du är.
- inslag: Inslaget av gul betyder att du också bryr dig om stämningen i gruppen.

### tvaFarger.rod.bla
- forsta: Rak och nära mitten i hur utåtriktad du är.
- inslag: Inslaget av blå betyder att du också kan vänta och tänka innan du driver på.

Fasta rader i två-färger-läget (textfacit E2, ordagrant):

- "Du ligger nära gränsen mellan {egen} och {granne}. Gör du testet en annan dag kan det bli {granne} med inslag av {egen}. Du är fortfarande samma person."
- "Det fördjupade testet visar vilken färg som väger tyngst." (bara efter 50 påståenden, inte efter 120)

Färgnamnen i löptext med gemen: grön, gul, blå, röd.

### 2.1 Raden "Det här visar inte färgen och djuret"

Tre rader: Samvetsgrannhet, Öppenhet, Stabilitet, var och en med personens läge i kortform ur `innehall-niva-texter.md` ("Något mer strukturerad", "Som de flesta", "Tydligt mer lugn under press").

### 2.2 Förklaringen under färgen (oförändrad, textfacit E1)

"Färgen är en förenklad bild av två av dina fem personlighetsdrag: hur utåtriktad du är och hur rak eller omtänksam du är mot andra. Djuret är en bild av samma två, inget mer. Ingen av dem är prövad av forskare som en egen modell, och de ska inte användas för att välja mellan sökande."

---

## 3. De 30 delarna

Nycklarna är motorns (`types.ts`). Namnen ersätter `FACET_META.name` i användartext. Stabilitetens delar är vända: motorn mäter till exempel oro, och visningen är 100 minus värdet, så att högt alltid är den lugna sidan (skissen D2).

Fält: `namn`, `undertext` (D1, D2, rapporten sida 5 och 6), `hogFras` och `lagFras` (för rubrikerna i avsnitt 4, beskriver delen när den ligger högt respektive lågt), `situation` (för mallfrågan i frågebanken 3.2).

### 3.1 Samvetsgrannhet

| Nyckel | namn | undertext | hogFras | lagFras | situation |
|---|---|---|---|---|---|
| c1_self_efficacy | Tilltro till egen förmåga | Tror att du klarar uppgiften | du litar på att du klarar det | du tvivlar oftare på att du klarar det | du fick en uppgift du inte gjort förut |
| c2_orderliness | Ordning | Vill ha saker på sin plats | du vill ha ordning omkring dig | ordning för ordningens skull lockar dig mindre | du hade många saker att hålla reda på samtidigt |
| c3_dutifulness | Pålitlighet | Håller löften och åtaganden | ditt ord håller | du tar lättare på regler och åtaganden | ett åtagande blev svårare att hålla än du trott |
| c4_achievement_striving | Målmedvetenhet | Sätter mål och driver mot dem | du driver mot mål | du jagar inte nästa mål | du satte ett mål och drev mot det |
| c5_self_discipline | Självdisciplin | Fullföljer det du börjat | du gör klart det du börjat | du har lättare att släppa en uppgift halvvägs | en uppgift var tråkig men måste bli klar |
| c6_cautiousness | Försiktighet | Tänker igenom innan du handlar | du tänker igenom innan du handlar | du fattar beslut snabbt | du fick fatta ett beslut utan all information |

Anteckning om c6: skissen D1 kallar delen "Eftertänksamhet". Det krockar med polordet "Eftertänksam" för Utåtriktning, som betyder något annat (var du får energi). Ett och samma ord för två mått gör resultatet svårt att läsa, särskilt i rubriker som "Eftertänksam, men du fattar beslut snabbt". Vi föreslår "Försiktighet" med samma undertext. Kräver att skissens D1 och rapportens sida 5 byter ord.

### 3.2 Utåtriktning

| Nyckel | namn | undertext | hogFras | lagFras | situation |
|---|---|---|---|---|---|
| e1_friendliness | Värme | Hur lätt du blir varm i kontakten med andra | du blir lätt varm i kontakten | du är mer återhållsam i kontakten | du skulle få en ny kollega att känna sig välkommen |
| e2_gregariousness | Sällskaplighet | Hur gärna du är bland många människor | du trivs bland många människor | du trivs inte i stora gäng | du jobbade i en stor grupp under lång tid |
| e3_assertiveness | Att ta ledningen | Hur gärna du kliver fram och styr | du kliver fram när något måste avgöras | du låter gärna andra styra | ingen tog ledningen i en grupp |
| e4_activity_level | Tempo | Hur högt tempo du trivs med | du trivs med högt tempo | du föredrar ett lugnare tempo | det var högt tempo under en längre period |
| e5_excitement_seeking | Spänningslust | Hur mycket du dras till fart och spänning | du dras till fart och spänning | du söker inte spänning | du tog dig an något nytt med ett osäkert utfall |
| e6_cheerfulness | Glädje | Hur ofta du är på gott humör | du sprider gott humör | du visar inte glädjen lika mycket utåt | stämningen i gruppen var låg |

Anteckning om e3: textfacit D1 skriver "Tar ledningen" som etikett i figuren. Som delnamn i listan står "Att ta ledningen", i figuren "Tar ledningen". Om e5: motorns svenska namn är "Spänningssökande"; "Spänningslust" är mer vardagligt och krockar inte med Öppenhetens delar.

### 3.3 Öppenhet

| Nyckel | namn | undertext | hogFras | lagFras | situation |
|---|---|---|---|---|---|
| o1_imagination | Fantasi | Hur gärna tankarna vandrar och bygger nytt | du låter tankarna bygga nytt | du håller dig till det som finns | du behövde hitta på en lösning som inte fanns |
| o2_artistic_interests | Känsla för form | Hur mycket konst, musik och skönhet betyder för dig | form och skönhet betyder mycket för dig | form och skönhet betyder mindre för dig | hur något såg ut eller kändes spelade roll för resultatet |
| o3_emotionality | Kontakt med känslorna | Hur tydligt du märker och sätter ord på dina känslor | du sätter lätt ord på det du känner | du håller känslorna mer för dig själv | du behövde säga hur något påverkade dig |
| o4_adventurousness | Lust att pröva nytt | Hur gärna du byter vanor och provar nytt | du byter gärna vanor | du trivs med dina vanor | du fick byta arbetssätt helt |
| o5_intellect | Idéintresse | Hur gärna du grubblar på svåra frågor och idéer | du tycker om att grubbla på svåra frågor | du är mer intresserad av det praktiska än av teorin | du behövde sätta dig in i något svårt |
| o6_liberalism | Öppenhet för andra synsätt | Hur gärna du ifrågasätter hur saker alltid gjorts | du ifrågasätter gärna hur saker alltid gjorts | du håller gärna fast vid hur saker brukar göras | någon ville ändra något som alltid fungerat |

Anteckning om o6: motorns namn är "Värderingsöppenhet" och IPIP:s påståenden handlar delvis om politik och tradition. Undertexten håller sig till arbetet. Delen bör aldrig användas för rubriker om politiska eller religiösa värderingar.

### 3.4 Vänlighet

| Nyckel | namn | undertext | hogFras | lagFras | situation |
|---|---|---|---|---|---|
| a1_trust | Tillit | Hur lätt du litar på andra | du litar lätt på andra | du vill se innan du litar | du skulle börja jobba med någon du inte kände |
| a2_morality | Uppriktighet | Säger det du menar, utan baktankar | du spelar med öppna kort | du kan hålla korten nära kroppen | det hade varit lättare att inte säga allt |
| a3_altruism | Hjälpsamhet | Hur gärna du ställer upp för andra | du ställer upp för andra | du håller dig mer till ditt eget | en kollega behövde hjälp med något som inte var ditt |
| a4_cooperation | Samarbetsvilja | Hur gärna du ger efter för att undvika bråk | du ger gärna efter för sämjans skull | du viker inte i sakfrågor | ni var oense och någon behövde ge sig |
| a5_modesty | Ödmjukhet | Hur lite du lyfter fram dig själv | du lyfter sällan fram dig själv | du står för det du kan | du behövde berätta om något du gjort bra |
| a6_sympathy | Medkänsla | Hur mycket du berörs av hur andra har det | du berörs av hur andra har det | du håller känslor och beslut isär | någon i din närhet hade det svårt |

Anteckning om a2: motorns namn är "Rakhet", som krockar med polordet "Rak" för låg Vänlighet. Delen mäter det motsatta (hög uppriktighet hör till hög Vänlighet), så "Rakhet" skulle säga emot polordet. Vi föreslår "Uppriktighet". Om a4: textfacit D1 använder "Viker dig för att hålla sämjan" som etikett i figuren; delnamnet i listan är "Samarbetsvilja".

### 3.5 Stabilitet (vänd, högt är lugnt)

| Nyckel (motorn) | namn | undertext | hogFras | lagFras | situation |
|---|---|---|---|---|---|
| n1_anxiety | Trygghet | Hur sällan oro tar över | oro tar sällan över | du oroar dig lättare | något stod på spel och utfallet var osäkert |
| n2_anger | Tålamod | Hur sent irritationen kommer | du behåller tålamodet länge | du tappar tålamodet snabbare i små saker | något drog ut på tiden eller gick fel för tredje gången |
| n3_depression | Grundstämning | Hur ljus vardagen känns | (används inte) | (används inte) | (används inte) |
| n4_self_consciousness | Social trygghet | Hur bekväm du är bland nya människor | du är trygg bland nya människor | det tar tid innan du är bekväm bland nya människor | du skulle presentera dig för en grupp du inte kände |
| n5_immoderation | Måttfullhet | Hur lätt du står emot impulser | du står lätt emot impulser | du följer lättare en impuls | du fick välja mellan det roliga nu och det viktiga sedan |
| n6_vulnerability | Tålighet under press | Hur väl du fungerar när det hettar till | du fungerar när det hettar till | press slår hårdare mot dig i stunden | det blev akut och du behövde agera |

Namn och undertext ordagrant ur skissen D2. Grundstämning visas bara för personen själv och ger aldrig en rubrik, en fråga, en delning eller ett skäl (skissen D2, frågebanken 3.3).

### 3.6 Delarnas lägen

Tre lägen (skissen D1, textfacit): "Mindre än de flesta", "Som de flesta", "Mer än de flesta". För Stabilitetens delar gäller lägena den vända delen: "Mer än de flesta" på Trygghet betyder att oro tar över mer sällan än hos de flesta.

---

## 4. Det som skiljer dig från andra med samma resultat

En del "drar åt andra hållet" när den ligger på motsatt sida om mitten jämfört med sitt personlighetsdrag (skissen D1). Högst tre, störst skillnad först. Varje kort: `rubrik` (en mening, du-form), `forklaring` (två till tre meningar). Frågan står i `innehall-fragebank.md` avsnitt 3 under samma nyckel.

Nyckel: `{personlighetsdrag}.{del}.{lagre|hogre}`. `lagre`: personlighetsdraget ligger på den höga sidan, delen på den låga. `hogre`: tvärtom. För Stabilitet gäller den vända skalan.

### 4.1 Mallar för de vanligaste

#### conscientiousness.c2_orderliness.lagre
- rubrik: Du levererar, men inte genom pärmar
- forklaring: Du gör det du lovat och håller tiden. Ordning för ordningens skull lockar dig mindre än de flesta. Var beredd på en fråga om hur du håller koll när det blir många trådar.

Anteckning: ordagrant ur textfacit D1 (Sara).

#### conscientiousness.c6_cautiousness.lagre
- rubrik: Strukturerad, men snabb i besluten
- forklaring: Du planerar och gör klart det du börjat, men du väntar inte in all information innan du bestämmer dig. Var beredd på en fråga om hur du väger fart mot risk.

#### conscientiousness.c3_dutifulness.hogre
- rubrik: Flexibel, men ditt ord håller
- forklaring: Du tar saker som de kommer och ändrar gärna planen. Det du lovat håller du ändå, mer än de flesta. Var beredd på en fråga om ett löfte som var svårt att hålla.

#### conscientiousness.c2_orderliness.hogre
- rubrik: Spontan, men med ordning omkring dig
- forklaring: Du jobbar gärna utan fast plan, men du vill ha saker på sin plats. Det är ett eget sätt att hålla ihop ett rörigt läge. Var beredd på en fråga om hur de två går ihop.

#### agreeableness.a4_cooperation.lagre
- rubrik: Omtänksam, men du viker inte i sakfrågor
- forklaring: Du bryr dig om hur folk har det, och säger ändå emot när något är fel. Det ger dig ett starkt exempel när någon frågar när du sa emot.

Anteckning: ordagrant ur textfacit D1 (Sara).

#### agreeableness.a1_trust.lagre
- rubrik: Omtänksam, men du vill se innan du litar
- forklaring: Du märker hur andra har det och hjälper gärna till. Förtroende ger du ändå i steg, mer än de flesta. Var beredd på en fråga om hur du bygger förtroende med någon ny.

#### agreeableness.a5_modesty.lagre
- rubrik: Omtänksam, och du står för det du kan
- forklaring: Du tar hänsyn till andra men gömmer inte dina egna styrkor. Det är en ovanlig kombination. Var beredd på en fråga om vad du är bäst på.

#### agreeableness.a3_altruism.hogre
- rubrik: Rak i tonen, först att ställa upp
- forklaring: Du säger som det är och lägger inte mycket tid på stämningen. Ändå ställer du upp för andra mer än de flesta. Var beredd på en fråga om när du hjälpte någon utan att bli tillfrågad.

#### agreeableness.a2_morality.hogre
- rubrik: Rak i sak, och du spelar med öppna kort
- forklaring: Du driver din linje, men utan baktankar. Den som jobbar med dig vet var du står. Var beredd på en fråga om när ärligheten kostade något.

#### extraversion.e3_assertiveness.hogre
- rubrik: Tyst i rummet, tar ledningen när det gäller
- forklaring: Du söker inte sällskap för sällskapets skull, men kliver fram när något måste avgöras.

Anteckning: ordagrant ur textfacit D1 (Sara). Rapportens sida 11 lägger till frågan.

#### extraversion.e1_friendliness.hogre
- rubrik: Tystlåten, men varm när ni väl pratar
- forklaring: Du tar inte mycket plats och hämtar energi i lugnare stunder. I kontakten med andra är du ändå varmare än de flesta. Var beredd på en fråga om hur andra märker att du bryr dig.

#### extraversion.e4_activity_level.hogre
- rubrik: Lugn utåt, högt tempo i arbetet
- forklaring: Du söker inte rampljuset, men du trivs med att mycket händer och att det går undan. Var beredd på en fråga om hur du håller tempot när du jobbar på egen hand.

#### extraversion.e3_assertiveness.lagre
- rubrik: Social, men du låter gärna andra styra
- forklaring: Du får energi av människor och tar gärna kontakt, men du kliver inte fram för att leda. Var beredd på en fråga om hur du väljer roll i en grupp.

#### extraversion.e2_gregariousness.lagre
- rubrik: Utåtriktad, men inte i stora gäng
- forklaring: Du tar plats och får energi av människor, men helst några åt gången. Var beredd på en fråga om var du kommer till din rätt.

#### openness.o5_intellect.lagre
- rubrik: Nytänkande i praktiken, inte i teorin
- forklaring: Du prövar gärna nya sätt att jobba, men grubblar mindre än de flesta på abstrakta frågor. Dina idéer kommer ur verkliga problem. Var beredd på en fråga om hur en av dem uppstod.

#### openness.o4_adventurousness.lagre
- rubrik: Nyfiken på idéer, trogen dina vanor
- forklaring: Nya tankar lockar dig, men du byter inte gärna hur du lägger upp dagen. Var beredd på en fråga om vad som ger dig stadga när mycket förändras.

#### openness.o5_intellect.hogre
- rubrik: Praktisk, men du tycker om att grubbla
- forklaring: Du litar på det beprövade, men svåra frågor lockar dig mer än de flesta. Var beredd på en fråga om ett problem du tänkt länge på.

#### stability.n4_self_consciousness.lagre
- rubrik: Lugn under press, men nya människor tar tid
- forklaring: Hög belastning och motgångar rubbar dig sällan. Det som tar tid är att bli bekväm bland människor du inte känner. Var beredd på en fråga om hur du kommer in i en ny grupp.

#### stability.n2_anger.lagre
- rubrik: Lugn i det stora, kortare tålamod i det lilla
- forklaring: Du behåller lugnet när det verkligen gäller, men småsaker som drar ut på tiden kan irritera dig mer än de flesta. Var beredd på en fråga om vad som irriterar dig och vad du gör då.

#### stability.n6_vulnerability.hogre
- rubrik: Känner mycket, fungerar när det gäller
- forklaring: Du tar intryck och bär jobbet med dig. När det blir akut fungerar du ändå bättre än de flesta. Var beredd på en fråga om en gång när du höll ihop det mitt i en kris.

#### stability.n4_self_consciousness.hogre
- rubrik: Tar intryck, men trygg bland nya människor
- forklaring: Du känner av stämningar starkt, men det tar inte tid för dig att bli bekväm med nya människor. Var beredd på en fråga om ett första möte med en kund eller kollega.

### 4.2 Mallen för alla andra delar

Används när en del drar åt andra hållet och saknar egen mall ovan. `polord` är det personlighetsdraget personen lutar åt; `delFras` är delens `lagFras` (vid `lagre`) eller `hogFras` (vid `hogre`) ur avsnitt 3.

- rubrik: {Polord}, men {delFras}
- forklaring: I det stora hela är du {något|tydligt} mer {polord} än de flesta. Just {delnamn i gemen} drar åt andra hållet: {delFras}. Där skiljer du dig från andra med samma resultat, och där brukar rekryterare ställa följdfrågor.

Exempel: Utåtriktning något mer, Glädje lägre → "Utåtriktad, men du visar inte glädjen lika mycket utåt".

Anteckning: rubriken börjar med versal på polordet. Polord med flera ord ("Lugn under press", "Känslig för stämningar") fungerar i mallen: "Känslig för stämningar, men du fungerar när det hettar till".

### 4.3 Undantag

- n3 Grundstämning ger aldrig ett kort.
- o6 Öppenhet för andra synsätt ger kort men aldrig om politik, religion eller värderingar utanför jobbet; mallen håller sig till "hur saker alltid gjorts".
- n5 Måttfullhet ger bara mallkortet, och rubriken handlar om jobbet.

---

## 5. Källor

| Påstående | Källa |
|---|---|
| Färgplanet är Utåtriktning gånger Vänlighet; röd, gul, grön och blå motsvarar kvadranterna | Everything DiSC Research Report, bilaga 4 (N = 694) och Dekker & van Thiel (2021), 123test (research-farg-djur 3.1 till 3.4) [P i researchen] |
| Blå är inte samvetsgrannhet | Samma två källor: DISC-C mot Samvetsgrannhet .11 och −.02 [P i researchen] |
| Djursystemen har ingen egen mätning | research-farg-djur avsnitt 2 [A i researchen] |
| Delarna är IPIP-NEO-120:s 30 facetter, fyra påståenden per del, tre lägen räcker | Johnson (2014); Kajonius & Johnson (2019); research-big-five 3.3 |
| Stabilitetens delar vänds | Ägarens beslut 2026-12-14 (kommentaren i `insights.ts`) och skissen D2 |

Typnamnen (Lyssnaren, Kontaktskaparen, Iakttagaren, Pådrivaren) är inte sökta i PRV eller EUIPO i denna omgång; research-farg-djur listar det som en kontroll före lansering.
