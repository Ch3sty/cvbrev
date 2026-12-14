/**
 * Texten per yrke på yrkessidorna (/cv-exempel/[yrke] och
 * /personligt-brev-exempel/[yrke]), SEO-svepet december 2026
 * (docs/seo-avstamning-2026-12-14.md, avsnitt 3.3, 5.1 och 5.3).
 *
 *  - hjalte: en mening under H1 om vem exemplet är för, med en detalj ur exemplet.
 *  - detalj: det konkreta i descriptionen, ur exemplet (system, certifikat, tal).
 *  - par: meningen som skiljer närliggande yrken åt, med länkar till grannarna.
 *
 * Allt står ur exemplens egen text. Ingen yrkesfakta utöver det som går att
 * belägga (par-meningarna, se källa vid raden). Ren data, klientsäker.
 */

export interface YrkesText {
  cvHjalte: string
  brevHjalte: string
  cvDetalj: string
  brevDetalj: string
}

export interface YrkesPar {
  /** Meningen som skiljer yrket från grannarna. */
  text: string
  /** Grannarna, i den ordning länkarna står. */
  till: string[]
}

export const YRKES_TEXT: Record<string, YrkesText> = {
  'account-manager': {
    cvHjalte: 'Anna har sju år med företagskunder inom SaaS och visar retention på 94 procent och merförsäljning i siffror.',
    brevHjalte: 'Anna söker till Bisnode och leder med en kundportfölj på 28 miljoner kronor som växte med 34 procent.',
    cvDetalj: 'retention, merförsäljning och CRM i siffror',
    brevDetalj: 'en kundportfölj och merförsäljning i kronor',
  },
  'administrativ-assistent': {
    cvHjalte: 'Sofia har sex år som chefsassistent och visar kalenderansvar för ledningsgrupper och Microsoft 365 på hög nivå.',
    brevHjalte: 'Sofia visar med 150 bokade möten i månaden att hon håller ordning på flera kalendrar samtidigt.',
    cvDetalj: 'chefsassistans, Microsoft 365 och mötessamordning',
    brevDetalj: 'kalenderansvar och mötessamordning med tal',
  },
  administrator: {
    cvHjalte: 'Anna har åtta år i offentlig och privat sektor och lyfter ärendehantering, Visma och W3D3 tidigt.',
    brevHjalte: 'Anna söker till Västerviks kommun och visar hur hon har satt upp digitala flöden i administrationen.',
    cvDetalj: 'ärendehantering, Visma och W3D3',
    brevDetalj: 'digitala arbetsflöden och samordning',
  },
  aldreboende: {
    cvHjalte: 'Amira har sex år i hemtjänst och demensvård och visar kontaktmannaskap, Lifecare och arbetet i BPSD-registret.',
    brevHjalte: 'Amira söker till en demensavdelning och visar med musikstunderna hur hennes arbete minskade oron hos de boende.',
    cvDetalj: 'kontaktmannaskap, demenskompetens och Lifecare',
    brevDetalj: 'demenskompetens och ett mätbart resultat',
  },
  automationsingenior: {
    cvHjalte: 'Erik har sex år med PLC-programmering i TIA Portal och TwinCAT och visar kortare stillestånd i processindustrin.',
    brevHjalte: 'Erik söker till ABB och kopplar fem år med PLC och SCADA till de automationsprojekt de driver.',
    cvDetalj: 'PLC, SCADA och MES-integration',
    brevDetalj: 'PLC-programmering och driftsättning av SCADA',
  },
  barista: {
    cvHjalte: 'Sofia har fem år på specialistkaféer, är SCA-certifierad och gör över 200 kaffedrycker om dagen.',
    brevHjalte: 'Sofia beskriver morgnarna på Drop Coffee, från kalibrerad kvarn till 200 kunder i kön.',
    cvDetalj: 'SCA-certifiering, espresso och tempo i siffror',
    brevDetalj: 'öppningsansvar, kvarnen och högt tempo',
  },
  barnmorska: {
    cvHjalte: 'Sofia har åtta år inom förlossningsvård och mödravård och visar CTG-tolkning och handledning av studenter.',
    brevHjalte: 'Sofia leder med 350 normala förlossningar och ett amningsstöd som hon själv tog fram.',
    cvDetalj: 'förlossningsvård, CTG-tolkning och handledning',
    brevDetalj: 'förlossningar i antal och eget förbättringsarbete',
  },
  barnskotare: {
    cvHjalte: 'Anna har sex år i kommunal förskola och visar språkutvecklande arbetssätt och dokumentation i Unikum.',
    brevHjalte: 'Anna söker till en avdelning för barn mellan ett och tre år och visar hur hon skapar trygghet.',
    cvDetalj: 'språkutvecklande arbetssätt och Unikum',
    brevDetalj: 'trygghet för de yngsta barnen',
  },
  bartender: {
    cvHjalte: 'Marcus har fem år bakom baren på hotell, restaurang och klubb och tar hand om över 200 gäster en kväll.',
    brevHjalte: 'Marcus söker till Tjoget och kopplar sitt cocktailkunnande till barens klassiska stil.',
    cvDetalj: 'klassiska cocktails och högvolymservice',
    brevDetalj: 'cocktailkunnande och arbete i en högvolymbar',
  },
  boendestod: {
    cvHjalte: 'Marcus har fem år inom socialpsykiatrin och visar MI-samtal, lågaffektivt bemötande och ADL-träning.',
    brevHjalte: 'Marcus beskriver hur han har stöttat vuxna med psykisk funktionsnedsättning i allt från ekonomi till myndighetskontakter.',
    cvDetalj: 'MI, lågaffektivt bemötande och ADL-träning',
    brevDetalj: 'stöd i vardagen inom socialpsykiatrin',
  },
  butiksbitrade: {
    cvHjalte: 'Emma har sex år i modebutik och visar merförsäljning, varuexponering och kassasystem.',
    brevHjalte: 'Emma söker till H&M och visar hur hon ökade merförsäljningen med 20 procent på Lindex.',
    cvDetalj: 'merförsäljning, varuexponering och kassasystem',
    brevDetalj: 'merförsäljning i procent och stamkunder',
  },
  butikschef: {
    cvHjalte: 'Marcus har lett butiker med 15 till 25 medarbetare och visar ökad omsättning och nöjdare kunder i siffror.',
    brevHjalte: 'Marcus söker till Stadium och kopplar sju år inom sporthandeln till butikens mål.',
    cvDetalj: 'omsättning, NKI och personalansvar i siffror',
    brevDetalj: 'ledarskap och lönsam butiksdrift',
  },
  butikssaljare: {
    cvHjalte: 'Emma har fyra år i mode- och elektronikbutik och visar hur hon höjde snittköpet med 25 procent.',
    brevHjalte: 'Emma söker till MQ Marqet och visar kundmöten och försäljning från modehandeln.',
    cvDetalj: 'snittköp, merförsäljning och kassasystem',
    brevDetalj: 'kundmöten och försäljning i butik',
  },
  chauffor: {
    cvHjalte: 'Marcus har C-körkort, giltigt YKB och nio år med citydistribution utan skador.',
    brevHjalte: 'Marcus söker till ett åkeri och visar leveransprecision och nio år i Stockholmstrafiken.',
    cvDetalj: 'C-körkort, YKB och leveransprecision',
    brevDetalj: 'C-körkort, YKB och nio år i distribution',
  },
  chef: {
    cvHjalte: 'Anna har lett team på upp till 35 medarbetare och kopplar verksamhetsutveckling till ekonomiska resultat.',
    brevHjalte: 'Anna söker en tjänst som avdelningschef i Malmö stad och visar bättre arbetsmiljö och resultat.',
    cvDetalj: 'ledarskap, verksamhetsutveckling och resultat',
    brevDetalj: 'ledarskap i offentlig sektor och resultat',
  },
  civilingenjor: {
    cvHjalte: 'Johan är civilingenjör i maskinteknik och visar Catia, toleransanalyser och en viktminskning på 12 procent.',
    brevHjalte: 'Johan söker en tjänst som teknisk projektledare på Epiroc och visar steget från konstruktion till projektansvar.',
    cvDetalj: 'Catia, toleransanalyser och projektresultat',
    brevDetalj: 'steget från konstruktör till projektledare',
  },
  controller: {
    cvHjalte: 'Maria är business controller och visar budget, rullande prognoser och analyser i SAP och Power BI.',
    brevHjalte: 'Maria visar hur hon minskade avvikelsen mellan budget och utfall i en enhet som omsätter 180 miljoner kronor.',
    cvDetalj: 'budget, prognoser, SAP och Power BI',
    brevDetalj: 'budgetansvar och mindre avvikelser i siffror',
  },
  'devops-engineer': {
    cvHjalte: 'Erik har fem år med Kubernetes, Terraform och CI/CD inom fintech och e-handel.',
    brevHjalte: 'Erik söker till Klarna och skriver om att automatisera bort flaskhalsarna i driftsättningen.',
    cvDetalj: 'Kubernetes, Terraform och CI/CD',
    brevDetalj: 'automatisering och infrastruktur som kod',
  },
  diskare: {
    cvHjalte: 'Elias är 18 år, har diskat på en lunchrestaurang och sköter stängningen på egen hand.',
    brevHjalte: 'Elias söker kvällar och helger och förklarar varför han vill börja sin bana i disken.',
    cvDetalj: 'tempo, hygienrutiner och stängningsansvar',
    brevDetalj: 'tillgänglighet kvällar, helger och lov',
  },
  ekonom: {
    cvHjalte: 'Erik har åtta år med affärsanalys och visar lönsamhetsanalyser och underlag till ledningsgrupper.',
    brevHjalte: 'Erik söker till Volvo Group och kopplar sin vana av ekonomisk analys till business partnering.',
    cvDetalj: 'affärsanalys, lönsamhet och beslutsunderlag',
    brevDetalj: 'ekonomisk analys och business partnering',
  },
  ekonomiassistent: {
    cvHjalte: 'Anna har sex år med fakturor, löner och avstämningar i Fortnox, Visma och Excel.',
    brevHjalte: 'Anna söker till en redovisningsbyrå och visar bokföring och vana av Fortnox och Visma.',
    cvDetalj: 'Fortnox, Visma och månadsavstämningar',
    brevDetalj: 'bokföring och vana av Fortnox och Visma',
  },
  elektriker: {
    cvHjalte: 'Adam har haft ECY-certifikat sedan 2021 och sex år i yrket, varav två som serviceelektriker.',
    brevHjalte: 'Adam söker en tjänst som serviceelektriker och förklarar varför han trivs bäst med felsökning hos kunden.',
    cvDetalj: 'ECY-certifikat, felsökning och egenkontroll',
    brevDetalj: 'ECY-certifikat och erfarenhet av service',
  },
  elevassistent: {
    cvHjalte: 'Emma har sex år med elever med NPF och visar lågaffektivt bemötande och TAKK.',
    brevHjalte: 'Emma söker till grundsärskolan och visar hur hon har stöttat elever i både helklass och mindre grupper.',
    cvDetalj: 'NPF, lågaffektivt bemötande och TAKK',
    brevDetalj: 'stöd till elever med extra anpassningar',
  },
  enhetschef: {
    cvHjalte: 'Maria har lett upp till 45 medarbetare med en budget på 18 miljoner kronor inom vård och omsorg.',
    brevHjalte: 'Maria söker en tjänst som enhetschef i äldreomsorgen i Täby och visar åtta års ledarskap i kommunen.',
    cvDetalj: 'personalansvar, budget och arbetsmiljöarbete',
    brevDetalj: 'ledarskap i äldreomsorgen och kvalitetsarbete',
  },
  fastighetsskotare: {
    cvHjalte: 'Anders har åtta år i bostäder och lokaler och visar färre felanmälningar och lägre energikostnader.',
    brevHjalte: 'Anders söker till Heimstaden och skriver om de tekniska problem han löser åt hyresgästerna.',
    cvDetalj: 'VVS, el, ventilation och energibesparing',
    brevDetalj: 'teknisk felsökning och service till hyresgäster',
  },
  forskollarare: {
    cvHjalte: 'Emma är legitimerad förskollärare och visar språkutveckling, Lpfö 18 och dokumentation i Unikum.',
    brevHjalte: 'Emma söker till en förskola i Stockholm och visar hur hon arbetar med språkutveckling enligt Lpfö 18.',
    cvDetalj: 'legitimation, Lpfö 18 och språkutveckling',
    brevDetalj: 'språkutveckling och Lpfö 18 i praktiken',
  },
  fritidsledare: {
    cvHjalte: 'Marcus har sju år på fritidsgårdar och visar uppsökande arbete och fler deltagare bland unga mellan 13 och 20 år.',
    brevHjalte: 'Marcus söker till ett fritidshem och visar hur han planerar aktiviteter för barn i årskurs 1 till 3.',
    cvDetalj: 'ungdomsverksamhet och uppsökande arbete',
    brevDetalj: 'aktivitetsplanering för barn i lågstadiet',
  },
  fritidspedagog: {
    cvHjalte: 'Emma har sex år på fritidshem för förskoleklass till årskurs 3 och visar pedagogisk planering och elevernas delaktighet.',
    brevHjalte: 'Emma söker till Norrbacka skola och visar hur lek och lärande hänger ihop på fritidshemmet.',
    cvDetalj: 'fritidshemmets uppdrag och elevdelaktighet',
    brevDetalj: 'lek och lärande på fritidshemmet',
  },
  fysioterapeut: {
    cvHjalte: 'Emma är legitimerad fysioterapeut med sju år inom ortopedisk och idrottsmedicinsk rehabilitering.',
    brevHjalte: 'Emma söker till Aleris Rehab i Uppsala och kopplar manuell terapi till klinikens arbetssätt.',
    cvDetalj: 'legitimation, manuell terapi och rehabilitering',
    brevDetalj: 'ortopedisk rehabilitering och manuell terapi',
  },
  grundskollarare: {
    cvHjalte: 'Anna är legitimerad grundskollärare för F-6 och visar svenska, SO och formativ bedömning.',
    brevHjalte: 'Anna söker till mellanstadiet på Rågsveds skola och visar studiero och formativ bedömning enligt Lgr22.',
    cvDetalj: 'legitimation, ämnen och årskurser',
    brevDetalj: 'studiero, formativ bedömning och Lgr22',
  },
  gymnasieelev: {
    cvHjalte: 'Elsa går samhällsvetenskapsprogrammet och fyller CV:t med ansvaret i klubbens kiosk, prao och tydlig tillgänglighet.',
    brevHjalte: 'Elsa söker extrajobb på Hemköp och visar ansvar från basketklubbens kiosk på hemmamatcherna.',
    cvDetalj: 'prao, föreningsuppdrag och tillgänglighet',
    brevDetalj: 'ansvar från föreningslivet och tillgänglighet',
  },
  handlaggare: {
    cvHjalte: 'Anna har sju år inom socialtjänsten och visar utredningar enligt SoL och LVU.',
    brevHjalte: 'Anna söker till barn- och ungdomsenheten och visar utredningsvana och förvaltningsrätt.',
    cvDetalj: 'utredningar enligt SoL och LVU',
    brevDetalj: 'utredningsarbete enligt SoL och LVU',
  },
  hemtjanstpersonal: {
    cvHjalte: 'Sofia har åtta år i hemtjänsten och visar demensvård, läkemedelsdelegering och rehabiliterande arbetssätt.',
    brevHjalte: 'Sofia söker till hemtjänsten i Göteborgs stad och visar ADL-stöd och läkemedelshantering.',
    cvDetalj: 'demensvård, delegering och ADL-stöd',
    brevDetalj: 'ADL-stöd, läkemedelshantering och trygghet',
  },
  hotellvard: {
    cvHjalte: 'Emma har fyra år på hotell och visar gästbetyg på 4,8 av 5 och merförsäljning i receptionen.',
    brevHjalte: 'Emma visar hur hon klarar upp till 120 incheckningar om dagen under högsäsong.',
    cvDetalj: 'gästservice, incheckning och gästbetyg',
    brevDetalj: 'incheckningar i högsäsong och gästbetyg',
  },
  'hr-specialist': {
    cvHjalte: 'Emma har sex år med rekrytering och kompetensutveckling och visar lägre personalomsättning.',
    brevHjalte: 'Emma söker till Sandvik och visar 150 rekryteringar och en introduktion hon byggde upp på Scania.',
    cvDetalj: 'rekrytering, kompetensutveckling och resultat',
    brevDetalj: 'rekryteringar i antal och en ny introduktion',
  },
  ingenjor: {
    cvHjalte: 'Erik är civilingenjör i maskinteknik med sju år i produktutveckling, SolidWorks och FEM-analys.',
    brevHjalte: 'Erik söker en tjänst inom systemutveckling och kopplar fem år på Volvo Group till hållbar energiteknik.',
    cvDetalj: 'CAD, FEM-analys och projektledning',
    brevDetalj: 'fordonsteknik och steget mot energiteknik',
  },
  'it-konsult': {
    cvHjalte: 'Erik har åtta år med molninfrastruktur och visar Azure, Kubernetes och sina certifieringar.',
    brevHjalte: 'Erik söker till Forefront och visar integrationsprojekt inom finans, handel och offentlig sektor.',
    cvDetalj: 'Azure, Kubernetes och certifieringar',
    brevDetalj: 'systemintegration för flera branscher',
  },
  'it-tekniker': {
    cvHjalte: 'David har tre år i kommunal support och visar 25 till 35 ärenden om dagen i TOPdesk.',
    brevHjalte: 'David söker till Ateas servicedesk och förklarar varför han vill jobba där supporten är själva affären.',
    cvDetalj: 'first line support, TOPdesk och Intune',
    brevDetalj: 'servicedesk, ärendeflöde och kundmiljöer',
  },
  kassorska: {
    cvHjalte: 'Sara har fyra år i dagligvaruhandeln och visar snabb kassahantering och ökad merförsäljning.',
    brevHjalte: 'Sara söker till ICA Maxi och visar hur hon håller köerna korta utan att tumma på servicen.',
    cvDetalj: 'kassasystem, merförsäljning och service',
    brevDetalj: 'korta köer och service i högt tempo',
  },
  kock: {
    cvHjalte: 'Marcus är souschef med åtta år i à la carte och visar HACCP och ledningen av ett kök på åtta personer.',
    brevHjalte: 'Marcus visar hur säsongsmenyn på Restaurang Sjöbris höjde gästbetyget från 4,1 till 4,7.',
    cvDetalj: 'à la carte, HACCP och arbetsledning',
    brevDetalj: 'säsongsmeny, lokala leverantörer och gästbetyg',
  },
  koksbitrade: {
    cvHjalte: 'Ahmed har fyra år i restaurang och storkök och visar HACCP, allergener och 200 portioner om dagen.',
    brevHjalte: 'Ahmed beskriver luncherna för 300 gäster på Stadsmissionen och förberedelserna bakom dem.',
    cvDetalj: 'HACCP, allergener och portioner i siffror',
    brevDetalj: 'förberedelser i ett storkök med 300 gäster',
  },
  konditor: {
    cvHjalte: 'Sofia har sex år i hotellkonditori, café och bageri och visar bröllopstårtor och chokladarbete.',
    brevHjalte: 'Sofia söker till Café Esaias och kopplar sina beställningstårtor till kaféets klassiska konditorivaror.',
    cvDetalj: 'tårtor, choklad och produktion i siffror',
    brevDetalj: 'beställningstårtor och bageriproduktion',
  },
  konstruktor: {
    cvHjalte: 'Erik har sju år i produktutveckling och visar SolidWorks, CATIA och konstruktion anpassad för tillverkning.',
    brevHjalte: 'Erik söker till Volvo Group och kopplar fem års produktutveckling till tunga fordon.',
    cvDetalj: 'SolidWorks, CATIA och FEM-analys',
    brevDetalj: 'produktutveckling och tunga fordon',
  },
  kontorsassistent: {
    cvHjalte: 'Sandra har sex år med kundservice, fakturering och samordning på kontor.',
    brevHjalte: 'Sandra visar 80 samtal om dagen i växeln och hur hon lärde kollegorna att använda Teams.',
    cvDetalj: 'kundservice, fakturering och samordning',
    brevDetalj: 'reception, växel och Microsoft 365',
  },
  kundradgivare: {
    cvHjalte: 'Erik är SwedSec-licensierad och visar kreditbedömning, bolån och rådgivning i bank.',
    brevHjalte: 'Erik visar 25 rådgivningsmöten i veckan och en kundportfölj som växte med 18 procent.',
    cvDetalj: 'SwedSec-licens, kreditbedömning och bolån',
    brevDetalj: 'rådgivningsmöten och en växande kundportfölj',
  },
  kundtjanstmedarbetare: {
    cvHjalte: 'Emma har fem år i support via telefon, chatt och mejl och tar 80 till 100 ärenden om dagen.',
    brevHjalte: 'Emma visar 92 procent nöjda kunder och svar under två minuter i chatten.',
    cvDetalj: 'ärenden per dag, kanaler och kundnöjdhet',
    brevDetalj: 'kundnöjdhet och svarstider i siffror',
  },
  kurator: {
    cvHjalte: 'Maria har sju år inom primärvård och elevhälsa och visar MI, KBT-baserade samtal och krisstöd.',
    brevHjalte: 'Maria söker en tjänst som skolkurator och visar samtalsstöd för elever på högstadiet.',
    cvDetalj: 'MI, KBT-baserade samtal och krisstöd',
    brevDetalj: 'samtalsstöd och krisstöd i elevhälsan',
  },
  lagerarbetare: {
    cvHjalte: 'Marcus har sju år i e-handelslager och visar truckkort, WMS och en plocknoggrannhet på 99,8 procent.',
    brevHjalte: 'Marcus söker till PostNord och visar truckkort och vana av högsäsongen i e-handeln.',
    cvDetalj: 'truckkort, WMS och plocknoggrannhet',
    brevDetalj: 'truckkort och högsäsong i e-handeln',
  },
  lagerchef: {
    cvHjalte: 'Anna har tio år i lager och visar hur ett nytt WMS minskade plockfelen med 47 procent.',
    brevHjalte: 'Anna leder 24 medarbetare på två skift och visar hur lean i plocket höjde produktiviteten.',
    cvDetalj: 'WMS, personalansvar och färre plockfel',
    brevDetalj: 'personalansvar, godsvolym och lean',
  },
  lakare: {
    cvHjalte: 'Erik är specialist i internmedicin med inriktning mot kardiologi och har legitimation och klinisk erfarenhet först.',
    brevHjalte: 'Erik söker en ST-tjänst i internmedicin och visar sin tid som AT-läkare och underläkare på Danderyd.',
    cvDetalj: 'legitimation, specialistbevis och tjänstgöring',
    brevDetalj: 'AT, underläkartid och ansökan till ST',
  },
  larare: {
    cvHjalte: 'Emma är legitimerad grundskollärare för F-6 i svenska och SO och visar resultaten från de nationella proven.',
    brevHjalte: 'Emma söker en tjänst för F-3 på en montessoriskola och visar hur hennes ämnen passar tjänsten.',
    cvDetalj: 'legitimation, ämnen och årskurser överst',
    brevDetalj: 'legitimation, ämnen och årskurser',
  },
  'lss-handlaggare': {
    cvHjalte: 'Anna har sju år med biståndsbedömning enligt LSS och SoL och en hög ärendebelastning.',
    brevHjalte: 'Anna visar 80 LSS-ärenden samtidigt och utredningar enligt IBIC.',
    cvDetalj: 'LSS, SoL och biståndsbedömning',
    brevDetalj: 'LSS-ärenden, hembesök och IBIC',
  },
  logistikassistent: {
    cvHjalte: 'Erik har fem år i e-handelslager och visar WMS, truckkort och en plockprecision på 99,7 procent.',
    brevHjalte: 'Erik visar hur hans bevakning av leveranser minskade förseningarna med 15 procent.',
    cvDetalj: 'WMS, truckkort och plockprecision',
    brevDetalj: 'orderhantering och färre förseningar',
  },
  logistiker: {
    cvHjalte: 'Anders har sju år med försörjningskedjor och visar lageroptimering i SAP och lägre lagerkostnader.',
    brevHjalte: 'Anders söker till Schenker och kopplar lageroptimering och transportplanering till tjänsten.',
    cvDetalj: 'lageroptimering, SAP och lägre kostnader',
    brevDetalj: 'lageroptimering och transportplanering',
  },
  lokalvardare: {
    cvHjalte: 'Maria har sex år i kontor och vårdlokaler och visar desinfektion, kemikaliehantering och golvvård.',
    brevHjalte: 'Maria söker till Stockholms stad och visar vana av hygienkraven i både kontor och vårdlokaler.',
    cvDetalj: 'desinfektion, kemikalier och golvvård',
    brevDetalj: 'hygienkrav i kontor och vårdlokaler',
  },
  loneadministrator: {
    cvHjalte: 'Sofia har sju år med lönekörningar för 300 till 450 anställda i Agda, Visma och Fortnox.',
    brevHjalte: 'Sofia söker till ICA Gruppen och visar kollektivavtal och löneberedning i Hogia och Visma.',
    cvDetalj: 'lönekörning, kollektivavtal och Agda',
    brevDetalj: 'kollektivavtal och lönesystem',
  },
  'personlig-assistent': {
    cvHjalte: 'Emma har fem år inom LSS och visar stöd till brukare med NPF och fysiska funktionsnedsättningar.',
    brevHjalte: 'Emma söker till JAG Assistans och visar NPF-stöd enligt LSS och ett personcentrerat arbetssätt.',
    cvDetalj: 'LSS, NPF och personcentrerat stöd',
    brevDetalj: 'NPF-stöd och personcentrerat arbete',
  },
  produktchef: {
    cvHjalte: 'Anna har åtta år med B2B SaaS och visar produktstrategi, roadmap och resultat från första version till skala.',
    brevHjalte: 'Anna söker till Klarna och kopplar sex års produktledning till verkliga kundproblem.',
    cvDetalj: 'produktstrategi, roadmap och resultat',
    brevDetalj: 'produktledning inom B2B SaaS',
  },
  projektledare: {
    cvHjalte: 'Sara har över tio år med IT-projekt och visar agila leveranser i tid och inom budget.',
    brevHjalte: 'Sara söker till TechFlow och kopplar sju års agila och traditionella projekt till fintech.',
    cvDetalj: 'agila metoder, budget och leveranser',
    brevDetalj: 'agil och traditionell projektledning',
  },
  'projektledare-it': {
    cvHjalte: 'Sara har sju år med digitaliseringsprojekt i bank, försäkring och handel och visar Scrum och intressenter.',
    brevHjalte: 'Sara söker till Klarna och kopplar systemmigrering och agil utveckling till deras arkitektur.',
    cvDetalj: 'Scrum, intressenter och digitala leveranser',
    brevDetalj: 'systemmigrering och agil utveckling',
  },
  psykolog: {
    cvHjalte: 'Erik är legitimerad psykolog med KBT och ACT och visar behandlingsresultat och neuropsykiatriska utredningar.',
    brevHjalte: 'Erik söker till Capio Psykiatri och kopplar KBT och traumabehandling till evidensbaserad vård.',
    cvDetalj: 'legitimation, KBT och NPF-utredningar',
    brevDetalj: 'KBT, traumabehandling och evidensbaserad vård',
  },
  receptionist: {
    cvHjalte: 'Sofia har sex år i företags- och hotellreception och visar växel, bokningssystem och tre språk.',
    brevHjalte: 'Sofia söker till Scandic och visar 60 till 80 gäster om dagen i receptionen.',
    cvDetalj: 'växel, bokningssystem och språk',
    brevDetalj: 'gästflöde, bokningssystem och högsäsong',
  },
  redovisningsekonom: {
    cvHjalte: 'Anna har sex år på byrå och i industri och visar bokslut, K3 och 85 klienter.',
    brevHjalte: 'Anna söker till Grant Thornton och visar en portfölj på 45 bolag med bokslut och deklarationer.',
    cvDetalj: 'bokslut, K3 och systemvana',
    brevDetalj: 'kundportfölj, bokslut och deklarationer',
  },
  saljare: {
    cvHjalte: 'Erik säljer till företag inom IT och visar nykundsbearbetning och kvoter på 110 till 125 procent.',
    brevHjalte: 'Erik söker till TechSolutions och visar en måluppfyllelse på 142 procent i SaaS-försäljning.',
    cvDetalj: 'B2B-försäljning, kvoter och CRM',
    brevDetalj: 'måluppfyllelse och långa kundrelationer',
  },
  'scrum-master': {
    cvHjalte: 'Johan är certifierad Scrum Master och visar 40 procent bättre leverans i utvecklingsteamen.',
    brevHjalte: 'Johan visar hur tydligare sprintmål höjde leveranstakten med 40 procent i två team.',
    cvDetalj: 'PSM-certifiering, coachning och teamleverans',
    brevDetalj: 'sprintmål, retrospektiv och leveranstakt',
  },
  servicemedarbetare: {
    cvHjalte: 'Maria har sex år med lokalvård, konferensservice och drift i kontorsfastigheter.',
    brevHjalte: 'Maria söker till Scandic Grand Central och kopplar reception och kontorsfastighet till gästernas upplevelse.',
    cvDetalj: 'konferensservice, lokalvård och drift',
    brevDetalj: 'service på hotell och i kontorsfastighet',
  },
  'servitris-restaurangbitrade': {
    cvHjalte: 'Sofia har fyra år i à la carte och visar gästbemötande, vinkunskap och kassasystem.',
    brevHjalte: 'Sofia söker till Restaurang Havsutsikt och kopplar sitt intresse för lokal mat till restaurangens profil.',
    cvDetalj: 'gästbemötande, vinkunskap och kassasystem',
    brevDetalj: 'service och intresse för restaurangens mat',
  },
  sjukskoterska: {
    cvHjalte: 'Anna har åtta år inom intensivvård, anestesi och akutsjukvård och visar RETTS, TakeCare och teamledning.',
    brevHjalte: 'Anna söker till akutmottagningen på Danderyds sjukhus med fyra år inom akutsjukvård.',
    cvDetalj: 'legitimation, RETTS och journalsystem',
    brevDetalj: 'akutsjukvård och akut omhändertagande',
  },
  snickare: {
    cvHjalte: 'Viktor har yrkesbevis via BYN och sju år med nyproduktion, byggservice och inredningssnickeri.',
    brevHjalte: 'Viktor söker sig tillbaka till byggservice och förklarar varför han vill möta kunden.',
    cvDetalj: 'yrkesbevis, ritningsläsning och byggservice',
    brevDetalj: 'yrkesbevis och byggservice med kundkontakt',
  },
  socialsekreterare: {
    cvHjalte: 'Anna är socionom med sju år inom barn och unga och visar BBIC och över 300 utredningar.',
    brevHjalte: 'Anna söker till ekonomiskt bistånd i Uppsala och visar biståndsbedömning enligt SoL.',
    cvDetalj: 'BBIC, utredningar och riskbedömningar',
    brevDetalj: 'biståndsbedömning enligt SoL',
  },
  socionom: {
    cvHjalte: 'Sara har sex år med myndighetsutövning och visar utredningar enligt SoL och LVM inom missbruk och beroende.',
    brevHjalte: 'Sara söker till vuxenenheten och visar MI och erfarenhet av missbruk och beroende.',
    cvDetalj: 'myndighetsutövning, SoL och LVM',
    brevDetalj: 'myndighetsutövning inom missbruk och beroende',
  },
  sommarjobb: {
    cvHjalte: 'Emma är 18 år, har jobbat helger på café och tagit hand om över 50 kunder om dagen.',
    brevHjalte: 'Emma söker sommarjobb på Coop och skriver exakt vilka veckor hon kan jobba.',
    cvDetalj: 'caféjobb, kundkontakt och tillgänglighet',
    brevDetalj: 'tillgänglighet hela sommaren och kundkontakt',
  },
  specialistsjukskoterska: {
    cvHjalte: 'Emma är specialistsjuksköterska inom intensivvård och visar respiratorvård, CRRT och ECMO.',
    brevHjalte: 'Emma beskriver intensivvården på Akademiska sjukhuset och det protokoll hon var med och införde.',
    cvDetalj: 'specialistutbildning, CRRT och ECMO',
    brevDetalj: 'intensivvård och ett nytt arbetssätt',
  },
  specialpedagog: {
    cvHjalte: 'Lisa har nio år som specialpedagog i grundskolan och visar pedagogiska utredningar, handledning och NPF.',
    brevHjalte: 'Lisa söker till Ängskolan och visar arbetet i elevhälsan och sin magisterexamen i specialpedagogik.',
    cvDetalj: 'pedagogiska utredningar, NPF och handledning',
    brevDetalj: 'elevhälsa och inkluderande lärmiljöer',
  },
  stodpedagog: {
    cvHjalte: 'Emma är utbildad stödpedagog från yrkeshögskolan och visar genomförandeplaner enligt IBIC och bildstöd.',
    brevHjalte: 'Emma söker till en gruppbostad och förklarar hur pedagogiken gör mest nytta nära brukarna.',
    cvDetalj: 'YH-utbildning, IBIC och AKK',
    brevDetalj: 'pedagogiskt arbete nära brukarna inom LSS',
  },
  student: {
    cvHjalte: 'Emma läser ekonomi och visar praktik på en redovisningsbyrå och extrajobb med kundkontakt.',
    brevHjalte: 'Emma söker extrajobb vid sidan av studierna och visar hur kurserna och kundjobbet blir erfarenhet.',
    cvDetalj: 'praktik, Fortnox och extrajobb',
    brevDetalj: 'studier, extrajobb och tillgänglighet',
  },
  systemutvecklare: {
    cvHjalte: 'Johan har sex år som fullstackutvecklare och visar React, TypeScript och .NET i tjänster som ska skala.',
    brevHjalte: 'Johan söker till Spotify och visar mikrotjänster som hanterar 500 000 transaktioner om dygnet.',
    cvDetalj: 'React, TypeScript och .NET',
    brevDetalj: 'mikrotjänster och transaktioner i siffror',
  },
  teamledare: {
    cvHjalte: 'Erik har lett team på upp till tolv personer och visar coachning och agilt arbetssätt.',
    brevHjalte: 'Erik söker till Axfood och visar åtta år som ledare för butiksteam.',
    cvDetalj: 'teamledning, coachning och målstyrning',
    brevDetalj: 'ledarskap för butiksteam',
  },
  telefonforsaljare: {
    cvHjalte: 'Felicia har tre år i telefonförsäljning till privatpersoner och visar 8 procents konvertering mot teamets 5.',
    brevHjalte: 'Felicia söker till Key Solutions och visar att hon redan levererar i luren.',
    cvDetalj: 'konvertering, samtal per dag och säljresultat',
    brevDetalj: 'säljresultat och driv i telefonförsäljning',
  },
  terminalarbetare: {
    cvHjalte: 'Marcus har sex år med cross-docking och visar WMS, truckkort och lastplanering.',
    brevHjalte: 'Marcus visar 220 kolli per skift med en skadefrekvens under 0,3 procent.',
    cvDetalj: 'cross-docking, truckkort och WMS',
    brevDetalj: 'kolli per skift och låg skadefrekvens',
  },
  truckforare: {
    cvHjalte: 'Marcus har truckkort för A och B och sex år i e-handelslager med motviktstruck och skjutstativtruck.',
    brevHjalte: 'Marcus visar 180 orderrader per skift på ett distributionslager.',
    cvDetalj: 'truckkort, trucktyper och WMS',
    brevDetalj: 'orderrader per skift och trucktyper',
  },
  underskoterska: {
    cvHjalte: 'Lisa har fem år i geriatrik och hemtjänst och visar delegeringar för insulin, PEG och injektioner.',
    brevHjalte: 'Lisa söker till geriatriken på Karolinska och visar omvårdnad med konkreta exempel i stället för egenskaper.',
    cvDetalj: 'delegeringar, ADL-stöd och demensvård',
    brevDetalj: 'personcentrerad vård med konkreta exempel',
  },
  vaktare: {
    cvHjalte: 'Daniel har VU1 och VU2 och visar ronderande nattbevakning med 15 till 20 objekt per pass.',
    brevHjalte: 'Daniel söker ronderande nattjänst och förklarar varför han trivs med att vara den som är på plats.',
    cvDetalj: 'VU1, VU2 och ronderande bevakning',
    brevDetalj: 'väktarutbildning och ronderande nattjänst',
  },
  vaktmastare: {
    cvHjalte: 'Peter har åtta år med fastighetsservice och sköter den dagliga driften av 8 000 kvadratmeter skola.',
    brevHjalte: 'Peter söker till Videdalsskolan och visar hur mycket en fungerande skola hänger på vaktmästaren.',
    cvDetalj: 'felanmälningar, reparationer och passersystem',
    brevDetalj: 'fastighetsservice i skolmiljö',
  },
  vardadministrator: {
    cvHjalte: 'Emma har sex år med patientadministration och visar Cosmic, TakeCare och 1177.',
    brevHjalte: 'Emma visar 150 patientkontakter om dagen och ett nytt sätt att boka återbesök.',
    cvDetalj: 'Cosmic, TakeCare och patientadministration',
    brevDetalj: 'patientkontakter och bokning av återbesök',
  },
  vardbitrade: {
    cvHjalte: 'Maria har fem år i demensomvårdnad och visar ADL-stöd för tolv brukare per pass.',
    brevHjalte: 'Maria söker till ett äldreboende i Göteborg och visar omvårdnad med respekt för de äldres värdighet.',
    cvDetalj: 'demensomvårdnad, ADL-stöd och dokumentation',
    brevDetalj: 'grundläggande omvårdnad och personcentrerad omsorg',
  },
}

/**
 * Meningarna som skiljer närliggande yrken åt (avsnitt 5.1 och analysen 4.3).
 * Gäller både CV- och brevsidan; länktexten följer sidans dokument.
 * Källor för yrkesfakta: civilingenjörsexamen 300 hp och högskoleingenjörsexamen
 * 180 hp (högskoleförordningen, bilaga 2, via UHR), legitimation för sjuksköterska
 * och skyddad yrkestitel för undersköterska sedan 1 juli 2023 (Socialstyrelsen),
 * förskollärarlegitimation (Skolverket).
 */
export const YRKES_PAR: Record<string, YrkesPar> = {
  kock: {
    text: 'Kocken lagar maten och ansvarar för menyn. Köksbiträdet förbereder, diskar och håller köket i ordning, och söker du ett jobb utan kockutbildning passar det exemplet bättre.',
    till: ['koksbitrade'],
  },
  koksbitrade: {
    text: 'Köksbiträdet förbereder råvaror, diskar och håller köket i ordning. Lagar du maten och ansvarar för menyn passar exemplet för kock bättre.',
    till: ['kock'],
  },
  saljare: {
    text: 'Det här exemplet gäller försäljning till företag. Säljer du till kunder i butik passar exemplet för butikssäljare bättre.',
    till: ['butikssaljare', 'telefonforsaljare'],
  },
  butikssaljare: {
    text: 'Det här exemplet gäller försäljning i butik. Säljer du till företag passar exemplet för säljare bättre, och sköter du mest kassa och varor passar butiksbiträde.',
    till: ['saljare', 'butiksbitrade'],
  },
  butiksbitrade: {
    text: 'Butiksbiträdet sköter kassa, varor och service i butiken. Ligger tyngden på försäljning passar exemplet för butikssäljare bättre.',
    till: ['butikssaljare', 'kassorska'],
  },
  barnskotare: {
    text: 'Förskolläraren har lärarlegitimation från Skolverket och ansvarar för undervisningen enligt läroplanen. Barnskötaren arbetar i samma arbetslag med omsorg och pedagogiska aktiviteter.',
    till: ['forskollarare'],
  },
  forskollarare: {
    text: 'Förskolläraren har lärarlegitimation från Skolverket och ansvarar för undervisningen enligt läroplanen. Barnskötaren arbetar i samma arbetslag, och har du inte legitimation passar det exemplet bättre.',
    till: ['barnskotare'],
  },
  lagerarbetare: {
    text: 'Lagerarbetaren plockar, packar och kör truck inne på lagret. Terminalarbetaren lastar om gods mellan fordon, och lagerchefen leder personalen.',
    till: ['terminalarbetare', 'lagerchef', 'truckforare'],
  },
  terminalarbetare: {
    text: 'Terminalarbetaren lastar och lossar gods som ska vidare till nästa fordon. Plockar du order inne på ett lager passar exemplet för lagerarbetare bättre.',
    till: ['lagerarbetare', 'lagerchef'],
  },
  lagerchef: {
    text: 'Lagerchefen leder personal, skift och flöden. Är du själv ute på golvet med plock och truck passar exemplet för lagerarbetare bättre.',
    till: ['lagerarbetare', 'terminalarbetare'],
  },
  ingenjor: {
    text: 'Civilingenjör är en examen på 300 högskolepoäng. Ingenjör är det bredare ordet, som också gäller högskoleingenjörer med 180 poäng.',
    till: ['civilingenjor', 'konstruktor'],
  },
  civilingenjor: {
    text: 'Civilingenjör är en examen på 300 högskolepoäng och står med sin inriktning i CV:t. Söker du bredare ingenjörstjänster passar exemplet för ingenjör.',
    till: ['ingenjor', 'konstruktor'],
  },
  sjukskoterska: {
    text: 'Sjuksköterskan har legitimation från Socialstyrelsen. Specialistsjuksköterskan har dessutom en specialistutbildning, och undersköterskan har en skyddad yrkestitel men ingen legitimation.',
    till: ['specialistsjukskoterska', 'underskoterska'],
  },
  specialistsjukskoterska: {
    text: 'Specialistsjuksköterskan har legitimation som sjuksköterska och en specialistutbildning ovanpå. Saknar du specialistutbildningen passar exemplet för sjuksköterska.',
    till: ['sjukskoterska', 'underskoterska'],
  },
  underskoterska: {
    text: 'Undersköterska är en skyddad yrkestitel sedan 1 juli 2023, och beviset utfärdas av Socialstyrelsen. Söker du jobb på ett äldreboende finns ett eget exempel för det.',
    till: ['aldreboende', 'vardbitrade', 'sjukskoterska'],
  },
  aldreboende: {
    text: 'Den här sidan gäller jobb på äldreboende och i äldrevården. Söker du som undersköterska i sjukvården eller hemtjänsten passar exemplet för undersköterska.',
    till: ['underskoterska', 'vardbitrade'],
  },
  vardbitrade: {
    text: 'Vårdbiträdet arbetar med omsorg på boende och i hemtjänsten. Arbetar du i brukarnas hem passar exemplet för hemtjänst, och stöttar du personer med psykisk funktionsnedsättning passar boendestöd.',
    till: ['hemtjanstpersonal', 'boendestod', 'underskoterska'],
  },
  hemtjanstpersonal: {
    text: 'Hemtjänsten arbetar i brukarnas egna hem. Arbetar du på ett boende passar exemplet för vårdbiträde, och stöttar du personer med psykisk funktionsnedsättning passar boendestöd.',
    till: ['vardbitrade', 'boendestod', 'underskoterska'],
  },
  boendestod: {
    text: 'Boendestödjaren stöttar personer med psykisk funktionsnedsättning i deras vardag. Arbetar du med omvårdnad av äldre passar exemplen för vårdbiträde och hemtjänst.',
    till: ['vardbitrade', 'hemtjanstpersonal'],
  },
  larare: {
    text: 'Exemplet gäller en grundskollärare för F-6. Söker du tjänster i förskolan finns ett eget exempel för förskollärare.',
    till: ['grundskollarare', 'forskollarare', 'specialpedagog'],
  },
  grundskollarare: {
    text: 'Grundskolläraren undervisar i grundskolans årskurser. Söker du bredare lärartjänster passar exemplet för lärare, och för förskolan finns ett för förskollärare.',
    till: ['larare', 'forskollarare'],
  },
  student: {
    text: 'Det här exemplet gäller extrajobb vid sidan av studierna. För jobb under sommaren finns ett exempel för sommarjobb, och för första jobbet ett för gymnasieelev.',
    till: ['sommarjobb', 'gymnasieelev'],
  },
  sommarjobb: {
    text: 'Det här exemplet gäller jobb under sommarlovet. Söker du jobb vid sidan av studierna passar exemplet för student, och söker du ditt första jobb passar gymnasieelev.',
    till: ['student', 'gymnasieelev'],
  },
  gymnasieelev: {
    text: 'Det här exemplet gäller första jobbet vid sidan av gymnasiet. För sommaren finns ett exempel för sommarjobb, och för jobb under studietiden ett för student.',
    till: ['sommarjobb', 'student'],
  },
}
