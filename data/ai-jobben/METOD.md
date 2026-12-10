# Så har vi räknat

Texten är skriven för metodrutan i artikeln /artiklar/sakra-yrken-ai. Siffrorna gäller körningen
2026-12-10 av `scripts/ai-jobben/bygg-exponering.mjs`. Ändras en regel i skriptet ska den ändras här.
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
