# SEO-utlåtande: säljytorna i ordinarie läge (skiss 2026-11-23)

## Besked
**Ja med villkor.** Förslaget går att bygga utan att title, description, canonical, h1-text, h2/h3, strukturerad data, interna länkar eller ankartexter ändras. Villkoren gäller hur det byggs (mellanrum i markupen, ingen dubbel ordinarie variant, den delade PrisRad) och hur grinden körs. Baslinjen live-8 går inte att jämföra rakt mot läget efter 1 december, av ett skäl som inte har med förslaget att göra.

## Underlag
- **Mätt** (6 av 10 tillåtna hämtningar, en i taget): /, /priser, /verktyg/jobbmatchning, /verktyg/rekryteringstester, /funktioner, /artiklar/logiska-tester. Analyserade med grindens egna regler (jsdom, samma ordräkning).
- **Läst i kod** (arbetskopian cvbrev-publikt3, grenen design/publikt-omgang3): Premium.tsx, Kampanj.tsx, KampanjMarke.tsx, kampanj.ts, priser/page.tsx, priser-schema.ts, ArtikelReklam.tsx, verktygssidorna, CvMallarPageContent.tsx, seo-diff-artiklar.ts, skissens markup och CSS.
- **Sett**: tre renderade bilder (priser-topp-ny-412, verktyg-ny-1440, verktyg-ny-412).
- **Inte gjort**: inget bygge, ingen grindkörning, ingen Lighthouse. Allt om CLS och LCP är bedömning ur kod och skiss.

## Svar per fråga

### 1. Ändras något av det Google läser?
Nej, om villkoren följs. Per ställe:

| Ställe | Vad händer | Besked |
|---|---|---|
| Title, description, canonical, og | Rörs inte. Mätt i dag: /priser title 58 tecken, description 152. | Godkänt |
| h1 på /priser | Span med nowrap runt "149 kr i månaden". Textinnehållet blir identiskt, och grinden jämför textContent. | Godkänt med villkor 2 och 3 |
| h2/h3 | Inga nya, inga borta. Lappens topp är div/b och "Alla fyra delarna ingår" är span. PremiumO:s rubrik behåller sin nivå. | Godkänt |
| Etiketten på verktygssidorna | Den är `p.p3-ey`, ingen rubrik. "149 kr i månaden" lämnar etiketten men står kvar i lappen. | Godkänt |
| Strukturerad data | Rörs inte. | Godkänt |
| Interna länkar och ankartexter | Oförändrade i skissen på alla ytor (se listan nedan). | Godkänt |
| Prisradens textbitar | Spannen står kant i kant utan mellanrum. Textinnehållet blir "149 kri månadenIngen bindningstidAlla fyra delarna ingårRekryteringstester…". | Godkänt med villkor 1 |
| Skissens dubbla markup | `ob-gammal` och `ob`/`ob-ny-text` ligger båda i skissen (7 förekomster av ob-gammal), som växel mellan lägena. | Nej till att bygga så, villkor 4 |
| Delade PrisRad | Används också på /cv-mallar (CvMallarPageContent rad 396), som inte finns i skissen. | Godkänt med villkor 5 |
| Visuell ordning mot DOM-ordning | `display: contents` plus rutnät, som i kampanjläget i dag. Ingen SEO-effekt. Lappen har sidans enda fokuserbara element i ön, så tabbordningen bryts inte. | Godkänt |
| Köpsteget | Ligger i registreringsflödet. Grinden räknar inte /register-länkar. Jag har inte kontrollerat dess robots-direktiv. | Ingen SEO-fråga, antagande |

Länkar i dag, mätta i live-HTML, som alla står kvar i skissen:
- **Start**: knappen till /priser.
- **Funktioner**: "Se vad som ingår" till /priser.
- **/priser, avslutande ön**: "Eller börja gratis" till /register.
- **Jobbmatchning**: "Hitta jobb gratis" till /register?borja=jobb och "Se CV-exempel först" till /cv-exempel.
- **Rekryteringstester**: "Starta gratis test" till /verktyg/rekryteringstester/prova och "Se hur det fungerar" till #sa-funkar-det.
- **Artikelns slutkort**: köpknappen till /register?paket=all_month och "Se vad som ingår" till /priser.

Tre saker som art directorns noter inte täcker:
- **Rekryteringstester**: etiketten går i dag genom MedKampanjPris, så kampanjvarianten bär priset där ("Jobbcoach Premium, Black Week 99 kr första månaden, sedan 149 kr i månaden"). Noten "kampanjvarianten gör redan så" stämmer bara för jobbmatchning och personligt-brev. Ingen SEO-följd, men byggaren ska veta det.
- **Fler sidor får lappen**: cv-analys, skapa-cv och linkedin-optimering har också PremiumO med pris och får lappen genom samma CSS. De ska in i granskningen.
- **Till UX**: på /priser avslutande ö står "Ingen bindningstid" två gånger i ordinarie läge, i textraden och i pillen.

### 2. Dolda varianter
Förslaget tillför ingen dold text i ordinarie läge, om villkor 4 följs. Koden tar redan bort varianter, stil och skript ur HTML när sista kampanjen är slut (`kampanjerKvar` tom ger ingen `data-kv` alls).

Mätt i dag ligger så här mycket kampanjtext dold per sida:

| Sida | Dolda kampanjord | Andel av orden i main | Rå HTML |
|---|---|---|---|
| / | 126 | 8,6 % | ca 3,9 kB |
| /priser | 216 | 10,4 % | ca 6,8 kB |
| /verktyg/jobbmatchning | 118 | 8,0 % | ca 3,8 kB |
| /verktyg/rekryteringstester | 176 | 4,8 % | ca 4,7 kB |
| /funktioner | 126 | 6,5 % | ca 3,9 kB |
| /artiklar/logiska-tester | 168 | 4,1 % | ca 6,0 kB |

Det är ingen spamrisk, eftersom det är samma erbjudande i två lägen. Men det är orent på två sätt:
- **Hopklistrad ankartext**: startsidans knapp till /priser har i dag ankartexten "Köp Premium, 149 kr i månadenKöp Premium, 99 kr första månadenKöp Premium, 49 kr första månaden". Samma gäller köpknapparna på övriga ytor.
- **Kampanjraden ligger i main**, inte i ramen (`data-site-chrome`), så den räknas som innehåll.

Båda försvinner när sidorna byggs om efter 1 december. Under de dagar som återstår av kampanjen blir den ordinarie varianten cirka 19 ord längre per ö, dold bara medan kampanjen pågår. Det är försumbart.

Risken ligger i tidpunkten. Sidorna har `revalidate = 86400`. En sida som byggs före midnatt 1 december bär Cyber Monday-texten dold tills den byggs om, och lågtrafikerade sidor kan ligga kvar längre. Därför villkor 7.

### 3. Prisuppgifter i strukturerad data
- **/priser**: Product med AggregateOffer, lowPrice och highPrice 149 SEK, ett Offer med price 149 och unitCode MON. Mätt live och läst i priser-schema.ts. Det stämmer med ordinarie läge.
- **Under kampanjen** säger schemat 149 medan sidan visar 99 eller 49 kr första månaden. Det är godtagbart, eftersom h1 och raden "Sedan 149 kr i månaden" bär det ordinarie priset synligt. Avvikelsen upphör 1 december.
- **Övriga sidor**: verktygssidorna har WebApplication med Offer price 0 (linkedin-optimering 149), och /cv-mallar har en Product-lista med 0 eller 149 (mallar-produkt.ts).
- **Förslaget ändrar ingenting här**, och ska inte göra det.

### 4. Vikt och Core Web Vitals
Bedömning, inte mätning:
- **CLS**: låg risk. Varianten väljs i head före första målningen, brickorna är inline-SVG utan nätverkshämtning, och ordinarie läge har ingen klocka som skriver i DOM. Schibsted Grotesk laddas lokalt med reservsnitt (layout.tsx).
- **LCP**: ön ligger långt ned på startsidan, verktygssidorna och i artiklarna och kan inte bli LCP. På /priser står lappen i hjälten, men h1 (66 px, två rader) är fortfarande det största textblocket.
- **Vikt**: den nya prisraden med fyra brickor är cirka 2,0 kB rå HTML per ö (mätt i skissen) mot 62 byte i dag. Sidorna väger 219 till 482 kB. När kampanjvarianterna går ur blir varje sida 3,8 till 6,8 kB lättare än i dag, så nettot är minus.
- **Egentlig risk**: h1 med nowrap. Ur 412-bilden uppskattar jag raden "149 kr i månaden" till cirka 314 px vid 40 px teckenstorlek. Den ryms vid 360 px (328 px tillgängligt) men inte vid 320 px (288 px), där `.p3 { overflow-x: clip }` skulle klippa rubriken. Se villkor 3.

Mät efter bygget, en gång, lokalt (Lighthouse mobil) på /, /priser, /verktyg/jobbmatchning, /verktyg/rekryteringstester och en artikel:
- CLS totalt, och layoutskift när ön rullas in.
- Att LCP-elementet på /priser fortfarande är h1.
- Att `scrollWidth` är lika med `clientWidth` vid 320, 360 och 412 px.

### 5. Verktygssidornas knapp
**Min rekommendation är alternativ A, som i skissen**: lappen med 149 kr, sidans egen gratisknapp som huvudknapp och textlänken kvar.

- **A** ändrar inga länkar eller ankartexter, och sidans sista uppmaning svarar mot det title och description lovar ("Tre träffar gratis, ingen kortuppgift", "Grundnivån är gratis"). Ön ligger näst sist på sidan, så priset bredvid en gratisknapp påverkar inte hur väl sidan möter sökintentionen. Om det förvirrar är en UX-fråga.
- **B** (köpknapp i lappen, gratisvägen som länk) är inte SEO-skadligt i sig, men gör sidans sista huvuduppmaning till ett köp på sidor som rankar på gratis. Textlänkens plats blir också upptagen, vilket hotar de interna länkarna som står där i dag: /cv-exempel, /exempel, /priser och #sa-funkar-det.

Väljer UX och saas-lead ändå B gäller detta:
- Gratisvägen är en riktig `<a>` med exakt dagens text och href.
- Den befintliga sekundära länken står kvar på sidan med samma ankartext.
- Köpknappen är `button` (PriserKopKnapp som på /funktioner) eller en länk till /priser med ankartexten "Köp Premium, 149 kr i månaden". Den får inte vara en ny ankartextvariant.
- Hjältens gratisknapp, title och description rörs inte.

Linkedin-optimering är den sida där B passar bäst, eftersom verktyget kräver Premium och schemat redan säger 149.

### 6. Grinden: undantag och sidor
**Inga undantag ska behövas** med alternativ A och villkoren nedan. Rubriker, länkar, JSON-LD och meta är oförändrade, och ordantalet ökar något per sida. Varje FEL är alltså ett byggfel, inte något att skriva undantag för.

**Baslinjen är fällan.** live-8 togs med kampanjvarianterna i HTML. Jag har stämt av mot filen: / 1457, /priser 2067, rekryteringstester 3663, funktioner 1928 och logiska-tester 4066 ord, samma tal som jag mäter i dag. Efter 1 december faller ordantalet 4 till 10 % på varje sida med en Premium-yta. Grinden fäller hårda sidor vid mer än 2 % och har ingen undantagsnyckel för ord. Fallet är dold kampanjtext som försvinner, ingen skada.

Gör därför så här:
1. **Före och efter lokalt, samma dag och i samma kampanjläge.** Före är nuvarande live-commit, efter är grenen. Då isolerar diffen förslaget.
2. **Sidor.** Kör hela listan `scripts/seo-baslinje/publikt-omgang3-sidor.txt` lokalt. Det ger ingen last på produktionen, och PrisRad, PremiumO och v3.css delas av alla publika sidor. Minsta urval om tiden är knapp:
   - Ändrade: /, /priser, /funktioner, /verktyg/jobbmatchning, /verktyg/personligt-brev, /verktyg/rekryteringstester, /verktyg/cv-analys, /verktyg/skapa-cv, /verktyg/linkedin-optimering.
   - Delad komponent: /cv-mallar, /cv-mallar/word.
   - Kontrollsidor som ska vara oförändrade: /verktyg/jobbcoachen, /verktyg/personlighetstest, /verktyg/bli-upptackt, /verktyg/sokta-tjanster, /for-rekryterare.
   - Artiklar: en per slutkortspaket (test, cv, allt, lista) och en med gratiskortet.
3. **Ny baslinje mot live efter ombygget 1 december.** En sekventiell körning, en gång, som ersätter live-8.
4. **Referenstal** för att visa att fallet mot live-8 bara är kampanjtexten. Ord i main utan kampanjvarianter i dag: / 1331, /priser 1851, jobbmatchning 1364, rekryteringstester 3487, funktioner 1802, logiska-tester 3898. Nya live ska ligga på eller över dem.

## Villkor för bygget
1. **Mellanrum mellan textbitarna** i den nya prisraden och i lappens topp: `{' '}` eller skiljetecken mellan spannen, så att textinnehållet läses "Jobbcoach Premium. Säg upp när du vill. 149 kr i månaden. Ingen bindningstid. Alla fyra delarna ingår: Rekryteringstester, CV, personliga brev och Jobbsöket". Dagens `149 kr<small>i månaden</small>` har samma fel och rättas samtidigt.
2. **h1 på /priser**: textinnehållet ska vara exakt `paketMedPris(SALD_PLAN)`, med mellanrummet efter kommat kvar och ingen `<br>`. Lägg ett test som jämför h1:s textContent med `paketMedPris(SALD_PLAN)`. Title, og-titel och description läses som förut ur priser-data.ts och rörs inte.
3. **nowrap i h1 får inte ge överflöd**: prova 320, 360 och 412 px, och låt raden brytas normalt under den bredd där den inte ryms.
4. **En ordinarie variant i HTML.** Skissens `ob-gammal`, `ob-ny-text` och klassen `ny` är skissens växel och byggs inte. Lappens topp ritas genom `KampanjVarianter` med bara `ord`, så att den försvinner under kampanj och står utan omslag efter.
5. **PrisRad delas.** Den nya formen ska väljas per anrop (ö, lapp, vägg). /cv-mallar och artikelns sidokort finns inte i skissen och ska se ut och läsas som i dag, tills art directorn ritat dem. Ingen text får försvinna där.
6. **Inga nya rubrikelement, inga nya eller borttagna länkar, inga ändrade ankartexter.** Brickorna är `aria-hidden` utan länk, och namnraden står som text. priser-schema.ts, plans.ts (belopp, suffix) och verktygssidornas JSON-LD rörs inte.
7. **Ren HTML efter kampanjen.** Driftsätt eller bygg om efter 00.00 den 1 december. Kontrollera sedan med en hämtning per sidtyp (start, /priser, en verktygssida, en artikel) att `data-kv` förekommer 0 gånger, att "Black Week" och "Cyber Monday" inte finns i HTML, och att startsidans knapp har ankartexten "Köp Premium, 149 kr i månaden".
8. **Grinden** enligt fråga 6: före och efter lokalt i samma läge, Fel 0 utan nya undantag, ny live-baslinje efter 1 december.
9. **En mätning lokalt före push** enligt fråga 4.
10. **Till nästa kampanj** (inte detta bygge): mellanrum mellan varianterna i knappar och länkar, och kampanjraden i ramen i stället för i main.

## Avläsningar i Search Console efter 1 december
- **2 december**: URL-granskning (live-test) av /priser och /verktyg/jobbmatchning. Renderad HTML ska visa ordinarie läge, h1 intakt och ingen kampanjtext. Rapporten Produktutdrag för /priser ska ha ett giltigt objekt och inga nya varningar. FAQ oförändrad.
- **8 december**: /priser på varumärkes- och prisfrågor ("jobbcoach pris", "jobbcoach premium"): klick, visningar, CTR och position. Kontrollera också att sökträffens utdrag inte bär hopklistrad kampanjtext.
- **15 december**: verktygssidorna (jobbmatchning, rekryteringstester, personligt-brev, cv-analys, skapa-cv, linkedin-optimering) på frågor med "gratis": position och CTR, 1 till 14 december mot 9 till 22 november. Black Week-veckan hålls utanför jämförelsen, och julnedgången i jobbsök ska nämnas i avläsningen.
- **29 december och 12 januari**: 28 dagar efter mot 28 dagar före för samma sidor. Core Web Vitals-rapporten för mobil (CLS och LCP) för grupperna /priser, /verktyg och /artiklar, eftersom fältdata rullar på 28 dagar.

## Filer
- Skissen: C:\Users\chris\cvbrev-publikt3\docs\design\skiss-ordinarie-premium-2026-11-23.html
- Grinden: C:\Users\chris\cvbrev-publikt3\scripts\seo-diff-artiklar.ts (ordregeln rad 706 till 719 och 988 till 993)
- Baslinjen: C:\Users\chris\cvbrev-publikt3\docs\qa\seo-diff\publikt-omgang3-efter-live-8.json
- Sidlistan: C:\Users\chris\cvbrev-publikt3\scripts\seo-baslinje\publikt-omgang3-sidor.txt
- Delade komponenter: C:\Users\chris\cvbrev-publikt3\src\components\publikt\v3\Premium.tsx och C:\Users\chris\cvbrev-publikt3\src\components\kampanj\Kampanj.tsx
- /cv-mallar: C:\Users\chris\cvbrev-publikt3\src\app\(public)\cv-mallar\components\CvMallarPageContent.tsx (rad 396)
- Mitt mätskript: C:\Users\chris\AppData\Local\Temp\claude\dceaf5763afec129\2f505274-a60e-456c-8335-21ea685ee053\scratchpad\seo\analys.js
- De sex hämtade sidorna: C:\Users\chris\AppData\Local\Temp\claude\dceaf5763afec129\2f505274-a60e-456c-8335-21ea685ee053\scratchpad\dl\

Inga filer i någon arbetskopia är ändrade.
