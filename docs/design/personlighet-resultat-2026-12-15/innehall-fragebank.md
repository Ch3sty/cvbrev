# Innehåll: frågebanken

Datum 2026-12-15. Innehållsagent (Opus 5.5). Bygger på saas-leads beslut (avsnitt 1 och 2), skissen C3, C3b och rapportens sidor 10 till 12, och `innehall-niva-texter.md`. Inga träningselement: inga fält, ingen övning, ingen länk till intervjuträningen.

---

## 0. Grunden: varför frågorna ser ut som de gör

| Princip | Vad den betyder för banken | Källa |
|---|---|---|
| Strukturerade intervjuer med förberedda frågor per kompetens förutsäger arbetsprestation bäst av alla vanliga urvalsmetoder | Frågorna är skrivna som en strukturerad intervjuguide: samma fråga för samma profil, kopplad till ett personlighetsdrag | Sackett, Zhang, Berry & Lievens (2022), *J Appl Psychol* 107(11), 2040-2068 (strukturerad intervju .42, högst i studien); Campion, Palmer & Campion (1997), "A review of structure in the selection interview", *Personnel Psychology* 50, 655-702 |
| Beteendefrågor om vad personen faktiskt gjort ("Berätta om en gång när ...") | Nästan alla frågor ber om ett verkligt tillfälle. Några är "Hur gör du när ...", som i praktiken också ber om ett exempel | Janz (1982), "Initial comparisons of patterned behavior description interviews versus unstructured interviews", *J Appl Psychol* 67(5), 577-580; Taylor & Small (2002), metaanalys av situationsfrågor mot beteendefrågor, *J Occup Organ Psychol* 75, 277-294 |
| Intervjuer bedömer personlighet oftare än något annat | Det är rimligt att lova frågor ur profilen, men aldrig att vi vet vad som står i en viss intervjuguide | Huffcutt, Conway, Roth & Stone (2001), *J Appl Psychol* 86(5), 897-913 |
| Testleverantörer kopplar resultatet till frågor per faktor och delfaktor, av typen "När ... senast" och "Hur gör du när" | Två frågor per personlighetsdrag och en per del som drar åt andra hållet | Assessio MAP feedbackmanus; SHL Universell kompetensrapport med intervjuguide [båda P i research-big-five 2 och 4.2] |
| Svensk kompetensbaserad rekrytering: kravprofil, beteendebaserade frågor, bedömning mot exempel | "Vad rekryteraren lyssnar efter" beskriver vad som gör ett svar starkt, och "Exempel att ha redo" beskriver vilket slags tillfälle man bör ha i huvudet | Lindelöw, M. (2008), *Kompetensbaserad personalstrategi*, Natur & Kultur |
| Rekryteraren följer upp avvikelser och det som skiljer profilen från andras | Frågorna kommer ur personens lägen och ur de delar som drar åt andra hållet | research-big-five 4.2 (sammanfattning av SHL, MAP, Hogan) |

Ett exempel ska ha tre delar: vad som hände, vad du gjorde och hur det slutade. Det står redan i rapporten ("Ett råd för alla frågor", skissen F2) och används i varje `exempelRedo` nedan utan att namnges som metod.

Ordval: "sannolikt", "kan", "brukar". Aldrig "rekryterarens intervjuguide", aldrig "kommer att fråga".

---

## 1. Regeln: vilka frågor varje profil får

Varje personlighetsdrag har tre riktningar: `mer` (nagotMer och tydligtMer), `somDeFlesta` och `mindre` (nagotMindre och tydligtMindre). Varje riktning har två frågor, nr 1 och nr 2. Totalt 30 frågor om personlighetsdragen.

Dessutom finns frågor för "det som skiljer dig": en del som drar åt andra hållet än sitt personlighetsdrag (avsnitt 3). 21 egna frågor för de vanligaste plus en mall som täcker alla 29 delar som kan ge en sådan skillnad (Grundstämning är undantagen, se avsnitt 3.3).

| Yta | Antal | Vilka |
|---|---|---|
| Snabbtestet B2 | 1, tonar bort efter fyra ord | Fråga nr 1 för det personlighetsdrag som sticker ut mest |
| Gratiskontot C3 | 3, kompletta | Fråga nr 1 för vart och ett av de tre som sticker ut (störst avstånd från mitten, samma ordning som rubriken) |
| Gratiskontot C3b | 2, suddade, första fyra orden synliga | Fråga nr 2 för de två som sticker ut mest |
| Premium, resultat och rapport | 10 till 13 | Fråga nr 1 och nr 2 för alla fem personlighetsdrag (10), plus en fråga per del som drar åt andra hållet, högst tre (0 till 3) |

Ordning i Premium: personlighetsdragen i samma ordning som "Där du skiljer dig mest" och sedan de två som återstår. Under varje personlighetsdrag: nr 1, nr 2 och, om en del i just det personlighetsdraget drar åt andra hållet, den frågan med etiketten "Det som skiljer dig" (som rapportens sida 11).

Talet i C3b och C6 ("Din profil väcker tio frågor till", "Två av dina 13") räknas: 10 plus antalet delar som drar åt andra hållet, högst 13. Efter 50 påståenden finns inga delar, så C3b säger "tio till tretton" tills det fördjupade testet är gjort, eller räknar fram talet bara om bygget vill visa 10.

Krockregel: om en fråga om det som skiljer dig har samma frågetext som en fråga om personlighetsdraget, används mallen i avsnitt 3.3 i stället. Banken är skriven så att det inte ska hända.

### Chipet "Varför"

Kort rad ovanför frågan i C3 (skissen):

- `mer` och `mindre`: "Varför: du är {tydligt|något} mer {polord}"
- `somDeFlesta`: "Varför: du ligger som de flesta i {undertext i gemen}" (till exempel "i hur du tar press")
- det som skiljer dig: "Varför: {rubriken ur avsnitt 3}"

---

## 2. Frågorna om personlighetsdragen

Fält: `fraga`, `varfor` (varför frågan kommer), `lyssnarEfter`, `exempelRedo`.

### 2.1 Vänlighet

#### agreeableness.mer.1
- fraga: Berätta om en gång när du sa emot för att det var rätt för arbetet.
- varfor: Hög omtanke kan läsas som att du undviker konflikter. Frågan prövar om det stämmer.
- lyssnarEfter: Att omtanken inte betyder att du undviker konflikter. Vad du sa, hur du sa det och hur relationen höll efteråt.
- exempelRedo: Ett tillfälle då du sa ifrån till en kollega eller chef, och hur ni gick vidare.

Anteckning: ordagrant ur skissen C3 och rapportens sida 10.

#### agreeableness.mer.2
- fraga: Hur gör du när en kollega inte gör sin del?
- varfor: Samma personlighetsdrag från andra hållet. Kan du ställa krav på någon du bryr dig om?
- lyssnarEfter: Att du tar samtalet själv och i tid, och att omtanken syns i hur du gör det.
- exempelRedo: Ett samtal där du tog upp något obekvämt med någon du jobbar nära.

#### agreeableness.somDeFlesta.1
- fraga: Berätta om en oenighet i en grupp som slutade bra.
- varfor: Du väger hänsyn mot rakhet efter läget. Rekryteraren vill höra hur du gör när de två krockar.
- lyssnarEfter: Både din ståndpunkt och hur du samarbetade för att komma vidare.
- exempelRedo: En diskussion där ni tyckte olika, vad du gjorde och vad ni landade i.

#### agreeableness.somDeFlesta.2
- fraga: När säger du nej till en kollega som ber om hjälp?
- varfor: Den som varken är tydligt rak eller tydligt omtänksam får ofta frågor om var gränsen går.
- lyssnarEfter: Att du har en gräns och kan förklara den, utan att relationen tar skada.
- exempelRedo: En gång då du sa nej, eller sa ja på villkor, och varför.

#### agreeableness.mindre.1
- fraga: Berätta om ett tufft samtal och hur du tog hand om relationen efteråt.
- varfor: Den som är rak kan uppfattas som hård. Frågan prövar om rakheten går att leva med i ett team.
- lyssnarEfter: Att du ser hur ditt sätt tas emot, och att du gör något åt det när det behövs.
- exempelRedo: Ett samtal där du var tydlig, och vad du gjorde för att ni skulle kunna jobba vidare.

#### agreeableness.mindre.2
- fraga: Hur får du med dig någon som inte håller med dig?
- varfor: Rakhet ger tydlighet, men rekryteraren vill veta om du kan vinna människor och inte bara diskussioner.
- lyssnarEfter: Att du lyssnar på motargument och använder dem, inte bara upprepar ditt.
- exempelRedo: En gång då du ändrade någons uppfattning, eller själv ändrade din.

### 2.2 Utåtriktning

#### extraversion.mer.1
- fraga: Berätta om en gång när någon annans förslag vann över ditt.
- varfor: Den som tar plats kan läsas som någon som tar över. Frågan prövar om du lämnar utrymme.
- lyssnarEfter: Att du kan lyssna, släppa ditt eget och ändå bidra.
- exempelRedo: Ett möte där en kollegas idé gick vidare och vad du gjorde då.

#### extraversion.mer.2
- fraga: Hur gör du med uppgifter som kräver att du sitter ensam länge?
- varfor: Den som får energi av människor kan tappa fart i ensamarbete. Rekryteraren vill veta hur du löser det.
- lyssnarEfter: Ett sätt att hålla farten som du faktiskt använder.
- exempelRedo: En längre uppgift du gjorde på egen hand och hur du tog dig igenom den.

#### extraversion.somDeFlesta.1
- fraga: Var gör du ditt bästa arbete, i gruppen eller på egen hand?
- varfor: Du fungerar både i rummet och vid skrivbordet. Rekryteraren vill veta vad du väljer när du får välja.
- lyssnarEfter: Ett tydligt svar med ett skäl, inte "både och".
- exempelRedo: En uppgift där du valde arbetssätt själv, och varför.

#### extraversion.somDeFlesta.2
- fraga: Berätta om en gång när du fick ta ordet fast du hellre hade lyssnat.
- varfor: Frågan prövar att du kan kliva fram när läget kräver det, även när det inte är ditt förstahandsval.
- lyssnarEfter: Att du ser när det behövs en röst och tar den.
- exempelRedo: Ett möte eller en presentation där du tog ordet för att något måste sägas.

#### extraversion.mindre.1
- fraga: Berätta om när du fick gehör för ett förslag i en grupp.
- varfor: Den som tänker först kan uppfattas som tyst. Frågan prövar hur du gör dig hörd.
- lyssnarEfter: Hur du gör dig hörd utan att ta över rummet. Att du väljer när du säger något, och att det får effekt.
- exempelRedo: Ett förslag du förberedde och lade fram, och vad som hände med det.

Anteckning: ordagrant ur skissen C3 och rapportens sida 10.

#### extraversion.mindre.2
- fraga: Hur bygger du relationer när du börjar på en ny arbetsplats?
- varfor: Den som inte söker sällskap för sällskapets skull får ofta frågor om hur hen kommer in i ett team.
- lyssnarEfter: Ett eget sätt som fungerar, som att börja med en eller två personer.
- exempelRedo: Din första tid på ett jobb eller i ett projekt, och hur du lärde känna de andra.

### 2.3 Samvetsgrannhet

#### conscientiousness.mer.1
- fraga: Berätta om en gång du släppte planen för att nå målet.
- varfor: Struktur är en styrka tills planen blir viktigare än målet. Frågan prövar var gränsen går.
- lyssnarEfter: Att strukturen tjänar målet och inte tvärtom. Vad som fick dig att ändra dig, och att du kunde förklara varför.
- exempelRedo: En gång då planen inte höll och du valde en annan väg.

Anteckning: ordagrant ur skissen C3 och rapportens sida 11.

#### conscientiousness.mer.2
- fraga: Hur gör du när du får en uppgift med oklara ramar?
- varfor: Den som planerar gärna kan tappa fart när ingen plan går att göra. Rekryteraren vill veta hur du kommer igång.
- lyssnarEfter: Att du kan börja utan att allt är klart, och skapar ordning efter hand.
- exempelRedo: En uppgift där förutsättningarna var oklara, och vad du gjorde först.

#### conscientiousness.somDeFlesta.1
- fraga: När planerar du i detalj, och när låter du bli?
- varfor: Du planerar när det behövs. Rekryteraren vill höra att du väljer med flit.
- lyssnarEfter: Ett exempel på vardera och ett skäl till valet.
- exempelRedo: En uppgift du planerade noga och en du tog som den kom.

#### conscientiousness.somDeFlesta.2
- fraga: Berätta om en uppgift som drog ut på tiden. Vad gjorde du?
- varfor: Frågan prövar hur du får klart stora saker när ingen jagar dig.
- lyssnarEfter: Att du märkte det själv och gjorde något konkret, som att dela upp uppgiften.
- exempelRedo: Ett projekt som tog längre tid än tänkt och hur du fick det i mål.

#### conscientiousness.mindre.1
- fraga: Hur ser du till att du håller en deadline?
- varfor: Den som är flexibel kan läsas som någon som missar tider. Frågan prövar om det stämmer.
- lyssnarEfter: Ett eget system som fungerar, som kalendern eller korta avstämningar.
- exempelRedo: En deadline du klarade trots att mycket annat hände samtidigt.

#### conscientiousness.mindre.2
- fraga: Berätta om en gång när din förmåga att ställa om räddade läget.
- varfor: Rekryteraren vill höra styrkan i din flexibilitet, inte bara hur du hanterar baksidan.
- lyssnarEfter: Att du agerade snabbt och att det gav ett resultat.
- exempelRedo: Ett tillfälle då planen sprack och du hittade en ny väg direkt.

### 2.4 Öppenhet

#### openness.mer.1
- fraga: Berätta om en ny idé som du fick att fungera i vardagen.
- varfor: Den som gärna prövar nytt kan läsas som någon som börjar mycket. Frågan prövar om idéerna landar.
- lyssnarEfter: Att nyfikenheten leder till ett resultat som någon har nytta av.
- exempelRedo: En idé du tog från tanke till något som används, och vad den gav.

#### openness.mer.2
- fraga: Hur gör du med uppgifter som är likadana varje dag?
- varfor: Den som dras till nytt kan tröttna på rutiner. Rekryteraren vill veta hur du gör med det som måste göras ändå.
- lyssnarEfter: Att du tar ansvar för rutinen och kanske förbättrar den, men inte hoppar över den.
- exempelRedo: En återkommande uppgift och hur du skötte den.

#### openness.somDeFlesta.1
- fraga: Berätta om en förändring du drev och en du avstod från.
- varfor: Du väljer nytt när det ger något. Rekryteraren vill höra hur du väljer.
- lyssnarEfter: Skälen bakom båda besluten.
- exempelRedo: Ett förslag till förändring du stod bakom, och ett du sa nej till.

#### openness.somDeFlesta.2
- fraga: Hur lär du dig något helt nytt i jobbet?
- varfor: Frågan prövar hur du tar dig an det okända, när du varken är tydligt nyfiken eller tydligt försiktig med nytt.
- lyssnarEfter: Ett konkret sätt att lära, och hur snabbt du kom igång.
- exempelRedo: Ett system eller arbetssätt du lärde dig senast och hur det gick till.

#### openness.mindre.1
- fraga: Berätta om en gång när du fick lära dig ett nytt system eller arbetssätt.
- varfor: Den som håller sig till det beprövade kan läsas som någon som bromsar förändring. Frågan prövar om det stämmer.
- lyssnarEfter: Att du lärde dig, även om du inte valde förändringen själv.
- exempelRedo: Ett nytt system eller sätt att jobba, och hur du tog dig in i det.

#### openness.mindre.2
- fraga: När har ett beprövat sätt varit bättre än ett nytt?
- varfor: Rekryteraren vill höra styrkan i att värna det som fungerar, inte bara hur du hanterar förändring.
- lyssnarEfter: Att du kan förklara varför, med resultat och inte bara vana.
- exempelRedo: Ett läge där du argumenterade för att behålla något, och vad det gav.

### 2.5 Stabilitet

#### stability.mer.1
- fraga: Hur märker du när en kollega är pressad?
- varfor: Den som själv håller lugnet kan missa när andra inte gör det. Frågan prövar om du ser det.
- lyssnarEfter: Konkreta tecken du lägger märke till och vad du gör sedan.
- exempelRedo: En gång då du såg att någon hade det tungt och vad du gjorde.

#### stability.mer.2
- fraga: Berätta om den mest pressade perioden du haft på jobbet.
- varfor: Rekryteraren vill höra hur ditt lugn ser ut i praktiken, och vad det gjorde för de andra.
- lyssnarEfter: Vad du gjorde, inte bara att du var lugn.
- exempelRedo: En period med högt tryck, hur du prioriterade och hur det slutade.

#### stability.somDeFlesta.1
- fraga: Berätta om en pressad situation. Vad gjorde du de första tio minuterna?
- varfor: Du reagerar på press som de flesta. Rekryteraren vill höra hur du hämtar dig.
- lyssnarEfter: Att du märker reaktionen och går vidare till handling.
- exempelRedo: Ett tillfälle då något gick fel och hur du tog dig vidare.

#### stability.somDeFlesta.2
- fraga: Hur gör du för att orka när det är mycket under lång tid?
- varfor: Frågan prövar att du känner dina gränser innan de nås.
- lyssnarEfter: Något du faktiskt gör, inte ett allmänt "jag tar det lugnt".
- exempelRedo: En lång period med mycket arbete och vad som hjälpte dig.

#### stability.mindre.1
- fraga: Hur sätter du gränser när det blir mycket?
- varfor: Den som tar jobbet på allvar kan bära det med sig hem. Rekryteraren vill veta hur du orkar länge.
- lyssnarEfter: Ett konkret knep, som hur du planerar veckan eller säger till i tid.
- exempelRedo: En gång då du sa till eller prioriterade om för att det blev för mycket.

#### stability.mindre.2
- fraga: Berätta om en gång när du såg en risk innan andra gjorde det.
- varfor: Rekryteraren vill höra styrkan i din känsla för när något håller på att gå snett.
- lyssnarEfter: Vad du märkte, vad du sa och vad det ledde till.
- exempelRedo: Ett problem du lyfte tidigt och hur det togs emot.

---

## 3. Frågorna om det som skiljer dig

En del "drar åt andra hållet" när den ligger på motsatt sida om mitten jämfört med sitt personlighetsdrag (skissen D1: personlighetsdraget som fylld punkt, delen som ring, på var sin sida). Högst tre, störst skillnad först. Rubriken och förklaringen står i `innehall-farg-och-delar.md` avsnitt 4; här står frågorna.

Nyckel: `{personlighetsdrag}.{del}.{lagre|hogre}`. `lagre` betyder att delen ligger lägre än personlighetsdraget (personlighetsdraget är mer, delen mindre). `hogre` tvärtom.

### 3.1 De vanligaste, med egen fråga

Anteckning om urvalet: delar med svagare koppling till sitt personlighetsdrag ger oftare en skillnad. Urvalet bygger på delarnas innehåll och på skissens tre exempel. Det ska kontrolleras mot våra egna 120-svar när de är fler än 300, och listan utökas med de delar som faktiskt dyker upp oftast. [egen bedömning, ej verifierad mot data]

#### conscientiousness.c2_orderliness.lagre (Du levererar, men inte genom pärmar)
- fraga: Hur håller du koll när det blir många trådar samtidigt?
- varfor: Du håller det du lovar men har mindre behov av ordning än de flesta. Rekryteraren vill veta hur du ändå får det att fungera.
- lyssnarEfter: Ett eget system som fungerar, även om det inte är det klassiska.
- exempelRedo: En period med många uppgifter på en gång, och hur du höll ordning på dem.

Anteckning: ordagrant ur rapportens sida 11.

#### conscientiousness.c6_cautiousness.lagre
- fraga: Berätta om ett beslut du fattade snabbt. Hur vet du när det är rätt att inte vänta?
- varfor: Du är strukturerad men tänker kortare före ett beslut än de flesta. Rekryteraren vill höra hur du väger fart mot risk.
- lyssnarEfter: Att du vet när det går att vara snabb och när det inte gör det.
- exempelRedo: Ett beslut du tog på kort tid och vad som hände sedan.

#### conscientiousness.c3_dutifulness.hogre
- fraga: Berätta om ett löfte du höll fast det kostade dig något.
- varfor: Du är flexibel men tar dina åtaganden på större allvar än de flesta. Rekryteraren vill höra var den gränsen går.
- lyssnarEfter: Att ditt ord håller även när planen ändras runt omkring dig.
- exempelRedo: Ett åtagande du stod fast vid under en stökig period.

#### conscientiousness.c2_orderliness.hogre
- fraga: Hur ser din ordning ut när allt annat är flexibelt?
- varfor: Du tar saker som de kommer men vill ha ordning omkring dig. Rekryteraren vill förstå hur de två går ihop.
- lyssnarEfter: Vilka saker du alltid har ordning på, och varför just de.
- exempelRedo: Ett sätt du håller ordning på i ett jobb där mycket ändras.

#### agreeableness.a4_cooperation.lagre (Omtänksam, men du viker inte i sakfrågor)
- fraga: Hur gör du när gruppen vill gå en väg du tror är fel?
- varfor: Du bryr dig om hur folk har det men ger dig inte för att hålla sämjan. Rekryteraren vill se hur de två går ihop.
- lyssnarEfter: Att du står kvar i sakfrågan och samtidigt tar hand om människorna.
- exempelRedo: Ett beslut där du var i minoritet och hur du drev din linje.

#### agreeableness.a1_trust.lagre
- fraga: Hur gör du när du ska börja lita på en ny kollega eller leverantör?
- varfor: Du är omtänksam men vill se innan du litar. Rekryteraren vill förstå hur du bygger förtroende.
- lyssnarEfter: Att du ger folk en chans och samtidigt följer upp.
- exempelRedo: En ny samarbetspartner och hur förtroendet växte.

#### agreeableness.a5_modesty.lagre
- fraga: Vad är du bäst på, och hur vet du det?
- varfor: Du är omtänksam och står samtidigt för det du kan. Rekryteraren vill höra att det går ihop.
- lyssnarEfter: En tydlig styrka med ett exempel som bevis, och att andra fick plats också.
- exempelRedo: Ett resultat du är stolt över och vilka fler som bidrog.

#### agreeableness.a3_altruism.hogre
- fraga: Berätta om en gång när du ställde upp för en kollega utan att någon bad dig.
- varfor: Du är rak i tonen men ställer upp mer än de flesta. Rekryteraren vill se den sidan.
- lyssnarEfter: Vad du gjorde och varför, utan att det låter som en uppoffring.
- exempelRedo: Ett tillfälle då du hjälpte någon med något som inte var ditt ansvar.

#### agreeableness.a2_morality.hogre
- fraga: Berätta om en gång när det hade varit lättare att inte säga hela sanningen.
- varfor: Du är rak och spelar dessutom med öppna kort. Rekryteraren vill höra hur det märks när det kostar.
- lyssnarEfter: Att du var ärlig och att du tänkte på hur det togs emot.
- exempelRedo: Ett läge där du berättade något obekvämt, till en chef eller kund.

#### extraversion.e3_assertiveness.hogre (Tyst i rummet, tar ledningen när det gäller)
- fraga: Berätta om när du klev fram och tog ledningen.
- varfor: En eftertänksam profil som ändå tar ledningen väcker nyfikenhet. Rekryteraren vill höra när.
- lyssnarEfter: Vad som fick dig att kliva fram, och hur gruppen tog emot det.
- exempelRedo: Ett läge där ingen annan tog beslutet, och du gjorde det.

Anteckning: ordagrant ur rapportens sida 11.

#### extraversion.e1_friendliness.hogre
- fraga: Hur märks det att du bryr dig om dem du jobbar med, fast du inte tar så mycket plats?
- varfor: Du är eftertänksam men varm i kontakten. Rekryteraren vill höra hur andra märker det.
- lyssnarEfter: Små konkreta saker du gör, inte stora ord.
- exempelRedo: Något du gjorde för en kollega som gjorde skillnad.

#### extraversion.e4_activity_level.hogre
- fraga: Hur håller du tempot uppe när du jobbar mest på egen hand?
- varfor: Du är eftertänksam men trivs med högt tempo. Rekryteraren vill förstå var energin kommer ifrån.
- lyssnarEfter: Att tempot är ditt eget och inte beror på att någon driver på.
- exempelRedo: En period då du fick mycket gjort, och hur du lade upp den.

#### extraversion.e3_assertiveness.lagre
- fraga: Berätta om en gång när du lät någon annan leda fast du kunde ha gjort det själv.
- varfor: Du får energi av människor men tar inte gärna ledningen. Rekryteraren vill höra hur du väljer.
- lyssnarEfter: Att du väljer roll efter vad gruppen behöver.
- exempelRedo: Ett projekt där du bidrog mycket utan att vara den som bestämde.

#### extraversion.e2_gregariousness.lagre
- fraga: Vilka sammanhang ger dig mest energi på jobbet?
- varfor: Du är utåtriktad men trivs inte i stora gäng. Rekryteraren vill förstå var du kommer till din rätt.
- lyssnarEfter: Ett tydligt svar, till exempel små grupper eller samtal på tu man hand.
- exempelRedo: Ett möte eller samarbete där du var som bäst, och vad som var annorlunda där.

#### openness.o5_intellect.lagre
- fraga: Berätta om en ny lösning du hittade på jobbet. Hur kom du på den?
- varfor: Du är nytänkande i praktiken mer än i teorin. Rekryteraren vill höra hur dina idéer uppstår.
- lyssnarEfter: Att idén kom ur ett verkligt problem och att du prövade den.
- exempelRedo: En förbättring du gjorde i hur något görs.

#### openness.o4_adventurousness.lagre
- fraga: Vad vill du ska vara sig likt när mycket förändras?
- varfor: Du är nyfiken på idéer men trivs med dina vanor. Rekryteraren vill förstå vad som ger dig stadga.
- lyssnarEfter: Att du vet vad du behöver och ändå hänger med i förändringen.
- exempelRedo: En omorganisation eller ett nytt system och vad som hjälpte dig igenom det.

#### openness.o5_intellect.hogre
- fraga: Vilken fråga i ditt jobb har du funderat mest på?
- varfor: Du är praktisk men tycker om att grubbla på svåra frågor. Rekryteraren vill höra vad det gav.
- lyssnarEfter: Att funderandet ledde till något användbart.
- exempelRedo: Ett problem du tänkte länge på och vad du kom fram till.

#### stability.n4_self_consciousness.lagre
- fraga: Hur gör du när du ska jobba med många nya människor?
- varfor: Du är lugn under press men det tar tid för dig att bli bekväm bland nya människor. Rekryteraren vill höra hur du hanterar det.
- lyssnarEfter: Ett eget sätt att komma in, och att det inte stoppar dig.
- exempelRedo: En ny grupp eller ett nytt kundmöte och hur det gick.

#### stability.n2_anger.lagre
- fraga: Vad gör dig irriterad på jobbet, och vad gör du då?
- varfor: Du är lugn i stora saker men tappar tålamodet snabbare än de flesta i små. Rekryteraren vill höra att du känner till det.
- lyssnarEfter: Självkännedom och ett sätt att hantera det.
- exempelRedo: Ett tillfälle då något störde dig och hur du löste det.

#### stability.n6_vulnerability.hogre
- fraga: Berätta om en gång när du fungerade bra mitt i en kris.
- varfor: Du känner mycket men fungerar när det gäller. Rekryteraren vill höra hur det ser ut.
- lyssnarEfter: Vad du gjorde i stunden och hur du tog hand om dig efteråt.
- exempelRedo: En akut situation och din roll i den.

#### stability.n4_self_consciousness.hogre
- fraga: Hur är du i mötet med nya människor, till exempel en ny kund?
- varfor: Du tar intryck av stämningar men är trygg bland nya människor. Rekryteraren vill förstå hur de två går ihop.
- lyssnarEfter: Att du tar kontakt och samtidigt läser av rummet.
- exempelRedo: Ett första möte med en kund eller ny kollega och vad du märkte.

### 3.2 Mallen för alla andra delar

När en del drar åt andra hållet och saknar egen fråga i 3.1, byggs frågan av delens `situation` (tabellen i `innehall-farg-och-delar.md` avsnitt 3):

- fraga: Berätta om en gång när {situation}.
- varfor: Du är {något|tydligt} mer {polord} än de flesta, men just {delnamn i gemen} drar åt andra hållet. Där skiljer du dig från andra med samma resultat, och där brukar rekryterare fråga.
- lyssnarEfter: Hur det märks i ditt arbete, och hur du får det att fungera.
- exempelRedo: Ett tillfälle då {situation}, och hur det slutade.

### 3.3 Undantag

- **Grundstämning (n3) ger aldrig en fråga eller en rubrik om det som skiljer dig.** Delen visas bara för personen själv (skissen D2) och hör inte hemma i något som handlar om vad en rekryterare frågar.
- **Måttfullhet (n5)** får mallfrågan men aldrig en fråga om alkohol, mat, pengar eller andra privata vanor. Situationen är skriven om jobbet.
