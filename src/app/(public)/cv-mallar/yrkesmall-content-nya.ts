/**
 * Yrkesinnehållet för de 14 yrken som saknade det i yrkesmall-content.ts
 * (docs/seo-avstamning-2026-12-14.md, 5.3). Skrivet i SEO-svepet 2026-12-15
 * för blocken på /cv-exempel/{yrke}: rekryterarens tips, arbetsuppgifter,
 * kompetenser, profiltext, termer och system, utbildningsvägar, arbetsgivare,
 * delarna i CV:t, checklistan och rekryteringssystemen.
 *
 * Krav, utbildningar och lagar är kontrollerade mot källorna i avstämningen 5.3
 * och står vid varje yrke. Branschorgan används bara som komplement. Det som
 * inte gick att belägga står inte här. Exemplens personer och arbetsgivare är
 * desamma som i exempeldatan.
 */
import type { YrkesContent } from './yrkesmall-content'
import { YRKES_CONTENT } from './yrkesmall-content'

export const YRKES_CONTENT_NYA: Record<string, YrkesContent> = {
  // Källor: Socialstyrelsen (skyddad yrkestitel för undersköterska sedan 1 juli 2023),
  // Nationella kvalitetsregister (Senior alert, BPSD-registret), SoL och HSL.
  aldreboende: {
    rekryterarTipsen: [
      { rubrik: 'Visa vilken avdelning du passar på', text: 'Ett äldreboende har ofta både demens, somatik och korttidsplatser. Skriv vilken sorts avdelning du har arbetat på och hur många boende ni var, så att enhetschefen ser var du gör mest nytta.' },
      { rubrik: 'Kontaktmannaskapet i siffror', text: 'Antal boende du varit kontaktperson för, genomförandeplaner du skrivit och hur ofta du har haft kontakt med anhöriga säger mer än ordet kontaktman.' },
      { rubrik: 'Bevis på titeln och delegeringarna', text: 'Undersköterska är en skyddad yrkestitel sedan 1 juli 2023. Skriv att du har beviset från Socialstyrelsen, eller att du har ansökt, och vilka delegeringar du har och när de förnyades.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Omvårdnad', punkter: ['ADL-stöd, måltider och personlig hygien', 'Läkemedel enligt delegering', 'Förflyttningar och förebyggande av fall och trycksår'] },
      { rubrik: 'Kontaktmannaskap', punkter: ['Genomförandeplaner tillsammans med den boende', 'Kontakt med anhöriga', 'Uppföljning när behoven ändras'] },
      { rubrik: 'Dokumentation och kvalitet', punkter: ['Social dokumentation och avvikelserapporter', 'Riskbedömningar i Senior alert', 'Bemötandeplaner enligt BPSD-registret'] },
    ],
    kompetenser: {
      tekniska: ['Demensvård och BPSD', 'Delegering för läkemedel', 'Senior alert', 'Social dokumentation', 'Förflyttningsteknik', 'Palliativ omvårdnad'],
      personliga: ['Lugn i mötet med oroliga boende', 'Lyhörd för det den boende inte säger', 'Tydlig mot anhöriga', 'Noggrann med rutiner'],
    },
    profilExempel: 'Undersköterska med sex års erfarenhet från demensavdelning och hemtjänst. Kontaktperson för sex boende, van vid Lifecare, Senior alert och arbete enligt BPSD-registret, med delegering för läkemedel.',
    profilTips: 'Börja med titeln och vilken sorts boende du har arbetat på. Lägg sedan till det som skiljer dig från andra sökande: kontaktmannaskap, demenskompetens, språk eller en utbildning som Demens ABC.',
    branschtermer: [
      {
        kategori: 'Lagar och arbetssätt',
        termer: [
          { term: 'SoL och HSL', forklaring: 'Socialtjänstlagen styr omsorgen, hälso- och sjukvårdslagen den vård som ges på boendet.' },
          { term: 'Genomförandeplan', forklaring: 'Planen för hur den boendes beslutade insatser ska utföras i vardagen.' },
          { term: 'Delegering', forklaring: 'Ett skriftligt beslut från sjuksköterskan om att du får utföra en viss hälso- och sjukvårdsuppgift.' },
        ],
      },
      {
        kategori: 'Kvalitetsregister',
        termer: [
          { term: 'Senior alert', forklaring: 'Nationellt kvalitetsregister för förebyggande arbete mot fall, trycksår, undernäring och ohälsa i munnen.' },
          { term: 'BPSD-registret', forklaring: 'Nationellt kvalitetsregister för beteendemässiga och psykiska symtom vid demenssjukdom.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Kommunen', exempel: ['Vård- och omsorgsboenden', 'Korttidsboenden', 'Demensboenden'] },
      { kategori: 'Privata utförare', exempel: ['Vardaga', 'Attendo', 'Humana'] },
      { kategori: 'Bemanning', exempel: ['Bemanningsföretag inom vård och omsorg'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Vård- och omsorgsprogrammet', beskrivning: 'Gymnasiet eller komvux, ger behörighet att ansöka om titeln undersköterska.' },
      { rubrik: 'Bevis från Socialstyrelsen', beskrivning: 'Krävs för att använda titeln undersköterska sedan 1 juli 2023.' },
      { rubrik: 'Vidareutbildning inom demens', beskrivning: 'Till exempel Demens ABC från Svenskt Demenscentrum.' },
    ],
    sektionTips: [
      { sektion: 'Profil', tips: 'Titel, typ av boende och år i yrket, sedan en eller två saker som gör dig särskild.' },
      { sektion: 'Erfarenhet', tips: 'Avdelning, antal boende och ditt ansvar, till exempel kontaktmannaskap och delegeringar.' },
      { sektion: 'Utbildning och certifikat', tips: 'Vård- och omsorgsprogrammet, beviset för titeln och vidareutbildningar med årtal.' },
    ],
    checklista: ['Typ av boende och avdelning står med', 'Delegeringar med årtal', 'Beviset för titeln undersköterska', 'Dokumentationssystemet du har använt', 'Språk du talar'],
    atsInfo: 'Kommuner och de stora vårdföretagen tar emot ansökningar i rekryteringssystem som söker på titeln och på ord ur annonsen. Skriv undersköterska, demensvård och de delegeringar annonsen nämner med samma ord som där, och lägg dem i löptext eller kompetenslistan, inte i en bild.',
    faqItems: [],
  },

  // Källor: högskoleförordningen, bilaga 2 (civilingenjörsexamen 300 högskolepoäng), UHR.
  civilingenjor: {
    rekryterarTipsen: [
      { rubrik: 'Inriktningen i titeln', text: 'Civilingenjör säger vilken examen du har, inte vad du kan. Skriv inriktningen direkt: maskinteknik, elektroteknik eller industriell ekonomi.' },
      { rubrik: 'Projekt med ditt eget ansvar', text: 'Rekryteraren vill se vad du själv har gjort i ett utvecklingsprojekt: vilken del du ansvarade för, vilket verktyg du använde och vad resultatet blev i vikt, kostnad eller tid.' },
      { rubrik: 'Verktygen med nivå', text: 'CAD, beräkning och PLM avgör ofta urvalet. Skriv vilka program du har använt och hur länge, till exempel Catia eller SolidWorks och ett PLM-system.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Konstruktion och analys', punkter: ['3D-modellering och ritningsunderlag', 'Toleransanalyser och beräkningar', 'Provning och verifiering'] },
      { rubrik: 'Projekt', punkter: ['Delprojektledning', 'Tidplan och budget för en del av projektet', 'Samordning med produktion och leverantörer'] },
    ],
    kompetenser: {
      tekniska: ['CAD (Catia, SolidWorks, Creo)', 'FEM-analys', 'Toleransanalys', 'PLM-system', 'DFM och DFA', 'Matlab'],
      personliga: ['Analytisk', 'Tar ansvar för en helhet', 'Tydlig i tvärfunktionella team', 'Strukturerad dokumentation'],
    },
    profilExempel: 'Civilingenjör i maskinteknik med fem års erfarenhet av konstruktion och produktutveckling inom fordonsindustrin. Arbetar i Catia med toleransanalyser och har lett ett delprojekt som minskade vikten med 12 procent.',
    profilTips: 'Inriktning, år och bransch i första meningen. I den andra ett projekt med ett mätbart resultat. Söker du projektledning, skriv vilket ansvar du redan har haft.',
    branschtermer: [
      {
        kategori: 'Utveckling',
        termer: [
          { term: 'DFM och DFA', forklaring: 'Konstruktion anpassad för tillverkning och montering.' },
          { term: 'PLM', forklaring: 'System för produktdata genom hela livscykeln, till exempel Teamcenter eller Windchill.' },
          { term: 'FMEA', forklaring: 'Metod för att hitta och värdera möjliga fel innan de uppstår.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Industri', exempel: ['Fordons- och verkstadsindustri', 'Gruv- och anläggningsmaskiner', 'Energi'] },
      { kategori: 'Teknikkonsulter', exempel: ['AFRY', 'Sweco', 'WSP'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Civilingenjörsprogram', beskrivning: 'Fem år, 300 högskolepoäng, med en inriktning som maskinteknik eller elektroteknik.' },
    ],
    sektionTips: [
      { sektion: 'Utbildning', tips: 'Examen, inriktning, lärosäte och år. Examensarbetet med en mening om vad du kom fram till.' },
      { sektion: 'Erfarenhet', tips: 'Ett eller två projekt per anställning, med ditt ansvar och ett resultat.' },
      { sektion: 'Kompetenser', tips: 'Verktygen med program och nivå, skilda från metoderna.' },
    ],
    checklista: ['Inriktningen står i titeln', 'Projekt med eget ansvar och resultat', 'CAD och PLM med program', 'Examensarbetet', 'Språk, särskilt engelska'],
    atsInfo: 'Industri och konsultbolag söker ofta på programnamn och metoder. Skriv Catia, SolidWorks, FEM och FMEA som orden står i annonsen, och skriv ut förkortningen första gången.',
    faqItems: [],
  },

  // Källa: Arbetsmiljöverket (särskilda regler för minderåriga om arbetstid och arbetsuppgifter).
  gymnasieelev: {
    rekryterarTipsen: [
      { rubrik: 'Tillgängligheten först', text: 'Den som anställer en gymnasieelev planerar schemat runt skolan. Skriv vilka dagar, kvällar och lov du kan jobba.' },
      { rubrik: 'Ansvar räknas som erfarenhet', text: 'Kiosken i föreningen, prao, barnvakt eller ett ansvar hemma visar att du är pålitlig. Skriv vad du gjorde och hur ofta.' },
      { rubrik: 'Ålder och regler', text: 'Arbetsmiljöverket har särskilda regler för minderåriga om arbetstid och vilka uppgifter som är tillåtna. Ange ditt födelseår så att arbetsgivaren kan planera rätt.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Vanliga extrajobb', punkter: ['Kassa och service i butik', 'Varupåfyllning', 'Servering och disk på café'] },
    ],
    kompetenser: {
      tekniska: ['Kassa och Swish', 'Varuhantering', 'Grundläggande hygienrutiner'],
      personliga: ['Pålitlig', 'Lär sig snabbt', 'Trevlig mot kunder', 'Tar ansvar'],
    },
    profilExempel: 'Gymnasieelev på samhällsvetenskapsprogrammet som söker extrajobb vid sidan av skolan. Van vid kassa och Swish från kiosken på basketklubbens hemmamatcher och har gjort prao i butik.',
    profilTips: 'Skriv program, årskurs och vad du söker. Lägg sedan till ett konkret ansvar du har haft, även om det inte var ett jobb.',
    typiskaArbetsgivare: [
      { kategori: 'Handel', exempel: ['Dagligvarubutiker', 'Kläd- och sportbutiker'] },
      { kategori: 'Restaurang och café', exempel: ['Caféer', 'Snabbmatsrestauranger'] },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Prao, föreningsuppdrag och ideellt arbete med vad du gjorde och hur länge.' },
      { sektion: 'Utbildning', tips: 'Gymnasieprogram och årskurs. Betyg bara om de är relevanta för jobbet.' },
      { sektion: 'Övrigt', tips: 'Tillgänglighet, språk och om du har körkort eller hygienutbildning.' },
    ],
    checklista: ['Tillgänglighet med dagar och lov', 'Ett ansvar du har haft', 'Program och årskurs', 'Telefon och mejl som du läser', 'Kort, högst en sida'],
    atsInfo: 'Stora butikskedjor tar emot ansökningar i rekryteringssystem med frågor om tillgänglighet och ålder. Svara på dem noga, och skriv i CV:t samma ord som annonsen, till exempel kassa och kundservice.',
    faqItems: [],
  },

  // Källa: Skatteverket (arbetsgivardeklaration på individnivå för alla arbetsgivare sedan 2019).
  loneadministrator: {
    rekryterarTipsen: [
      { rubrik: 'Lönesystemen med vana', text: 'Skriv vilka lönesystem du har kört löner i, till exempel Hogia, Visma Lön eller Agda, och hur länge.' },
      { rubrik: 'Volym och avtal', text: 'Antal anställda per lönekörning och vilka kollektivavtal du har arbetat med visar vilken nivå du klarar.' },
      { rubrik: 'Deklaration och avstämning', text: 'Arbetsgivardeklarationen på individnivå lämnas varje månad. Skriv att du ansvarar för den och för avstämningen mot bokföringen.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Lönekörning', punkter: ['Registrering av frånvaro, övertid och tillägg', 'Kontroll före utbetalning', 'Rättelser och efterberäkningar'] },
      { rubrik: 'Rapportering', punkter: ['Arbetsgivardeklaration på individnivå', 'Avstämning mot huvudboken', 'Statistik till exempelvis kollektivavtalsparter'] },
    ],
    kompetenser: {
      tekniska: ['Hogia Lön', 'Visma Lön', 'Agda', 'Arbetsgivardeklaration på individnivå', 'Semesterberäkning', 'Excel'],
      personliga: ['Noggrann', 'Diskret', 'Klarar fasta deadlines', 'Pedagogisk mot chefer och anställda'],
    },
    profilExempel: 'Löneadministratör med sex års erfarenhet av löner för upp till 450 anställda. Kör löner i Hogia och Visma, arbetar med flera kollektivavtal och ansvarar för arbetsgivardeklarationen.',
    profilTips: 'System, antal anställda och avtal i de två första meningarna. Det är det rekryteraren sorterar på.',
    branschtermer: [
      {
        kategori: 'Begrepp',
        termer: [
          { term: 'AGI', forklaring: 'Arbetsgivardeklaration på individnivå, som lämnas till Skatteverket varje månad.' },
          { term: 'Semesterlagen', forklaring: 'Grunden för semesterdagar och semesterersättning, ofta kompletterad av kollektivavtalet.' },
          { term: 'Retroaktiv lön', forklaring: 'Efterberäkning när ett nytt avtal gäller från ett tidigare datum.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Större företag och koncerner', exempel: ['Handel', 'Industri'] },
      { kategori: 'Offentlig sektor', exempel: ['Kommuner', 'Regioner'] },
      { kategori: 'Redovisnings- och lönebyråer', exempel: ['Byråer som sköter löner åt kunder'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Yrkeshögskola', beskrivning: 'Utbildningar till löneadministratör och lönekonsult finns inom yrkeshögskolan.' },
      { rubrik: 'Ekonomi på högskola eller komvux', beskrivning: 'Kompletterat med kurser i lön och arbetsrätt.' },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Antal anställda, lönesystem, avtal och ditt ansvar i varje roll.' },
      { sektion: 'Kompetenser', tips: 'Systemen först, sedan arbetsrätt och avtal.' },
    ],
    checklista: ['Lönesystemen står med', 'Antal anställda per körning', 'Kollektivavtal du arbetat med', 'Ansvar för arbetsgivardeklarationen', 'Excel med nivå'],
    atsInfo: 'Rekryteringssystem söker ofta på systemnamn som Hogia, Visma Lön och Agda. Skriv dem fullt ut och som annonsen skriver dem.',
    faqItems: [],
  },

  vaktmastare: {
    rekryterarTipsen: [
      { rubrik: 'Ytan och verksamheten', text: 'Skriv hur stora fastigheter du har ansvarat för och vilken verksamhet som fanns där, till exempel en skola med elever och personal.' },
      { rubrik: 'Vad du fixar själv', text: 'Mindre reparationer inom snickeri, VVS och el, passersystem och nycklar. Skriv vad du gör själv och när du tar in en entreprenör.' },
      { rubrik: 'Certifikat med årtal', text: 'Heta arbeten, liftutbildning och körkort är vanliga krav. Skriv dem med det år de gäller till.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Daglig drift', punkter: ['Felanmälningar och åtgärder', 'Tillsyn av lokaler och utemiljö', 'Passersystem och nycklar'] },
      { rubrik: 'Service', punkter: ['Möblering inför möten och evenemang', 'Post och leveranser', 'Kontakt med entreprenörer'] },
    ],
    kompetenser: {
      tekniska: ['Felanmälningssystem', 'Mindre reparationer', 'Passersystem', 'Truck eller lift'],
      personliga: ['Serviceinriktad', 'Självgående', 'Lugn i kontakt med barn och elever', 'Ordningsam'],
    },
    profilExempel: 'Vaktmästare med åtta års erfarenhet av fastighetsnära service, varav fyra på en grundskola. Ansvarar för den dagliga driften av 8 000 kvadratmeter, felanmälningar, passersystem och mindre reparationer.',
    profilTips: 'Skriv vilken sorts fastighet du har ansvarat för och hur stor den var. Lägg till vad du gör själv och vilka certifikat du har.',
    typiskaArbetsgivare: [
      { kategori: 'Kommuner', exempel: ['Skolor och förskolor', 'Kommunala fastighetsbolag'] },
      { kategori: 'Fastighetsbolag', exempel: ['Bostäder', 'Kontor'] },
      { kategori: 'Andra verksamheter', exempel: ['Sjukhus', 'Kyrkor och församlingar'] },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Fastighetens typ och yta och dina uppgifter, med ett exempel på ett problem du löste.' },
      { sektion: 'Certifikat', tips: 'Heta arbeten, lift och körkort med årtal.' },
    ],
    checklista: ['Typ av fastighet och yta', 'Reparationer du gör själv', 'Certifikat med årtal', 'Körkort', 'System för felanmälan'],
    atsInfo: 'Kommuner tar emot ansökningar i rekryteringssystem som söker på titeln och på uppgifter ur annonsen. Skriv vaktmästare och de uppgifter annonsen nämner, till exempel felanmälan och passersystem.',
    faqItems: [],
  },

  // Källa: UHR och högskoleförordningen (socionomexamen 210 högskolepoäng).
  socionom: {
    rekryterarTipsen: [
      { rubrik: 'Målgrupp och lagrum', text: 'Socionomer arbetar inom många områden. Skriv vilken målgrupp du har arbetat med och vilka lagar ärendena gällde, till exempel SoL och LVM inom missbruk och beroende.' },
      { rubrik: 'Ärendevolym och metoder', text: 'Antal pågående ärenden och metoder som MI och strukturerade bedömningsinstrument visar vilken erfarenhet du har.' },
      { rubrik: 'Samverkan', text: 'Rekryteraren vill se att du samarbetar med vården, Kriminalvården eller skolan. Skriv vilka parter och hur.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Myndighetsutövning', punkter: ['Utredningar och bedömningar', 'Beslutsunderlag', 'Uppföljning av insatser'] },
      { rubrik: 'Klientarbete', punkter: ['Motiverande samtal', 'Samordnad individuell plan', 'Kontakt med närstående'] },
    ],
    kompetenser: {
      tekniska: ['Utredning enligt SoL', 'LVM', 'Motiverande samtal (MI)', 'Dokumentation i verksamhetssystem', 'Förvaltningslagen'],
      personliga: ['Gott omdöme', 'Tydlig i svåra samtal', 'Strukturerad', 'Rättssäker'],
    },
    profilExempel: 'Socionom med sex års erfarenhet av myndighetsutövning, varav tre inom missbruk och beroende. Utreder enligt SoL och LVM med 15 till 20 pågående ärenden och arbetar med MI.',
    profilTips: 'Examen, målgrupp och år i första meningen. Lagrum och metoder i den andra.',
    branschtermer: [
      {
        kategori: 'Lagar',
        termer: [
          { term: 'SoL', forklaring: 'Socialtjänstlagen, grunden för socialtjänstens insatser.' },
          { term: 'LVM', forklaring: 'Lagen om vård av missbrukare i vissa fall.' },
          { term: 'LVU', forklaring: 'Lagen med särskilda bestämmelser om vård av unga.' },
        ],
      },
      {
        kategori: 'Arbetssätt',
        termer: [
          { term: 'MI', forklaring: 'Motiverande samtal, en samtalsmetod för förändring.' },
          { term: 'SIP', forklaring: 'Samordnad individuell plan, när flera huvudmän ger insatser.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Kommunen', exempel: ['Socialtjänsten', 'Vuxenenheter och barn- och ungdomsenheter'] },
      { kategori: 'Staten', exempel: ['Statens institutionsstyrelse', 'Kriminalvården', 'Försäkringskassan'] },
      { kategori: 'Regionen', exempel: ['Psykiatri och beroendevård'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Socionomprogrammet', beskrivning: 'Tre och ett halvt år, 210 högskolepoäng, leder till socionomexamen.' },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Enhet, målgrupp, lagrum och antal ärenden.' },
      { sektion: 'Utbildning', tips: 'Socionomexamen och vidareutbildningar i metoder, med år.' },
    ],
    checklista: ['Målgrupp och enhet', 'Lagrum du arbetat enligt', 'Antal ärenden', 'Metoder', 'Samverkansparter'],
    atsInfo: 'Kommunernas rekryteringssystem söker ofta på socionom och på lagrummen i annonsen. Skriv SoL, LVM eller LVU som annonsen gör, och skriv socionomexamen fullt ut.',
    faqItems: [],
  },

  // Källor: LSS, Myndigheten för yrkeshögskolan (stödpedagogutbildningar inom YH).
  stodpedagog: {
    rekryterarTipsen: [
      { rubrik: 'Metodansvaret i klartext', text: 'Stödpedagogen leder det pedagogiska arbetet i gruppen. Skriv vilka metoder du har infört och hur du handleder kollegorna.' },
      { rubrik: 'Genomförandeplaner', text: 'Skriv hur många planer du ansvarar för och hur du följer upp dem tillsammans med brukaren.' },
      { rubrik: 'Kommunikationsstöd', text: 'Bildstöd, AKK och tydliggörande pedagogik är kärnan i många tjänster. Visa vad du har tagit fram.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Pedagogiskt arbete', punkter: ['Genomförandeplaner', 'Bildstöd och AKK', 'Handledning av kollegor'] },
      { rubrik: 'Dokumentation', punkter: ['Social dokumentation', 'Uppföljning av mål', 'Avvikelser'] },
    ],
    kompetenser: {
      tekniska: ['LSS', 'IBIC', 'AKK och bildstöd', 'Tydliggörande pedagogik', 'Lågaffektivt bemötande'],
      personliga: ['Pedagogisk', 'Tålmodig', 'Strukturerad', 'Lyhörd'],
    },
    profilExempel: 'Utbildad stödpedagog med åtta års erfarenhet inom LSS, varav tre med ansvar för metodutveckling på gruppbostad. Upprättar genomförandeplaner enligt IBIC och tar fram bildstöd.',
    profilTips: 'Utbildningen och verksamheten först, sedan vad du ansvarar för utöver det dagliga stödet.',
    branschtermer: [
      {
        kategori: 'Lagar och arbetssätt',
        termer: [
          { term: 'LSS', forklaring: 'Lagen om stöd och service till vissa funktionshindrade.' },
          { term: 'IBIC', forklaring: 'Individens behov i centrum, Socialstyrelsens arbetssätt för att beskriva behov och mål.' },
          { term: 'AKK', forklaring: 'Alternativ och kompletterande kommunikation, till exempel bilder och tecken.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Kommunen', exempel: ['Gruppbostäder', 'Servicebostäder', 'Daglig verksamhet'] },
      { kategori: 'Privata utförare', exempel: ['Nytida', 'Attendo'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Yrkeshögskola', beskrivning: 'Utbildningar till stödpedagog finns inom yrkeshögskolan.' },
      { rubrik: 'Erfarenhet inom LSS', beskrivning: 'Många har arbetat som stödassistent eller omsorgspersonal innan utbildningen.' },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Verksamhet, målgrupp och ditt metodansvar.' },
      { sektion: 'Utbildning', tips: 'Stödpedagogutbildningen med skola och år.' },
    ],
    checklista: ['Utbildningen till stödpedagog', 'Verksamhet och målgrupp', 'Metoder du infört', 'Handledning', 'Dokumentation'],
    atsInfo: 'Annonserna söker ofta på stödpedagog, LSS och metodnamn. Skriv dem som annonsen gör och skriv ut förkortningar första gången.',
    faqItems: [],
  },

  // Källor: Transportstyrelsen (körkortsbehörighet C och CE, yrkeskompetensbevis YKB med fortbildning
  // vart femte år), EU:s regler om kör- och vilotider.
  chauffor: {
    rekryterarTipsen: [
      { rubrik: 'Behörigheter överst', text: 'Körkortsbehörighet och yrkeskompetensbevis avgör om du kan anställas. Skriv C eller CE och när ditt YKB gäller till högst upp.' },
      { rubrik: 'Typ av körning', text: 'Distribution, fjärrtransport eller tempererat gods är olika jobb. Skriv vad du har kört, var och hur många stopp per pass.' },
      { rubrik: 'Skadefri körning och precision', text: 'Leveransprecision och år utan skador är bevis som åkerier räknar på.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Körning', punkter: ['Lastning och lossning', 'Ruttplanering', 'Kör- och vilotider'] },
      { rubrik: 'Leverans', punkter: ['Kontakt med mottagare', 'Leveranskvittens', 'Avvikelser'] },
    ],
    kompetenser: {
      tekniska: ['C- eller CE-körkort', 'YKB', 'Digital färdskrivare', 'Kör- och vilotider', 'Lastsäkring', 'Truck eller bakgavellyft'],
      personliga: ['Pålitlig', 'Serviceinriktad', 'Självständig', 'Trafiksäker'],
    },
    profilExempel: 'Distributionschaufför med C-körkort, giltigt YKB och nio års erfarenhet av citydistribution. Kör 40 till 60 stopp per pass med leveransprecision över 98 procent och helt skadefri körning.',
    profilTips: 'Behörigheter, år och typ av körning först. Sedan ett tal som visar kvalitet.',
    branschtermer: [
      {
        kategori: 'Krav',
        termer: [
          { term: 'YKB', forklaring: 'Yrkeskompetensbevis för yrkesförare, med fortbildning vart femte år.' },
          { term: 'Färdskrivare', forklaring: 'Registrerar kör- och vilotider i tunga fordon.' },
          { term: 'ADR', forklaring: 'Regler för transport av farligt gods på väg, kräver särskild utbildning.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Åkerier', exempel: ['Distribution', 'Fjärrtransport'] },
      { kategori: 'Logistikföretag', exempel: ['PostNord', 'DB Schenker', 'DHL'] },
      { kategori: 'Grossister', exempel: ['Livsmedel och dagligvaror'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Fordons- och transportprogrammet', beskrivning: 'Gymnasiet, med inriktning transport.' },
      { rubrik: 'Yrkesförarutbildning för vuxna', beskrivning: 'Körkort och grundutbildning för YKB, till exempel via komvux eller Arbetsförmedlingen.' },
    ],
    sektionTips: [
      { sektion: 'Behörigheter', tips: 'Körkort, YKB med giltighet och eventuella ADR- eller truckutbildningar.' },
      { sektion: 'Erfarenhet', tips: 'Typ av körning, område, fordon och stopp per pass.' },
    ],
    checklista: ['Körkortsbehörighet', 'YKB med datum', 'Typ av körning', 'Skadefria år', 'Övriga utbildningar'],
    atsInfo: 'Rekryteringssystemen sorterar ofta på behörigheter. Skriv C-körkort, CE och YKB exakt så, och sätt dem överst.',
    faqItems: [],
  },

  'it-tekniker': {
    rekryterarTipsen: [
      { rubrik: 'Ärendeflöde och lösningsgrad', text: 'Antal ärenden per dag och hur många du löser i första kontakten säger mer än att du är tekniskt kunnig.' },
      { rubrik: 'Miljön du arbetar i', text: 'Skriv hur många användare ni stödjer och vilka system: Microsoft 365, Intune, Active Directory och ärendesystem som TOPdesk eller ServiceNow.' },
      { rubrik: 'Bemötandet', text: 'Supporten är ofta användarens enda kontakt med IT. Visa hur du förklarar och följer upp, gärna med ett mått på nöjdhet.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Support', punkter: ['Ärenden i telefon, chatt och på plats', 'Felsökning av datorer och mobiler', 'Eskalering till andra linjens support'] },
      { rubrik: 'Administration', punkter: ['Konton och behörigheter', 'Utrustning till nyanställda', 'Paketering och utrullning av program'] },
    ],
    kompetenser: {
      tekniska: ['Microsoft 365', 'Intune', 'Active Directory', 'TOPdesk eller ServiceNow', 'Windows', 'ITIL'],
      personliga: ['Pedagogisk', 'Lugn under tryck', 'Serviceinriktad', 'Dokumenterar noga'],
    },
    profilExempel: 'IT-tekniker med tre års erfarenhet av first line support i en kommun med cirka 2 000 användare. Löser 70 procent av ärendena i första kontakten och administrerar konton och behörigheter i Active Directory och Intune.',
    profilTips: 'Supportnivå, miljö och storlek först. Sedan ett mått på hur bra du löser ärendena.',
    branschtermer: [
      {
        kategori: 'Begrepp',
        termer: [
          { term: 'First line', forklaring: 'Första kontakten för användaren, där de flesta ärenden ska lösas.' },
          { term: 'ITIL', forklaring: 'Ramverk för hur IT-tjänster drivs och förvaltas.' },
          { term: 'Intune', forklaring: 'Microsofts tjänst för att hantera datorer och mobiler centralt.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'IT-tjänsteföretag', exempel: ['Atea', 'Tietoevry', 'Dustin'] },
      { kategori: 'Offentlig sektor', exempel: ['Kommuner', 'Regioner'] },
      { kategori: 'Företag med egen IT-avdelning', exempel: ['Industri', 'Handel'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Yrkeshögskola', beskrivning: 'Utbildningar till IT-tekniker och supporttekniker finns inom yrkeshögskolan.' },
      { rubrik: 'Gymnasiet', beskrivning: 'Till exempel el- och energiprogrammet med inriktning dator- och kommunikationsteknik.' },
      { rubrik: 'Certifieringar', beskrivning: 'Leverantörernas certifieringar, till exempel från Microsoft, och ITIL.' },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Supportnivå, antal användare, ärenden per dag och system.' },
      { sektion: 'Kompetenser', tips: 'System och verktyg med nivå, skilda från certifieringar.' },
    ],
    checklista: ['Supportnivå och miljö', 'Ärenden per dag', 'System och ärendeverktyg', 'Certifieringar med år', 'Körkort om jobbet har fältservice'],
    atsInfo: 'Rekryteringssystem för IT-tjänster söker på produktnamn. Skriv Microsoft 365, Intune och Active Directory som de heter, och ärendesystemet du har använt.',
    faqItems: [],
  },

  // Källor: lagen om distansavtal (skriftlighetskravet vid telefonförsäljning sedan 2018, prop.
  // 2017/18:129), ångerrätten vid distansavtal, NIX-Telefon.
  telefonforsaljare: {
    rekryterarTipsen: [
      { rubrik: 'Resultat mot teamet', text: 'Konvertering, antal samtal och placering i teamet är det säljchefen jämför. Skriv dina tal bredvid teamets snitt.' },
      { rubrik: 'Kvalitet, inte bara volym', text: 'Låg andel ångrade köp visar att kunderna förstod vad de köpte. Skriv det om du kan.' },
      { rubrik: 'Regler du följer', text: 'Visa att du kan reglerna: skriftlig bekräftelse vid telefonförsäljning till konsument och ångerrätten. Det är ett plus för seriösa bolag.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Försäljning', punkter: ['Utgående samtal till privatpersoner eller företag', 'Behovsanalys och erbjudande', 'Avslut och bekräftelse'] },
      { rubrik: 'Uppföljning', punkter: ['Registrering i CRM', 'Återkomster', 'Rapportering av resultat'] },
    ],
    kompetenser: {
      tekniska: ['CRM-system', 'Predictive dialer', 'Säljteknik', 'Distansavtalets regler'],
      personliga: ['Uthållig', 'Lyhörd', 'Tävlingsinriktad', 'Ärlig mot kunden'],
    },
    profilExempel: 'Telefonförsäljare med tre års erfarenhet av försäljning till privatpersoner. Ringer 120 till 150 samtal per dag med en konvertering på 8 procent mot teamets 5 och teamets lägsta andel ångrade köp.',
    profilTips: 'År, kundgrupp och ett resultat mot teamets snitt. Det är det enda säljchefen behöver i första meningen.',
    branschtermer: [
      {
        kategori: 'Regler',
        termer: [
          { term: 'Skriftlighetskravet', forklaring: 'När säljaren ringer upp en konsument blir avtalet bindande först när konsumenten har accepterat det skriftligt.' },
          { term: 'Ångerrätt', forklaring: 'Konsumenten har rätt att ångra ett distansavtal inom 14 dagar.' },
          { term: 'NIX-Telefon', forklaring: 'Register där privatpersoner kan spärra sitt nummer mot telefonförsäljning.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Säljbolag och kundtjänstbolag', exempel: ['Bolag som säljer åt uppdragsgivare'] },
      { kategori: 'Egen försäljning', exempel: ['Energi', 'Telekom', 'Försäkring'] },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Kundgrupp, produkt, samtal per dag och resultat mot teamet.' },
      { sektion: 'Kompetenser', tips: 'System och säljmetoder.' },
    ],
    checklista: ['Konvertering eller försäljning i tal', 'Kundgrupp och produkt', 'Placering i teamet', 'Kvalitetsmått', 'CRM-system'],
    atsInfo: 'Säljbolag söker ofta på telefonförsäljning, B2C eller B2B och CRM. Skriv de orden och dina resultat i siffror.',
    faqItems: [],
  },

  // Källa: Livsmedelsverket (egenkontroll baserad på HACCP i livsmedelsföretag).
  diskare: {
    rekryterarTipsen: [
      { rubrik: 'Tempo och ordning', text: 'Disken håller köket igång. Skriv hur många gäster restaurangen tar och att du håller ordning på ren och smutsig sida.' },
      { rubrik: 'Tillgänglighet', text: 'Kvällar, helger och lov är när restaurangerna behöver folk. Skriv när du kan jobba.' },
      { rubrik: 'Ansvar för stängning', text: 'Har du stängt själv, skriv det. Det visar att chefen litar på dig.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Disk', punkter: ['Grovdisk och maskindisk', 'Sortering av porslin och redskap', 'Rengöring av maskin och ytor'] },
      { rubrik: 'Köket', punkter: ['Hjälp med enklare förberedelser', 'Påfyllning av lager', 'Sophantering och stängning'] },
    ],
    kompetenser: {
      tekniska: ['Diskmaskin', 'Hygienrutiner', 'Egenkontroll', 'Kemikalier enligt instruktion'],
      personliga: ['Snabb', 'Noggrann', 'Lagspelare', 'Pålitlig'],
    },
    profilExempel: 'Diskare med erfarenhet från lunchrestaurang, van vid grovdisk och maskindisk under rusningen. Sköter stängningen självständigt och kan jobba kvällar, helger och lov.',
    profilTips: 'Vad du har gjort, var och när du kan jobba. Kort och konkret.',
    typiskaArbetsgivare: [
      { kategori: 'Restauranger', exempel: ['Lunchrestauranger', 'À la carte'] },
      { kategori: 'Storkök', exempel: ['Skolor', 'Sjukhus', 'Personalrestauranger'] },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Restaurang, antal gäster och dina uppgifter.' },
      { sektion: 'Övrigt', tips: 'Tillgänglighet och eventuell hygienutbildning.' },
    ],
    checklista: ['Tillgänglighet', 'Restaurang och tempo', 'Stängningsansvar', 'Hygienrutiner', 'Telefonnummer du svarar på'],
    atsInfo: 'Restaurangkedjor tar emot ansökningar i enkla rekryteringssystem. Skriv diskare och de tider du kan jobba tydligt.',
    faqItems: [],
  },

  // Källa: Byggnadsindustrins Yrkesnämnd, BYN (yrkesbevis efter lärlingstid), Skatteverket (personalliggare i byggbranschen).
  snickare: {
    rekryterarTipsen: [
      { rubrik: 'Yrkesbeviset', text: 'Skriv att du har yrkesbevis och från vilket år. Det visar att du har gått hela lärlingstiden.' },
      { rubrik: 'Typ av byggen', text: 'Nyproduktion, renovering och byggservice är olika jobb. Skriv vilka projekt du har varit med i och vilken del du gjorde.' },
      { rubrik: 'Ritningar och utsättning', text: 'Att läsa ritningar och sätta ut själv är det som skiljer en erfaren snickare. Skriv det.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Nyproduktion', punkter: ['Stomresning', 'Formsättning', 'Montage av fönster och dörrar'] },
      { rubrik: 'Byggservice och renovering', punkter: ['Inredning och lister', 'Kök och badrum', 'Kontakt med kunden'] },
    ],
    kompetenser: {
      tekniska: ['Ritningsläsning', 'Utsättning', 'Stomresning', 'Formsättning', 'Inredningssnickeri'],
      personliga: ['Noggrann', 'Säkerhetsmedveten', 'Självgående', 'Bra mot kunder'],
    },
    profilExempel: 'Träarbetare med yrkesbevis och sju år i yrket, fyra i nyproduktion med stomresning och formsättning och tre i byggservice och renovering. Läser ritningar och sätter ut självständigt.',
    profilTips: 'Yrkesbevis, år och typ av byggen. Lägg sedan till det du gör självständigt.',
    branschtermer: [
      {
        kategori: 'Begrepp',
        termer: [
          { term: 'Yrkesbevis', forklaring: 'Bevis från Byggnadsindustrins Yrkesnämnd efter fullgjord lärlingstid.' },
          { term: 'ID06', forklaring: 'Kort som används för att registrera dig i personalliggaren på byggarbetsplatsen.' },
          { term: 'Utsättning', forklaring: 'Att mäta ut var konstruktionen ska stå enligt ritningen.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Byggföretag', exempel: ['Peab', 'NCC', 'Skanska', 'JM'] },
      { kategori: 'Mindre byggfirmor', exempel: ['Byggservice och renovering'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Bygg- och anläggningsprogrammet', beskrivning: 'Gymnasiet, följt av lärlingstid hos en arbetsgivare.' },
      { rubrik: 'Vuxenutbildning', beskrivning: 'Komvux eller arbetsmarknadsutbildning, sedan lärlingstid.' },
    ],
    sektionTips: [
      { sektion: 'Erfarenhet', tips: 'Projekt, typ av bygge och ditt moment.' },
      { sektion: 'Certifikat', tips: 'Yrkesbevis, lift, ställning och körkort med år.' },
    ],
    checklista: ['Yrkesbevis med år', 'Typ av byggen', 'Ritningsläsning', 'Utbildningar för arbetsmiljö', 'Körkort'],
    atsInfo: 'Byggföretagen söker på titlar som snickare och träarbetare och på yrkesbevis. Skriv båda orden och beviset fullt ut.',
    faqItems: [],
  },

  // Källor: Elsäkerhetsverket (auktorisation A, AL och B enligt elsäkerhetslagen 2016:732),
  // Elbranschens Centrala Yrkesnämnd (ECY-certifikat).
  elektriker: {
    rekryterarTipsen: [
      { rubrik: 'Certifikat och auktorisation', text: 'Skriv om du har ECY-certifikat och om du har auktorisation från Elsäkerhetsverket, och vilken typ.' },
      { rubrik: 'Installation eller service', text: 'Nyinstallation, service och felsökning är olika jobb. Skriv vad du har gjort mest och i vilka anläggningar.' },
      { rubrik: 'Egenkontroll och dokumentation', text: 'Visa att du arbetar enligt företagets egenkontrollprogram och dokumenterar ditt arbete.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Installation', punkter: ['Dragning och inkoppling', 'Laddinfrastruktur', 'Belysning och kraft'] },
      { rubrik: 'Service', punkter: ['Felsökning', 'Egenkontroll och dokumentation', 'Kontakt med kunden'] },
    ],
    kompetenser: {
      tekniska: ['Felsökning', 'Installation i lågspänning', 'Laddinfrastruktur', 'Egenkontroll', 'Ritningsläsning'],
      personliga: ['Säkerhetsmedveten', 'Självgående', 'Noggrann', 'Serviceinriktad'],
    },
    profilExempel: 'Installationselektriker med ECY-certifikat sedan 2021 och sex år i yrket, varav två som serviceelektriker. Tar fyra till sex arbetsordrar per dag från felsökning till egenkontroll och dokumentation.',
    profilTips: 'Certifikat, år och inriktning först. Sedan hur självständigt du arbetar.',
    branschtermer: [
      {
        kategori: 'Behörigheter',
        termer: [
          { term: 'ECY-certifikat', forklaring: 'Elbranschens yrkesbevis efter utbildning och praktik.' },
          { term: 'Auktorisation', forklaring: 'Elsäkerhetsverkets auktorisation som elinstallatör: A, AL eller B.' },
          { term: 'Egenkontrollprogram', forklaring: 'Företagets program för hur elinstallationsarbetet kontrolleras.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Installationsföretag', exempel: ['Assemblin', 'Bravida', 'Elektriska installationsföretag lokalt'] },
      { kategori: 'Fastighet och industri', exempel: ['Fastighetsbolag', 'Industrier med egen elavdelning'] },
    ],
    utbildningsvagar: [
      { rubrik: 'El- och energiprogrammet', beskrivning: 'Gymnasiet, inriktning elteknik, följt av praktik mot ECY-certifikat.' },
      { rubrik: 'Vuxenutbildning', beskrivning: 'Komvux eller yrkeshögskola inom elinstallation.' },
      { rubrik: 'Auktorisation', beskrivning: 'Ansökan till Elsäkerhetsverket efter utbildning och praktik enligt kraven för respektive typ.' },
    ],
    sektionTips: [
      { sektion: 'Certifikat', tips: 'ECY-certifikat och auktorisation med år och typ.' },
      { sektion: 'Erfarenhet', tips: 'Installation eller service, anläggningar och arbetsordrar per dag.' },
    ],
    checklista: ['ECY-certifikat', 'Auktorisation om du har den', 'Inriktning', 'Egenkontroll', 'Körkort'],
    atsInfo: 'Installationsföretagen söker ofta på ECY, auktorisation och inriktning. Skriv dem fullt ut och som annonsen gör.',
    faqItems: [],
  },

  // Källor: lagen (1974:191) om bevakningsföretag (personal godkänns av länsstyrelsen),
  // Bevakningsbranschens Yrkes- och Arbetsmiljönämnd, BYA (väktarutbildning VU1 och VU2).
  vaktare: {
    rekryterarTipsen: [
      { rubrik: 'Utbildning och godkännande', text: 'Skriv att du har gått VU1 och VU2 och att du är godkänd av länsstyrelsen. Det är kraven för att arbeta som väktare i ett auktoriserat bevakningsföretag.' },
      { rubrik: 'Typ av bevakning', text: 'Ronderande, stationär och larmutryckning är olika uppdrag. Skriv vad du har gjort och hur många objekt du har per pass.' },
      { rubrik: 'Omdöme i rapporterna', text: 'Rapportskrivning och avvikelsehantering visar att beställaren kan lita på dig.' },
    ],
    arbetsuppgifter: [
      { rubrik: 'Bevakning', punkter: ['Ronder på objekt', 'Larmutryckningar', 'Tillsyn av brandskydd'] },
      { rubrik: 'Rapportering', punkter: ['Avvikelserapporter', 'Kontakt med beställare', 'Kontakt med polis och räddningstjänst'] },
    ],
    kompetenser: {
      tekniska: ['Väktarutbildning VU1 och VU2', 'Larmhantering', 'Rapportskrivning', 'B-körkort'],
      personliga: ['Gott omdöme', 'Lugn i pressade lägen', 'Pålitlig', 'Tydlig i kommunikation'],
    },
    profilExempel: 'Utbildad väktare med VU1 och VU2 och tre år i bevakningsbranschen, varav två på ronderande nattjänst med 15 till 20 objekt per pass. Hanterar larm, brandskyddstillsyn och avvikelser med skriftlig rapport.',
    profilTips: 'Utbildning, godkännande och typ av bevakning först. Sedan omfattningen.',
    branschtermer: [
      {
        kategori: 'Begrepp',
        termer: [
          { term: 'VU1 och VU2', forklaring: 'Väktarutbildningens två steg.' },
          { term: 'Auktoriserat bevakningsföretag', forklaring: 'Företag med tillstånd enligt lagen om bevakningsföretag.' },
          { term: 'Ronderande bevakning', forklaring: 'Bevakning där väktaren åker mellan flera objekt under passet.' },
        ],
      },
    ],
    typiskaArbetsgivare: [
      { kategori: 'Bevakningsföretag', exempel: ['Securitas', 'Avarn Security'] },
    ],
    utbildningsvagar: [
      { rubrik: 'Anställning och väktarutbildning', beskrivning: 'Utbildningen VU1 och VU2 genomförs i regel efter anställning i ett auktoriserat bevakningsföretag.' },
      { rubrik: 'Godkännande', beskrivning: 'Personalen prövas och godkänns av länsstyrelsen.' },
    ],
    sektionTips: [
      { sektion: 'Utbildning', tips: 'VU1 och VU2 med år och eventuella tilläggsutbildningar.' },
      { sektion: 'Erfarenhet', tips: 'Typ av bevakning, antal objekt och tider.' },
    ],
    checklista: ['VU1 och VU2', 'Godkännande', 'Typ av bevakning', 'Körkort', 'Rapportskrivning'],
    atsInfo: 'Bevakningsbolagen söker på väktare, VU1 och VU2 och körkort. Skriv dem tydligt och överst.',
    faqItems: [],
  },
}

/** Yrkets innehåll, ur den stora filen eller de 14 som skrevs i svepet. */
export function yrkesInnehall(slug: string): YrkesContent | undefined {
  return YRKES_CONTENT[slug] ?? YRKES_CONTENT_NYA[slug]
}
