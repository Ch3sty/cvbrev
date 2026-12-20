# Så har vi räknat

Texten är skriven för metodrutan i artikeln /artiklar/sakra-yrken-ai. Siffrorna gäller körningen
2026-12-10 av `scripts/ai-jobben/bygg-exponering.mjs`; percentilerna och DAIOE lades till 2026-12-20
utan att något annat tal ändrades. Ändras en regel i skriptet ska den ändras här.
Källfilerna och deras versioner står i `kallor/README.md`.

## Yrkena

Tabellen har en rad för varje yrke i den svenska yrkesklassificeringen SSYK 2012 på fyrsiffrig nivå.
Det är 429 yrken, samma som i Jobbkartan och samma som i SCB:s översättningsnyckel. Tre av dem är
militära (officerare, specialistofficerare, soldater).

## Antal anställda och utveckling

Från SCB:s yrkesregister (tabell TAB4428, anställda med arbetsplats i Sverige, summerat över alla län).
Senaste året är 2024. Det är samma siffror som i Jobbkartan.

Utvecklingen går inte att räkna rakt från 2020 till 2024. År 2023 ändrade SCB statistiken på två sätt:
åldersgränsen höjdes från 64 till 69 år, och anställda som tidigare saknade yrke fick ett beräknat
yrke. Antalet anställda med känt yrke steg därför med nio procent på ett år utan att jobben blev fler.
Vi räknar i stället förändringen från 2020 till 2022 och från 2023 till 2024, där reglerna är desamma,
och länkar ihop dem. Förändringen mellan 2022 och 2023 kan inte mätas och ingår inte. Ett yrke räknas
som **växande** om det länkade talet är minst +5 procent, **krympande** om det är minst −5 procent och
annars som **stabilt**. Tänk på att 2020 var ett pandemiår.

| Utveckling | Yrken |
|---|---:|
| Växande | 225 |
| Stabil | 143 |
| Krympande | 61 |

## AI-exponering enligt ILO 2025

ILO (FN:s arbetsorganisation) publicerade i maj 2025 ett index över hur stor del av arbetsuppgifterna
i varje yrke som generativ AI skulle kunna utföra (ILO Working Paper 140). Varje uppgift fick ett
värde mellan 0 och 1, och yrkets värde är medelvärdet. ILO delar sedan in yrkena i sex nivåer efter
medelvärdet och hur mycket uppgifterna skiljer sig åt: ej exponerat, minimal exponering och
gradient 1 till 4, där 4 är högst. Vi använder ILO:s egna värden och nivåer utan att ändra dem.

ILO använder den internationella klassificeringen ISCO-08. Vi har översatt till svenska yrken med
SCB:s officiella översättningsnyckel mellan SSYK 2012 och ISCO-08. Ingen siffra är gissad:

| Hur yrket kopplas | Yrken | Vad vi visar |
|---|---:|---|
| Ett svenskt yrke, en ISCO-kod som bara det har (1:1) | 129 | ILO:s värde rakt av |
| Flera svenska yrken delar samma ISCO-kod (n:1) | 162 | ILO:s värde för hela ISCO-koden. Yrkena får samma värde, eftersom ILO inte skiljer på dem |
| Ett svenskt yrke motsvarar flera ISCO-koder (1:n) | 138 | Spannet, från lägsta till högsta ILO-värdet bland koderna, och nivåerna de hamnar i |

Ett medelvärde för yrken som motsvarar flera ISCO-koder skulle kräva att vi vet hur många i det
svenska yrket som gör vilken sorts jobb. Det finns inte i någon statistik, så vi visar spannet. Av de
138 yrkena hamnar 61 i samma ILO-nivå med alla sina koder; för dem är nivån entydig fast värdet är
ett spann. Hälften av spannen är 0,07 eller smalare, 31 är bredare än 0,15.

ILO saknar värde för sex ISCO-koder (de militära och några "övriga"-grupper utan beskrivna
arbetsuppgifter). Därför har **6 yrken ingen ILO-data** (de tre militära, övriga drifttekniker och
processövervakare, chefer inom övrig servicenäring nivå 1, inspicienter och scriptor) och **11
yrken** ett värde där någon av deras ISCO-koder saknas. De senare är markerade som ofullständiga.

| ILO-värde | Yrken |
|---|---:|
| Ett exakt värde | 290 |
| Spann över flera ISCO-koder | 128 |
| Värde, men någon ISCO-kod saknas hos ILO | 11 |
| Ingen ILO-data | 6 |

**Hög och låg exponering.** Vi räknar ett yrke som högt exponerat om alla dess ISCO-koder ligger i
ILO:s gradient 2, 3 eller 4 (måttlig till högst), och som lågt exponerat om alla ligger i gradient 1,
minimal exponering eller ej exponerat. Gradient 1 betyder enligt ILO att yrket som helhet har låg
exponering men att enstaka uppgifter är utsatta. Hamnar koderna på båda sidor kallas yrket
**blandat**. Det ger 76 högt exponerade, 318 lågt exponerade och 29 blandade yrken.

## ILO som percentil

Flera svenska rapporter rangordnar yrkena i stället för att ange en andel av uppgifterna, bland dem
Stockholms Handelskammare (2026), LO och forskarna i Örebro. För att ILO ska gå att jämföra med dem
visar tabellen också ILO-värdet som percentil, 0 till 100, där 100 är mest exponerat.

Receptet är detsamma som DAIOE:s `pctl_mid`: 100 gånger rangen delat med antalet yrken. Yrken med
samma värde får medelrangen. Varje yrke räknas en gång, oavsett hur många som arbetar i det.
Rangordningen görs över de 423 yrkena med ILO-värde. Yrken som visas som spann rangordnas på mitten
av spannet. Percentilen är vår bearbetning; ILO publicerar ingen.

Percentilen säger var yrket ligger jämfört med andra svenska yrken, inte hur stor del av
uppgifterna AI kan utföra. Grundskollärare har ILO-värdet 0,26, lågt i absoluta tal, men percentil
43, eftersom många yrken ligger ännu lägre. Klassen hög, låg eller blandad bygger fortfarande på
ILO:s gradienter och påverkas inte.

## AI-exponering enligt DAIOE 2025, som jämförelse

DAIOE (Dynamic AI Occupational Exposure) kommer från AI-Econ Lab vid Örebro universitet (Engberg
m.fl., version 1.1.0, oktober 2026, doi 10.5281/zenodo.22551410). Indexet bygger på Felten, Raj och
Seamans: det jämför vilka förmågor ett yrke kräver (enligt den amerikanska databasen O*NET) med hur
långt AI har kommit på offentliga tester av samma förmågor. Det är alltså ett förmågemått, medan ILO
bedömer arbetsuppgifterna.

DAIOE finns redan per SSYK 2012, så ingen översättning behövs. Vi använder vintage 2025, år 2025,
kompositen för generativ AI (`daioe_g2gen`) och DAIOE:s egen percentil för den (`pctl_rank_g2gen`),
avrundad till heltal. Det är samma kolumn som Stockholms Handelskammare använder i rapporten *Vår
intelligenta huvudstad* (december 2026), så siffrorna i tabellen är desamma som där. DAIOE saknar
värde för 6 yrken: de tre militära, politiker, pastorer och skorstensfejare.

Måtten är eniga om toppen och botten (rangkorrelation 0,82 över de 420 yrkena med båda), men inte
om allt. DAIOE rangordnar lärare, ingenjörer och elevassistenter klart högre än ILO, eftersom de
yrkena kräver språk- och resonemangsförmågor som AI blivit bra på. ILO rangordnar butik, kassa, post
och montering högre, där ILO räknar uppgifter som kassa, beställningar och sortering som utsatta.
Affärs- och företagsjurister ligger nära varandra som percentil (ILO 70, DAIOE 82), fast ILO:s
absoluta värde, 0,37, är under gränsen för hög exponering. I tabellen markeras ett yrke med **stor skillnad** när percentilerna skiljer 30 enheter
eller mer (43 yrken). Ingen av källorna har fel; de mäter olika saker.

Vi använder DAIOE bara som jämförelse. Klassen hög, låg eller blandad, fälten och oenigheten med
Arbetsförmedlingen bygger på ILO som förut.

## Automatiseringsgrad enligt Arbetsförmedlingen 2020

Arbetsförmedlingen gjorde 2020 en prognos för hur stor del av arbetstiden i varje yrke som kan
automatiseras till 2030 (Arbetsförmedlingen analys 2020:5). Prognosen bygger på en metod från
McKinsey Global Institute och gäller all automatisering, alltså även robotar och maskiner, inte bara
AI. Den gjordes på fyrsiffrig nivå, men Arbetsförmedlingen publicerade bara resultatet för 43
större yrkesgrupper (tvåsiffrig SSYK), i tre steg: högre, måttlig och lägre grad.

Varje fyrsiffrigt yrke ingår i exakt en sådan grupp, så kopplingen är entydig, men värdet gäller
gruppen och inte yrket. Alla 426 civila yrken har ett värde; de tre militära saknas.

| AF 2020 | Yrken |
|---|---:|
| Högre grad | 64 |
| Måttlig grad | 233 |
| Lägre grad | 129 |

## När AF 2020 och ILO 2025 är oense

Ett yrke markeras som **oense** när de två källorna pekar åt motsatta håll:

- Arbetsförmedlingen sa *högre grad* av automatisering, men ILO ger *låg* exponering (52 yrken), eller
- Arbetsförmedlingen sa *lägre grad*, men ILO ger *hög* exponering (23 yrken).

"Måttlig grad" och blandade yrken markeras aldrig. Oenigheten är väntad och betyder inte att någon
källa har fel: Arbetsförmedlingen räknade med maskiner och robotar, som slår mot industrijobb,
medan ILO bara mäter generativ AI, som slår mot kontors- och expertjobb. Arbetsförmedlingen
bedömde dessutom hela yrkesgrupper och före genombrottet för generativ AI.

## Jobbchansen enligt Arbetsförmedlingens yrkesbarometer

Yrkesbarometern (omgång 2026-2) bedömer för varje yrke **möjligheterna till arbete nu** (stora,
medelstora eller små) och hur **efterfrågan** på arbetskraft väntas utvecklas **på fem års sikt**
(öka, vara oförändrad eller minska). Den bedömer alltså inte jobbchansen om fem år, utan om
efterfrågan växer. Vi använder den nationella bedömningen.

Yrkesbarometerns yrken följer oftast SSYK, men inte alltid. Ett barometeryrke kan vara ett helt
svenskt yrke, en del av ett (grundskollärare är till exempel tre barometeryrken) eller flera svenska
yrken ihopslagna (jurister är sex). Vi visar den bedömning som gäller yrket; när delarna har olika
bedömning visas båda ("medelstora till stora"), och när bara några delar är bedömda står det vilka.
Arbetsförmedlingen har inte bedömt alla yrken.

| Yrkesbarometern | Yrken |
|---|---:|
| Ett barometeryrke som är hela det svenska yrket | 145 |
| Flera svenska yrken i samma barometeryrke | 21 |
| Delar av yrket, alla bedömda | 17 |
| Delar av yrket, några bedömda | 27 |
| Ingen bedömning | 219 |

De 210 yrkena med bedömning har 3,85 av 4,95 miljoner anställda.

## Täckning

| Fält | Yrken av 429 |
|---|---:|
| Anställda 2024 och utveckling | 429 |
| ILO 2025 (värde eller spann) | 423 |
| DAIOE 2025 | 423 |
| ILO och DAIOE båda | 420 |
| AF 2020 | 426 |
| Yrkesbarometern | 210 |
| Alla fyra | 210 |

## Källor

- SCB, yrkesregistret med yrkesstatistik, tabell TAB4428, 2020 till 2024.
- Gmyrek m.fl., *Generative AI and Jobs: A Refined Global Index of Occupational Exposure*, ILO Working
  Paper 140, 2025, DOI 10.54394/HETP0387, licens CC BY 4.0. Bearbetning: översatt från ISCO-08 till
  SSYK 2012 av jobbcoach.ai. Bearbetningen är inte granskad eller godkänd av ILO.
- SCB, Nyckel SSYK 2012 till ISCO-08, version 2016-09-05.
- Arbetsförmedlingen, *Automatiseringen på den svenska arbetsmarknaden*, Arbetsförmedlingen analys 2020:5, bilaga 1.
- Arbetsförmedlingen, yrkesbarometern, omgång 2026-2, öppna data (CC0).
- Engberg, E., Görg, H., Hellsten, M., Javed, F., Lodefalk, M., Längkvist, M., Monteiro, N., Kyvik
  Nordås, H., Pulito, G., Schroeder, S. och Tang, A. (2026), *DAIOE: Dynamic AI Occupational Exposure*
  [data set], version 1.1.0, doi 10.5281/zenodo.22551410, licens CC BY 4.0 för datan. Bearbetning:
  bara kolumnerna för generativ AI år 2025, percentilen avrundad till heltal, av jobbcoach.ai.
