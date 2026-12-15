# Färg eller djur ur Big Five: underlag och rekommendation

Researchrapport för jobbcoach.ai, 2026-12-15. Ingen juridisk rådgivning.

**Märkning av källor:**
- **[P]** = verifierat mot primärkälla (själva rapporten, registret eller originaltexten är läst).
- **[A]** = andrahand (sökresultatets sammanfattning, tredjepartsaggregat eller sekundär text). Ska kontrolleras innan det citeras utåt.
- **[E]** = egen mätning eller egen slutsats.

---

## 0. Vad vi mäter i dag (repot, origin/main)

- Grundtestet är IPIP-NEO-50 med 10 påståenden per faktor, varav 5 omvända (`src/lib/personalityTest/itemsGrund.ts`). Det avancerade testet är IPIP-NEO-120 med 30 delfaktorer (`types.ts`). Smakprovet utan konto har 20 påståenden, alltså 4 per faktor (`src/lib/personlighet/smakprov-pastaenden.ts`).
- Poängen är **råpoäng** omräknade till 0–100, där 50 betyder att man svarat neutralt i snitt. Poängen är inte normerad mot någon befolkning (kommentaren i `scoring.ts` säger detta uttryckligen). Banden är låg under 40, mitten 40–69 och hög från 70 (`insights.ts`, `bandFor`).
- **Egen mätning [E]** (en läsfråga mot Supabase, slutförda sessioner, testkonton inte bortrensade, litet n):

| Test | n | Utåtriktning medel (sd) | Vänlighet medel (sd) | r(E,A) | E≥50 & A≥50 |
|---|---|---|---|---|---|
| Grund (50) | 53 | 65,2 (14,3) | 77,3 (10,3) | 0,33 | 45 av 53 (85 %) |
| Avancerad (120) | 4 | 65,5 | 71,5 | 0,70 | 3 av 4 |
| Smakprov (20) | 14 | 60,3 (13,5) | 63,1 (15,7) | 0,41 | 11 av 14 |

**Slutsats för hela rapporten:** Om vi delar vid råpoäng 50 hamnar nästan alla i samma kvadrant, den varma och sociala. Det beror på att folk i regel håller med om vänliga påståenden. Medelvärdena ligger därför långt över 50, särskilt på Vänlighet. En färgindelning måste alltså delas vid **befolkningens mitt**, inte vid skalans mitt (se Rekommendation). Samma skevhet gäller troligen dagens band: de flesta får "Hög" på Vänlighet.

---

## 1. Färgmodellerna

### 1.1 DISC (Marston 1928 och efterföljare)

**Teori.** William Moulton Marston beskrev i *Emotions of Normal People* (1928) fyra känslomässiga beteendemönster: Dominance, Inducement, Submission och Compliance. Marston gjorde inget test. Det första frågeformuläret byggdes 1956 av Walter Clarke, och hans benämningar blev Dominance, Influence, Steadiness, Conscientiousness/Compliance. [A, återgivet i Truitys tekniska rapport: [Truity DISC Tech Report](https://www.truity.com/public/documents/TechReport-DISC.pdf)]

Marston själv använde inga färger. Färgerna kom senare och används olika av olika säljare. Dan Katz skriver i Folkvett att de fyra färgtyperna "uppstår" hos Marston. Det stämmer inte med Marstons bok, och det är ett fel i kritiken. [E]

**Dagens versioner.**
- **Everything DiSC (Wiley, tidigare Inscape Publishing):** åtta skalor runt en cirkel (circumplex). Den lodräta axeln går från aktiv/snabb (D, i) till eftertänksam/lugn (S, C). Den vågräta går från ifrågasättande/skeptisk (D, C) till accepterande/varm (i, S). Skaldefinitionerna finns i rapporten: D = "direct, dominant", i = "interactive, influencing", S = "accommodating, steady", C = "private, conscientious … analytical, reserved", CD = "questioning, skeptical". [P: [Everything DiSC Research Report](https://www.itda.com/Wiley/Everything_DiSC/Everything_DiSC_Research_Report.pdf), s. 4–5]
- **Extended DISC, Thomas International PPA, TTI Success Insights:** säljs alla som DISC-baserade. Thomas PPA bygger enligt säljaren på Marstons DISC [A: [thomas.co/assessments/ppa](https://www.thomas.co/assessments/ppa)]. Inga oberoende granskningar av dessa lästes inom ramen för uppdraget.
- **Truity:** eget DISC-test med egna namn (Drive, Influence, Support, Clarity), axlarna Active–Receptive och Skeptical–Agreeable, 38 frågor och N = 43 516 i reliabilitetsanalysen. [P: Truity Tech Report]

**Forskningsläge.**
- **Reliabilitet:** säljarnas egna rapporter visar god reliabilitet. Everything DiSC anger median alfa 0,87 och median test–retest 0,86 [P, Everything DiSC Research Report s. 23]. Insights Discovery anger test–retest 0,81–0,87 för de fyra färgerna, N ≈ 33 000 [A: [Insights validity factsheet](https://admin.insights.com/media/1169/insights-discovery-validating-the-system.pdf)].
- **Validitet:** det finns nästan bara säljarnas egna rapporter, inte granskade studier. Ingen DISC- eller färgmodell hittades bland testerna som är certifierade i Sverige (se 1.5). 123test skriver själva att DISC är spritt "despite the lack of rigorous scientific validation". [P: [123test, DISC vs. Big Five (Dekker & van Thiel 2021)](https://www.123test.com/content/disc-vs-big-five-123test.pdf), s. 13]
- **Typindelning:** kritiken gäller främst att mätvärden som är kontinuerliga görs om till typer. Everything DiSC säger själv att en person nära mitten av cirkeln "find it fairly easy to relate to the priorities of other styles" [P, s. 4]. Typen är alltså ett grovt mått och inte en egenskap man har eller saknar.

### 1.2 Insights Discovery

- Bygger enligt Insights på Jungs typteori, med fyra "färgenergier": Fiery Red, Sunshine Yellow, Earth Green och Cool Blue. [A: [info.insights.com/discovery-four-colours](https://info.insights.com/discovery-four-colours), [developers.insights.com/discovery-model](https://developers.insights.com/discovery-model)]
- Reliabiliteten enligt egen faktablad redovisas ovan. En brittisk organisationspsykolog återger i ett LinkedIn-inlägg att British Psychological Society:s testrecension gav en och en halv stjärna av fem för kriterievaliditet. [A, sekundärt. Originalet från BPS är inte läst och ska kontrolleras innan det citeras.]

### 1.3 Thomas Eriksons fyra färger (*Omgiven av idioter*, 2014)

- Boken bygger på DISC/DISA med färgerna röd, gul, grön och blå. Erikson säljer i dag ett "officiellt" DISC-test för 149 USD med en rapport på 22 sidor. [A: [surroundedbyidiots.com/store/product/disc-assessment](https://www.surroundedbyidiots.com/store/product/disc-assessment/)] Penguins förlagssida beskriver färgerna som "a simple but powerful way to understand people's behaviour" [P: [Penguin AU](https://www.penguin.com.au/articles/4271-quiz-which-colour-are-you-from-surrounded-by-idiots)].
- **Årets förvillare 2018:** Vetenskap och Folkbildning (VoF) utsåg Erikson till Årets förvillare 2018. Utnämningen tillkännagavs i januari 2019. [A: [ECSO, Swedish Skeptics Awards 2018](https://www.ecso.org/news/swedish-skeptics-awards-for-2018/), [VoF-bloggen](https://www.vof.se/blogg/tag/thomas-erikson)]. Svaret från Erikson, ungefär "psykologi är ingen exakt vetenskap", finns återgivet hos SVT [A: [SVT Kultur](https://www.svt.se/kultur/arets-forvillare-om-kritiken-psykologi-ingen-exakt-vetenskap)].
- **Dan Katz, Folkvett 2019:1** (engelsk version 2020, redigerad av David Sumpter) [P: [vof.se, SurroundedByIdiots_Katz.pdf](https://vof.se/wp-content/uploads/2020/01/SurroundedByIdiots_Katz.pdf); svensk original: [Katz-Erikson-19-1.pdf](https://www.vof.se/wp-content/uploads/2019/07/Katz-Erikson-19-1.pdf)]:
  - Modellen kallas "pseudoscientific nonsense". Katz skriver att det i princip saknas forskning om att DISC fungerar, och att även den svenska DISC-återförsäljaren IPU uppgav att inga vetenskapliga artiklar publicerats.
  - Katz uppger att Erikson inte finns i Ladok med namn och födelsedatum. Eriksons bakgrund är försäljning, först på Nordea och sedan som säljutbildare. Han kallar sig "beteendevetare", och den titeln är inte skyddad i Sverige.
  - Katz uppger också att Erikson felaktigt sa till tidningen Filter att Katz stödde titeln. Filters granskning sommaren 2018 heter [magasinetfilter.se/granskning/omgivenavidioti](https://magasinetfilter.se/granskning/omgivenavidioti/) [länken är hämtad ur Katz referenslista, artikeln är inte läst].
  - **Vår bedömning [E]:** Katz har överlag stöd, men två saker är överdrivna eller felaktiga. Det finns säljarrapporter om DISC (se 1.1), även om de inte är granskade. Och färgerna kommer inte från Marston.
- **Eriksons egna svar** finns på [thomaserikson.com/sv/2018/…filter](https://thomaserikson.com/sv/2018/medanledningavpubliceringimagasinetfilter2018/) och [thomaserikson.com/sv/2019/…disc-disa](https://thomaserikson.com/sv/2019/medanledningavkritikgallandediscdisametoden/) [länkar ur Katz referenslista, ej lästa].

### 1.4 Övrig svensk debatt

- **Bo Melin, professor i arbetspsykologi vid KI:** han kallar färgmodellen "djupt provocerande" och säger att "det vetenskapliga underlaget är noll och intet". Han varnar för etiketten "en blå person". Han är även försiktig med femfaktormodellen: "Testet är inte tillräckligt känsligt för att säga något på individnivå." [P: [KI, Nyfiken på personlighet](https://ki.se/forskning/nyfiken-pa-personlighet), ursprungligen Medicinsk Vetenskap nr 2/2019]
- **Magnus Lindwall, professor vid Göteborgs universitet**, i Akavias pressmeddelande 2021-04-08: "Om ett test resulterar i att du blir en typ eller en viss färg" har det lite med vetenskap att göra. [P: [Via TT/Akavia](https://via.tt.se/pressmeddelande/3296654/personlighetstester-hur-vetenskapliga-ar-de?publisherId=3235792)]
- **Psykologförbundet:** inget eget uttalande om DISC eller Erikson hittades. Det ska sägas rakt ut: avsaknaden betyder inte att förbundet godkänner modellen.

### 1.5 Svensk rekrytering och testgranskning

- **Certifiering:** DNV certifierar tester enligt EFPA:s granskningsmodell, för utveckling och/eller urval [P: [dnv.com/se/services/testcertifiering](https://www.dnv.com/se/services/testcertifiering/)]. Enligt Akavia 2021 fanns 14 certifierade personlighetstester, alla byggda på femfaktormodellen. Certifiering av testanvändare sköts av STP, som hör till Psykologförbundet [P: Akavia-pressmeddelandet]. Att DNV tog över testgranskningen från STP 2015 är [A] och inte kontrollerat mot DNV. Katz hänvisar till en STP-granskningsrapport om Thomas PPA från 2004 [A, rapporten är inte hittad].
- **Offentlig upphandling, Adda 2024 (Arbetspsykologiska tester):** kravet är ett "Personlighetstest baserat på femfaktormodellen (Big Five)". Tester ska vara "granskade enligt EFPA:s riktlinjer" med certifikat från ett oberoende organ, till exempel DNV. [P: [Adda, krav på tjänsten, delområde 1](https://www.adda.se/globalassets/2.-upphandling-ramavtal/1.-ekonomi-hr/hr/arbetspsykologiska-tester-2024/krav-pa-tjansten-delomrade-1-arbetspsykologiska-tester-2024.pdf)] Det är det tydligaste beviset på var branschen står: i offentlig rekrytering gäller Big Five, inte färger.
- **Används färgerna ändå?** KI skriver att DISA/DISC "har använts av både företag och myndigheter i samband med rekryteringar" [P, KI]. Testgorilla säljer ett svenskt DISC-test till arbetsgivare [A: [testgorilla.com/sv](https://www.testgorilla.com/sv/testbibliotek/personlighet-och-kultur/testet-disc/)]. Hur vanligt det är i dag har vi ingen siffra på.

---

## 2. Djurmodellerna

| Modell | Djur | Ursprung | Status |
|---|---|---|---|
| Smalley & Trent | Lejon, bäver, utter, golden retriever | *The Two Sides of Love*, Gary Smalley och John Trent (Tyndale House). Utgivningsår 1990 eller 1999 uppges olika, inte verifierat. Kristen familjelitteratur. | Ingen psykometri hittad. Kopplas i sekundärkällor till DISC: lejon = D, utter = I, golden retriever = S, bäver = C. [A: [Focus on the Family/Jim Daly](https://jimdaly.focusonthefamily.com/how-to-understand-your-personality-type), [Upworthy](https://www.upworthy.com/?p=246543), [YourTango](https://yourtango.com/self/personality-test-reveals-lion-beaver-otter-golden-retriever)] |
| DOPE | Duva, uggla, påfågel, örn | Tillskrivs Gary Couture och bygger på Marston [A: [DOPE-handout](https://www.newdemocracy.com.au/wp-content/uploads/2025/09/DOPE-test-handout.pdf), [Everand](https://www.everand.com/book/194103757/DOPE-Bird-Personality-Type-Test-Applying-Personality-Theories-in-a-Fun-Memorable-and-Quick-Assessment)] | Ingen psykometri. Används som övning på kurser. |
| Merrick Rosenberg | Örn, papegoja, duva, uggla | DISC-variant med fåglar (boken *Taking Flight!*) [A] | Kommersiellt, ingen oberoende validering hittad. |
| Merrill & Reid, Social Styles (inga djur) | Driver, Expressive, Amiable, Analytical | *Personal Styles & Effective Performance* (1981). Axlarna är självhävdelse (assertiveness) och lyhördhet (responsiveness). [A: [Routledge](https://www.routledge.com/Personal-Styles--Effective-Performance/Merrill-Reid/p/book/9780801968990), [toolshero](https://www.toolshero.com/communication-skills/merrill-social-styles-model/)] | Samma tvåaxelslogik som DISC. Visar att 2×2-modellen är gemensam egendom. |
| Nöjesquiz ("spirit animal", "inner animal") | Varierar | JobCannon (sv), IDRlabs m.fl. [A: [jobcannon.io/sv/tests/spirit-animal](https://jobcannon.io/sv/tests/spirit-animal)] | Kallas själva underhållning eller självreflektion. |

**Slutsats [E]:** Inget djursystem har eget vetenskapligt stöd. De stora uppsättningarna är DISC i förklädnad. De två mest kända (lejon/bäver/utter/golden retriever och örn/påfågel/duva/uggla) förknippas med bestämda böcker och säljare och bör inte lånas som helhet.

---

## 3. Empirisk koppling mellan DISC och Big Five

### 3.1 Everything DiSC mot NEO PI-R

Källa: Inscape/Wiley, Everything DiSC Research Report, Appendix 4, N = 694. [P]

Tabellens kolumner kom förskjutna ur pdf:en. Ordningen nedan är rekonstruerad och kontrollerad mot rapportens löptext, där bland annat C–Order 0,07 och DI–Achievement Striving 0,48 står utskrivna.

| Faktor | DI | i | iS | S | SC | C | CD | D |
|---|---|---|---|---|---|---|---|---|
| Neuroticism | −,31 | −,29 | −,26 | −,12 | ,26 | ,31 | ,28 | −,10 |
| **Extraversion** | ,45 | **,69** | ,52 | ,10 | −,57 | **−,63** | −,34 | ,15 |
| Openness | ,27 | ,10 | ,06 | −,05 | −,27 | −,10 | −,03 | ,10 |
| **Agreeableness** | −,40 | −,01 | ,52 | **,67** | ,35 | −,05 | −,48 | **−,58** |
| Conscientiousness | ,26 | ,09 | ,00 | −,07 | −,27 | **,11** | −,11 | ,10 |

Delfaktorer som visar logiken [P, löptext och tabeller 10–17]:
- **D:** Compliance (A4) −,63, Agreeableness −,58, Assertiveness (E3) ,55.
- **DI:** Assertiveness ,68, Excitement Seeking ,51, Achievement Striving ,48.
- **S:** Agreeableness ,67, Compliance ,65.
- **C:** introversion. Rapporten skriver själv att Conscientiousness ,11 och Order ,07 var "smaller than expected". C-skalan mäter ett "reserved, methodical, analytical" sätt snarare än ordningssinne.

### 3.2 123test, oberoende replikering

Källa: Dekker och van Thiel (2021) [P]. Svarande som gjort både DISC- och Big Five-testet på 123test.com. Texten säger "9000+", men demografitabellen räknar 1 411. Oklart vilket n korrelationerna bygger på.

| | O | C | E | A | N |
|---|---|---|---|---|---|
| D | ,19 | ,00 | **,34** | **−,39** | −,11 |
| I | ,16 | −,06 | **,54** | ,07 | −,30 |
| S | −,17 | ,07 | −,28 | **,43** | ,01 |
| C | −,20 | −,02 | **−,62** | −,01 | **,39** |

Författarnas slutsats: "The four DISC dimensions are blends of roughly two Big Five factors each", och Öppenhet och Samvetsgrannhet är svagt representerade. Notera ett fel i deras egen sammanfattning: där står att D är "lower Extraversion", men deras tabell visar +,34. [E]

### 3.3 Övriga

- **Jones & Hartley (2013)**, *American Journal of Business Education* 6(4), 459–470, doi 10.19030/ajbe.v6i4.7945. Sammanfattningen lästes [P: [clutejournals.com](https://clutejournals.com/index.php/AJBE/article/view/7945)], men fulltexten gick inte att hämta (403). Inga siffror härifrån. 123test kallar den "small-scale".
- **Gehrig & Bonnstetter (TTI, 2017):** jämför TTI:s DISC med BFI och skriver att instrumenten "are not measuring the same constructs" [A].
- **Teoretisk bakgrund:** McCrae & Costa (1989), JPSP 56(4), 586–595, visar att Extraversion och Vänlighet spänner upp samma plan som det interpersonella cirkelmåttet (dominans × värme), fast vridet ungefär 45° [A: [Duke Scholars](https://scholars.duke.edu/publication/1458451); vinkeln återgiven sekundärt].

### 3.4 Vad det betyder för en mappning [E]

1. **DISC-planet är i praktiken Big Fives plan Utåtriktning × Vänlighet.** Båda studierna pekar åt samma håll:
   - i ≈ hög E (r ,54–,69)
   - C ≈ låg E (−,62/−,63)
   - S ≈ hög A (,43/,67)
   - D ≈ låg A (−,39/−,58) plus självhävdelse
2. **Big Fives axlar ligger på diagonalen i DISC-cirkeln.** Kvadranterna i E × A motsvarar därför DISC:s blandstilar DI, iS, SC och CD. Det är också där de populära färgbilderna faktiskt sitter:
   - hög E + låg A = drivande, rak, tar plats ("röd")
   - hög E + hög A = social, varm, entusiastisk ("gul")
   - låg E + hög A = lugn, stöttande, tålmodig ("grön")
   - låg E + låg A = reserverad, granskande, saklig ("blå")
3. **Styrkan:** korrelationerna ligger på 0,4–0,7. Det är tydligt men långt ifrån identiskt, och en del av variansen i DISC fångar vi inte. Vi kan därför säga "liknar" men aldrig "är samma som" eller "ger samma resultat som ett DISC-test".
4. **Viktigaste fallgropen: blå är inte samvetsgrannhet.** Populärt beskrivs blå som noggrann och strukturerad, men DISC-C korrelerar nära noll med Samvetsgrannhet (,11 resp. −,02). Om vi beskriver vår blå som "noggrann" utifrån E × A påstår vi något vi inte mätt. Noggrannhet får bara nämnas utifrån personens faktiska poäng på Samvetsgrannhet.

---

## 4. Juridik: varumärken och upphovsrätt

**Registren:** EUIPO och PRV gick inte att söka maskinellt. TMview avvisade anropet och Bing/DuckDuckGo blockerade. **Ingen EU- eller svensk registrering är alltså kontrollerad.** Det som står nedan bygger på USPTO och andrahandsaggregat. En manuell sökning i [EUIPO eSearch plus](https://euipo.europa.eu/eSearch/), [TMview](https://www.tmdn.org/tmview/) och [PRV:s varumärkesdatabas](https://www.prv.se/sv/varumarken/) behövs före lansering för: DISC, DiSC, Everything DiSC, Extended DISC, Insights Discovery, de fyra Insights-färgnamnen, Omgiven av idioter och Surrounded by Idiots.

| Benämning | Vad vi hittat | Status |
|---|---|---|
| "DISC" (ord), USA | Reg. 2028076, ägare Inscape Publishing LLC, klass 16 (tester, manualer) och 41 (kurser). Förnyad 2017, aktiv. | [P: [USPTO TSDR](https://tsdr.uspto.gov/statusview/rn2028076)]. Att Inscape ägs av Wiley är [A]. |
| "DiSC" (stiliserat, litet i), USA | Reg. 4042151, Inscape Publishing LLC, klass 42 | [P: [USPTO TSDR](https://tsdr.uspto.gov/statusview/rn4042151)] **Avregistrerad 2022-04-29** (ingen Section 8-förklaring). Andra DiSC-registreringar, t.ex. 4109824 (cirkel med DiSC), finns enligt Justia [A]. |
| "COOL BLUE FIERY RED SUNSHINE YELLOW EARTH GREEN", USA | Reg. 4453289, sammansatt märke där färgerna ingår i skyddet. Insights Group har även ser. 77464297. | [A: [Justia](https://trademark.justia.com/857/18/cool-blue-fiery-red-sunshine-yellow-earth-85718057.html), [Justia ägarlista](https://trademark.justia.com/owners/the-insights-group-limited-1528772)] |
| "Discovery", "Insights Wheel" | Insights uppger att de är registrerade varumärken | [A, Insights eget material] |
| "SURROUNDED BY IDIOTS", USA | Reg. 5572889, registrerad (ingiven 2016). Ägare inte bekräftad. | [A: [Justia](https://trademarks.justia.com/871/99/surrounded-by-87199856.html)] |
| "Omgiven av idioter" | Ingen registrering hittad, men inte kontrollerat i PRV eller EUIPO | Okänt |
| "NERIS Type Explorer®" (16Personalities) | Registrerat enligt 16Personalities | [P: [16personalities.com/for-ai](https://www.16personalities.com/for-ai)] |

**Upphovsrätt och praxis (egen tolkning [E]):**
- **Idéer och modeller skyddas inte, bara uttryck.** Tvåaxelsmodellen, fyra kvadranter och färgerna röd/gul/grön/blå som sådana används fritt av Truity, 123test, TTI, Thomas, Extended DISC och Merrill & Reid. Truity är ett direkt prejudikat i branschen: de byggde DISC med egna namn (Drive, Influence, Support, Clarity).
- **Marstons bok från 1928** är fri i EU sedan 2018 (Marston dog 1947, och skyddet gäller i 70 år efter dödsåret). I USA är verk från 1928 fria sedan 2024-01-01. [E, baserat på allmänna skyddstider]
- **Eriksons text är skyddad.** Hans typbeskrivningar, frågor, listor och formuleringar får inte kopieras eller parafraseras nära. Vi skriver egna beskrivningar ur våra egna poäng.
- **Att nämna boken eller DISC beskrivande** i en artikel ("du kanske känner igen färgerna från *Omgiven av idioter*") är vanligen tillåtet som referens, så länge det inte antyder samarbete eller ursprung. Det får inte stå i produktnamn, sidtitel för testet, delningsbild eller annonser.

**Ska undvikas:** DISC eller DiSC i namnet på vår funktion; Insights fyra färgnamn och deras hjul; Eriksons formuleringar och illustrationer; ordet "officiell"; logotyper eller cirkelgrafik som liknar Everything DiSC:s; uppsättningarna lejon/bäver/utter/golden retriever och örn/påfågel/duva/uggla som helhet.

---

## 5. Hur andra gör

- **16Personalities (NERIS):** fyrbokstavskoder med namn ("the Architect"), egna illustrationer per typ och procent per egenskap. Ramverket kallas eget och är inte MBTI: "Do not treat 16Personalities and MBTI as interchangeable". De har tydliga ärlighetsformuleringar: typen ska inte presenteras som "a diagnosis, a fixed destiny, or a deterministic prediction", och tjänsten är inte "hiring or employment screening". Bilden de använder är "a mirror, not a cage". [P: [16personalities.com/for-ai](https://www.16personalities.com/for-ai)] Att resultatkorten och avatarerna gör testet delningsbart är vår iakttagelse och inte källbelagt. [E]
- **Truity:** publicerar en teknisk rapport med reliabilitet och N, och använder egna DISC-namn. [P]
- **Crystal:** förutsäger DISC ur text och uppger själv 80–95 % träffsäkerhet. Oberoende granskningar visar att resultatet varierar med indata. Ett varnande exempel på överdrivna påståenden. [A: [crystalknows.com/how-crystal-works](https://crystalknows.com/how-crystal-works), [arXiv 2201.09151](https://www.arxiv.org/pdf/2201.09151)]
- **Penguin (Eriksons förlag):** presenterar färgerna som ett ramverk för kommunikation. Enligt sekundärkälla kallas deras quiz en grov uppskattning. [P/A]
- **Svenska färg- och djursajter** (JobCannon sv, bloggar som synvinkeln.se, bossbloggen.se och hinthint.se) skriver i regel ingen ärlighetstext, eller bara "för nöjes skull". JobCannon kallar sina aura- och djurquiz självreflektion och "inte ett validerat instrument". [A]

**Vad som gör dem delningsbara [E]:**
1. En identitet i ett ord (namn, färg, kod).
2. En egen bild per typ.
3. En positiv men igenkännbar beskrivning med både styrkor och en ärlig baksida.
4. Ett jämförelseögonblick ("vad är du?"), alltså en enkel länk som en vän kan göra testet via.
5. Ett kvadratiskt och ett stående (story) kort utan känsliga detaljer.

---

## 6. Svensk sökefterfrågan

- **Volymer:** inga exakta volymer hittades. Keyword Planner, Ahrefs och Semrush fanns inte tillgängliga. Ägaren bör ta fram dem.
- **Search Console för jobbcoach.ai [E, mätt 2026-06-16 till 2026-12-13]:** inga visningar alls på sökningar med färg, DISC, DISA, djur, Erikson eller idioter. Vi syns för "map personlighetstest" (pos 2–7), "personlighetstest rekrytering" (pos 44–66), "big five test svenska" (pos 42) och "personlighetstest gratis" (pos 23). Vi börjar alltså från noll i färgklustret.
- **SERP:** automatisk hämtning av svenska Google- och Bing-resultat blockerades, så SERP-bilden nedan kommer från webbsökningar med amerikanskt index och är ungefärlig [A]:
  - **"vilken färg är du/jag":** bloggar och livsstilssidor dominerar, t.ex. [bossbloggen.se](https://www.bossbloggen.se/omgiven-av-idioter-vilken-farg-ar-du/), [synvinkeln.se](https://synvinkeln.se/blogg/vilken-farg-ar-du/), [hinthint.se](https://hinthint.se/halsa/gratis-personlighetstest-vilken-farg-ar-jag/), [nolingo.se](https://www.nolingo.se/vilken-farg-ar-du/), [offentligdebatt.se](https://offentligdebatt.se/livsstil/vilken-farg-ar-du/), [johannanordstrom.se](https://johannanordstrom.se/personlighetstest/). Nästan alla knyter an till Erikson/DISC. **Sökningen har delad avsikt:** "vilken färg är jag" ger också färganalys och färgsäsong för kläder och smink (t.ex. [jobcannon.io/sv/tests/color-season](https://jobcannon.io/sv/tests/color-season)). En sida som ska ranka bör därför säga "personlighet" redan i titeln.
  - **"färgtest personlighet":** JobCannons aurafärgtest (sv) och True Colors-sidor på engelska.
  - **"DISC test gratis":** [jobcannon.io/sv/tests/disc](https://jobcannon.io/sv/tests/disc), [testgorilla.com/sv](https://www.testgorilla.com/sv/testbibliotek/personlighet-och-kultur/testet-disc/), [utbildning.se, DISC-test](https://www.utbildning.se/inspiration/kunskapstest/disc-test-14839), everythingdisc.com och disc.institute.
  - **"djurtest personlighet":** JobCannons spirit animal och inner animal (sv) samt engelska lejon/bäver-sidor. Svenska djursidor är få, vilket tyder på låg efterfrågan. [E, ej mätt]
- **Konkurrenten JobCannon** täcker alla fyra kluster på svenska med maskinöversatta quiz. Det är samma mönster som Resumaker (se minnet).

---

## Rekommendation

### Färg, djur eller båda?

**Gör färg. Djur, om alls, bara som bild till färgen och inte som en egen modell.**
- Efterfrågan och igenkänning i Sverige finns kring färger (Erikson har gjort röd/gul/grön/blå till allmängods i språket). Djurtest har svag svensk efterfrågan och inget eget innehåll att stå på.
- Två parallella typsystem ger dubbelt så många stereotyper och dubbelt så mycket text att hålla ärlig.
- Vill vi ha djur är det bäst att ge varje färg en egen illustrerad figur, med svenska djur som inte tillhör någon känd uppsättning.
  - Undvik lejon, bäver, utter, golden retriever, örn, påfågel, papegoja, duva och uggla.
  - Exempel att pröva hos copy och design: röd lodjur, gul ekorre, grön älg, blå grävling.
  - Pröva varje val mot nedsättande bibetydelser (räv = slug, åsna = envis).
  - Detta är förslag, inte färdiga beslut.

### Mappningen, konkret

**Axlar:** Utåtriktning (E) och Vänlighet (A), samma 0–100-poäng som i profilen. Inga andra faktorer avgör färgen.

**Steg 1. Normera (krav, annars hamnar 85 % i gul).**
- `zE = (E − medelE) / sdE` och `zA = (A − medelA) / sdA`.
- Mitt och spridning ska vara **per test** (50, 120 och smakprovet), eftersom fler frågor ger annan spridning.
- **Startvärden** från vår data, tills vi har n ≥ 500 per test:
  - 50-frågorstestet: E 65/14, A 77/10.
  - Smakprovet: E 60/14, A 63/16.
  - 120-frågorstestet: använd 50-frågorsvärdena tills egna finns.
- Komplettera med Johnsons öppna IPIP-normer (OSF) som kontroll. Uppdatera värdena kvartalsvis, uteslut testkonton och logga vilken normversion varje resultat räknades med.

**Steg 2. Avstånd från mitten.** `r = √(zE² + zA²)`.
- **r < 0,5 → "Mittemellan".** Ingen huvudfärg. Kortet visar alla fyra svagt med markören nära mitten och texten "Du rör dig lätt mellan stilarna". Everything DiSC använder samma logik (s. 4).
- Gränsen 0,5 sd motsvarar ungefär ett standardmätfel. Med alfa ≈ 0,8 på 10 frågor blir SEM ≈ 0,45 sd, och för smakprovet med 4 frågor är det större.

**Steg 3. Färg ur vinkeln** `θ = atan2(zA, zE)`. Huvudfärgen bestäms av kvadranten:
- **Röd:** zE ≥ 0, zA < 0 (tar plats, rak, ifrågasättande)
- **Gul:** zE ≥ 0, zA ≥ 0 (social, varm, entusiastisk)
- **Grön:** zE < 0, zA ≥ 0 (lugn, stöttande, lyssnande)
- **Blå:** zE < 0, zA < 0 (reserverad, saklig, granskande)

**Steg 4. Blandning nära en axel.**
- Om |zE| < 0,35 eller |zA| < 0,35 (alltså närmare än ungefär 20° från en axel) visas **två färger** i ordning: först den egna kvadranten, sedan grannkvadranten. Exempel: "Gul med inslag av grön".
- Det är ärligare än att tvinga fram en färg och stämmer med att de flesta ligger nära mitten.

**Steg 5. Smakprovet.** Med 4 frågor per faktor bör mittzonen vara bredare (r < 0,6). Kortet ska säga "preliminär färg, gör hela testet för en säkrare placering". Det leder också naturligt vidare till konto.

**Steg 6. Det färgen inte visar.**
- Under färgen står alltid en rad med de tre andra faktorerna (Öppenhet, Samvetsgrannhet, Stabilitet) och länken "Se hela profilen".
- Ord som "noggrann" och "strukturerad" får bara användas om personens Samvetsgrannhet är hög, aldrig för att färgen är blå.

**Att väga in:** E och A samvarierar positivt (r 0,33–0,41 hos oss). Även efter normering blir gul och blå därför vanligare än röd och grön. Det är verkligt och ska inte döljas. Visa gärna "X % av dem som gjort testet har samma färg" när underlaget räcker.

**120-frågorstestet** kan skärpa texten, men inte placeringen. Ett exempel är röd med hög Självhävdelse (E3) jämfört med röd med låg Medgörlighet (A4). Placeringen ska vara samma regel för alla test.

### Säkra egna namn (förslag)

- **Rubrik:** "Din färg", "Färgen i din profil", "Vilken färg är du? (ur Big Five)".
- **Typnamn:** beskrivande svenska namn som inte finns hos Insights, Erikson eller DISC-säljarna, t.ex. Röd "Pådrivaren", Gul "Samlaren", Grön "Stöttan", Blå "Granskaren". Arbetsnamn som copy ska pröva, och de ska sökas i PRV/EUIPO före lansering.
- **Färgerna:** rött, gult, grönt och blått i vår egen palett och egen grafik. Inga Insights-ord (Fiery, Sunshine, Earth, Cool) och inget fyrdelat hjul i deras stil.

### Ärliga formuleringar (att utgå från)

- "Färgen är en förenklad bild av två av dina fem Big Five-mått: hur utåtriktad du är och hur rak eller medgörlig du är mot andra."
- "Färgerna liknar dem du kanske känner igen från DISC och *Omgiven av idioter*, men det här är vår egen indelning ur ett annat, bättre beforskat test. Det är inte ett DISC-test." Den här meningen hör hemma i förklaringstexten, inte i rubriken eller delningsbilden.
- "Mätvärdena är glidande skalor och inga lådor. Ligger du nära mitten kan du hamna i en grannfärg nästa gång."
- "Färgen säger inget om hur bra du är på ett jobb. Se den som ett samtalsunderlag."
- På delningskortet räcker en kort rad: "Förenklad bild ur Big Five, jobbcoach.ai".

### Det vi absolut inte får påstå

1. Att det är ett DISC-test, ger DISC-profil, motsvarar Everything DiSC, Insights eller Eriksons färger, eller att det är "officiellt".
2. Att färgen är vetenskapligt validerad. Det är Big Five-måtten som har forskningsstöd, inte vår färgindelning.
3. Att färgen förutsäger arbetsprestation, passar för vissa yrken, ska användas i urval eller att arbetsgivare letar efter en viss färg.
4. Att människor "är" en färg, eller att 80 % har två färger (Eriksons siffra, utan stöd).
5. Att blå betyder noggrann eller strukturerad, eller att någon färg betyder smartare, sämre eller "psykopat".
6. Procent eller percentil mot "befolkningen" innan vi har riktiga normer. Säg "jämfört med andra som gjort testet hos oss".
7. Något om hur andra färger "ska hanteras". Det var Eriksons kärna och kritikernas huvudinvändning (Melin: risken med "en blå person").

### Före lansering

1. Manuell sökning i PRV, EUIPO och TMview på listan i avsnitt 4, plus våra egna typnamn.
2. Läs Filters granskning och BPS-recensionen av Insights i original om vi ska citera dem.
3. Ta fram sökvolymer för klustret ("vilken färg är jag", "färgtest personlighet", "disc test gratis", "djurtest") och kontrollera den svenska SERP:en manuellt.
4. Räkna om normvärdena på data utan testkonton när n växer, och kontrollera att fördelningen på färgerna är rimlig innan funktionen syns för alla.
5. En sidofråga från undersökningen: dagens band (40/70 på råpoäng) gör sannolikt att nästan alla får "Hög" Vänlighet. Det bör ses över separat.

---

## Källförteckning

**Primärkällor (lästa)**
- Inscape Publishing/Wiley, *Everything DiSC Research Report for Adaptive Testing Assessment* (2007–2012): https://www.itda.com/Wiley/Everything_DiSC/Everything_DiSC_Research_Report.pdf
- Dekker, B. & van Thiel, E. (2021). *Concurrent validation study DISC vs. Big Five*. 123test: https://www.123test.com/content/disc-vs-big-five-123test.pdf
- Truity, *DISC Technical Report*: https://www.truity.com/public/documents/TechReport-DISC.pdf
- Katz, D. (2019/2020). *How Swedes were fooled…*, Folkvett/VoF: https://vof.se/wp-content/uploads/2020/01/SurroundedByIdiots_Katz.pdf
- Karolinska Institutet, *Nyfiken på personlighet* (Bo Melin): https://ki.se/forskning/nyfiken-pa-personlighet
- Akavia/Via TT, *Personlighetstester: Hur vetenskapliga är de?* (2021-04-08): https://via.tt.se/pressmeddelande/3296654/personlighetstester-hur-vetenskapliga-ar-de?publisherId=3235792
- Adda, *Krav på tjänsten, delområde 1, Arbetspsykologiska tester 2024*: https://www.adda.se/globalassets/2.-upphandling-ramavtal/1.-ekonomi-hr/hr/arbetspsykologiska-tester-2024/krav-pa-tjansten-delomrade-1-arbetspsykologiska-tester-2024.pdf
- DNV, Testcertifiering: https://www.dnv.com/se/services/testcertifiering/
- USPTO TSDR, reg. 2028076 (DISC): https://tsdr.uspto.gov/statusview/rn2028076
- USPTO TSDR, reg. 4042151 (DiSC, avregistrerad): https://tsdr.uspto.gov/statusview/rn4042151
- 16Personalities, AI-referens: https://www.16personalities.com/for-ai
- Jones, C. S. & Hartley, N. T. (2013), AJBE 6(4), 459–470 (endast sammanfattningen): https://clutejournals.com/index.php/AJBE/article/view/7945
- Penguin AU om färgerna: https://www.penguin.com.au/articles/4271-quiz-which-colour-are-you-from-surrounded-by-idiots
- Egen data: Supabase `personality_test_sessions` och `anon_personality_samples` (aggregat), Search Console 180 dagar.

**Andrahand (ej verifierat mot original)**
- ECSO, Swedish Skeptics Awards 2018: https://www.ecso.org/news/swedish-skeptics-awards-for-2018/
- SVT, Årets förvillare om kritiken: https://www.svt.se/kultur/arets-forvillare-om-kritiken-psykologi-ingen-exakt-vetenskap
- Insights validity factsheet: https://admin.insights.com/media/1169/insights-discovery-validating-the-system.pdf
- Justia: Insights färgmärke 4453289: https://trademark.justia.com/857/18/cool-blue-fiery-red-sunshine-yellow-earth-85718057.html ; Surrounded by Idiots 5572889: https://trademarks.justia.com/871/99/surrounded-by-87199856.html
- Surrounded by Idiots DISC Assessment: https://www.surroundedbyidiots.com/store/product/disc-assessment/
- McCrae & Costa (1989), JPSP 56(4): https://scholars.duke.edu/publication/1458451
- Merrill & Reid (1981): https://www.routledge.com/Personal-Styles--Effective-Performance/Merrill-Reid/p/book/9780801968990
- Smalley/Trent-djuren: https://jimdaly.focusonthefamily.com/how-to-understand-your-personality-type , https://www.upworthy.com/?p=246543
- DOPE: https://www.newdemocracy.com.au/wp-content/uploads/2025/09/DOPE-test-handout.pdf
- Crystal: https://crystalknows.com/how-crystal-works ; granskning: https://www.arxiv.org/pdf/2201.09151
- Johnsons IPIP-NEO-120-data (normer): https://gist.github.com/maccyber/f142d0c4ebd0210b8b502555346755e6
- Svenska SERP-sidor enligt avsnitt 6.
