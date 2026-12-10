SEO-granskning av serien AI och jobben (gren feat/ai-jobben-artiklar). Jag har bara läst, inga filer är ändrade.

## Det viktigaste först
- **Ingen datumspärr finns.** Varken blog.ts, sitemapen eller artikelsidan filtrerar bort framtida `date`. En artikel blir publik när filen ligger på main. Grenen har alla fem artiklarna plus ändringen i hitta-ratt-karriarvag. Om den slås ihop i ett stycke går hela serien live samtidigt. Varje fil måste alltså in på main på sitt eget datum. Med sakra-yrken-ai den 12 jan följer också AiExponeringTabell, page.tsx, public/ai-jobben och länken i hitta-ratt-karriarvag.
- **Inga länkar pekar framåt i serien.** Varje länk går till en sida som redan finns på origin/main eller till en serieartikel som publiceras tidigare. Jag har kontrollerat 13 artikelmål, 24 CV-exempel och 24 brevexempel, /jobbkartan, /verktyg/skapa-cv och /verktyg/rekryteringstester/prova med sina parametrar. Alla finns och ingen omdirigeras.
- **Mekaniskt rent i alla fem:** seoTitle 52 till 57 tecken, description 144 till 154, faq 6 = FAQItem 6, tankstreck 0 (varken — eller –), pipe-tabeller 0.

## 1. bristyrken
Beslut: **behåll 2027**. Utgåvan från december 2026 är den bedömning som gäller under första halvåret 2027, H2:an säger redan "2027" och sökningarna på "bristyrken 2027" toppar i januari. Brödtexten anger utgåvan, så ingenting påstår att barometern gäller ett kalenderår. Byt till 2028 i januari 2028 och uppdatera siffrorna vid juniutgåvan 2027.

AF:s term är **"möjligheter till arbete"** i yrkesbarometern och **"jobbmöjligheter"** i Hitta yrken (fliken /jobbmojligheter). "Jobbchanser" använder AF inte.

Jag undviker "jobbmöjligheter om fem år". Artikeln varnar själv för den läsningen ("Här blir många sidor om bristyrken fel").

- seoTitle, ändra: "Bristyrken 2027: jobbchansen nu och efterfrågan om fem år" → "Bristyrken 2027: 95 yrken med stora jobbmöjligheter nu" (54)
- title, ändra: "...yrkena med störst jobbchanser nu och där efterfrågan väntas öka, med lön, utbildningstid och AI-exponering" → "Bristyrken: yrkena med stora jobbmöjligheter nu och där efterfrågan väntas öka, med lön, utbildningstid och AI-exponering" (121, bara OG och H1)
- description, ändra till: "Bristyrken i Sverige: 95 yrken där Arbetsförmedlingen ser stora jobbmöjligheter nu och var efterfrågan väntas öka om fem år. Med lön och AI-exponering." (151)
- H2 rad 58, ändra: "Vilka yrken har störst jobbchanser 2027?" → "Vilka yrken har stora jobbmöjligheter 2027?" ("störst" finns inte i AF:s skala)
- Före 19 jan: kontrollera meningen om att Hitta yrken inte visar den nya bedömningen på grund av ett tekniskt problem. Stryk den om felet är rättat.
- Taggar, lägg till "framtidsyrken" (se punkt 5).
- Längden är rätt. Tabellerna med 95 rader är substansen.

## 2. ai-och-jobben-forskningen
- "Över 30" är sant men svagare än den exakta siffran. Källtabellen har 36 rader och rutan överst säger 36.
- description, ändra: "Vi har gått igenom över 30 källor" → "Vi har gått igenom 36 källor". Hela texten blir: "Hur påverkar AI arbetsmarknaden? Vi har gått igenom 36 källor, från Anthropic och OpenAI till Saco och AF: vad som är mätt och vad som är prognoser." (148)
- Rad 28, ändra: "Vi har läst över 30 rapporter och studier i original" → "Vi har läst 36 rapporter, studier och uttalanden i original"
- **Siffrorna från METR går isär mellan artiklarna:** "kring 40 timmar" här och "upp till 27 timmar" i kommer-ai. Båda finns i dossiern men mäter olika saker, och AI-svar plockar gärna fel siffra. Ändra här: "De bästa publika modellerna ligger kring 40 timmar" → "De bästa publika modellerna når upp till 27 timmar på den del av uppgifterna som går att kontrollera automatiskt, och kring 40 timmar när METR slår ihop båda uppgiftssviterna"
- Taggar, ändra: "ai arbetslöshet unga" → "ai och sysselsättning", så att artikeln inte konkurrerar med nyexad.

## 3. nyexad-ai-forsta-jobbet
- description: **ok** som den är (148). Den är sann: Stanford och Örebro mäter båda sysselsättningen för 22 till 25-åringar i AI-exponerade yrken.
- H2, ändra: "Hur visar du AI-vana i CV:t?" → "Hur visar du AI-vana i CV:t som nyexad?" Det skiljer avsnittet från datorkunskaper-cv och kommer-ai.
- Båda länkarna "/verktyg/rekryteringstester/prova" → "/verktyg/rekryteringstester/prova?fran=nyexad-ai-forsta-jobbet". Det följer mönstret i de andra artiklarna och gör att besöken från artikeln går att spåra.

## 4. Längd
Ingen artikel är för lång för sin sökavsikt. SERP-topparna är nyheter och listor, medan våra artiklar är källor och verktyg, och det är just det som ska ge länkar enligt stoppregeln. Det som går att stryka är upprepning mellan artiklarna, inte substans. Ett exempel: Anthropics intervjustudie med 58 företag står i alla fem, två gånger i forskningen.

**kommer-ai-ta-mitt-jobb** (cirka 3 300 ord löptext utan källor och FAQ): längden är rätt. De tre genomräknade yrkena är kärnan.
- Rad 94, stryk meningen: "IMF bedömer i en rapport från januari 2024 att ungefär 60 procent av jobben i avancerade ekonomier är exponerade, och att ungefär hälften av dem kan påverkas negativt medan resten kan gynnas av högre produktivitet." Den hjälper inte frågan om ansvar och står redan i rutan "Det här bedömer källan".
- Rad 143, ändra hela stycket till: "AI-bolaget Anthropic, egen part, mäter samma skillnad i hur deras chattrobot Claude används. Förstärkning och automatisering har legat ungefär jämnt sedan 2025, med automatisering som störst i september 2025 och förstärkning tillbaka som störst i januari 2026. Anthropic skriver själva att en del av det som ser ut som automatisering i deras data i själva verket kan vara förstärkning."

**ai-och-jobben-forskningen** (cirka 4 700 ord löptext): längden är rätt för en sammanställning av källorna.
- Rad 137, ändra de två första meningarna: "Anthropics vd Dario Amodei sade till Axios i maj 2025 att AI kan utplåna hälften av alla nybörjarjobb inom kontorsyrken och driva upp arbetslösheten till 10 till 20 procent inom ett till fem år. Det är Axios återgivning, inte ett direktcitat, och Amodei är egen part." → "Anthropics vd Dario Amodei, egen part, har sagt att AI kan utplåna hälften av nybörjarjobben på kontor inom ett till fem år. Vi går igenom uttalandet under AI-bolagens chefer."
- Rad 285, ändra hela stycket till: "Anthropics egen intervjustudie, som vi återgav ovan, pekar åt samma håll som forskningen: färre dörrar in, inte fler ut."
- Behåll de sju underrubrikerna om var källorna säger olika saker. De fungerar som fristående svarsblock för AI-svar.

**nyexad-ai-forsta-jobbet** (cirka 3 700 ord löptext): rätt längd, men cirka 1 500 ord forskning kommer före råden.
- Stryk stycket som börjar "Anthropics egen intervjustudie från november 2026, med 58 amerikanska företag..." under "Kommer hälften av nybörjarjobben att försvinna?".
- Rad i "Varför drabbar AI just nyexade?", ändra: "I Anthropics intervjustudie finns ett exempel på det:" → "I Anthropics intervjustudie från november 2026 med 58 kundföretag, egen part, finns ett exempel på det:"
- Lägg till sist i inledningens andra stycke: "Vill du gå direkt till råden står de i avsnittet Vad kan du göra redan nu?" Länka det till avsnittets ankare.

**sakra-yrken-ai** och **bristyrken**: ok. Tabellerna är innehållet, och sökfältet kommer efter cirka 380 ord.

## 5. Kannibalisering
- **kommer-ai mot sakra-yrken-ai (den verkliga krocken):** två FAQ i kommer-ai siktar på sakras frågor. Byt fråga och svar i både frontmatter och den synliga FAQItem:
  - "Vilka jobb tar AI över först?" → "Hur vet jag om just mitt jobb ligger illa till?" Svar: "Räkna på din egen tid, inte på yrkets namn. Lista åtta till tolv uppgifter du gör under en vanlig månad, pröva varje uppgift med de tre frågorna och sätt omdömet automatiseras, förstärks eller består. Ligger det mesta av tiden i uppgifter som automatiseras är det en signal om att börja flytta dig mot de uppgifter som består, medan du har jobbet kvar och kan välja."
  - "Vilka jobb är svårast för AI att ta över?" → "Hur snabbt kan AI påverka mitt jobb?" Svar: "Det vet ingen för svenska yrken, och ingen av källorna gör den prognosen. METR mäter att längden på de uppgifter AI-agenter klarar har fördubblats ungefär var 110:e dag, men det gäller programmering med 50 procents säkerhet, och METR varnar för att testen kan överskatta förmågan i verkligt arbete. Hittills har ingen bred effekt på sysselsättningen mätts. Det som syns är att unga anställs mer sällan i de mest exponerade yrkena."
  - Taggar, ändra: "jobb som ai tar över" → "ersätter ai mitt jobb".
- **sakra-yrken-ai mot hitta-ratt-karriarvag och bristyrken om "framtidsyrken":** stryk taggen "framtidsyrken" i sakra (behåll "framtidssäkra yrken") och lägg den på bristyrken. Bristyrken är den sida som svarar på efterfrågan framåt.
- **AI i CV:t** finns på tre ställen: datorkunskaper-cv (FAQ om AI-verktyg), kommer-ai och nyexad. datorkunskaper-cv äger sökordet. Med H2-ändringen i nyexad och länken som redan finns i kommer-ai räcker det.
- **forskningen mot nyexad:** ok efter tagg-bytet ovan. Forskningen är den breda översikten, nyexad svarar på den personliga frågan.
- utbildning-omskolning-karriarbyte, karriarbyte-olika-aldrar och ai-rekrytering-sverige: ingen överlappning på huvudsökord.
- **Två siffror ser motsägelsefulla ut:** sakra skriver "46 yrken" med stora möjligheter och ökande efterfrågan (svensk yrkesindelning), bristyrken skriver "51" (barometerns indelning). Förklara det i sakra när länken läggs in den 19 jan, se publiceringslistan.

## 6. Publiceringslista för länkar
**12 jan, sakra-yrken-ai**
- hitta-ratt-karriarvag: meningen som redan ligger på grenen följer med. Inget mer behövs.

**19 jan, bristyrken**
- sakra-yrken-ai, sist i stycket "Titta på efterfrågan, inte bara exponeringen.", lägg till: "Siffran gäller de svenska yrkena i tabellen. I yrkesbarometerns egen indelning är de 51, och alla yrken med stora möjligheter finns med lön och utbildningstid i vår genomgång av [bristyrken](/artiklar/bristyrken)."
- utbildning-omskolning-karriarbyte, rad 132: länka ordet "bristyrke" i "riktar sig mot ett bristyrke" till /artiklar/bristyrken.
- hitta-ratt-karriarvag, avsnittet om framtidsyrken, efter meningen om att Arbetsförmedlingen publicerar yrkesprognoser: "Den senaste bedömningen, yrke för yrke, har vi gått igenom i artikeln om [bristyrken](/artiklar/bristyrken)."
- byta-karriar-jobbsokande-guide, rad 106: länka "bristyrken" till /artiklar/bristyrken.

**26 jan, ai-och-jobben-forskningen**
- sakra-yrken-ai, sist i stycket "Det här vet ingen än.": "Vad forskningen har mätt hittills, och vad som är prognoser, går vi igenom i [AI och jobben enligt forskningen](/artiklar/ai-och-jobben-forskningen)."
- bristyrken, sist i "Det här vet ingen än." under AI-exponeringen: samma mening.

**2 feb, nyexad-ai-forsta-jobbet**
- forskningen, sist i "Vad betyder forskningen för dig som söker jobb?": "Söker du ditt första jobb har vi samlat råden i artikeln om [att få jobb som nyexad](/artiklar/nyexad-ai-forsta-jobbet)."
- sakra-yrken-ai, i stycket som börjar "För dig som söker jobb betyder hög exponering": länka "de enklaste uppgifterna, de som nybörjare ofta fick lära sig på, blir färre" till /artiklar/nyexad-ai-forsta-jobbet.
- cv-exempel-student-nyexaminerad: en mening med länk till nyexad, där artikeln tar upp läget för nyexade.

**9 feb, kommer-ai-ta-mitt-jobb**
- sakra-yrken-ai, sist i "Hur läser du ditt eget yrke i tabellen?": "Hur du gör den bedömningen steg för steg visar vi i [Kommer AI ta mitt jobb?](/artiklar/kommer-ai-ta-mitt-jobb)."
- forskningen, i "Vad betyder forskningen för dig", efter meningen om att exponering inte är ersättning: "[Så bedömer du ditt eget yrke, uppgift för uppgift](/artiklar/kommer-ai-ta-mitt-jobb)."
- nyexad, sist i "Vad skiljer dig från en AI...": en mening med länk till kommer-ai.
- datorkunskaper-cv, stycket om AI-raden (rad 77): en mening med länk till kommer-ai.

## 7. CTA-kluster (getCtaVariantForTags, beräknat)
| Artikel | Kluster i dag | Beslut |
|---|---|---|
| sakra-yrken-ai | career (länkrad) | ok. Den egna rutan med Jobbkartan och CV-exempel bär konverteringen. |
| bristyrken | career (länkrad) | ok. Läsaren väljer utbildning, och CV-, brev- och provlänkarna står redan i texten. |
| forskningen | career (länkrad) | ok |
| nyexad | **generic** (gratiskortet och mallkortet), inte career som briefen antog | Byt till **test**. Lägg till taggen "rekryteringstester nyexaminerad". Testerna konverterar bäst, och artikeln har ett eget avsnitt om tester med två länkar till provet. Kategorin blir då "Rekryteringstester". Kontrollera också författaren, som väljs efter taggarna. |
| kommer-ai | **cv** (via "ai-kompetens i cv": mallkort, mallgalleri och CV-paket) | Behåll cv. Kontrollera i en rendering att det injicerade mallkortet och mallgalleriet inte hamnar intill den handskrivna rutan om CV-byggaren. |

## 8. Schema och Jobbkartans djuplänkar
**FAQ-schema:** ok i alla fem.

**HowTo:** bara kommer-ai har en äkta stegguide (steg 1 till 3 och en checklista mot ett resultat). Lägg till i frontmatter:
```
howto:
  name: "Så bedömer du om AI kan ta ditt jobb, uppgift för uppgift"
  description: "Dela upp ditt yrke i uppgifter, pröva varje uppgift med tre frågor från forskningen och räkna ihop var din tid hamnar."
  steps:
    - name: "Lista dina uppgifter"
      text: "Skriv åtta till tolv uppgifter som du faktiskt gör under en vanlig månad, med verb."
    - name: "Väg uppgifterna efter tid"
      text: "Markera hur mycket tid varje uppgift tar: mycket, en del eller lite."
    - name: "Fråga 1: är uppgiften avgränsad?"
      text: "Har uppgiften ett tydligt slut och ett resultat som går att kontrollera?"
    - name: "Fråga 2: kräver den kropp, plats eller möte?"
      text: "Måste du vara på plats, använda händerna eller möta en människa för att uppgiften ska bli gjord?"
    - name: "Fråga 3: vem bär ansvaret?"
      text: "Vem står för resultatet om det blir fel, och vem bestämmer vad som ska göras?"
    - name: "Sätt ett omdöme"
      text: "Sätt automatiseras, förstärks eller består på varje uppgift."
    - name: "Räkna ihop"
      text: "Se var det mesta av din tid hamnar. Det visar om ditt jobb främst ändras, förstärks eller består."
```
Ingen HowTo på de andra fyra.

**Djuplänkarna till Jobbkartan i sakra-yrken-ai:** ok ur SEO-synpunkt. Google bortser från allt efter #, så alla blir en länk till /jobbkartan utan dubbletter eller slöseri med genomsökning. Tre anmärkningar, ingen hindrar publicering:
- Länktexten är "Jobbkartan" på alla 20 serverrenderade rader. Gärna aria-label "<yrke> på Jobbkartan" för tillgänglighet.
- Kartan öppnas i län 01 för alla yrken, medan yrkesFigur.ts öppnar yrkets största län. Det är ett UX-val, inte en SEO-fråga.
- Mönstret godtar bara en siffra för kvartalet. Kartan har 9 kvartal i dag (index 8). Efter två uppdateringar till blir index 10, och då faller alla djuplänkar, även yrkessidornas, tillbaka till /jobbkartan utan vy. Det gäller den som äger Jobbkartan.

**sakra-yrken-ai:** description, ändra "jobbchans" → "jobbmöjligheter" (AF:s term), till: "Vilka yrken är säkra från AI? Sök fram ditt bland 429 svenska yrken och se exponering, antal anställda och jobbmöjligheter. Data från SCB, ILO och AF." (150)

**imageAlt:** "TODO-BILD" står i alla fem. Bildagenten är på det, men det måste vara klart före respektive publicering.
