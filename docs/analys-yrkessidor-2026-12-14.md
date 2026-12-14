# Analys: varför yrkessidorna inte rankar, och hur vi tar den långa svansen per yrke

Skriven 2026-12-14 av SEO-strategen. Bygger på `docs/plan-serp-karnord-2026-12.md` (kärnorden, samma dag) och `docs/plan-seo-cv-kluster-2026-11-17.md` (piloten med fem yrkespar). Ingen produktkod är ändrad.

**Underlag**

- Search Console, 90 dagar (14 sep till 12 dec) och 28 dagar (15 nov till 12 dec): per sida, per fråga och sida, per dag och sida (180 dagar för veckotrender). Piloten: 25 dagar före (22 okt till 15 nov) mot 25 dagar efter (18 nov till 12 dec).
- Sidbyten per dag för de 20 största yrkesfrågorna (fråga, datum, sida).
- URL Inspection API på 20 adresser (scopet `webmasters.readonly` räckte).
- Live-HTML för fyra sidor 14 dec: /cv-exempel/underskoterska, /cv-exempel/sjukskoterska, /personligt-brev-exempel/underskoterska, /cv-mallar/underskoterska.
- Källkoden på origin/main: `src/app/(public)/cv-exempel/[yrke]`, `personligt-brev-exempel/[yrke]`, `cv-mallar/[yrke]`, `yrkesmall-data.ts`, `yrkesmall-content.ts`, `src/lib/seo/cv-kluster.ts`, `src/app/sitemap.ts`, `content/artiklar`.
- Konkurrenternas yrkessidor: cvkungen.se/cv-exempel/underskoterska, jobseeker.com/sv/cv/exempel/lagerarbetare och jobseeker.com/sv/personligt-brev/exempel/lagerarbetare. WebSearch körs från USA och visar inte det svenska sökresultatet; den användes bara för att hitta sidorna.
- Skripten ligger utanför git (scratchpad): `gsc-yrke-hamta.mjs`, `gsc-yrke-hamta2.mjs`, `gsc-yrke-analys.mjs`, `gsc-yrke-pilot.mjs`, `gsc-yrke-inspect.mjs`, `html-analys.cjs`.

Search Console döljer sällsynta frågor. På yrkessidorna står de dolda frågorna för ungefär halva visningarna och nästan alla klick, se 1.1.

---

## Svaret: därför rankar vi inte på "cv {yrke}" och "personligt brev {yrke}"

Kort sagt: vi syns redan, men på sida 2. Tre av våra sidor slåss om samma fråga, och Google byter mellan dem varannan dag. Innehållet är inte för tunt och inte kopierat mellan yrken. Det som fattas är att en sida per fråga är tydligt bäst, och att den sidan säger det i titel, H1 och bild.

I ordning efter hur mycket varje orsak väger:

1. **Vi står på sida 2, inte på sida 1.** Frågorna som innehåller ett yrke (cv, cv exempel, cv mall eller personligt brev plus yrket) gav 19 800 visningar och **16 klick** på 90 dagar. 77 % av visningarna låg på position 11 eller sämre, och där blir det inga klick: 9 734 visningar på position 21 och sämre gav 1 klick, och 7 199 visningar på position 11 till 20 gav 10 klick. Sidorna växer: visningarna per vecka har tredubblats sedan september (CV-exempel 449 till 1 466, brev 919 till 2 216), men klicken ligger still på 5 till 20 i veckan per sidtyp.

2. **Våra egna sidor tar ut varandra.** 381 frågor visar minst två av våra sidor, och minst en av dem är en yrkessida. De står för 29 503 visningar på 90 dagar. 92 av 105 brevfrågor och 80 av 106 "cv {yrke}"-frågor visar två eller fler av våra sidor. Google har inte bestämt sig: för de 20 största yrkesfrågorna byttes den sida som fick flest visningar **9 till 43 gånger** på 41 till 86 dagar (median cirka 23 byten). Exempel: "hemtjänst personligt brev" (545 visningar) visades med 13 olika sidor, och toppsidan byttes 35 gånger. "kock cv" byttes 43 gånger mellan /cv-exempel/kock, /cv-exempel/koksbitrade och /cv-mallar/koksbitrade.

3. **/cv-mallar/{yrke} och /cv-exempel/{yrke} är samma svar i två delar.** Exempelsidan har själva CV:t. Mallsidan har djupet: arbetsuppgifter, kompetenser, termer och lagar, utbildningsvägar och typiska arbetsgivare. Båda tävlar om "cv {yrke}". I 213 par där båda visas för samma fråga har exempelsidan bättre position i 100 och mallsidan i 113. Det är i praktiken slantsingling. Konkurrenterna har en sida per yrke som har både exemplet och skrivhjälpen.

4. **Närliggande yrken slåss om samma ord.** hemtjanst mot hemtjanstpersonal, kundtjanst mot kundtjanstmedarbetare, aldreboende mot underskoterska, kock mot koksbitrade, saljare mot butikssaljare och barnskotare mot forskollarare. "personligt brev undersköterska" vinns av /personligt-brev-exempel/aldreboende 29 dagar av 42. "förskollärare personligt brev" vinns oftare av barnskötarbrevet (33 dagar) än av förskollärarbrevet (20).

5. **Sidorna säger inte vad de är för något.** H1 på både CV-exemplet och brevexemplet är bara yrket ("Undersköterska"). Konkurrenterna skriver "Undersköterska cv-exempel & skrivhjälp" och "Lagerarbetare: CV-exempel & skrivhjälp". Brevexemplen har kvar de gamla titlarna ur datan: 55 av 88 är längre än 60 tecken, 57 slutar med varumärket och de flesta har versaler mitt i ("Personligt Brev Exempel Undersköterska - Jobbcoach.ai"). 36 av 89 CV-beskrivningar och 43 av 88 brevbeskrivningar är längre än 158 tecken.

6. **Inga bilder som Google kan använda.** CV:t och brevet ritas som HTML, vilket är bra för texten, men det finns ingen bild av exemplet med alt-text. Bilderna i `<main>` har tom alt: 4 av 7 på CV-exemplet, 11 av 12 på brevexemplet och 5 av 6 på mallsidan. Konkurrenterna har en huvudbild av CV:t med alt-text lika med H1.

7. **Svag intern länkning och låg genomsökning på svansen.** URL Inspection visar 1 till 3 hänvisande adresser per yrkessida. Artiklarna länkar till 36 av 89 CV-exempel, 34 av 89 brevexempel och 4 av 69 yrkesmallsidor. Flera sidor genomsöktes senast i september (/cv-exempel/receptionist 14 sep, /cv-exempel/konstruktor 5 sep, /cv-mallar/scrum-master 4 sep). Sajtkartan sätter `lastModified: new Date()` på alla sidor vid varje bygge, så datumet säger inget och Google bortser från det.

8. **Små tekniska hål.** /personligt-brev-exempel/stadare saknas i sajtkartans brevlista och är "okänd för Google". /cv-exempel/ekonom och /personligt-brev-exempel/receptionist är "Upptäckt, inte indexerad för närvarande". Övriga 17 av 20 kontrollerade adresser är indexerade med rätt kanonisk adress.

**Det som INTE är orsaken (prövat):**

- **Tunt eller mallat innehåll.** Varje sida har 2 700 till 2 950 ord i `<main>`. Två CV-exempel i samma kategori (undersköterska och sjuksköterska) delar 14 till 15 % av texten räknat i sjuordsföljder (8-ords-shingles, mest navigering och knapptexter). Mellan sidtyperna för samma yrke är det 7 till 12 %. Alla 69 yrkesmallsidor har egen text i `yrkesmall-content.ts` (cirka 345 rader per yrke); standardtexten i `getDefaultRekryterarTips` används inte av något yrke i dag. Rubrikerna är däremot byggda på samma mönster ("Kvantifiera ...", "Visa konkreta resultat från din omvårdnad"), vilket inte skadar rankingen men gör sidorna lika för läsaren.
- **Indexering i stort.** 17 av 20 kontrollerade sidor är indexerade. 88 av 89 CV-exempel, 86 av 89 brevexempel och 75 yrkesmallsidor har visningar på 90 dagar.
- **CV och brev för samma yrke länkar inte till varandra.** De gör det, åt båda hållen (blocket "Skapa hela ansökan"). Mallsidan länkar också till båda.

---

## 1. Siffrorna

### 1.1 Per sidtyp

| Sidtyp | Sidor med visningar | Klick 90 d | Visningar 90 d | Snittpos 90 d | Klick 28 d | Visningar 28 d | Snittpos 28 d |
|---|---:|---:|---:|---:|---:|---:|---:|
| /personligt-brev-exempel/{yrke} | 87 | 196 | 20 249 | 14,2 | 74 | 9 394 | 11,9 |
| /cv-exempel/{yrke} | 88 | 123 | 12 490 | 15,7 | 49 | 5 903 | 14,0 |
| /cv-mallar/{yrke} | 75 | 66 | 8 879 | 14,9 | 14 | 3 944 | 11,8 |
| /cv-mallar/enkla, foto, word | 3 | 6 | 1 247 | 29,7 | 6 | 1 247 | 29,7 |
| /cv-exempel/kategori/* | 10 | 3 | 802 | 24,0 | 1 | 396 | 19,0 |
| /personligt-brev-exempel/kategori/* | 10 | 4 | 848 | 33,3 | 2 | 405 | 29,0 |

Alla yrkessidor tillsammans: 41 618 visningar och 385 klick på 90 dagar (0,9 %). Av klicken kom bara 14 från frågor som Search Console visar. Resten kom från dolda, sällsynta frågor. Svansen ger alltså redan lite trafik, men huvudfrågorna per yrke ger nästan ingenting.

Klicken är koncentrerade: 13 brevsidor med minst 5 klick står för 104 av 196 brevklick (enhetschef 16, barnskotare 11, boendestod 11, elevassistent 10, aldreboende 9). 8 CV-exempel står för 60 av 123 (vardbitrade 12, fastighetsskotare 10). Bara två yrkesmallsidor har minst 5 klick (fritidspedagog och truckforare).

### 1.2 Sökavsikten per fråga (yrkesfrågor, 90 dagar)

| Mönster | Frågor | Visningar | Klick | Bästa egna position 1 till 3 / 1 till 10 / 1 till 20 | Frågor med 2+ egna sidor |
|---|---:|---:|---:|---|---:|
| personligt brev {yrke} | 105 | 8 256 | 9 | 9 / 70 / 97 | 92 |
| cv {yrke} (utan exempel eller mall) | 106 | 8 195 | 5 | 6 / 47 / 89 | 80 |
| cv exempel {yrke} | 33 | 2 539 | 1 | 7 / 17 / 31 | 29 |
| cv mall {yrke} | 20 | 819 | 1 | 1 / 13 / 19 | 16 |

"Bästa egna position" är den bästa positionen någon av våra sidor haft för frågan under perioden. Den överskattar läget, eftersom sidan byts.

Det största är "cv {yrke}" och "personligt brev {yrke}". "cv mall {yrke}" är litet i vår data: 819 visningar på 90 dagar för alla yrken tillsammans. Det betyder inte att ordet saknar volym, bara att vi syns lite på det. Semrush-volym per yrke finns inte i underlaget (se 6.3).

Yrkesorden med mest visningar (alla mönster): säljare 2 650, psykolog 1 711, undersköterska 1 382, sommarjobb 1 125, barnskötare 959, förskollärare 958, butiksbiträde 936, lagerarbetare 856, chef 824, lärare 799, kundtjänst 628, läkare 577, hemtjänst 557, sjuksköterska 554, projektledare 531.

Rader på position 1 till 3 gav 2 klick på 227 visningar (90 d) och 0 klick på 174 (28 d). Det är för lågt för en riktig toppplats. Troligen gäller de visningarna sökresultat där vi syns i en ruta (AI-översikt, bilder eller liknande) eller enstaka dagar. Det kan bara kontrolleras med en svensk sökning i webbläsaren, som ägaren behöver göra för fem frågor.

### 1.3 De 20 yrkena med mest visningar

Visningar/klick/snittposition per sida, 90 dagar. Snittpositionen för 28 dagar i ordningen CV-exempel / brev / CV-mall.

| Yrke | Visn 90 d | Klick | CV-exempel | Brev | CV-mall | Pos 28 d | Största fråga (visn, bästa egna pos) |
|---|---:|---:|---|---|---|---|---|
| barnskotare | 2 040 | 12 | 605/0/14 | 1 252/11/11 | 183/1/14 | 13 / 10 / 11 | personligt brev barnskötare (218, 4,2) |
| saljare | 1 901 | 2 | 698/1/15 | 639/1/12 | 564/0/21 | 18 / 13 / 17 | säljare cv (406, 17,5) |
| butikssaljare | 1 635 | 4 | 445/1/23 | 712/0/19 | 478/3/26 | 22 / 17 / 14 | cv exempel säljare (163, 21,0) |
| student | 1 602 | 1 | 195/0/32 | 1 231/1/32 | 176/0/18 | 35 / 30 / 19 | personligt brev exempel (232, 30,1) |
| underskoterska | 1 373 | 3 | 599/1/12 | 520/1/21 | 254/1/18 | 9 / 13 / 19 | undersköterska cv (187, 13,3) |
| larare | 1 320 | 12 | 701/6/25 | 413/3/24 | 206/3/19 | 16 / 13 / 10 | lärare cv (137, 12,8) |
| butiksbitrade | 1 139 | 0 | 201/0/11 | 594/0/26 | 344/0/12 | 10 / 17 / 12 | butiksbiträde cv (152, 8,9) |
| aldreboende | 1 095 | 12 | 93/3/8 | 1 002/9/10 | saknas | 8 / 9 / saknas | personligt brev undersköterska (75, 11,4) |
| lakare | 1 058 | 4 | 135/0/16 | 381/2/10 | 542/2/10 | 17 / 8 / 8 | cv läkare (125, 10,8) |
| vardbitrade | 1 048 | 13 | 502/12/8 | 479/1/18 | 67/0/13 | 6 / 16 / 11 | hemtjänst personligt brev (59, 58,1) |
| forskollarare | 995 | 3 | 249/0/18 | 527/3/13 | 219/0/18 | 16 / 12 / 12 | personligt brev förskollärare (183, 9,1) |
| servitris-restaurangbitrade | 993 | 9 | 462/5/8 | 407/2/13 | 124/2/16 | 8 / 12 / 14 | servitris cv (169, 9,5) |
| koksbitrade | 903 | 10 | 266/3/16 | 403/5/13 | 234/2/13 | 22 / 10 / 13 | kock cv (196, 19,0) |
| personlig-assistent | 824 | 6 | 106/0/23 | 478/3/10 | 240/3/10 | 23 / 8 / 7 | personligt brev personlig assistent (174, 6,8) |
| ingenjor | 819 | 5 | 477/4/26 | 110/0/10 | 232/1/28 | 22 / 10 / 20 | cv ingenjör (297, 20,6) |
| chef | 810 | 3 | 205/1/16 | 436/1/18 | 169/1/12 | 16 / 13 / 12 | cv chef (187, 12,8) |
| lagerarbetare | 801 | 3 | 198/0/14 | 480/3/12 | 123/0/15 | 12 / 12 / 12 | lagerarbetare personligt brev (165, 6,9) |
| elevassistent | 780 | 20 | 185/8/6 | 496/10/7 | 99/2/7 | 6 / 7 / 7 | personligt brev elevassistent (89, 2,3) |
| sjukskoterska | 729 | 2 | 260/0/20 | 265/0/20 | 204/2/12 | 17 / 13 / 9 | sjuksköterska cv (137, 15,1) |
| barista | 652 | 2 | 311/0/29 | 154/2/8 | 187/0/12 | 23 / 6 / 13 | barista cv (146, 20,5) |

Mönstret: där en sida ligger på position 6 till 8 (elevassistent, vardbitrade, servitris) kommer klicken. Där tre sidor ligger på 12 till 20 kommer de inte.

### 1.4 Kannibaliseringen i detalj

Kombinationer av våra sidor som visas för samma fråga (90 d, topp 6):

| Sidor som delar på frågan | Frågor | Visningar |
|---|---:|---:|
| brev + CV-exempel + CV-mall | 51 | 5 220 |
| brev + brevkategori + CV-exempel + CV-mall | 9 | 2 145 |
| artikel + brev + CV-exempel + CV-mall | 12 | 1 993 |
| artikel + brev + brevhubb | 19 | 1 859 |
| artikel + brev | 42 | 1 485 |
| brev + CV-exempel + CV-kategori + CV-mall | 16 | 1 431 |

Sidbyten för de största frågorna (vilken av våra sidor som fick flest visningar per dag, 14 sep till 12 dec):

| Fråga | Dagar med data | Dagar med 2+ egna sidor | Byten | Sidor som vann dagar |
|---|---:|---:|---:|---|
| kock cv | 80 | 68 | 43 | cv-exempel/kock 30, cv-exempel/koksbitrade 24, cv-mallar/koksbitrade 17 |
| förskollärare personligt brev | 79 | 67 | 37 | brev/barnskotare 33, brev/forskollarare 20, cv-exempel/barnskotare 14, cv-exempel/forskollarare 11 |
| hemtjänst personligt brev | 80 | 71 | 35 | cv-exempel/hemtjanst 28, brev/hemtjanstpersonal 21, cv-exempel/hemtjanstpersonal 16 |
| undersköterska cv | 71 | 65 | 32 | cv-exempel/kategori/vard 24, cv-exempel/underskoterska 18, artiklar/cv-exempel-yrken 17 |
| butiksbiträde cv | 76 | 67 | 31 | artiklar/personligt-brev-butik 24, cv-mallar/butiksbitrade 23, cv-exempel/butikssaljare 17 |
| cv exempel säljare | 76 | 63 | 30 | cv-exempel/saljare 41, cv-exempel/butikssaljare 31 |
| cv ingenjör | 86 | 60 | 28 | cv-exempel/ingenjor 67, cv-mallar/ingenjor 19 |
| säljare cv | 70 | 59 | 12 | cv-mallar/saljare 37, cv-exempel/saljare 28 |
| barista cv | 67 | 42 | 10 | cv-exempel/barista 60, cv-mallar/barista 6 |
| lärare cv | 71 | 35 | 9 | cv-exempel/larare 50, brev/larare 16 |

Lägg märke till tre saker. Brevsidor visas för CV-frågor och tvärtom. Kategorisidan /cv-exempel/kategori/vard och artikeln cv-exempel-yrken vinner fler dagar på "undersköterska cv" än yrkessidan. Och artikeln personligt-brev-butik vinner "butiksbiträde cv", en CV-fråga.

### 1.5 Indexering (URL Inspection, 20 adresser)

| Adress | Status | Senast genomsökt | Hänvisande adresser |
|---|---|---|---:|
| /cv-exempel/underskoterska | Indexerad | 11 dec | 1 |
| /cv-exempel/vardbitrade | Indexerad | 14 dec | 3 |
| /cv-exempel/saljare | Indexerad | 23 nov | 2 |
| /cv-exempel/ekonom | **Upptäckt, inte indexerad** | aldrig | 0 |
| /cv-exempel/receptionist | Indexerad | **14 sep** | 3 |
| /cv-exempel/konstruktor | Indexerad | **5 sep** | 2 |
| /cv-exempel/produktchef | Indexerad | 16 nov | 2 |
| /personligt-brev-exempel/barnskotare | Indexerad | 12 dec | 3 |
| /personligt-brev-exempel/underskoterska | Indexerad | 6 dec | 1 |
| /personligt-brev-exempel/receptionist | **Upptäckt, inte indexerad** | aldrig | 1 |
| /personligt-brev-exempel/stadare | **Okänd för Google** (saknas i sajtkartan) | aldrig | 0 |
| /personligt-brev-exempel/account-manager | Indexerad | **9 sep** | 1 |
| /personligt-brev-exempel/scrum-master | Indexerad | 24 nov | 2 |
| /cv-mallar/underskoterska | Indexerad, produktutdrag | 24 nov | 1 |
| /cv-mallar/scrum-master | Indexerad, produktutdrag | **4 sep** | 2 |
| /cv-mallar/hemtjanstpersonal | Indexerad, produktutdrag | 23 nov | 1 |
| /cv-mallar/saljare (piloten, 308 sedan 17 nov) | **Fortfarande indexerad som egen sida** | **16 nov** | 1 |
| /cv-mallar/lakare | Indexerad, produktutdrag | 22 nov | 1 |
| /cv-exempel/kategori/vard | Indexerad | 10 dec | 1 |
| /personligt-brev-exempel/kategori/vard | Indexerad | 23 nov | 1 |

Inget kanoniskt fel: Googles kanoniska adress är vår egen på alla indexerade sidor. Mallsidorna får produktutdrag (Product-schemat), exempelsidorna bara brödsmulor.

### 1.6 Innehållet

Mätt på live-HTML 14 dec (`html-analys.cjs`):

| | CV-exempel undersköterska | Brevexempel undersköterska | CV-mall undersköterska |
|---|---|---|---|
| Title | CV-exempel undersköterska: färdigt CV att utgå från (51) | Personligt Brev Exempel Undersköterska - Jobbcoach.ai (53) | CV-mall för undersköterska: välj mall och fyll i, 2 gratis (58) |
| Description | 180 tecken | 203 tecken | 129 tecken |
| H1 | **Undersköterska** | **Undersköterska** | CV-mall för Undersköterska |
| Ord i `<main>` | 2 713 | 2 674 | 2 947 |
| H2 / H3 | 10 / 17 | 10 / 19 | 17 / 43 |
| Bilder, varav tom alt | 7, 4 | 12, 11 | 6, 5 |
| Schema | Article, FAQPage, HowTo, BreadcrumbList | Article, FAQPage, HowTo, BreadcrumbList | Product, BreadcrumbList, FAQPage |
| Länk till samma yrkes andra sidor | brev och mall | CV-exempel och mall (i verktygslistan) | CV-exempel och brev |

Textöverlapp i sjuordsföljder: CV undersköterska mot CV sjuksköterska 14 till 15 %, CV mot brev för samma yrke 10 till 12 %, CV-exempel mot CV-mall för samma yrke 7 till 8 %.

Övrigt i koden:

- CV-exemplets titel genereras (`exempelTitel` i `cv-kluster.ts`); `metaTitle` i datan används inte. Brevexemplet läser fortfarande `data.metaTitle` och `data.metaDescription` rakt ur `exempel-data.ts`.
- Brödsmulan går via /exempel, som enligt kärnordsplanen (J) ska få noindex.
- HowTo-schemat ger inga utökade resultat sedan 2023. Det skadar inte, men det tillför inget.
- "Byt mall" (MallValjare) laddas först vid klick. Mallarna syns alltså inte på exempelsidan förrän man trycker.
- Hjältebilden (CvUtdrag) är `aria-hidden` HTML, inte en bild.

---

## 2. Piloten: vad den visar (avläsning 14 dec)

**Kort: piloten har inte börjat i Googles ögon, och vi kan inte dra någon slutsats än.**

- /cv-mallar/saljare genomsöktes senast 16 nov, dagen före 308:an, och är fortfarande "Angiven och indexerad" som egen sida. Pilotens fem /cv-mallar-sidor fick 426 visningar efter 17 nov. Visningarna per vecka sjunker långsamt (233, 155, 101, 102), så Google har bara delvis sett omdirigeringarna.
- Före mot efter (25 dagar var, CV-exempel och CV-mall sammanlagt): piloten 1 181 till 1 322 visningar (+12 %), kontrollgruppen 471 till 698 (+48 %). Klick 1 till 0 i båda grupperna.
- Viktad bästa position på yrkets frågor:

| Pilot | Före | Efter | Kontroll | Före | Efter |
|---|---:|---:|---|---:|---:|
| saljare | 11,6 | 14,2 | underskoterska | 12,9 | 10,4 |
| butikssaljare | 18,5 | 18,8 | forskollarare | 22,8 | 12,1 |
| barnskotare | 16,7 | 11,8 | sjukskoterska | 31,4 | 9,7 |
| ingenjor | 38,3 | 25,1 | lagerarbetare | 22,8 | 13,5 |
| larare | 35,8 | 18,0 | it-konsult | 14,2 | 18,6 |

Båda grupperna förbättrades lika mycket, vilket stämmer med att alla yrkessidor steg efter omgången 16 nov. Skillnaden mellan grupperna går inte att skilja från brus.

**Åtgärd nu (ägaren, i Search Console):** begär indexering av de fem gamla adresserna /cv-mallar/saljare, /butikssaljare, /barnskotare, /ingenjor och /larare, så att Google hämtar 308:orna. Avläsningen 12 jan ligger kvar. Om URL Inspection då inte visar /cv-exempel/{slug} som Googles kanoniska adress för minst fyra av fem flyttas avläsningen till 26 jan.

Piloten avgör **när** vi slår ihop de övriga 64 paren, inte **om**. Riktningen följer av datan i avsnitt 1: Google kan inte välja mellan sidorna (100 mot 113 par), och konkurrenterna vinner med en sida per yrke.

---

## 3. Konkurrenternas yrkessidor

| | cvkungen /cv-exempel/underskoterska | jobseeker /sv/cv/exempel/lagerarbetare | jobseeker /sv/personligt-brev/exempel/lagerarbetare | Vi /cv-exempel/underskoterska |
|---|---|---|---|---|
| Title | Undersköterska cv-exempel & skrivtips 2026 (Gratis guide) | CV för lagerarbetare: skrivguide, exempel och tips | Lagerarbetare Personligt brev Exempel | CV-exempel undersköterska: färdigt CV att utgå från |
| H1 | Undersköterska cv-exempel & skrivhjälp | Lagerarbetare: CV-exempel & skrivhjälp | Lagerarbetare Personligt brev Exempel | Undersköterska |
| Ord | cirka 1 000 till 1 400 | cirka 2 000 till 2 500 | cirka 1 800 till 2 000 | cirka 2 700 |
| Bild av exemplet | Ja, alt = H1 | Ja, alt = H1 | Bara mallbilder | Nej |
| Författare och datum | Ja, plus betyg | Ja | Ja | Nej (bara i schemat) |
| Mallar på sidan | 38 mallar i galleri, "Ändra detta cv" | 5 mallar med "Använd mall" | 5 mallar | Dolda bakom "Byt mall" |
| Exemplet som text | Ja | Ja | Ja, mitt på sidan | Ja |
| Länk till brev för samma yrke | Nej | Nej | Ja, till CV-exemplet | Ja, båda hållen |
| FAQ | Nej | Ja, 4 | Nej | Ja |
| En sida per yrke och dokument | Ja | Ja | Ja | **Nej, två CV-sidor per yrke** |

Slutsatsen: konkurrenterna vinner inte på mer text. De vinner på en tydlig sida per yrke och dokument, en H1 som är frågan, en bild av exemplet och mallarna direkt på sidan. Vi har mer innehåll än dem. Det är utspritt på två sidor och syns inte i rubrikerna.

---

## 4. Rekommenderad informationsarkitektur per yrke

### 4.1 Vem äger vilken fråga

| Fråga | Ägare | Övriga sidor gör så här |
|---|---|---|
| cv {yrke}, {yrke} cv | /cv-exempel/{yrke} | /cv-mallar/{yrke} slås ihop hit med 301 (4.2) |
| cv exempel {yrke}, exempel cv {yrke}, bra cv {yrke} | /cv-exempel/{yrke} | Kategorisidan länkar hit med ankartexten "CV för {yrke}" |
| cv mall {yrke}, mall cv {yrke} | /cv-exempel/{yrke}, avsnittet "CV-mall för {yrke}" med mallarna synliga | /cv-mallar (huvudordet "cv mall") länkar till yrkessidorna i en kompakt lista |
| personligt brev {yrke}, personligt brev exempel {yrke}, {yrke} personligt brev | /personligt-brev-exempel/{yrke} | CV-sidan länkar med "personligt brev för {yrke}", aldrig med brevord i sin egen titel |
| personligt brev mall {yrke} | /personligt-brev-exempel/{yrke}, avsnittet med brevmallarna | /personligt-brev-mallar (ny sida enligt kärnordsplanen D) äger "personligt brev mall" |
| cv {bransch}, personligt brev {bransch} ("cv vård", "personligt brev restaurang") | /cv-exempel/kategori/{kategori} och /personligt-brev-exempel/kategori/{kategori} | Yrkessidorna länkar upp i brödsmulan |
| intervjufrågor {yrke}, lön {yrke} | Artiklarna och Jobbkartan | Yrkessidan länkar ut, svarar inte |

### 4.2 /cv-mallar/{yrke} slås ihop med /cv-exempel/{yrke} med 301

**Rekommendation: slå ihop, inte differentiera.** Skälen:

1. Google behandlar sidorna som utbytbara: 213 delade fråga-och-yrke-par, exempelsidan bättre i 100, mallsidan i 113.
2. Det finns ingen "cv mall {yrke}"-efterfrågan som motiverar en egen sida: 20 frågor och 819 visningar på 90 dagar för alla yrken.
3. Det finns inga yrkesmallar. Alla 40 mallar passar alla yrken (produktfacit i plan-seo-cv-kluster). En sida som heter "CV-mall för undersköterska" lovar något vi inte har, och skillnaden mot exempelsidan blir konstlad.
4. Konkurrenterna har en sida.
5. /cv-exempel har mer att bygga på: 12 490 visningar mot 8 879, 64 länkar från artiklar mot 10, och adressmönstret som konkurrenterna använder.

**Hur:**

- Mallsidans unika delar flyttas in i exempelsidan, omskrivna och utan dubbletter: arbetsuppgifter, kompetenser (tekniska och personliga), termer, system och lagar, utbildningsvägar, typiska arbetsgivare, rekryterarens tips och checklistan. Mönstret finns redan i pilotens mallblock (`pilot.ts`), men det tar bara tips, "det här ska synas" och ATS-stycket.
- 301 (308 i next.config) från /cv-mallar/{yrke} till /cv-exempel/{yrke}, ett hopp, samma sätt som piloten.
- Product-schemat följer inte med. Det finns ingen produkt per yrke. Produktutdraget i sökresultatet försvinner för de 69 sidorna; det har inte gett klick (72 klick på 90 dagar för alla mallsidor tillsammans).
- Ordning: de 64 paren tas i tre omgångar efter avläsningen av piloten. Först de 20 där exempelsidan redan rankar bättre, sedan resten. Sist de där mallsidan är klart bättre (lakare 10 mot 16, sjukskoterska 12 mot 20, butiksbitrade, account-manager, truckforare, fritidspedagog). För dem ska innehållet vara inflyttat och kontrollerat innan 301:an går live.
- Om piloten visar en tydlig förlust 12 jan (pilotens summerade visningar och position sämre än kontrollens med mer än 20 %, efter att Google bekräftat 308:orna) stoppar vi och skriver om planen. Annars kör vi.

### 4.3 Närliggande yrken

| Par | Problem | Förslag |
|---|---|---|
| hemtjanst och hemtjanstpersonal | Samma yrke, sex sidor för "hemtjänst personligt brev", 35 byten | Slå ihop till /hemtjanst (kortare slug, ordet folk söker). 301 för alla tre sidtyperna |
| kundtjanst och kundtjanstmedarbetare | Samma yrke | Slå ihop till kundtjanst |
| aldreboende och underskoterska | Äldreboende är en arbetsplats, inte ett yrke. Brevet vinner "personligt brev undersköterska" 29 dagar av 42 | Behåll aldreboende (9 klick, skyddad enligt 30 %-regeln). Ändra dess titel till "äldreboende" och "äldrevård" och ge underskoterska tydlig titel och H1. Läs av efter 28 dagar |
| kock och koksbitrade | Olika jobb, 43 byten på "kock cv" | Behåll båda. Kockens sida tar "kock", köksbiträdets tar "köksbiträde" i title och H1, och de länkar till varandra med yrket i ankartexten |
| saljare och butikssaljare | "cv säljare" byter mellan dem | Behåll båda. butikssaljare ska tala om butik i titel och H1 och länka till säljare för den breda frågan |
| barnskotare och forskollarare | Barnskötarbrevet vinner "förskollärare personligt brev" | Behåll båda. Skärp förskollärarbrevets titel och H1 och lägg en länk från barnskötarbrevet med ankartexten "personligt brev för förskollärare" |
| ingenjor och civilingenjor | "civilingenjör cv" delas mellan tre sidor | Behåll båda, skärp titlarna |

Sammanslagningar enligt samma regel som i kärnordsplanen: 301 plus inflyttat innehåll, aldrig kanonisk tagg.

### 4.4 Kategorisidorna och artiklarna

- Kategorisidorna ska äga branschorden och inte vinna enskilda yrken. De ska ha en titel per bransch ("CV-exempel för vård och omsorg: 14 yrken"), en kort text per yrke och en länk med ankartexten "CV för {yrke}", inte långa utdrag ur yrkessidorna.
- artiklar/cv-exempel-yrken slås ihop med /cv-exempel enligt kärnordsplanen B2. Det tar bort en konkurrent på "undersköterska cv".
- artiklar/personligt-brev-butik vinner "butiksbiträde cv". Den ska få en mening med länk "CV för butiksbiträde" till /cv-exempel/butiksbitrade.

---

## 5. Vad en yrkessida måste ha för att ranka och konvertera

Kraven gäller /cv-exempel/{yrke} och /personligt-brev-exempel/{yrke}. Det mesta finns redan. Det som saknas är ordningen och signalerna.

### 5.1 Titel, H1 och beskrivning

| | CV-sidan | Brevsidan |
|---|---|---|
| Title | `CV för {yrke}: exempel och mall att fylla i` (pilotens formel, redan live på fem sidor, under 60 tecken) | `Personligt brev {yrke}: exempel och tips` (under 60, med en kortare reservformel som för CV) |
| H1 | `CV för {yrke}: exempel och mall` | `Personligt brev för {yrke}: exempel` |
| Description | 110 till 158 tecken, yrket i första halvan, en konkret detalj ur exemplet (system, certifikat) | Samma regel |

Titlarna genereras i kod som för CV (`cv-kluster.ts`), inte ur datan. 30 %-regeln gäller: de 13 brevsidor och 8 CV-sidor som har minst 5 klick på 90 dagar byter titel i en senare omgång, 14 dagar efter de övriga, och backas om klicken faller mer än 30 % på 14 dagar.

### 5.2 Ordningen på sidan

1. **Över vecket på Pixel 7:** brödsmula, H1, en mening om vem exemplet är för, knappen "Använd exemplet" och början av exemplet.
2. **Exemplet som text,** som i dag, och en **riktig bild** av exemplet ritad av samma motor som PDF:en (webp med fasta mått), med alt-text `CV-exempel {yrke}` respektive `Personligt brev exempel {yrke}`. Bilden ska också in i bildsajtkartan (kärnordsplanen I).
3. **Rekryterarens kommentarer** vid exemplet, som i dag.
4. **"CV-mall för {yrke}": mallarna synliga på sidan,** inte bakom "Byt mall". Tre till sex miniatyrer, Linne och Björk först, ärliga etiketter (Gratis eller Premium, PDF eller Word), och "Använd mallen" som öppnar byggaren med mallen, yrket och exemplets rubriker förvalda. Det är sidans konverteringspunkt.
5. **Det unika om yrket** (från mallsidan, 4.2): vad rekryteraren letar efter, kompetenser att skriva, termer och system, utbildningsvägar, typiska arbetsgivare. Varje block med en H2 som innehåller yrket.
6. **Skrivtipsen** med före och efter, som i dag.
7. **Var jobben finns** (YrkesKarta, Jobbkartan). Det är data som konkurrenterna inte har.
8. **FAQ** med 4 till 8 frågor om just yrket. Inga allmänna mallfrågor.
9. **Hela ansökan:** brevet för samma yrke (finns), plus intervjufrågor för yrket om artikeln finns.
10. **Fler yrken i samma kategori:** sex i stället för tre, med ankartexten "CV för {yrke}".

### 5.3 Förtroende och schema

- Synlig rad med "Granskad av" och "Senast uppdaterad {datum}". Datumet ska vara riktigt och följa `dateModified`. Konkurrenterna har både namn och datum.
- Schema: Article (med image), FAQPage och BreadcrumbList. HowTo kan tas bort. Inget Product.
- Brödsmula: Hem, CV-exempel, {kategori}, {yrke}. Inte via /exempel.

### 5.4 Länkar och genomsökning

- Sajtkartan: `lastModified` ska vara sidans riktiga ändringsdatum, inte `new Date()`. Lägg till stadare i brevlistan. Lägg till bilderna.
- Artiklarna: i dag får 36 av 89 CV-exempel och 34 av 89 brevexempel en länk från någon artikel. Mål: varje yrke med minst 200 visningar på 90 dagar får minst två länkar från artiklar med yrket i ankartexten (intervjufrågeartiklar, branschartiklar, lönesidor).
- Jobbkartans yrkessidor länkar till CV- och brevexemplet för samma yrke.
- Begär indexering för /cv-exempel/ekonom, /personligt-brev-exempel/receptionist och /personligt-brev-exempel/stadare efter att sajtkartan rättats.

---

## 6. Gallerierna

Kärnordsplanen avsnitt 5 gäller. Det här är tilläggen som behövs för att gallerierna ska bära den långa svansen:

1. **Yrkena grupperade i kategorier med antal,** som H2, med länk till kategorisidan.
2. **Varje yrkeskort har en riktig miniatyr av exemplet** med alt-text `CV-exempel {yrke}` och ankartexten `CV för {yrke}` (brev: `Personligt brev {yrke}`). I dag har alla 92 och 93 bilder tom alt.
3. **Sök eller filtrera på yrke** högst upp. Filtret får vara klientkod, men alla yrkeslänkar ska finnas i den serverrenderade HTML:en.
4. **Synonymer på kortet,** till exempel "Undersköterska, även vårdbiträde och äldreboende", så att den som söker på ett närliggande yrke hittar rätt och Google ser sambandet.
5. **De mest sökta yrkena först** (avsnitt 1.3), inte i bokstavsordning.
6. Varje kort har två vägar: "Se exemplet" (till yrkessidan) och "Använd mallen" (till byggaren med yrket). Den andra är konverteringen för den som redan vet vad den vill ha.

---

## 7. Ordning och mätning

| När | Steg | Varför |
|---|---|---|
| Vecka 51 (nu) | Ägaren begär indexering av pilotens fem gamla adresser. Sajtkartan: stadare, riktiga datum. Alt-text på yrkessidornas och galleriernas bilder | Litet, säkert, och piloten måste komma igång |
| Vecka 52 till 1 | Design av den nya yrkessidan (5.2) och galleriernas yrkesdel (6), en mall för CV och en för brev. Granskas i riktig webbläsare | Behövs oavsett hur piloten slutar |
| Vecka 1 | Brevsidornas titel, H1 och beskrivning i kod för de 75 sidorna med under 5 klick. CV-sidornas H1 för alla utom piloten | Sidorna har nästan inget att förlora |
| 12 jan (eller 26 jan) | Avläsning av piloten. Beslut om de 64 paren | Enligt plan-seo-cv-kluster |
| Vecka 3 till 5 | Nya yrkessidan live på alla 89 CV-exempel med inflyttat innehåll. 301 för mallsidorna i tre omgångar (4.2). Hemtjänst- och kundtjänstparen | Efter beslutet |
| Vecka 3 | De 21 sidorna med minst 5 klick får nya titlar | 14 dagar efter de övriga, så att vi ser effekten först |
| Vecka 5 till 6 | Brevsidorna får samma form | Brevmallgalleriet (kärnordsplanen D) måste finnas först |

**Mätning, vid 14 och 28 dagar efter varje steg:**

- Per yrke: antal av våra sidor med visningar per huvudfråga. Mål: en sida per fråga.
- Sidbyten för de 20 frågorna i 1.4 (skriptet `gsc-yrke-pilot.mjs`). Mål: färre än 5 byten på 28 dagar.
- Andel visningar för yrkesfrågor på position 1 till 10. I dag cirka 25 %. Mål 50 % till 23 februari.
- Klick från yrkesfrågor. I dag 16 på 90 dagar. Mål 200 i månaden till slutet av februari.
- Konvertering: andel besök på yrkessidorna som trycker "Använd mallen" eller "Använd exemplet" (`data-cta-klick` finns), och registreringar med `borja`-parametern från yrkessidorna, i PostHog.
- 30 %-regeln på de 21 sidorna med klick.

### 7.1 Det som fattas i underlaget

- **Sökvolym per yrke.** Search Console visar bara våra visningar. Ägaren tar fram Semrush-volym för de 89 yrkena gånger fyra mönster (cv {yrke}, cv exempel {yrke}, cv mall {yrke}, personligt brev {yrke}), så att vi kan prioritera vilka yrken som får den nya sidan först och om det finns yrken med volym som vi saknar.
- **Det svenska sökresultatet.** Ägaren söker "cv undersköterska", "personligt brev undersköterska", "cv mall sjuksköterska", "cv exempel lagerarbetare" och "butiksbiträde cv" i ett privat fönster och noterar om det finns AI-översikt, bildkarusell eller video, och vilka tre sidor som ligger först. Det förklarar varför position 1 till 3 inte ger klick.
