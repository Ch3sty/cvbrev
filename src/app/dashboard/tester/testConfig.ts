/**
 * Konfigurationstabellen för hela testområdet
 * (docs/plan-inloggat-omdesign.md, avsnitt 5 "Tester", våg 3 punkt 22).
 *
 * Varje test är fortfarande en egen upplevelse: eget namn, egen nivå, egen
 * beskrivning, egen progression och egna resultat. Det som delas är koden.
 * Femton nästan identiska kataloger ersätts av en dynamisk route som läser
 * sin slug ur den här tabellen.
 *
 * Slugarna är oförändrade, så alla befintliga URL:er fortsätter fungera.
 * Ändras en slug här måste en redirect läggas i next.config.ts.
 *
 * Efter paketomgången (docs/plan-paket-och-onboarding.md, avsnitt 4) bär
 * varje rad sin feature i stället för en premiumflagga. Grundnivån per
 * testtyp är fri, allt över den kräver tests_above_base, och provläget
 * kräver test_exam_mode. Provläget har dessutom en hård tidsgräns i
 * examMinutes, och när den går ut lämnas provet in automatiskt.
 */

import type { Feature } from '@/lib/access/features'

export type TestKind = 'matris' | 'figurserie' | 'deduktiv' | 'talserie' | 'spatial' | 'ordforrad' | 'verbal' | 'numerisk' | 'personlighet'
/** Testplanen steg 2: de tre nya typerna med gemensam motorväg (/api/steg2/[kind]). */
export type Steg2Kind = 'talserie' | 'spatial' | 'ordforrad'
export function arSteg2Kind(k: unknown): k is Steg2Kind {
  return k === 'talserie' || k === 'spatial' || k === 'ordforrad'
}
export type TestLevel = 'grund' | 'avancerad' | 'expert' | 'prov'

/** Nivåns etikett i UI. Prov är inte en svårighetsgrad utan ett läge. */
export const LEVEL_LABEL: Record<TestLevel, string> = {
  grund: 'Grund',
  avancerad: 'Avancerad',
  expert: 'Expert',
  prov: 'Prov',
}

/** Testtypens namn i UI, används i sidhuvud och brödsmulor. */
export const KIND_LABEL: Record<TestKind, string> = {
  matris: 'Logiktest',
  figurserie: 'Figurserier',
  deduktiv: 'Deduktiv slutledning',
  talserie: 'Talserier',
  spatial: 'Spatial förmåga',
  ordforrad: 'Ordförråd',
  verbal: 'Verbalt resonemang',
  numerisk: 'Numeriskt test',
  personlighet: 'Personlighetstest',
}

/** Steg 2: tre nivåtest per typ, 15 uppgifter, 12, 15 och 18 minuter (briefen avsnitt 2 och 3). */
function steg2Nivaer(
  kind: Steg2Kind,
  prefix: string,
  namn: string,
  description: string,
  blurbs: [string, string, string],
  antal = 15,
  tider: Record<'grund' | 'avancerad' | 'expert', number> = { grund: 12, avancerad: 15, expert: 18 }
): TestConfig[] {
  const nivaer = ['grund', 'avancerad', 'expert'] as const
  const etikett = { grund: 'grundnivå', avancerad: 'avancerad nivå', expert: 'expertnivå' } as const
  const minuter = tider
  return nivaer.map((level, i) => {
    const slug = `${prefix}-${level}`
    return {
      slug,
      kind,
      level,
      title: `${namn}, ${etikett[level]}`,
      description,
      levelBlurb: blurbs[i],
      api: `/api/steg2/${kind}`,
      startBody: { test_type: slug },
      sessionQuery: `test_type=${slug}`,
      totalQuestions: antal,
      minutes: minuter[level],
      quotaFeature: `test:${slug}`,
      ...(level === 'grund' ? {} : { requiresFeature: 'tests_above_base' as Feature }),
      ...(i < 2 ? { nextSlug: `${prefix}-${nivaer[i + 1]}` } : {}),
    }
  })
}

export interface TestConfig {
  /** Route-parametern. Får aldrig ändras utan redirect i next.config.ts. */
  slug: string
  kind: TestKind
  level: TestLevel

  /** Testets namn i sidhuvudet. Egen identitet per nivå. */
  title: string
  /** En rad som säger vad sidan gör, enligt sidmallen. */
  description: string
  /** Vad nivån kräver av dig. Visas i infokortet, en egen text per nivå. */
  levelBlurb: string

  /** API-basen. answer/complete/session ligger under samma bas. */
  api: string
  /**
   * Body till POST /session. Endast de test vars endpoint inte ensam avgör
   * varianten skickar något (matrislogik-expert och personlighetstesten).
   */
  startBody?: Record<string, string>
  /** Query till GET /session när endpointen delas av flera nivåer. */
  sessionQuery?: string

  /** Antal poängbärande frågor. Källa för procent och "X frågor". */
  totalQuestions: number
  /** Ungefärlig tid i minuter, som text i metadata. */
  minutes: number

  /**
   * Kvotnyckeln serversidan svarar med i quota_exceeded. Klienten hittar
   * bara på den som fallback, den skarpa spärren räknas i quotaService.
   */
  quotaFeature: string
  /**
   * Funktionen som krävs för att starta. Utelämnad betyder fri, alltså
   * grundnivån (docs/plan-paket-och-onboarding.md avsnitt 4). Gaten sitter
   * serverside i sessionsrutten, aldrig bara i vyn.
   *
   * Allt över grundnivån kräver tests_above_base. Provläget kräver
   * test_exam_mode, som är samma spår men en egen feature: provläget är
   * själva produktlöftet "öva under samma tidspress".
   */
  requiresFeature?: Feature

  /**
   * Hård tidsgräns i minuter. Finns bara på provläget, och när tiden går ut
   * lämnas provet in automatiskt. Skiljer sig från `minutes`, som är en
   * ungefärlig tid och bara står som metadata.
   *
   * Tiderna är satta här, och copyn följer koden, aldrig tvärtom (Fas 2B,
   * noten till T47).
   */
  examMinutes?: number

  /** Nästa nivå att puffa för på resultatsidan. Expert och prov saknar. */
  nextSlug?: string
}

export const TEST_CONFIGS: TestConfig[] = [
  /* ------------------------------- Matrislogik ------------------------------ */
  {
    slug: 'matrislogik-grund',
    kind: 'matris',
    level: 'grund',
    title: 'Logiktest, grundnivå',
    description: 'Mönsterigenkänning i matriser. Nivån där mönstret bygger på en regel i taget.',
    levelBlurb:
      'Varje fråga bygger på en enda regel, till exempel en rotation eller en räkning. Du ser hela mönstret på en gång och behöver inte hålla flera trådar i huvudet.',
    api: '/api/logicTestV4',
    totalQuestions: 15,
    minutes: 20,
    quotaFeature: 'test:matrislogik',
    nextSlug: 'matrislogik-avancerad',
  },
  {
    slug: 'matrislogik-avancerad',
    kind: 'matris',
    level: 'avancerad',
    title: 'Logiktest, avancerad nivå',
    description: 'Mönsterigenkänning i matriser. Nivån där två regler verkar samtidigt.',
    levelBlurb:
      'Två regler verkar samtidigt i samma matris, till exempel rotation och räkning. Du måste se båda för att landa rätt, och alternativen är byggda för att belöna halva svaret med fel.',
    api: '/api/logicTestV6',
    totalQuestions: 15,
    minutes: 25,
    quotaFeature: 'test:matrislogik-avancerad',
    requiresFeature: 'tests_above_base',
    nextSlug: 'matrislogik-expert',
  },
  {
    slug: 'matrislogik-expert',
    kind: 'matris',
    level: 'expert',
    title: 'Logiktest, expertnivå',
    description: 'Mönsterigenkänning i matriser. Nivån som motsvarar de svåraste rekryteringstesten.',
    levelBlurb:
      'Tre lager av regler och distraktorer som stämmer på två av tre. Det här är nivån konsultbolag och trainee-program använder för att skilja de sista kandidaterna åt.',
    api: '/api/logicTestV4',
    startBody: { test_type: 'matrislogik-expert' },
    sessionQuery: 'test_type=matrislogik-expert',
    totalQuestions: 15,
    minutes: 30,
    quotaFeature: 'test:matrislogik-expert',
    requiresFeature: 'tests_above_base',
  },
  {
    slug: 'matrislogik-prov',
    kind: 'matris',
    level: 'prov',
    title: 'Logikprov',
    description: 'Skarpt prov med frågor från alla nivåer, blandade. Ingen hjälp under provet.',
    levelBlurb:
      'Frågor från alla tre nivåer, blandade i den ordning ett riktigt prov använder. Ingen förklaring under tiden och ingen möjlighet att se regeln, precis som hos en rekryterare.',
    api: '/api/logicTestProv',
    totalQuestions: 18,
    minutes: 25,
    examMinutes: 25,
    quotaFeature: 'test:matrislogik-prov',
    requiresFeature: 'test_exam_mode',
  },

  /* ------------------------------ Figurserier ------------------------------- */
  // Beställningen omgång 2, avsnitt A: tre klassiska nivåtest, 15 uppgifter
  // ur bankversion 6, minuter som matrisnivåerna. Inga pass, ingen
  // Nivåkoll och inget övningsprov i den här omgången. Sessionerna ligger i
  // logic_test_v4_sessions med test_type = slugen.
  {
    slug: 'figurserier-grund',
    kind: 'figurserie',
    level: 'grund',
    title: 'Figurserier, grundnivå',
    description: 'En rad figurer som följer en regel. Nivån där reglerna är enkla, en eller två åt gången.',
    levelBlurb:
      'Reglerna är enkla, till exempel en vridning eller ett antal som ökar med ett. Du hittar figuren som saknas, figuren som bryter mönstret eller bygger figuren själv. Frågan står över varje uppgift.',
    api: '/api/figurserier',
    startBody: { test_type: 'figurserier-grund' },
    sessionQuery: 'test_type=figurserier-grund',
    totalQuestions: 15,
    minutes: 20,
    quotaFeature: 'test:figurserier-grund',
    nextSlug: 'figurserier-avancerad',
  },
  {
    slug: 'figurserier-avancerad',
    kind: 'figurserie',
    level: 'avancerad',
    title: 'Figurserier, avancerad nivå',
    description: 'En rad figurer som följer flera regler. Nivån där oftast två regler gäller samtidigt.',
    levelBlurb:
      'Oftast två regler i samma rad, med olika takt. Alternativen är byggda så att du behöver hitta båda. Frågan står över varje uppgift.',
    api: '/api/figurserier',
    startBody: { test_type: 'figurserier-avancerad' },
    sessionQuery: 'test_type=figurserier-avancerad',
    totalQuestions: 15,
    minutes: 25,
    quotaFeature: 'test:figurserier-avancerad',
    requiresFeature: 'tests_above_base',
    nextSlug: 'figurserier-expert',
  },
  {
    slug: 'figurserier-expert',
    kind: 'figurserie',
    level: 'expert',
    title: 'Figurserier, expertnivå',
    description: 'En rad figurer som följer flera regler. Nivån med två eller tre regler i samma figur.',
    levelBlurb:
      'Två eller tre regler i samma figur, och steget är inte alltid lika stort. Flera alternativ stämmer på alla regler utom en. Frågan står över varje uppgift.',
    api: '/api/figurserier',
    startBody: { test_type: 'figurserier-expert' },
    sessionQuery: 'test_type=figurserier-expert',
    totalQuestions: 15,
    minutes: 30,
    quotaFeature: 'test:figurserier-expert',
    requiresFeature: 'tests_above_base',
  },

  /* --------------------------- Deduktiv slutledning ------------------------- */
  // Beställningen omgång 3, B1: tre klassiska nivåtest, 12 uppgifter ur en
  // pool per nivå, 18 minuter alla nivåer. Inga pass och inget övningsprov i
  // den här omgången. Sessionerna ligger i logic_test_v4_sessions med
  // test_type = slugen. Syns först när banken är befordrad (deduktivSynlig).
  {
    slug: 'deduktiv-grund',
    kind: 'deduktiv',
    level: 'grund',
    title: 'Deduktiv slutledning, grundnivå',
    description: 'Lägg ut svaret så att alla villkor stämmer, eller välj det som måste stämma. Nivån med få villkor.',
    levelBlurb:
      'Några få villkor som alla måste stämma. Läs ett villkor i taget och börja med det som bara kan stå på ett sätt.',
    api: '/api/deduktiv',
    startBody: { test_type: 'deduktiv-grund' },
    sessionQuery: 'test_type=deduktiv-grund',
    totalQuestions: 12,
    minutes: 18,
    quotaFeature: 'test:deduktiv-grund',
    nextSlug: 'deduktiv-avancerad',
  },
  {
    slug: 'deduktiv-avancerad',
    kind: 'deduktiv',
    level: 'avancerad',
    title: 'Deduktiv slutledning, avancerad nivå',
    description: 'Lägg ut svaret så att alla villkor stämmer, eller välj det som måste stämma. Nivån med fler villkor.',
    levelBlurb:
      'Fler personer eller saker och fler villkor. Du behöver ofta lägga ihop flera villkor innan något går att placera.',
    api: '/api/deduktiv',
    startBody: { test_type: 'deduktiv-avancerad' },
    sessionQuery: 'test_type=deduktiv-avancerad',
    totalQuestions: 12,
    minutes: 18,
    quotaFeature: 'test:deduktiv-avancerad',
    requiresFeature: 'tests_above_base',
    nextSlug: 'deduktiv-expert',
  },
  {
    slug: 'deduktiv-expert',
    kind: 'deduktiv',
    level: 'expert',
    title: 'Deduktiv slutledning, expertnivå',
    description: 'Lägg ut svaret så att alla villkor stämmer, eller välj det som måste stämma. Nivån där du behöver tänka i flera led.',
    levelBlurb:
      'Villkoren räcker inte alltid ett i taget. Då prövar du en plats, ser om det går ihop med de andra villkoren och stryker det som inte går.',
    api: '/api/deduktiv',
    startBody: { test_type: 'deduktiv-expert' },
    sessionQuery: 'test_type=deduktiv-expert',
    totalQuestions: 12,
    minutes: 18,
    quotaFeature: 'test:deduktiv-expert',
    requiresFeature: 'tests_above_base',
  },

  /* ------------------------- Testplanen steg 2 --------------------------- */
  // Talserier och spatial förmåga (brief-tester-steg2 avsnitt 2 och 3): 15
  // uppgifter, 12, 15 och 18 minuter. Grund fri, övriga tests_above_base.
  // Sessionerna i logic_test_v4_sessions med test_type = slugen. Syns först
  // när motor och vy är klara (src/lib/tester/steg2Status.ts).
  ...steg2Nivaer('talserie', 'talserier', 'Talserier', 'En rad tal där ett eller två tal saknas. Hitta regeln och välj talen som passar.', [
    'Oftast saknas ett tal, sist eller mitt i raden. Hitta regeln, ett steg i taget.',
    'I nästan hälften av raderna saknas två tal, som i I-provet. Det andra talet beror ofta på det första.',
    'Svårare regler och räknesätt som turas om. I nästan hälften av raderna saknas två tal.',
  ]),
  ...steg2Nivaer('spatial', 'spatial', 'Spatial förmåga', 'Rumsuppfattning: vrida, vika och se figurer i tre dimensioner.', [
    'Kroppar av kuber, vridna figurer, pappersvikning åt båda hållen och tärningar. Små former och en vikning.',
    'Större kroppar och figurer, två vikningar och tärningar med riktade symboler.',
    'Kroppar med dolda klossar, fel svar som är spegelbilder, tre vikningar och tärningar som ska vridas i flera steg.',
  ]),

  // Ordförråd (briefen avsnitt 4): 20 uppgifter i fyra former (synonym, motsatsord, ord i mening, ordpar),
  // 8, 10 och 12 minuter.
  ...steg2Nivaer('ordforrad', 'ordforrad', 'Ordförråd', 'Synonymer, motsatsord, ord i en mening och ordpar. Fem svar att välja bland.', [
    'Vanliga ord ur vardag och nyheter. Läs etiketten: den säger vad du ska leta efter.',
    'Mindre vanliga och formella ord. Ofta står ord med motsatt eller liknande betydelse bland svaren.',
    'Lågfrekventa ord, lånord och kanslispråk, med falska vänner bland alternativen.',
  ], 20, { grund: 8, avancerad: 10, expert: 12 }),

  /* ---------------------------- Verbalt resonemang -------------------------- */
  {
    slug: 'verbal-resonemang',
    kind: 'verbal',
    level: 'grund',
    title: 'Verbalt resonemang, grundnivå',
    description: 'Läs en text och avgör om påståenden stämmer. Nivån där svaret står i texten.',
    levelBlurb:
      'Påståendena går att avgöra direkt mot texten. Fällan är att svara utifrån vad du redan vet i stället för vad som faktiskt står.',
    api: '/api/verbalTestV1',
    // 6 texter × 4 påståenden från underlagsversion 5: 37 sekunder per
    // påstående, samma tempo som övningsprovet. Låst mot urvalet i
    // __tests__/testConfig.totals.test.ts.
    totalQuestions: 24,
    minutes: 15,
    quotaFeature: 'test:verbal-resonemang',
    nextSlug: 'verbal-resonemang-v2',
  },
  {
    slug: 'verbal-resonemang-v2',
    kind: 'verbal',
    level: 'avancerad',
    title: 'Verbalt resonemang, avancerad nivå',
    description: 'Läs en text och avgör om påståenden stämmer. Nivån där du ofta behöver två uppgifter ur texten.',
    levelBlurb:
      'Påståenden där du lägger ihop två uppgifter, eller där ett villkor avgör. Se upp med skillnaden mellan "falskt" och "går inte att avgöra".',
    api: '/api/verbalTestV2',
    // 6 texter × 4 påståenden, som grundnivån.
    totalQuestions: 24,
    minutes: 15,
    quotaFeature: 'test:verbal-resonemang-v2',
    requiresFeature: 'tests_above_base',
    nextSlug: 'verbal-resonemang-expert',
  },
  {
    slug: 'verbal-resonemang-expert',
    kind: 'verbal',
    level: 'expert',
    title: 'Verbalt resonemang, expertnivå',
    description: 'Två korta texter att väga mot varandra, och frågor om vad ett resonemang bygger på.',
    levelBlurb:
      'I fyra av texterna behöver du två källor för att svara. I två väljer du bland fyra svar: huvudtanken, slutsatsen eller det som är underförstått.',
    api: '/api/verbalTestExpert',
    // 4 textpar × 4 påståenden och 2 texter × 4 frågor med fyra svar.
    totalQuestions: 24,
    minutes: 18,
    quotaFeature: 'test:verbal-resonemang-expert',
    requiresFeature: 'tests_above_base',
  },
  {
    slug: 'verbal-resonemang-prov',
    kind: 'verbal',
    level: 'prov',
    title: 'Verbalt prov',
    description: 'Skarpt prov med tidsgräns. Klockan går och obesvarade frågor räknas som fel.',
    levelBlurb:
      'Tidsgräns som i ett riktigt prov. Provet lämnas in automatiskt när tiden tar slut, så tempot är en del av det som mäts.',
    api: '/api/verbalTestProv',
    totalQuestions: 48,
    minutes: 40,
    examMinutes: 40,
    quotaFeature: 'test:verbal-resonemang-prov',
    requiresFeature: 'test_exam_mode',
  },

  /* ------------------------------ Numeriskt test ---------------------------- */
  {
    slug: 'numeriskt-test',
    kind: 'numerisk',
    level: 'grund',
    title: 'Numeriskt test, grundnivå',
    description: 'Tolka tabeller, diagram och prislistor. Nivån där talen du behöver står i underlaget.',
    levelBlurb:
      'Du läser av några tal och räknar i ett eller två steg. Ibland väljer du svaret, ibland skriver du det själv eller ställer in en stapel. Räknare är tillåten.',
    api: '/api/numericalTest',
    // 4 underlag × 5 frågor (underlagsversion 6, numeriskV6/bank.ts): 45 minuter var för
    // långt och bara en av nio slutförde. Låst mot urvalet i
    // __tests__/testConfig.totals.test.ts.
    totalQuestions: 20,
    minutes: 25,
    quotaFeature: 'test:numerical-reasoning',
    nextSlug: 'numeriskt-test-v2',
  },
  {
    slug: 'numeriskt-test-v2',
    kind: 'numerisk',
    level: 'avancerad',
    title: 'Numeriskt test, avancerad nivå',
    description: 'Tolka tabeller, diagram och prislistor. Nivån där svaret kräver flera steg.',
    levelBlurb:
      'Du räknar i två eller tre steg, och underlaget har tal som du inte ska använda. Halva uppgiften är att välja rätt tal. Räknare är tillåten.',
    api: '/api/numericalTestV2',
    // 4 underlag × 5 frågor, samma kortning som grundnivån.
    totalQuestions: 20,
    minutes: 25,
    quotaFeature: 'test:numerical-reasoning-v2',
    requiresFeature: 'tests_above_base',
    nextSlug: 'numeriskt-test-expert',
  },
  {
    slug: 'numeriskt-test-expert',
    kind: 'numerisk',
    level: 'expert',
    title: 'Numeriskt test, expertnivå',
    description: 'Procent, index, valutor och budget i flera steg. Nivån för tjänster med budget och analys.',
    levelBlurb:
      'Du räknar i tre steg eller fler och kombinerar tabellen med villkoren under den. Nivån passar dig som söker jobb som controller, analytiker eller konsult.',
    api: '/api/numericalTestExpert',
    // 4 underlag × 5 frågor, samma kortning som grundnivån.
    totalQuestions: 20,
    minutes: 25,
    quotaFeature: 'test:numerical-reasoning-expert',
    requiresFeature: 'tests_above_base',
  },
  {
    slug: 'numeriskt-test-prov',
    kind: 'numerisk',
    level: 'prov',
    title: 'Numeriskt prov',
    description: 'Skarpt prov med frågor från alla nivåer. Ingen hjälp under provet.',
    levelBlurb:
      'Blandade frågor från alla nivåer i följd. Du ser aldrig hur du ligger till under tiden, bara resultatet efteråt.',
    api: '/api/numericalTestProv',
    // 6 underlag × 5 frågor från underlagsversion 6. Äldre prov: LEGACY_TOTAL.
    totalQuestions: 30,
    minutes: 40,
    examMinutes: 40,
    quotaFeature: 'test:numerical-reasoning-prov',
    requiresFeature: 'test_exam_mode',
  },

  /* ----------------------------- Personlighetstest -------------------------- */
  // Personlighetstesten har annan struktur (ingen poäng, ingen percentil, en
  // Big Five-profil i stället för rätt och fel). De ligger kvar på egna sidor
  // men på samma sidmall, och står med här så hubben har en enda källa.
  {
    slug: 'personlighet-grund',
    kind: 'personlighet',
    level: 'grund',
    // Namnen ur beslut-premium 5.1 (docs/plan-personlighet-resultat-2026-12.md P1).
    title: 'Personlighetstest',
    description: 'Femtio påståenden om hur du är. Du får en profil, inte ett betyg.',
    levelBlurb:
      'Testet mäter fem personlighetsdrag. Svara som du faktiskt är, inte som du tror att en rekryterare vill ha det, annars blir profilen oanvändbar för dig.',
    api: '/api/personalityTest',
    startBody: { testType: 'personlighet-grund' },
    sessionQuery: 'testType=personlighet-grund',
    totalQuestions: 50,
    // Uppmätt 5 till 7 minuter (personality_test_sessions, plan 8.3). Sex
    // minuter enligt beslut-premium 5.1 (2026-12-15).
    minutes: 6,
    quotaFeature: 'test:personlighet-grund',
    nextSlug: 'personlighet-avancerad',
  },
  {
    slug: 'personlighet-avancerad',
    kind: 'personlighet',
    level: 'avancerad',
    title: 'Personlighetstest Fördjupat',
    description: 'Etthundratjugo påståenden som bryter ner varje dimension i facetter.',
    levelBlurb:
      'Samma fem personlighetsdrag, men vart och ett delat i sex mindre delar. Två personer med samma resultat kan skilja sig här, och det är den skillnaden en rekryterare läser.',
    api: '/api/personalityTest',
    startBody: { testType: 'personlighet-avancerad' },
    sessionQuery: 'testType=personlighet-avancerad',
    totalQuestions: 120,
    // Uppmätt 11 till 12 minuter (plan 8.3). Tolv minuter enligt
    // beslut-premium 5.1 (2026-12-15).
    minutes: 12,
    quotaFeature: 'test:personlighet-avancerad',
    requiresFeature: 'tests_above_base',
  },
]

const BY_SLUG = new Map(TEST_CONFIGS.map((c) => [c.slug, c]))

/**
 * Antalet frågor före kortningen 2026-10-11 (riktlinjer-tester-v2 2.5).
 * Sessioner som skapades före den saknar meta.antal och räknas mot det gamla
 * antalet, så att ett gammalt 50 av 60 inte blir 100 procent av 40.
 */
export const LEGACY_TOTAL: Readonly<Record<string, number>> = {
  'verbal-resonemang': 60,
  'verbal-resonemang-v2': 60,
  'verbal-resonemang-expert': 32,
  'numeriskt-test': 32,
  'numeriskt-test-v2': 32,
  'numeriskt-test-expert': 32,
  'numeriskt-test-prov': 36,
}

/** Sessionens antal frågor: meta.antal när det finns, annars det gamla antalet för kortade test. */
export function totalForSession(slug: string, meta: unknown): number {
  const antal = (meta as { antal?: unknown } | null | undefined)?.antal
  if (typeof antal === 'number' && Number.isFinite(antal) && antal > 0) return antal
  return LEGACY_TOTAL[slug] ?? getTestConfig(slug)?.totalQuestions ?? 0
}

export function getTestConfig(slug: string): TestConfig | undefined {
  return BY_SLUG.get(slug)
}

/** Slugarna den dynamiska routen renderar. Personlighet har egna sidor. */
export const DYNAMIC_TEST_SLUGS = TEST_CONFIGS.filter(
  (c) => c.kind !== 'personlighet'
).map((c) => c.slug)

export const ALL_TEST_SLUGS = TEST_CONFIGS.map((c) => c.slug)

/** Testets sidor. En enda plats som vet hur testets URL:er ser ut. */
export const testPaths = {
  hub: (slug: string) => `/dashboard/tester/${slug}`,
  run: (slug: string, sessionId: string) =>
    `/dashboard/tester/${slug}/test/${sessionId}`,
  results: (slug: string, sessionId: string) =>
    `/dashboard/tester/${slug}/test/${sessionId}/results`,
  /**
   * Personlighetstestets sparade profil i appens ram med sidomenyn. results
   * är vyn direkt efter testet, i sessionsramen; allt som öppnar profilen
   * i efterhand länkar hit.
   */
  profil: (slug: string, sessionId: string) =>
    `/dashboard/tester/${slug}/profil/${sessionId}`,
}

/* --------------------------- Behörighet och tid --------------------------- */

/** Featuren en slug kräver, eller null när nivån är fri. */
export function featureForSlug(slug: string): Feature | null {
  return getTestConfig(slug)?.requiresFeature ?? null
}

/** Tidsgränsen i millisekunder, eller null när provet är otidsatt. */
export function examLimitMs(slug: string): number | null {
  const minuter = getTestConfig(slug)?.examMinutes
  return typeof minuter === 'number' ? minuter * 60_000 : null
}

/**
 * Tidsgränserna, samlade så copyn kan läsa dem i stället för att gissa.
 * Stämmer inte en siffra i en text mot den här listan ska texten ändras,
 * aldrig koden (Fas 2B, noten till T47).
 */
export const EXAM_MINUTES: Readonly<Record<string, number>> = Object.fromEntries(
  TEST_CONFIGS.filter((c) => typeof c.examMinutes === 'number').map((c) => [
    c.slug,
    c.examMinutes as number,
  ])
)
