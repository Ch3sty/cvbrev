# Big Five-resultatet: normer, återkoppling och resultatvy

Research för jobbcoach.ai, 2026-12-15. Underlag: koden på `origin/main` (scoring.ts, insights.ts, itemsGrund.ts, itemsAvancerad.ts, smakprov-tolkning.ts), egna beräkningar på öppna rådata och källorna längst ned.

Märkning i texten: **[P]** = primärkälla som jag läst själv (artikel, manual, leverantörens egen rapport eller egen beräkning på rådata). **[A]** = andrahand (sammanfattning, sökresultat, tredje part). **[EJ VERIFIERAT]** = påstående jag inte kunnat kontrollera mot källa.

---

## 0. Läget i vår kod, kort

- Poäng = min–max-normaliserat Likert-snitt, 0–100, ingen normgrupp. Banden låg <40, mitt 40–69, hög ≥70 är absoluta gränser på svarsskalan, inte jämförelser med andra människor.
- Grundtestet (`itemsGrund.ts`) kallas IPIP-NEO-50 i kommentaren men är i praktiken en **bearbetning av Goldbergs 50 IPIP Big-Five Factor Markers**. Ungefär hälften av påståendena är fria tolkningar eller nya (t.ex. "Jag föredrar lugna kvällar hemma framför fester", "Jag struntar i regler jag tycker är onödiga", "Jag uppskattar skönheten i naturen och konsten"). Öppenhetsskalan är omgjord från markörernas intellektfokus ("rich vocabulary", "quick to understand things") till en mer NEO-lik öppenhet (konst, filosofi, det nya). Konsekvens: **inga publicerade normer gäller exakt för vårt grundtest**, de kan bara användas som provisoriska ankare.
- Nycklingen är balanserad, 5 raka och 5 omvända per faktor i grundtestet, 60 av 120 omvända i det fördjupade. Det är bra: det gör att vi kan mäta jakande svarsstil (se avsnitt 5).
- Det fördjupade testet (`itemsAvancerad.ts`) följer IPIP-NEO-120:s struktur, 4 påståenden × 30 facetter.
- Svarsskalan heter 1 "stämmer inte alls" till 5 "stämmer perfekt". "Stämmer perfekt" är ett starkare ankare än IPIP:s "Very accurate" och kan påverka extremsvar [EJ VERIFIERAT, ingen studie hittad på just denna etikett].

---

## 1. Normer

### 1.1 Publicerade normer för IPIP-NEO-120

**Johnson (2014)**, "Measuring thirty facets of the Five Factor Model with a 120-item public domain inventory", *Journal of Research in Personality* 51, 78–89 [P för existens, normtabeller ej lästa i originalet]. Johnsons rådata finns öppet (IPIP-NEO-repositoriet på OSF), och han rekommenderar att man räknar egna medel och SD per kön och åldersgrupp hellre än att lita på publicerade siffror [A, via NovoPsych och sökresultat].

**Kajonius & Johnson (2019)**, *Europe's Journal of Psychology* 15(2), 260–275, doi 10.5964/ejop.v15i2.1671 [P]. N = 320 128 amerikaner, 60 % kvinnor, medelålder 28. Skala: facett = summa av 4 påståenden (4–20), domän = medel av sex facetter. Domän-α: N .90, E .89, O .82, A .85, C .90; facett-α i snitt .78. Författarna påpekar att urvalet är frivilliga webbanvändare och inte representativt.

Omräknat till vår 0–100-skala (x − 4) / 16 × 100, SD × 6,25:

| Domän (US, N = 320 128) | M (4–20) | SD | M (0–100) | SD (0–100) |
|---|---|---|---|---|
| Neuroticism | 11,10 | 2,66 | 44,4 (Stabilitet 55,6) | 16,6 |
| Extraversion | 13,69 | 2,36 | 60,6 | 14,8 |
| Openness | 13,71 | 2,06 | 60,7 | 12,9 |
| Agreeableness | 14,87 | 2,01 | 67,9 | 12,6 |
| Conscientiousness | 14,95 | 2,34 | 68,4 | 14,6 |

Facettnormer (samma källa, tabell A1, 4–20): N1 12,07/3,77; N2 11,51/4,11; N3 9,35/3,87; N4 11,69/3,64; N5 11,94/3,44; N6 10,07/3,63; E1 14,48/3,60; E2 12,36/4,02; E3 14,56/3,43; E4 12,84/3,15; E5 12,52/3,32; E6 15,35/3,20; O1 14,60/3,41; O2 14,67/3,58; O3 15,20/3,01; O4 12,28/3,26; O5 14,50/3,55; O6 11,03/3,67; A1 13,43/3,54; A2 16,63/2,88; A3 16,72/2,56; A4 15,10/3,49; A5 12,34/3,35; A6 15,03/3,10; C1 16,32/2,40; C2 13,23/4,31; C3 16,32/2,57; C4 16,06/3,09; C5 14,07/3,16; C6 13,68/4,09 [P]. Facett-α ligger mellan .66 (O3) och .88 (C6).

### 1.2 Svenska normer

**Det närmaste vi har är Kajonius (2017)**, "Cross-cultural personality differences between East Asia and Northern Europe in IPIP-NEO", *International Journal of Personality Psychology* 3(1), 1–7 [P, tabell 1 läst]. Svenskt delurval ur Johnsons data: **N = 1 943** (1 005 män, 938 kvinnor), medelålder 29,6. OBS: testet gjordes **på engelska**, av frivilliga.

| Sverige, IPIP-NEO-120 | M (4–20) | SD | α | M (0–100) | SD (0–100) |
|---|---|---|---|---|---|
| Neuroticism | 10,53 | 2,49 | .89 | 40,8 (Stabilitet **59,2**) | 15,6 |
| Extraversion | 13,23 | 2,51 | .90 | **57,7** | 15,7 |
| Openness | 14,86 | 1,91 | .81 | **67,9** | 11,9 |
| Agreeableness | 14,99 | 2,12 | .88 | **68,7** | 13,3 |
| Conscientiousness | 14,32 | 2,30 | .89 | **64,5** | 14,4 |

**Egen beräkning på Open Psychometrics IPIP-FFM-data (8 nov 2018)** [P, rådata]. Det publika dataset som använder exakt de 50 IPIP-markörerna, insamlat 2016–2018. Filter: IPC = 1 (en post per IP-adress), fullständiga svar, standardnyckling från ipip.ori.org, omräknat med vår formel till 0–100. Land enligt teknisk information, testet på engelska.

| Grupp | n | Utåtriktning M/SD | Stabilitet M/SD | Vänlighet M/SD | Samvetsgrannhet M/SD | Öppenhet M/SD |
|---|---|---|---|---|---|---|
| Alla | 603 322 | 47,8 / 22,8 | 48,0 / 21,5 | 69,0 / 18,4 | 58,6 / 18,5 | 73,5 / 15,5 |
| Sverige | 6 530 | 49,2 / 23,7 | 50,3 / 21,8 | 65,7 / 19,4 | 57,0 / 17,8 | 76,1 / 14,9 |
| Norden (SE, NO, DK, FI) | 20 603 | 49,4 / 23,3 | 49,5 / 21,7 | 67,0 / 18,8 | 57,0 / 17,7 | 74,9 / 15,3 |

Andel i **våra** band (låg/mitt/hög) i det svenska delurvalet: Utåtriktning 35/41/23 %, Stabilitet 31/47/22 %, Vänlighet 10/41/49 %, Samvetsgrannhet 16/57/27 %, Öppenhet 2/27/71 %. Redan i en allmän (icke-sökande) population hamnar alltså hälften "högt" på Vänlighet och 71 % "högt" på Öppenhet med våra fasta band. Banden är snedfördelade av skalans konstruktion, inte bara av våra användare.

**Svenska IPIP-översättningar med normdata:** jag hittade **ingen** publicerad svensk översättning av IPIP-50 eller IPIP-NEO-120 med svenska normer [EJ VERIFIERAT att ingen finns; sökningen gav inget]. En dansk översättning av IPIP-NEO-120 är validerad (Köpenhamns universitet) [A]. En svensk Lund-studie (2024) använde IPIP-NEO-120 på N = 440 svenskar, men som prediktionsstudie, inte normering [A]. Relevant svensk forskning finns däremot om **social önskvärdhet**: Bäckström, Björklund & Lindén (2009, *J Res Pers* 43, 335–344) visar att nästan all gemensam varians mellan faktorerna i tre femfaktorformulär kan föras tillbaka på en generell faktor kopplad till social önskvärdhet, och att neutralt formulerade påståenden minskar effekten [A]. Bäckström (2021) har publicerat NB5I, ett 120-påståendens Big Five-formulär med "evaluativt neutraliserade" påståenden, CC-BY 4.0 [P för sidan, själva påståendena ej lästa].

### 1.3 Våra 51 användare mot normerna

Gruppmedel omräknat till z mot de två svenska referenserna:

| | Vårt snitt | z mot SE IPIP-NEO-120 | z mot SE IPIP-50-markörer |
|---|---|---|---|
| Samvetsgrannhet | 81 | **+1,15** | **+1,35** |
| Stabilitet | 73 | **+0,88** | **+1,04** |
| Vänlighet | 78 | +0,70 | +0,63 |
| Utåtriktning | 66 | +0,53 | +0,71 |
| Öppenhet | 64 | −0,33 | −0,81 |

Mönstret, med Samvetsgrannhet och Stabilitet högst, är **exakt det mönster faking-forskningen förutsäger** (se 1.5). Öppenhet ligger under normen, sannolikt för att våra öppenhetspåståenden mäter något annat än markörerna (konst, filosofi, abstrakt tänkande, som är mindre "jobbsökarvänligt" än "har utmärkta idéer"). Det visar hur mycket enskilda formuleringar flyttar medelvärdet, vilket är huvudskälet till att vi behöver egna normer.

### 1.4 Hur man räknar om till percentil, stanine och sten

För varje domän (och facett) med normmedel M och SD:

- z = (poäng − M) / SD
- Percentil = Φ(z) × 100 (normalfördelningsantagande), eller empirisk percentil ur egen normgrupp när den finns, vilket är bättre eftersom fördelningarna är sneda (Vänlighet och Öppenhet har tak).
- **Stanine** = avrundat (2z + 5), begränsat till 1–9. Andelar per stanine: 4, 7, 12, 17, 20, 17, 12, 7, 4 %.
- **Sten** = avrundat (2z + 5,5), begränsat till 1–10.
- Tre band enligt Assessio MAP: stanine 1–3 / 4–6 / 7–9 = **23 / 54 / 23 %** [P, MAP-feedbackmanus]. Johnsons egen narrativa IPIP-NEO-rapport använder 30 / 40 / 30 % [A], NovoPsych använder både 10/80/10 och 30/40/30 [A].

### 1.5 Jobbsökare svarar annorlunda

- **Birkeland, Manson, Kisamore, Brannick & Smith (2006)**, *International Journal of Selection and Assessment* 14(4), 317–335 [P, abstract]. Metaanalys av 33 studier, sökande mot icke-sökande: Samvetsgrannhet d = .45, Emotionell stabilitet d = .44, Öppenhet d = .13, Extraversion d = .11. Vänlighet nämns inte som signifikant i abstractet [EJ VERIFIERAT värde för Vänlighet]. Mönstret flyttar sig efter jobbtyp (t.ex. försäljning), vilket tolkas som att sökande förskönar de drag som är relevanta för jobbet. Direkta Big Five-mått visade större skillnader än indirekta. Effekterna var mindre än vid instruerad faking.
- **Viswesvaran & Ones (1999)**, *Educational and Psychological Measurement*: instruerad "fake good" ger cirka d = .50 mellan grupper och d = .70 inom personer; alla fem faktorer går att förfalska ungefär lika mycket [A, siffrorna via en översikt 2021].
- **Martínez & Salgado (2021)**, *Frontiers in Psychology* 12:732241: forced-choice-formulär är mer motståndskraftiga mot faking [A].

**Vad det betyder för normvalet.** Våra användare gör testet i "jobbsökarläge". Jämförs de med en ärlig allmänbefolkning hamnar nästan alla högt på Samvetsgrannhet och Stabilitet, vilket är vad vi ser. Den rätta jämförelsen för en jobbsökare är **andra jobbsökare som gjort samma test under samma förutsättningar**, en sökandenorm. Det är också vad de kommersiella testen gör ("en stor, relevant jämförelsegrupp", SHL [P]). En sökandenorm korrigerar automatiskt för den genomsnittliga förskönningen, men inte för individuella skillnader i hur mycket man förskönar.

### 1.6 Hur stor egen normgrupp behövs

- **EFPA:s testgranskningsmodell** (version 2025 är aktuell) bedömer normgrupper på storlek och representativitet; Assessio återger att N ≥ 1 000 räknas som "utmärkt" [A, EFPA-dokumentet kunde inte öppnas, nivåerna för "tillräcklig/bra" är EJ VERIFIERADE]. DNV har sedan 2015 tagit över testgranskningen i Sverige efter Stiftelsen för tillämpad psykologi (STP) och använder EFPA-modellen [A].
- **Egen beräkning av precision.** Standardfelet för gränsen vid 23:e percentilen (MAP-bandets nedre gräns), uttryckt i SD-enheter: n = 51: 0,19 · n = 100: 0,14 · n = 200: 0,10 · **n = 300: 0,08** · n = 500: 0,06 · n = 1 000: 0,04. Vid n ≈ 300 per testversion flyttar bandgränsen sig mindre än en tiondels SD mellan stickprov, vilket är litet jämfört med testets mätfel (0,45 SD, se 3.3). **300 per testversion är en rimlig gräns för att börja använda egen norm för domänerna, 1 000 för att också göra det för facetterna och för att dela upp på kön eller ålder.**
- **Övergång från publicerad till egen norm**: väg ihop dem, M_blandad = (n₀ · M_publicerad + n · M_egen) / (n₀ + n), samma sak för SD, med n₀ ≈ 200. Vid n = 50 styr den publicerade normen till 80 %, vid n = 800 styr den egna till 80 %. Uppdatera månadsvis, frys normen per version (t.ex. "norm 2027-03") och spara versionen med varje resultat så att ett gammalt resultat inte byter band i efterhand. Ta bara med första genomförandet per konto, exkludera testkonton (admin_undantagna_konton) och protokoll som fallerar kvalitetskontrollen i avsnitt 5.

---

## 2. Så presenterar de kommersiella testen resultatet

| Test | Skala | Vad kandidaten ser | Varningar och övrigt |
|---|---|---|---|
| **Alva Labs** | 1–10, "Below average" 1–3, "Above average" 8–10 [P, tolkningsguide] | Leverantören säger att kandidat och rekryterare får samma rapport direkt efter testet [A, marknadsföring]. Fem faktorer à tre facetter. Polerna namnges neutralt i båda ändar: Distant/Friendly, Relaxed/Dutiful, Reserved/Outgoing, Sensitive/Resilient, Conventional/Innovative [P]. | "Inget resultat är i sig bra eller dåligt", tolka mot rollens krav. Rollmatchningspoäng ("role fit") för rekryteraren [P]. |
| **Assessio MAP** (svensk) | Tre nivåer 23/54/23 % (motsvarar stanine 1–3/4–6/7–9) [P] | Återkopplingssamtal efter manus: "Det finns inga rätta eller felaktiga profiler", jämförelse med normgrupp representativ för svensk befolkning, sedan genomgång faktor för faktor med **tre frågor per facett** av typen "När fattade du senast ett beslut där utfallet var osäkert?" [P, MAP-manus] | Fem faktorer à fem facetter. MAP-X beskriver extrema sidor separat. MAP3 ny version 2025 [A]. |
| **SHL OPQ32** | Underliggande sten [EJ VERIFIERAT i kandidatdokumentet]; Universell kompetensrapport visar 1–5 "sannolikhet att det är en styrka" och symboler Stor styrka till Stor begränsning [P, svensk exempelrapport] | Rapporten är skriven för chefer och HR. Formuleringar som "trivs lika bra med det som de flesta andra". | Svaren visar hur personen **ser på sitt eget beteende**, tillförlitligheten beror på hur ärligt hon svarat och hennes självinsikt, gäller 18–24 månader, beskriver föredraget beteende och inte kunskapsnivå, välj de kompetenser som är relevanta för jobbet, intervjuguide med frågor per kompetens [P]. OPQ32r är forced-choice. |
| **Saville Wave** | Sten 1–10, normativa och ipsativa svar kombineras; skillnad ≥ 3 sten flaggas [A, via Saville-material och BPS-granskning 2014] | Egen "Personal Report" för testtagaren, "Expert Report" för utbildade användare [A] | Råd att återkoppla med verbala beskrivningar i stället för sten-siffror, som kan kännas avvisande [A, hjälpbladet gav 404, uppgiften kommer från sökresultatet]. |
| **Hogan (HPI)** | Percentil mot "general workforce" [P, Hogan-PDF] | Insight-rapporten | Högt är inte nödvändigtvis bättre, lågt kan vara styrka beroende på sammanhang; delskalor ska tolkas av certifierad coach; små förändringar på korta delskalor kan flytta percentilen mycket [A/P]. |
| **Predictive Index** | Faktorernas läge i SD från normgruppen, 17 referensprofiler [A, leverantörssidor] | Profilnamn och beskrivning | Normgruppens sammansättning okänd [EJ VERIFIERAT]. |
| **Aon (cut-e) shapes** | 18 dimensioner, skala ej bekräftad [A] | Profilrapport, intervjurapport med intervjuguide [A] | Rekryteringsrapporten är kopplad till jobbeskrivning [A]. |
| **Korn Ferry / Talent Q Dimensions** | **EJ VERIFIERAT** | **EJ VERIFIERAT** | Ingen källa hittad i denna omgång. |

**Det gemensamma:** (1) alltid normjämförelse, aldrig råpoäng; (2) verbala nivåer eller symboler i stället för siffror för kandidaten; (3) "ingen profil är bättre", tolka mot rollen; (4) varning om att det är självskattning och beror på ärlighet och självinsikt; (5) resultatet kopplas till **intervjufrågor**; (6) begränsad giltighetstid.

---

## 3. Riktlinjer för återkoppling

### 3.1 ITC Guidelines on Test Use (v1.2, 2013) [P]

De punkter som direkt träffar vår resultatvy:

- 2.6.5 Dra inte ogiltiga slutsatser från normer som inte är relevanta för de testade eller är inaktuella.
- 2.6.7 Ha rutiner för att upptäcka osannolika eller orimliga resultat.
- 2.6.8 Märk skalor tydligt och redovisa norm, skaltyp och formler.
- 2.7.6 Övergeneralisera inte till egenskaper testet inte mäter.
- 2.7.7 Ta hänsyn till reliabilitet och mätfel.
- 2.7.9 Använd gränsvärden bara när det finns validitetsstöd.
- 2.8.3 Anpassa språknivån till mottagaren.
- **2.8.4 Gör klart att testdata är en informationskälla av flera.**
- 2.8.9 Skriftliga rapporter ska ha en tydlig sammanfattning och, när det är relevant, konkreta rekommendationer.
- 2.8.10 Ge återkoppling på ett konstruktivt och stödjande sätt.

### 3.2 Sverige: STP, DNV, EFPA

STP certifierade tester och testanvändare; uppdraget gick 2015 till DNV, som certifierar tester för urval och/eller utveckling enligt EFPA:s granskningsmodell, med två oberoende granskare [A, DNV]. Vi är inte ett certifierat urvalstest och ska inte påstå det. EFPA-modellen har ett eget avsnitt om datorgenererade rapporter [A, kriterierna EJ VERIFIERADE]. Psykologförbundets eget dokument om återkoppling hittade jag inte [EJ VERIFIERAT].

### 3.3 Mätfel ska synas

SEM = SD × √(1 − α). Med α = .80 (typiskt för en 10-påståendesskala) blir SEM 0,45 SD och ett 90-procentigt intervall ±0,74 SD, alltså ungefär ±1,5 stanine. För en facett med 4 påståenden och α ≈ .75 blir intervallet ±0,82 SD [egen beräkning]. Följd: **domänerna klarar tre till fem nivåer, facetterna bara tre**, och användare nära en gräns ska inte få en text som låter tvärsäker.

### 3.4 Barnum-effekten

Forer (1949) gav 39 studenter samma "personliga" beskrivning, hämtad ur en astrologibok, och de bedömde den som träffande [A]. Meehl (1956) gav fenomenet namnet Barnum-effekten; Dickson & Kelly (1985, *Psychological Reports* 57, 367–382) sammanfattar forskningen [A]. Att användaren känner igen sig bevisar alltså ingenting om testets precision. **Vår nuvarande situation, där 46 av 51 får samma Vänlighetstext, är i praktiken en Barnum-text.** Motmedel: texter som skiljer sig mellan nivåer och som beskriver vad du gör **jämfört med andra**, inte vad alla gör.

### 3.5 God praxis, sammanfattad

1. Säg vad som jämförs med vad ("jämfört med andra jobbsökare som gjort testet").
2. Båda polerna har styrkor och baksidor; inga dömande ord för låga nivåer (Alva: Sensitive/Resilient, inte "låg stabilitet").
3. Visa osäkerhet; ingen exakt siffra.
4. Självskattning: "så här beskrev du dig".
5. Ett underlag av flera; ingen diagnos, ingen lämplighetsdom.
6. Konkreta rekommendationer (ITC 2.8.9), helst i form av förberedelse inför intervjun.

---

## 4. Det mest matnyttiga inför rekrytering

### 4.1 Vilka drag predicerar arbetsprestation

**Sackett, Zhang, Berry & Lievens (2022)**, *Journal of Applied Psychology* 107(11), 2040–2068 [P, tabell 3]. Operativ validitet mot arbetsprestation efter korrigerad range restriction:

| Prediktor | Schmidt & Hunter 1998 | Sackett m.fl. 2022 |
|---|---|---|
| Strukturerad intervju | .51 | **.42** (högst av alla) |
| Kognitiv förmåga | .51 | .31 |
| Samvetsgrannhet, kontextualiserad ("på jobbet") | | **.25** |
| Emotionell stabilitet, kontextualiserad | | **.23** |
| Extraversion, kontextualiserad | | .21 |
| Vänlighet, kontextualiserad | | .19 |
| Öppenhet, kontextualiserad | | .12 |
| Samvetsgrannhet, allmän | .31 | **.19** |
| Extraversion, allmän | | .10 |
| Vänlighet, allmän | | .10 |
| Emotionell stabilitet, allmän | | .09 |
| Öppenhet, allmän | | .05 |

Två slutsatser för oss: (a) Samvetsgrannhet och Stabilitet är de drag arbetsgivare mest har skäl att bry sig om, vilket också är exakt de drag sökande förskönar mest (1.5). (b) **Påståenden formulerade i arbetskontext ger högre validitet** än allmänna. Det talar för att Premium-varianten (eller en senare version) formulerar påståenden "i jobbet" [egen tolkning]. Barrick & Mount (1991) och Barrick, Mount & Judge (2001) är de klassiska metaanalyserna med samma huvudbild [EJ läst i denna omgång].

### 4.2 Hur rekryterare använder resultatet

- SHL: välj de kompetenser som är viktigast för tjänsten, undersök dem "grundligt" i intervjun, intervjuguide med frågor per kompetens [P].
- Assessio MAP: tre öppna frågor per faktor och per facett, ofta "När senast…"- och "Hur gör du när…"-frågor, alltså beteendefrågor som i en kompetensbaserad intervju [P].
- Hogan: tolka skalor i kombination [A].
- Generellt: rekryteraren följer upp **avvikelser och ytterlägen** och det som är relevant för rollen. Det är där kandidaten har mest att vinna på att vara förberedd [sammanfattning av ovanstående].

### 4.3 Hur en kandidat bör förbereda sig

1. Känna till sin profil **som den ser ut jämfört med andra**, inte i absoluta tal.
2. För varje drag som sticker ut: ett konkret exempel enligt STAR (situation, uppgift, handling, resultat) på styrkan och ett på hur man hanterar baksidan.
3. Svara konsekvent och ärligt på riktiga test; många kommersiella test använder forced-choice (OPQ32r, Wave delvis) där idealbildssvar inte fungerar på samma sätt [A].
4. Tänka "så här är jag på jobbet", eftersom de riktiga testen ofta är kontextualiserade.

### 4.4 Format som ger mest nytta

- **"Frågor rekryteraren troligen ställer"**: 2–3 frågor per faktor där användaren avviker från mitten, i MAP-stil, med en ruta "skriv ditt exempel". Kan kopplas till intervjuträningen.
- **"Så kan ett riktigt rekryteringstest läsa dig"**: översätt nivån till SHL:s och Alvas språk ("sannolikt en styrka i att planera och organisera"; "trivs lika bra med det som de flesta andra"). Vi säger "kan", inte "kommer".
- **Kravprofilmatchning**: användaren väljer yrke eller klistrar in en annons; vi visar vilka drag den typen av roll brukar efterfråga och var användaren ligger. Vi visar **ingen** matchningsprocent, eftersom vi saknar validering för det (ITC 2.7.9) [egen rekommendation].

---

## 5. Svarsstil och konsistens

### 5.1 Vad som går att mäta med vårt material

Allt kräver bara svaren vi redan sparar, och grundtestets balanserade nyckling (5 + 5 per faktor) gör det möjligt.

| Index | Beräkning | Referens (egen beräkning på IPIP-FFM, n = 603 322, samma 50-struktur) |
|---|---|---|
| **Jakande svarsstil** | Medel av alla råsvar **före** omvändning. Med balanserad nyckling ligger ärliga svar nära 3. | Medel 3,14, SD 0,23 (Sverige 3,09, SD 0,22). Över cirka 3,6 (+2 SD) är ovanligt. |
| **Extremsvar** | Andel svar 1 eller 5 | Medel 34 %, SD 19 %, 90:e percentilen 58 % |
| **Inkonsekvens** | Inom varje faktor: medel av raka minus medel av omvända efter omvändning; eller par av "psykometriska antonymer" (påståendepar som korrelerar starkt negativt i egna data). Johnson (2005, *J Res Pers* 39, 103–129) [A]. | Behöver egna data för gränser |
| **Rakt-igenom-svar** | Längsta följd av samma svarsalternativ (long-string, Johnson 2005) | Johnson fann cirka 3,5 % sådana protokoll i webbdata [A] |
| **Svarstid** | Sekunder per påstående (kräver att vi sparar tid) | Curran (2016, *J Exp Soc Psychol*) [A] |
| **Idealbild** | Andel svar i det socialt önskvärda ytterläget på de påståenden där jobbsökare oftast väljer ytterläget, jämfört med sökandenormen | Bäckström m.fl. (2009) [A]; kräver egna data |

### 5.2 Hur det visas respektfullt

- Kalla det **"Din svarsstil"**, inte "validitet" eller "ärlighet".
- Beskriv vad som hände, inte vad det säger om personen: "Du valde ytterlägena oftare än de flesta (6 av 10 svar). Det gör skillnaderna mellan dina drag svårare att se."
- Koppla det till nytta: "I ett riktigt rekryteringstest kan ett mönster där allt är positivt få rekryteraren att fråga efter exempel. Svara som du är en vanlig arbetsdag."
- Inkonsekvens visas som en konkret observation: "Du instämde både i 'Jag oroar mig lätt' och 'Jag är oftast avspänd'. Det är inte fel, men testet kan inte avgöra vilket som gäller oftast."
- Erbjud **en ny omgång** när kvalitetsindexen slår till, och använd inte sådana protokoll i normen.
- Hogan och SHL nämner uttryckligen ärlighet och självinsikt som en begränsning [P för SHL], så vi är i gott sällskap när vi tar upp ämnet.

---

## 6. Delningsbarhet och PDF

### 6.1 Vad konkurrenterna gör

- **Truity**: Big Five-rapporten (17–18 sidor, PDF eller online) [A] har per faktor "din poäng" i procent mot "genomsnittet för alla som gjort testet" på en stapel, en förklaring av hög/låg, "vetenskapen bakom" och "var du hamnar". Därefter "Personality Patterns": parvisa kombinationer av drag med namn som "Empathic Idealist" och "Even Keel" (kärna, relationer, socialt, kommunikation, känslor, motivation, produktivitet, belöning, självkänsla), sist "Traits in Action": inre liv, sociala liv, arbetsliv [P, exempelrapport]. Kombinationerna med namn är det som gör det delningsbart och läsvärt.
- **16Personalities**: varje resultat får en profil-URL (/profiles/…) och ett typnamn; delbarheten kommer från **typnamnet**, inte från siffrorna [A, en sparad exempel-URL; officiell dokumentation saknas].
- **Myers-Briggs** har "MBTI Shareables" och har annonserat enklare delning av typ [A, sidan omdirigerade].
- **Crystal, JobCannon**: **EJ VERIFIERAT**, ingen källa läst.

### 6.2 Format

- **Delningslänk (Open Graph)**: 1200 × 630 px, förhållande 1,91:1. LinkedIn rekommenderar 1,91:1, max 5 MB, JPG/PNG; 1200 × 627 nämns som minimum i flera guider [A, LinkedIns hjälpsida bekräftar förhållandet men den exakta minimistorleken är EJ VERIFIERAD]. LinkedIn läser og:title, og:image, og:description, og:url och cachar förhandsvisningen i cirka sju dagar; Post Inspector tvingar en ny hämtning [A].
- **Bild att ladda ner**: 1080 × 1350 (Instagram-flöde 4:5) och 1080 × 1920 (Stories, Reels-omslag, TikTok) [EJ VERIFIERAT i denna omgång, branschstandard].

### 6.3 Länkar och SEO

Länkar i sociala medier och LinkedIn-inlägg är normalt nofollow och ger lite direkt länkkraft [EJ VERIFIERAT, branschkunskap]. Värdet av delning ligger i trafik och varumärke. Delningssidan (t.ex. `/personlighet/delat/[token]`) bör vara `noindex` och peka till testets landningssida med en tydlig "Gör testet själv"-knapp, så att den inte blir tusentals tunna sidor i indexet [egen rekommendation]. Länkar från bloggar och portfolios är de som ger riktig länkkraft; en färdig "lägg till på LinkedIn under Licenser och certifieringar" är en möjlighet [EJ VERIFIERAT att LinkedIn accepterar det för den här typen av test].

---

## Rekommendation för vår resultatvy

### A. Normval (konkret)

1. **Byt från absoluta band till normjämförelse nu**, med en provisorisk norm: Kajonius (2017), svenska delurvalet ur Johnsons IPIP-NEO-120-data (N = 1 943), omräknat till vår skala:
   - Stabilitet M 59,2, SD 15,6
   - Utåtriktning M 57,7, SD 15,7
   - Öppenhet M 67,9, SD 11,9
   - Vänlighet M 68,7, SD 13,3
   - Samvetsgrannhet M 64,5, SD 14,4

   Facetter i det fördjupade testet: Kajonius & Johnson (2019), tabell A1, omräknad (amerikansk, saknas för Sverige).
2. **Gör den provisoriska normen till en sökandenorm** genom att flytta medelvärdet med Birkelands effekter: Samvetsgrannhet +0,45 SD (→ 71,0), Stabilitet +0,44 SD (→ 66,1), Öppenhet +0,13 (→ 69,4), Utåtriktning +0,11 (→ 59,4), Vänlighet oförändrad (68,7). Det är ett grovt antagande, men bättre än att jämföra jobbsökare med en ärlig befolkning.
3. **Bygg vår egen sökandenorm** per testversion. Börja blanda in den direkt med vikten n / (n + 200). Egen norm styr helt från **n ≈ 300 för domänerna** och **n ≈ 1 000 för facetterna**. Första genomförandet per konto, inga testkonton, inga protokoll som fallerar kvalitetskontrollen. Frys och versionera normen; spara normversionen med varje resultat.
4. **Beräkna själva SD och andelar i våra 51 (och kommande) svar** innan något går live. Med 46 av 51 höga på Vänlighet ser det ut som en takeffekt, och då hjälper ingen norm fullt ut. Påståenden med medel över cirka 4,3 är kandidater för omformulering i Bäckströms anda (neutralare, mindre uppenbart önskvärda).

### B. Skala och visning

- **Ta bort "X av 100"** överallt för användaren. Talet ser ut som ett betyg (och regeln "poäng ska förklaras" passar inte här, personlighet har ingen maxpoäng).
- **Fem nivåer per domän** byggda på stanine: 1–2 "Tydligt lägre än de flesta", 3–4 "Något lägre", 5 "Som de flesta", 6–7 "Något högre", 8–9 "Tydligt högre". Varje nivå har ett **eget polord i båda ändar**, i Alvas anda: t.ex. Samvetsgrannhet "Flexibel ↔ Strukturerad", Stabilitet "Känslig ↔ Lugn under press", Vänlighet "Rak ↔ Omtänksam", Utåtriktning "Eftertänksam ↔ Utåtriktad", Öppenhet "Beprövat ↔ Nytänkande".
- **Mätaren**: en horisontell skala med normfördelningen som ljus bakgrund, användarens läge som en markering med ett **osäkerhetsspann** (±0,74 SD för domäner). Inga siffror; vill någon se mer finns en "Så räknar vi"-ruta med percentilintervall ("ungefär som 60–80 % av jobbsökarna").
- **Facetter (Premium)**: bara tre nivåer (23/54/23), eftersom mätfelet är större.
- Femsegmentsmätaren i smakprovet (ceil(poäng/20)) byts mot samma stanine-baserade fem nivåer.

### C. Block i resultatet, i ordning

1. **Din profil i en mening + tre drag som sticker ut mest jämfört med andra jobbsökare** (störst |z|, inte högst råpoäng). Det är det som gör resultatet personligt och undviker Barnum-texter.
2. **Fem drag med nivåord och mätare.** Per drag: vad det betyder i jobbet, en styrka och en baksida.
3. **"Så kan ett rekryteringstest läsa dig"**: en mening per drag i rekryterarens perspektiv (befintliga LASNING-texter i smakprov-tolkning.ts, men knutna till de nya nivåerna).
4. **"Frågor du troligen får"**: 2–3 frågor för de drag som avviker från mitten, med ruta för eget STAR-exempel och länk till intervjuträningen.
5. **Din svarsstil**: jakande svar, extremsvar, inkonsekventa par; kort, neutral text och erbjudande om ny omgång om något slår till.
6. **Matcha mot en roll** (valfritt): välj yrke eller klistra in annons → vilka drag rollen brukar efterfråga, var du ligger, vad du ska förbereda. Ingen matchningsprocent.
7. **Om testet**: självskattning, jämförelsegrupp och normversion, mätfel, ett underlag av flera (ITC 2.8.4), ingen diagnos, giltighet cirka 18–24 månader (som SHL).
8. **Spara som PDF** och **Dela**.

### D. Gratis och Premium

| | Gratis (grundtestet, 50) | Premium (fördjupat, 120) |
|---|---|---|
| Fem drag, nivåord, mätare | Ja | Ja, med smalare osäkerhet |
| Tre drag som sticker ut | Ja | Ja |
| Så läser ett rekryteringstest dig | En mening per drag | Per drag och per facett, i SHL/Alva-språk |
| Frågor du troligen får | En per avvikande drag | Alla avvikande drag och facetter, MAP-stil, med STAR-mall |
| 30 facetter | Nej (visas låsta med namn) | Ja, tre nivåer |
| Svarsstil | Ja, kort (kvalitet är inte en säljfunktion) | Ja, med förklaring per index |
| Rollmatchning | En roll | Obegränsat, med jämförelse mellan roller |
| PDF | Kort version, 2 sidor | Full rapport |
| Jämförelse över tid | Nej | Ja, med normversion |
| Delningskort | Ja | Ja, fler motiv |

### E. PDF:en

**Gratis**, 2 sidor:
1. Profilmening, tre utstickande drag, fem mätare.
2. En fråga per avvikande drag, metodruta.

**Premium**, cirka 10–12 sidor:
1. Försättsblad med namn och datum.
2. Sammanfattning (ITC 2.8.9).
3. Fem drag, en halv sida vardera.
4. Facettöversikt.
5. Så kan ett rekryteringstest läsa dig.
6. Intervjuförberedelse med frågor och tomma STAR-rutor.
7. Rollmatchning.
8. Svarsstil.
9. Om testet: norm och version, mätfel, självskattning, giltighet, källor.

Inga råpoäng 0–100 i PDF:en heller; nivåord och mätare räcker, och samma visning överallt undviker förvirring. PDF:en är användarens egen och märks "Personligt dokument".

### F. Delningskortet

- **Visar**: valfritt förnamn, rubriken "Mina styrkor i jobbet", **2–3 polord** som användaren själv väljer bland sina utstickande drag, alltid den positiva formuleringen av respektive pol (en låg Stabilitet blir "Känslig för stämningar", aldrig "låg stabilitet"), jobbcoach.ai-märke, "Gör testet".
- **Visar aldrig**: siffror, percentiler, mätare med exakta lägen, svarsstil, facetter som användaren inte valt, något om Stabilitet om användaren inte själv väljer det.
- **Format**: OG 1200 × 630 för länken, nedladdning 1080 × 1350 och 1080 × 1920.
- **Delningssidan**: `noindex`, opt-in per delning, går att återkalla, egen token som inte avslöjar konto-id. Den publicerar personuppgifter på användarens begäran, så villkors- och integritetstexten behöver ägarens granskning innan den går live.

---

## Källor

Primärkällor jag läst själv:
- Kajonius, P. J., & Johnson, J. A. (2019). Assessing the structure of the Five Factor Model of Personality (IPIP-NEO-120) in the public domain. *Europe's Journal of Psychology*, 15(2), 260–275. https://pmc.ncbi.nlm.nih.gov/articles/PMC7871748/
- Kajonius, P. J. (2017). Cross-cultural personality differences between East Asia and Northern Europe in IPIP-NEO. *International Journal of Personality Psychology*, 3(1), 1–7. https://ijpp.rug.nl/article/viewFile/25634/23082
- Open Psychometrics, IPIP-FFM-data-8Nov2018 (rådata, egen beräkning). https://openpsychometrics.org/_rawdata/
- Sackett, P. R., Zhang, C., Berry, C. M., & Lievens, F. (2022). Revisiting meta-analytic estimates of validity in personnel selection. *Journal of Applied Psychology*, 107(11), 2040–2068. doi 10.1037/apl0000994
- Birkeland, S. A., m.fl. (2006). A meta-analytic investigation of job applicant faking on personality measures. *IJSA*, 14(4), 317–335 (abstract). https://digitalcommons.usf.edu/psy_facpub/2324
- International Test Commission (2013). ITC Guidelines on Test Use, v1.2. https://www.intestcom.org/files/guideline_test_use.pdf
- Assessio, MAP: Script for feedback. https://helpcenter2.assessio.com/hubfs/MAP%20feedback.pdf
- SHL, OPQ Universell kompetensrapport, svensk exempelrapport. https://service.shl.com/docs/Sample_Candidate_OPQ32UniversalCompetencyReport_Swedish.pdf
- Alva Labs, Interpretation guide for Alva's personality test. https://help.alvalabs.io/en/articles/10429517-interpretation-guide-for-alva-s-personality-test
- Truity, Sample Big Five Personality Test Report. https://www.truity.com/sites/default/files/fillpdf/sample_big_five_personality_test_report.pdf
- Bäckström, M. (2021). The NB5I. PsychArchives, doi 10.23668/PSYCHARCHIVES.4993. https://www.psycharchives.org/handle/20.500.12034/4421

Andrahandskällor:
- Johnson, J. A. (2014). *J Res Pers*, 51, 78–89. https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/163537/files/2023/07/IPIPNEO120.pdf (ej läst i detalj)
- Johnson, J. A. (2005). Ascertaining the validity of individual protocols from Web-based personality inventories. *J Res Pers*, 39, 103–129.
- Viswesvaran, C., & Ones, D. S. (1999), via Martínez & Salgado (2021). https://www.frontiersin.org/articles/10.3389/fpsyg.2021.732241
- Bäckström, M., Björklund, F., & Lindén, M. (2009). *J Res Pers*, 43(3), 335–344. https://lup.lub.lu.se/search/publication/c192de6e-52e3-4b15-9161-c1ea50ae5288
- Hogan, Interpreting HPI Subscales. https://www.hoganassessments.com/wp-content/uploads/2013/08/Interpreting_HPI_Subscales.pdf
- Saville Assessment, Example Professional Styles Expert Report och utbildningsmaterial. https://www.savilleassessment.com/wp-content/uploads/2024/01/Example-Professional-Styles-Expert-Report-V4.pdf
- Predictive Index, Factors. https://www.predictiveindex.com/learn/basics/factors/
- Aon, Rapporter til shapes. https://aonassessment.deskpro.com/en-US/kb/articles/rapporter-til-shapes
- DNV, Testcertifiering. https://www.dnv.com/se/services/testcertifiering/
- EFPA Test Review Model 2025. https://www.efpa.eu/efpa-test-review-model-version-2025
- NovoPsych, IPIP-NEO-120. https://novopsych.com/assessments/formulation/international-personality-item-pool-neo-120-item-version-ipip-neo-120/
- Dickson, D. H., & Kelly, I. W. (1985). *Psychological Reports*, 57(2), 367–382. https://cortecs.org/wp-content/uploads/2014/12/the-barnum-effect-in-personality-assessment-a-review-of-the-literature.pdf
- LinkedIn Help, Make your website shareable on LinkedIn. https://www.linkedin.com/help/linkedin/answer/46687
