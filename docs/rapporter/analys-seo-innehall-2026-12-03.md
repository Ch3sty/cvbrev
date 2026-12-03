# Ranking, trafik och vad innehållet ska göra härnäst (3 december 2026)

Kort version. Full rapport med diagram: `analys-seo-innehall-2026-12-03.html`. PDF återstår: datorn hade 2,5 GB ledigt minne när rapporten skrevs, under gränsen på 3 GB. Innehållsplanen ligger i `docs/plan-innehall-2026-12-03.md`. Insamlingen körs om med `scripts/analys-seo-innehall.ts`.

Källor: Search Console via API (sc-domain:jobbcoach.ai, slutlig data till och med 1 december, inte admintabellen), URL-inspektion, PostHog 148688 (svenska sessioner, ägaren och testkontona undantagna med `hogqlUteslutning`), Supabase (`profiles` sedan 22 sep, några hundra rader, och räkningar med head:true), Stripe (debiteringar sedan 22 sep). Fönster: s28 = 4 nov till 1 dec, f28 = 7 okt till 3 nov. Förra rapporten slutade 21 sep.

## Läs det här först

Googles kärnuppdatering i november gick 10 till 24 november, och hos oss slog den till 14 november. Allt som jämför före och efter mitten av november blandar ihop våra egna ändringar med uppdateringen. Google råder att vänta en vecka efter att uppdateringen är klar innan man drar slutsatser; vår data slutar 1 december, så läget efter uppdateringen läses av 15 december.

| Live | Vad | Kan läsas |
|---|---|---|
| 9 nov | Fyra testartiklar och tre till (I-prov, talserier, ordförståelse) | nu, 3 till 4 veckor |
| 14 nov | Nio sidor: tips, stanine, myndigheter, Cubiks, sommarjobb, videointervju, två intervjuartiklar, uppsägningsbrev; nya titlar på Alva, numeriskt, verbalt | delvis, kärnuppdateringen stör |
| 16 till 17 nov | CV-klustret: byggaren, sammanslagna mallartiklar, stilsidor | 8 dec, 14 dec, 12 jan (beslutat) |
| 21 till 22 nov | Publika proven, Sökta tjänster, tre artiklar (aktivitetsrapport, CV och brev i samma mall, spatial omskriven) | nej, för unga och två är inte indexerade |
| 23 till 30 nov | Black Week och Cyber Monday | redovisas för sig |

## Fem slutsatser

1. **Klicken har nästan tredubblats sedan förra rapporten.** 54,9 klick om dagen senaste 28 dagarna mot 21,1 i september. 1 536 klick mot 918 de 28 dagarna före (+67 %), visningarna +77 %, positionen oförändrad (15,4 mot 15,0).
2. **Testklustret är motorn i allt.** 865 klick av 1 540 (56 %, var 26 % i september) och 74 av 105 nya konton med känd landning på 28 dagar, och 9 av 13 nya köp sedan 22 sep. Matrigma-sidan ensam: 181 klick, 22 konton, 2 köp på 28 dagar.
3. **Kärnuppdateringen 14 november tog elva äldre artiklar och gav till testsidorna.** De elva gick från 114 till 9 klick på 14 dagar; testsidorna ökade samtidigt. Styrkor och svagheter föll från plats 1 till 2 till plats 10 till 20, spatial förmåga försvann helt ur resultaten. Det som vann har egna uppgifter och källor, det som förlorade är allmänna råd.
4. **Gapet i konvertering står kvar och har blivit tydligare.** 3,65 konton per 100 sessioner från testsidor mot 0,38 från övriga artiklar (förra rapporten 3,8 mot 0,4). Intervjuklustret: 1 044 sessioner, ett konto. Intervjuprovet startades två gånger på 28 dagar, logikprovet 523 gånger.
5. **Black Week gav inga köp från sök, och kontona föll samma vecka.** 0 köp till 99 kr 23 till 29 nov, 2 köp till 49 kr 30 nov (båda från testartiklar). Veckan 23 nov fick 17 nya konton mot 46 veckan före, på nästan samma antal klick (423 mot 450). Orsaken är inte belagd.

## Utveckling

| Fönster | Klick | Visningar | CTR | Position |
|---|---:|---:|---:|---:|
| 8 till 21 sep (förra rapporten) | 296 | 16 899 | 1,75 % | 15,7 |
| 7 okt till 3 nov (f28) | 918 | 72 726 | 1,26 % | 15,0 |
| 4 nov till 1 dec (s28) | 1 536 | 129 080 | 1,19 % | 15,4 |

Klick per vecka sedan 14 sep: 168, 193, 214, 253, 222, 218, 217, 242, 344, 450, 423.

| Kluster | Klick s28 | f28 | Visn s28 | CTR | Pos s28 | Pos f28 |
|---|---:|---:|---:|---:|---:|---:|
| Tester | 865 | 328 | 32 848 | 2,63 % | 10,6 | 11,4 |
| Intervju | 218 | 193 | 17 113 | 1,27 % | 13,6 | 11,0 |
| CV, mallar, CV-exempel | 177 | 111 | 34 849 | 0,51 % | 23,8 | 26,1 |
| Personligt brev | 153 | 145 | 28 890 | 0,53 % | 17,3 | 19,6 |
| Övrigt | 86 | 96 | 13 547 | 0,63 % | 23,4 | 21,7 |
| Räkna ut | 12 | 25 | 8 917 | 0,13 % | 11,0 | 11,5 |
| Rekryterare | 11 | 8 | 4 975 | 0,22 % | 32,5 | 35,1 |
| Startsidan | 13 | 12 | 598 | 2,17 % | 29,0 | 31,9 |
| Jobbkartan | 2 | 0 | 59 | | 4,3 | |

Sidnivå utan hopplänkar (sida#rubrik). Klustersumman (1 540) skiljer sig från egendomens total (1 536) eftersom Search Console räknar sidor och egendom olika.

## Vad som är bra

- Matrigma-test (181 klick, pos 8,2), Alva (139, 7,2), logiktest-exempel (67, CTR 5,7 %), stanine (pos 2,4), tester-hos-myndigheter (CTR 5,5 %, ett köp). Nya testsidor indexeras inom dagar.
- Intervjufrågor för undersköterska (34 klick, pos 5,9) visar att yrkesspecifika intervjusidor rankar.
- Bing ger fortfarande konton: 5,4 per 100 sessioner på testsidor sedan 22 sep (12 av 223), högre än Google (3,6).
- Första kontona från AI-sök: 5 av 256 konton har Gemini eller Perplexity som hänvisare, fyra av dem landade på testsidor.

## Vad som är dåligt

- Kärnuppdateringen: styrkor-svagheter-intervju 109 till 55 klick, matrislogik-test-guide 29 till 14, personligt-brev-avslutning-exempel 15 till 3, soka-jobb-via-mail 11 till 3. 15 av 87 sidor med minst 150 visningar tappade mer än 70 %, 39 växte.
- Räkna ut: timlön till månadslön har 6 431 visningar på plats 8,7 och 10 klick (0,16 %).
- Kompetensklustret: 109 frågor, 4 964 visningar, 18 klick, plats 26,8, nio sidor som delar på orden.
- Huvudorden står still: "cv mall" plats 41, "personligt brev" plats 35, "cv exempel" plats 32 (avläses 12 och 19 jan enligt plan).
- Fem sidor är inte indexerade: aktivitetsrapport-arbetsformedlingen och /verktyg/sokta-tjanster (upptäckta, inte indexerade), cv-och-personligt-brev-samma-mall och online-cv-byggare-gratis (okända för Google), cv-profil-sammanfattning (upptäckt, inte indexerad, sedan april).
- Intervjuartiklarnas knapp går till /verktyg/jobbcoachen: 58 klickare på 28 dagar, inga konton.
- cover-letter-sverige: 2 091 visningar, 1 klick. Sökresultatet för "cover letter svenska" är engelskspråkigt (utlänningar som söker jobb här); vår svenska sida svarar på fel avsikt.

## Var vi har mest att tjäna (uppskattningar är bedömningar)

| # | Vad | Insats | Klick/mån | Konton/mån |
|---|---|---|---:|---:|
| 1 | Testsidorna på plats 6 till 14: innehålls- och snippetpass i januari (deduktivt CTR 0,9 % på plats 6,8; arbetspsykologiska 13,7; logiska-tester 11,7; rotation efter 15 dec) | M | 60 till 120 | 2 till 4 |
| 2 | Indexering av fem sidor och länkar in från sidor som rankar | S | 10 till 30 | 0 till 2 |
| 3 | Provets utfall som datablock på matris- och logiksidorna (811 prov) | S till M | 20 till 40 | 1 till 2 |
| 4 | Sommarjobb: lön efter ålder och avtal, före ansökningstoppen | S | 20 till 60 (jan till mar) | 1 till 2 |
| 5 | Timlön: tabell 140 till 260 kr i timmen som månadslön | S | 50 till 100 | 0 |
| 6 | Rekryteringstester i platsannonserna (JobTech, månadsvis) | M | 0 till 20 | 0 till 1, men länkar och citeringar |
| 7 | Lön och läge per yrke ur Jobbkartans SCB-data, pilot tio yrken | L | 30 till 150 | 0 till 2 |
| 8 | Återhämtning av intervju- och brevsidorna med egen substans | M | upp till 100 | 0 till 1 |
| 9 | Kompetensklustret från nio sidor till tre (301, ägarens ja) | M | 30 till 80 | 0 till 1 |

## Konvertering och intäkt

| Ingång (sedan 22 sep, PostHog) | Sessioner | Konton | Per 100 |
|---|---:|---:|---:|
| Testsidor | 2 026 | 74 | 3,65 |
| Startsidan | 178 | 8 | 4,49 |
| CV-mallar | 104 | 4 | 3,85 |
| CV-exempel | 153 | 2 | 1,31 |
| Brevartiklar | 399 | 5 | 1,25 |
| CV-artiklar | 357 | 2 | 0,56 |
| Brevexempel | 207 | 1 | 0,48 |
| Intervjuartiklar | 1 044 | 1 | 0,10 |
| Övriga artiklar | 317 | 0 | 0 |
| Räkna ut och rekryterarsidor | 117 | 0 | 0 |

Konton räknas som registrering i samma session. Källa: Google 3 144 sessioner och 66 konton, Bing och partner 1 111 och 16, direkt 740 och 17. Bing var 30 % av söksessionerna i f28 och 19 % i s28; påståendet från september att Bing ger lika många sessioner som Google gäller inte längre.

Supabase, nya konton med ägare och testkonton borttagna: 59 i f28, 128 i s28. Landning känd för 105 av 128 i s28, varav 74 från testsidor (70 %). Före ungefär 8 nov saknade de flesta konton landning (39 av 59 i f28), så klustret per konto går inte att jämföra bakåt.

Köp ur Stripe sedan 22 sep: 13 nya prenumerationer och 6 förnyelser. Landningen för de 13 nya: testsidor 9 (Alva 3, Matrigma 2, verbalt, hubben, myndigheter, I-prov), startsidan 1, okänd 3. Black Week och Cyber Monday för sig: 0 köp till 99 kr, 2 köp till 49 kr 30 nov, båda nya konton samma dag från matrigma-test och i-prov.

## Åtgärder, fyra veckor

| Vecka | Åtgärd | Vem |
|---|---|---|
| 49 | Indexeringsbegäran för fem sidor; länkar in till aktivitetsrapporten och Sökta tjänster från soka-jobb-via-mail och uppfoljning-efter-intervju | ägaren, SEO |
| 49 till 50 | Timlönstabellen på kalkylatorn; sommarjobbslönen i soka-sommarjobb (MDX, före julregeln 14 dec) | Opus |
| 50 | Beslutad kö: V1, V2 figursidan, A13 yrkespar, U8 Matrigma efter avläsningen 7 dec | enligt plan |
| 50 till 51 | Datablocket för provets utfall byggs (matris), publiceras 8 jan | Opus |
| 51 | 15 dec: avläsning efter kärnuppdateringen, beslut om rotation och styrkor-svagheter; 18 dec baslinjen | SEO |
| 52 till 1 | Ingen publicering. Skriptet för testbarometern och förstudien för lön per yrke | SEO, Opus |

## Datakvalitet

- PostHog räknar bara besökare som släpper igenom spårningen, så sessionerna är ett golv och används som andelar, inte nivåer. Registrering i samma session underskattar konton som skapas vid ett senare besök.
- Raderade konton finns inte kvar i profiles eller PostHog; kohorter krymper i efterhand. konto_avslut har 1 rad, under gränsen för fördelningar.
- Search Console döljer sällsynta frågor: synliga frågor bär 303 av 1 536 klick (20 %).
- 230 hopplänkar (sida#rubrik) gav 24 938 visningar och 3 klick på 28 dagar. De är borttagna ur sidanalysen men ingår i egendomens total.
- Kärnuppdateringen gör alla före och efter-jämförelser runt 10 till 24 nov osäkra, även Alva-titelns backningsregel (57 till 80 klick, regeln slår inte till, men orsaken går inte att skilja ut).
- Sökresultatskontrollerna gjordes med ett sökverktyg som inte söker från Sverige; de visar vilka typer av sidor som rankar, inte exakta svenska placeringar.
- Inga externa sökvolymer finns. Allt om efterfrågan bygger på Search Console eller är markerat som bedömning.
- Admintabellen admin_gsc_daily användes inte (hålet 27 nov).

## Behöver ägarens beslut

- Begära indexering i Search Console för: /artiklar/aktivitetsrapport-arbetsformedlingen, /artiklar/cv-och-personligt-brev-samma-mall, /verktyg/sokta-tjanster, /artiklar/online-cv-byggare-gratis, /artiklar/cv-profil-sammanfattning.
- 301 för kompetensklustret (nio till tre sidor) i februari, samma typ av beslut som M8.
- Inget i planen kräver ändrad integritetspolicy. Datablocket bygger på prov_utfall, som saknar personuppgifter. Statistik ur inloggade användares testresultat föreslås inte; vill vi det senare behöver policyn en mening om anonym statistik, och den lydelsen läggs fram för ägaren.
