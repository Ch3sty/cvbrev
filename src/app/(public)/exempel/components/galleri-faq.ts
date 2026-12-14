/**
 * FAQ-data for galleri-sidorna.
 * Skiljer sig fran /exempel-hubens FAQ - dessa fragor handlar specifikt om
 * att VALJA ratt CV/brev-exempel for sitt yrke.
 */

export interface FaqItem {
  q: string
  a: string
  /** Länk efter svaret (Faq.tsx). Schemat läser bara a. */
  lank?: { text: string; href: string }
}

export const CV_GALLERI_FAQ: FaqItem[] = [
  {
    q: 'Hur väljer jag rätt CV-exempel för mitt yrke?',
    a: 'Sök på din exakta yrkestitel eller välj din bransch i kategori-filtret. Hittar du inte just din titel, välj ett närliggande yrke i samma område. En kundrådgivare kan till exempel hämta inspiration från account manager, en distriktssköterska från sjuksköterska. Strukturen, nyckelorden och tonen är ofta överförbara inom samma fält.',
  },
  {
    q: 'Vad är ett ATS-optimerat CV?',
    a: 'ATS står för Applicant Tracking System och är de program som flesta större arbetsgivare använder för att sålla bland ansökningar. Ett ATS-optimerat CV har tydliga rubriker, vanlig text utan komplicerad formattering, och de nyckelord som rekryterare faktiskt söker efter. Alla våra CV-exempel är skrivna med detta i åtanke.',
  },
  {
    q: 'Kan jag kopiera ett CV-exempel rakt av?',
    a: 'Vi rekommenderar att du använder dem som inspiration, inte som färdiga mallar. Rekryterare läser hundratals CV och känner snabbt igen kopior. Bygg ditt eget innehåll utifrån strukturen, men byt ut detaljerna mot dina egna erfarenheter, dina egna siffror och dina egna styrkor.',
  },
  {
    q: 'Vad ska ett bra CV innehålla?',
    a: 'Ett bra CV innehåller: kontaktuppgifter, en kort sammanfattning (3-4 rader), arbetslivserfarenhet i omvänd kronologisk ordning med kvantifierade resultat, utbildning, kompetenser och eventuella språk eller certifieringar. Håll det till en eller två A4-sidor. Våra exempel visar exakt hur balansen mellan dessa delar bör se ut för olika yrken.',
  },
  {
    q: 'Hur lång ska CV:n vara?',
    a: 'För de flesta yrken: en A4-sida om du har under fem års erfarenhet, två sidor om du har mer. Akademiska CV:n eller specialistroller kan bli längre om publikationer eller certifieringar kräver det. Rekryterare läser sällan mer än två sidor på första genomgången, så det viktigaste ska finnas på den första.',
  },
  {
    q: 'Är CV-exemplen gratis att använda?',
    a: 'Ja. Alla våra CV-exempel är helt kostnadsfria att läsa och inspireras av. Du behöver inte skapa konto. Vill du sedan bygga ditt eget CV med våra verktyg registrerar du dig gratis, och då ingår CV-analysens läsbarhetspoäng för varje CV du sparar.',
  },
  // Situationerna (SEO-förslaget K6, 2026-11-14).
  {
    q: 'Finns det CV-exempel för den som saknar arbetslivserfarenhet?',
    a: 'Ja. Exemplen för gymnasieelev, student och sommarjobb visar hur ett CV ser ut när arbetslivserfarenheten är kort. Gymnasieelevens CV fylls till exempel med prao och föreningsuppdrag. Alla tre finns under kategorin Student.',
    lank: { text: 'CV utan erfarenhet', href: '/artiklar/cv-utan-erfarenhet' },
  },
  {
    q: 'Finns det CV-exempel för chefer?',
    a: 'Ja, för flera nivåer: chef, enhetschef, butikschef, lagerchef, produktchef och teamledare. Välj det som ligger närmast din roll och din bransch, och läs hur ansvaret för personal och resultat är beskrivet.',
    lank: { text: 'CV-exempel för chef', href: '/cv-exempel/chef' },
  },
  {
    q: 'Hur skriver jag CV vid ett karriärbyte?',
    a: 'Börja med en profiltext som förklarar bytet och vad du tar med dig. Lyft de kompetenser som gäller i det nya yrket före titlarna från det gamla, och välj ett exempel från yrket du söker dig till, inte det du lämnar.',
    lank: { text: 'CV vid karriärbyte', href: '/artiklar/hur-skriver-man-cv#cv-vid-karriarbyte' },
  },
  // Ur artikeln cv-exempel-yrken (301 hit i SEO-svepet december 2026),
  // texten ordagrant utom länkarna, som står i lank.
  {
    q: 'Hur anpassar jag mitt CV efter yrket utan att skriva om allt från början?',
    a: 'Behåll grundstrukturen med kontaktuppgifter, profil, erfarenhet, utbildning och färdigheter. Det är innehållet i varje sektion du justerar. Byt ut profiltexten så att den speglar jobbannonsen, lyft de tre till fyra mest relevanta erfarenheterna högst upp och prioritera nyckelorden som faktiskt nämns i annonsen. Resten kan stå kvar. Du behöver alltså inte ett nytt CV per ansökan, bara en medveten omprioritering.',
  },
  {
    q: 'Hur viktiga är branschspecifika nyckelord i ett CV?',
    a: 'Avgörande. En del rekryteringssystem (ATS) kan sortera eller söka på nyckelord, och en rekryterare skummar CV:t på några sekunder. Använd den terminologi som är vanlig i din bransch, till exempel systemnamn, behörigheter och metoder, och spegla de exakta orden från annonsen. Då passerar du den första gallringen och visar samtidigt att du kan språket.',
  },
  {
    q: 'Ska jag fokusera på hårda eller mjuka färdigheter?',
    a: 'Båda, men i rätt ordning. De hårda färdigheterna (system, behörigheter, metoder) visar att du kan utföra jobbet och är ofta det ATS letar efter. De mjuka (kommunikation, samarbete, problemlösning) visar hur du arbetar och fungerar i ett team. Lista de hårda i en kompetenssektion och väv in de mjuka i dina prestationsbeskrivningar, så att de blir bevisade i stället för påstådda.',
  },
  {
    q: 'Hur kvantifierar jag prestationer i ett yrke utan tydliga siffror?',
    a: "Alla resultat går inte att mäta i kronor eller procent, men nästan allt går att konkretisera. Tänk antal (boende, kunder, ärenden), frekvens (dagligen, per vecka), omfattning (ansvar för X, mentor för Y) och förändring (minskade, ökade, kortade). En undersköterska kan skriva 'omvårdnad av 25 patienter dagligen', en administratör 'kalenderansvar för 4 chefer'. Siffran behöver inte vara imponerande, den behöver vara konkret.",
  },
  {
    q: 'Hur lång ska en profiltext vara per yrke?',
    a: "Tre till fem rader, oavsett bransch. Profilen är det första rekryteraren läser och ska direkt signalera din yrkesidentitet, dina viktigaste styrkor och vilken roll du söker. Skriv den sist, när du vet vilka nyckelord från annonsen du vill ha med, och börja med din titel och erfarenhet i år. Undvik allmänna floskler som 'social och driven' utan att backa upp dem längre ner i CV:t.",
  },
]

export const BREV_GALLERI_FAQ: FaqItem[] = [
  {
    q: 'Hur väljer jag rätt brev-exempel för mitt yrke?',
    a: 'Sök på din exakta yrkestitel eller välj din bransch i filtret. Hittar du inte just din titel kan du välja ett närliggande yrke i samma område. En förskollärare och grundskollärare kan ha mycket att lära av varandras brev. Strukturen och tonaliteten är ofta liknande inom samma fält.',
  },
  {
    q: 'Hur långt ska ett personligt brev vara?',
    a: '250 till 350 ord, eller ungefär tre fjärdedelar av en A4-sida. Kortare än så känns ointresserat, längre än så läses sällan i sin helhet. Strukturera brevet i tre eller fyra stycken: en öppning som visar att du läst annonsen, en mittparti om varför just du passar, och ett avslut med tydlig nästa steg.',
  },
  {
    q: 'Vad ska jag skriva i ett personligt brev?',
    a: 'Ett bra brev visar att du förstått tjänsten och kopplar din erfarenhet direkt till annonsens krav. Använd företagets egna ord och nyckelfraser från annonsen. Lyft fram konkreta resultat som siffror, projekt eller mätbara förbättringar, istället för generella adjektiv som "engagerad" eller "lösningsorienterad".',
  },
  {
    q: 'Hur skiljer sig brev mellan olika branscher?',
    a: 'Tonalitet och struktur varierar mycket mellan branscher. En konsultbyrå förväntar sig formellt språk och tydligt resultatfokus, medan en startup ofta uppskattar mer personlig ton. Vården kräver empati och lyhördhet, tech-branschen kräver tekniska detaljer och stack-kompetens. Våra exempel visar dessa skillnader yrke för yrke.',
  },
  {
    q: 'Kan jag använda samma personliga brev för flera jobb?',
    a: 'Vi rekommenderar att du anpassar varje brev. Generiska brev syns direkt och får sällan svar. Spara strukturen och de delar som handlar om dig själv, men byt ut de sektioner som handlar om företaget och rollen för varje ny ansökan. Det tar bara några minuter extra och dubblar dina chanser.',
  },
  {
    q: 'Är brev-exemplen gratis att använda?',
    a: 'Ja. Alla brev-exempel är helt kostnadsfria att läsa och inspireras av, och du behöver inte skapa konto för det. Vill du sedan skriva ditt eget brev med våra verktyg ingår ett brev i veckan när du har registrerat dig.',
  },
  // Situationerna (SEO-förslaget K6, 2026-11-14).
  {
    q: 'Hur skriver jag ett personligt brev utan erfarenhet?',
    a: 'Skriv om det du faktiskt har gjort, som skolprojekt, föreningsuppdrag, extrajobb eller praktik, och koppla varje exempel till ett krav i annonsen. Exemplen för student, gymnasieelev och sommarjobb visar hur det kan se ut.',
    lank: { text: 'Personligt brev utan erfarenhet', href: '/artiklar/personligt-brev-utan-erfarenhet' },
  },
  {
    q: 'Vad skriver jag i ett personligt brev vid karriärbyte?',
    a: 'Förklara bytet tidigt, i en eller två meningar, och lägg resten av brevet på det du tar med dig. Utgå från ett exempel i yrket du söker dig till och använd dess ord för din egen erfarenhet.',
    lank: { text: 'Personligt brev vid karriärbyte', href: '/artiklar/personligt-brev-exempel-situationer#personligt-brev-vid-karriarbyte' },
  },
  {
    q: 'Finns det exempel på personligt brev för chefstjänster?',
    a: 'Ja, för chef, enhetschef, butikschef, lagerchef, produktchef och teamledare. Välj det som ligger närmast din roll och läs hur brevet kopplar ledarerfarenheten till annonsens krav.',
    lank: { text: 'Personligt brev för chef', href: '/personligt-brev-exempel/chef' },
  },
  // Ur artiklarna personligt-brev-exempel-generella och fardiga-personliga-brev
  // (301 hit i SEO-svepet december 2026). Dubbletter av frågorna ovan är
  // hopslagna med dem; antalen ur datan står inte i svaren.
  {
    q: 'Hur använder jag ett personligt brev exempel utan att kopiera?',
    a: 'Läs exemplet för att förstå principen bakom varje del, inte för att låna meningarna. Titta på strukturen, tonen och hur erfarenheter kopplas till jobbet. Notera starka verb och formuleringar, men skriv om allt med din egen röst och dina egna exempel. Kopierar du formuleringar rakt av känner rekryterare ofta igen texten, och brevet tappar det personliga.',
  },
  {
    q: 'Vad kännetecknar ett riktigt bra personligt brev exempel?',
    a: 'Ett starkt exempel är anpassat till en specifik roll, har en inledning som fångar direkt, fokuserar på de viktigaste kvalifikationerna och styrker dem med konkreta resultat. Det förklarar varför just den personen söker just det jobbet, håller sig till en A4-sida och är helt felfritt. Ett brev som bara radar upp egenskaper utan bevis är ett svagt exempel, oavsett hur välskrivet det ser ut.',
  },
  {
    q: 'Är det fusk att utgå från ett färdigt personligt brev?',
    a: 'Nej. Exempel och mallar finns för att användas, och Unionen, Vision och Academic Work erbjuder dem själva. Problemet med ett färdigt brev är inte att det är fusk utan att samma text ligger öppet för alla andra som söker samma jobb. Det som skiljer ditt brev från deras är dina egna exempel och dina egna skäl att söka just den tjänsten.',
  },
  {
    q: 'Märker rekryteraren att brevet är en mall eller skrivet med AI?',
    a: 'Ofta, när texten är allmän. Rekryterare ser många identiska motivationstexter, och det som avslöjar ett brev är bristen på egna exempel, inte verktyget. Lägg tiden på dina siffror och dina skäl att söka just den tjänsten.',
  },
]
