'use client'

/**
 * Typad eventlogg mot PostHog (docs/plan-konvertering.md, C1).
 *
 * capture() är en no-op när PostHog inte hunnit ladda, när skriptet är
 * blockerat eller när koden kör på servern. Inga anrop får kasta: mätning
 * ska aldrig kunna ta ner en sida.
 */

import type { CtaCluster } from '@/lib/cta/clusters'
import type { InstallTrigger, InstallPlatform } from '@/lib/pwa/installPrompt'
import type { PaywallVariant } from '@/components/paywall/paywall-copy'
import type { PlanKey, PlanLength } from '@/lib/plans/plans'
import type { KampanjNyckel } from '@/lib/kampanj/kampanj'
import type { FragaId } from '@/components/artiklar/intervjuprov/fragor'
import type { SignupEntry, SignupIntent } from '@/components/registrering/intent'
import type { OppetFacitVariant } from '@/lib/tests/oppet-facit'
import { lasKontokallaKlient } from '@/lib/analytics/provkalla'

/** Var i sidan en CTA satt när den visades eller klickades. */
export type CtaPosition = 'inline' | 'final' | 'sticky' | 'hero' | 'sidebar'

/** Varifrån hjälpredan Kom igång öppnades. */
export type KomIgangSurface = 'rad' | 'profilmeny' | 'valkomst'

/**
 * Var en betalvägg visades (spec-rummen avsnitt 7, våg 5). Samma värde går
 * med köpknappen till köpsteget (kopstegHref) och därifrån till kassans
 * metadata, så att subscription_paid kan räknas per exponering.
 * Träningen: matning (M1), dag2 (1f och W3, dagens pass låst), riktat,
 * provlage, ommatning, kurva, infor_prov, generalrepetition. Övriga rum:
 * en plats per betalväggsvariant (mall, analys, nedladdning och så vidare),
 * sidomeny för ett grått val i menyn.
 */
export type BetalvaggPlats =
  | 'matning'
  | 'dag2'
  | 'riktat'
  | 'provlage'
  | 'ommatning'
  | 'kurva'
  | 'infor_prov'
  | 'generalrepetition'
  | 'sidomeny'
  | 'mall'
  | 'testniva'
  /** Statusraden på testresultatet: nästa nivå eller grundnivån i dag är låst (2026-11-08). */
  | 'testresultat'
  | 'analys'
  | 'nedladdning'
  | 'cv_export'
  /** Låst Word-val i CV-mallarnas exportsteg (2026-11-15). */
  | 'cv_export_word'
  | 'jobbtraffar'
  | 'chatt'
  | 'historik'
  | 'linkedin'
  | 'bli_upptackt'
  | 'kvot'
  | 'test_tak'
  | 'cv_antal'
  | 'af_rapport'
  /** Uppföljningsmejlet på en sökt tjänst: gratisutkastet är använt (Jobbsöket omgång 1, F5). */
  | 'uppfoljning'
  | 'nedgraderad'
  | 'prenumeration'
  | 'smart_ton'
  /** Intervjuprovet i artiklarna, när den inloggade kvoten är slut. */
  | 'intervjuprov'
  /**
   * Texten med pris efter gratispasset i matrisens Träna (2026-12-04). Bara
   * visning: raden har ingen knapp, så platsen har inga tryck och inga köp.
   * Säljkortet ersätter raden och har en köpknapp: rader med kalla
   * 'saljkort' på den här platsen har tryck och köp (betalvagg:efter_pass).
   */
  | 'efter_pass'
  /**
   * Personlighetstestets resultat och ingångar till Personlighetstest
   * Fördjupat (docs/plan-personlighet-resultat-2026-12.md 6.7): de suddade
   * frågorna (C3b), de suddade yrkesområdena (C4b), Premiumkortet (C6),
   * dashboardkortet (P4) och den låsta startskärmen (P4).
   */
  | 'personlighet_resultat_fragor'
  | 'personlighet_resultat_jobb'
  | 'personlighet_resultat_kort'
  | 'personlighet_dashboard'
  | 'personlighet_start'

/**
 * Rummet en vägg med plats kvot står i (2026-12-04). Platsen kvot används av
 * brevens veckokvot, testernas dagskvot och CV-byggarens förslag; rum skiljer
 * dem åt utan att värdet kvot byts, så att historiken går att läsa vidare.
 */
export type KvotRum = 'brev' | 'tester' | 'cv'

/** Varför prissidan öppnades. */
export type PricingTrigger = 'quota_lock' | 'nav' | 'cta' | 'paywall'

interface ClusterContext {
  cluster?: CtaCluster
}

/**
 * Intervjuprovet i artiklarna (docs/design/intervjuprov-spec-2026-09-23.md,
 * avsnitt 4): vilken fråga och vilken artikel provet gjordes i.
 */
interface SampleIntervju {
  question?: FragaId
  slug?: string
  /** Provets testtyp (spec-prov-fler-typer avsnitt 6): matris, figurserie, verbal, numerisk, deduktiv, spatial, talserie, ordforrad, iprov. */
  test_kind?: string
  /** Var provet startade: prova (provsidan) eller artikel (uppgift 1 i artikeln). */
  plats?: 'prova' | 'artikel'
}

/**
 * Spärrens nya egenskaper efter provet (omgång 3, publika proven). Läggs till
 * på signup_gate_shown; befintliga egenskaper och namn är orörda.
 */
export interface SparrEgenskaper {
  /** Antal missar (fel eller obesvarade) i provet. */
  antal_fel: number
  /** Spärrens variant ur antal missar: noll, en, flera. */
  variant: OppetFacitVariant
  /** Servern lämnade ett öppet facit i rättningens svar. */
  facit_oppet: boolean
}

/** Det gate_cta_clicked och facit_viewed bär: provets typ, platsen och spärrens läge. */
export interface SparrKontext extends SparrEgenskaper {
  kind: 'test'
  cluster: 'test'
  /** Provets testtyp: matris, figurserie, verbal, numerisk, deduktiv, spatial, talserie, ordforrad, iprov. */
  test_kind: string
  plats: 'prova' | 'artikel'
  /** Artikelns slug när plats är artikel. */
  slug?: string
}

/**
 * Eventnamn till egenskaper. Lägg till nya event här, inte som fria strängar
 * i komponenterna, så att namnen förblir sökbara.
 */
/** pass_klart och riktat_klart (testmotorn, text- och sifferpassen). */
export interface PassKlart {
  typ: 'pass' | 'riktat'
  variant: 'grund' | 'niva'
  niva_fore: number | null
  niva_efter: number | null
  ratt: number
  antal: number
  over_tid: number
  tid_s: number
  /** Frågor hon sett förut (friskhet 1 till 3), ur sessionens meta. */
  ateranvanda: number
  /** Svar som räknades mot nivån (utan upprepade; 0 för riktade pass). */
  raknade: number
  /**
   * Antal rätt per band ur urvalet (spec 19.4 punkt 5): ger 60/20/20 väntat
   * 4 till 5 av 9 på egen nivå? Null i sessioner utan band.
   */
  band_ratt: { under: number; nara: number; over: number } | null
  /** matris, verbal eller numerisk (beställning omgång 2, B3). */
  test_kind?: string
  niva?: string
  familj?: string | null
}

/** Kontexten på rekryteringstesternas v4-händelser (planen A8). */
export interface TesterV4Kontext {
  /** Planens test (mitt_test), null utan plan. */
  plan_test: string | null
  /** Händelsens testtyp ingår i planens prov. */
  i_planens_test?: boolean
  plattform: 'webb' | 'app'
}

export interface AnalyticsEvents {
  article_viewed: ClusterContext & { slug: string }
  article_cta_shown: ClusterContext & { slug?: string; position: CtaPosition; variant?: string }
  article_cta_clicked: ClusterContext & {
    slug?: string
    position: CtaPosition
    variant?: string
    target: string
  }
  example_viewed: { kind: 'letter' | 'cv'; yrke_slug: string }
  example_cta_clicked: { kind: 'letter' | 'cv'; yrke_slug: string; target: string }
  /**
   * Övningskortet i testartiklarna (uppgiftsvisning-gemensam-plan-2026-12-29).
   * Svaret går bara hit, aldrig till prov_utfall eller sessionstabellerna (V15).
   */
  example_task_answered: { slug: string; uppgift_id: string; ratt: boolean; typ: string }
  example_solution_opened: { slug: string; uppgift_id: string; efter_svar: boolean }
  /** En övning öppnad i övningsrutan, från ett kort eller en länk i texten, en pil eller Nästa övning. */
  example_opened: { slug: string; uppgift_id: string; kalla: 'kort' | 'pil' | 'nasta' }
  example_bridge_clicked: { slug: string; uppgift_id: string }
  /** Lösningen spelad regel för regel på brädet. En gång per uppgift och visning. */
  example_steps_played: { slug: string; uppgift_id: string; typ: string; steg_sedda: number; steg_totalt: number }
  sample_started: ClusterContext &
    SampleIntervju & {
      kind: 'letter' | 'cv' | 'test' | 'cv_analysis' | 'interview' | 'personality'
      yrke_slug?: string
      /** Brevets startflöde: mallen och tonen (publikt omgång 3). */
      template?: string
      ton?: string
    }
  sample_completed: ClusterContext &
    SampleIntervju & {
      /** sokt: arket Logga sökt tjänst före kontot (artikeln om aktivitetsrapporten och verktygssidan), utan fältens innehåll. */
      kind: 'letter' | 'cv' | 'test' | 'cv_analysis' | 'interview' | 'personality' | 'sokt'
      /** Var arket Logga sökt tjänst skickades (kind sokt). */
      surface?: 'artikel' | 'verktyg'
      yrke_slug?: string
      template?: string
      ton?: string
      /** Millisekunder från start till färdigt resultat. */
      duration_ms?: number
      /** Intervjuprovets nivå, 1 till 5. */
      level?: number
    }
  signup_gate_shown: ClusterContext &
    SampleIntervju &
    Partial<SparrEgenskaper> & { kind: 'letter' | 'cv' | 'test' | 'cv_analysis' | 'interview' | 'personality' }
  /**
   * Spärrens knappar efter provet (omgång 3, publika proven): arket på
   * telefon, kortet i resultatet eller Google-knappen. Skickas via
   * gateCtaKlick i src/lib/analytics/sparren.ts.
   */
  gate_cta_clicked: SparrKontext & { position: 'ark' | 'kort' | 'google' }
  /** Det öppna facit visades (beslut A). Skickas via facitVisat i sparren.ts. */
  facit_viewed: SparrKontext & {
    /** Den öppna uppgiftens position i provet, 0-baserad. */
    index: number
    /** Hon klarade den öppna uppgiften. */
    correct: boolean
  }
  signup_started: ClusterContext & {
    method?: 'password' | 'google'
    source_page?: string
    source_cluster?: string
    /** Valet i registreringens steg 1, null när det hoppades över eller saknas. */
    intent?: SignupIntent | null
    entry?: SignupEntry
  }
  signup_completed: ClusterContext & {
    method?: 'password' | 'google'
    source_page?: string
    source_cluster?: string
    intent?: SignupIntent | null
    entry?: SignupEntry
  }
  /**
   * Registreringen gick inte igenom (undersökningen 2026-10-12: registreringarna
   * föll 9 till 11 okt utan att något fel syntes). felkod är Supabases eller
   * Googles kod, eller vår egen när ingen finns. Aldrig adressen eller namnet.
   */
  signup_failed: {
    method: 'password' | 'google'
    /** Var det föll: formulärets kontroll, Turnstile, Supabase signUp, starten mot Google eller återkomsten från Google. */
    steg: 'validering' | 'turnstile' | 'signup' | 'oauth_start' | 'oauth_callback'
    felkod: string
    intent?: SignupIntent | null
    entry?: SignupEntry
  }
  /* ------------------------------------------ registreringstratten
     docs/design/profil-registrering-spec-2026-09-24.md, Del B "Mätning".
     Ingång, val, konto, förslag, beslut och landning. */
  signup_flow_viewed: {
    step: 'val' | 'konto' | 'forslag'
    entry: SignupEntry
    preset_intent?: SignupIntent | null
    source_page?: string
    source_cluster?: string
  }
  signup_intent_selected: {
    intent: SignupIntent | null
    /** Valet kom med i adressen (?borja=). */
    preset: boolean
    skipped: boolean
  }
  signup_landed: {
    destination: string
    intent: SignupIntent | null
    /** Ett smakprov hämtades hem till kontot. */
    claimed: boolean
    /**
     * forslag och sparval före släpp 3 (2026-12-02 11.45), fraga bara under
     * släpp 3 samma dag (står kvar för gamla rader). Sedan
     * beslut-landning-utan-fraga: val (valets verktyg, ?borja=), kalla
     * (testerna, hon kom för dem) och hem (hemskärmen).
     */
    via: 'smakprov' | 'redirect' | 'paket' | 'val' | 'fraga' | 'kalla' | 'hem'
  }
  /* ------------------------------------------ profilsidan
     docs/design/profil-registrering-spec-2026-09-24.md, Del A. Aldrig
     fältets värde, bara vilket fält och var. */
  profile_viewed: { missing: ('namn' | 'ort')[]; har_foto: boolean; anchor: string }
  profile_field_saved: { field: string; section: 'cv' | 'personliga_brev' | 'jobbsok' | 'konto' }
  /** E-post i CV och brev (2026-10-10). Skjuts från servern när en egen
      adress sparas som skiljer sig från kontoadressen. Aldrig adressen. */
  document_email_changed: { differs_from_account: true; had_custom_before: boolean }
  /** Kontaktuppgifter i CV och brev (2026-10-10). Vilka fält, varifrån och
      hur många CV:n som följde med. Aldrig värdena. */
  document_contact_changed: {
    fields: ('namn' | 'telefon' | 'ort')[]
    source: 'rad_cv' | 'rad_brev' | 'profil' | 'kort'
    cv_updated: number
  }
  profile_photo_uploaded: { source: 'upload'; resized: boolean; bytes_before: number; bytes_after: number }
  profile_photo_failed: { reason: 'too_large' | 'type' | 'network' }
  letter_tone_default_set: { tone: string }
  /** template: brevmallen som följde med från startflödet (publikt omgång 3). */
  draft_claimed: { kind: 'letter' | 'cv' | 'test' | 'interview' | 'personality' | 'cv_prova'; yrke_slug?: string; template?: string }
  /* Kontosteget efter provet (analysen 2026-11-08, punkt 2): varje steg ska
     ha en händelse, och ett fel en felkod. draft_claim_failed när provet inte
     gick att koppla till det nya kontot (felkod http_404, http_401, natverk).
     sample_restored när provets resultat visas igen efter Tillbaka från
     registreringen, i stället för att provet börjar om. */
  draft_claim_failed: { kind: 'test'; felkod: string }
  sample_restored: { kind: 'test' }
  activation_first_doc: { kind: 'letter' | 'cv' }
  /* ---------------------------------------------- jobbmatchningen, våg 1
     docs/plan-jobbmatchning.md avsnitt 3. Målet är andelen träffar som
     leder till brev, alltså match_letter_started delat med match_viewed. */
  match_page_viewed: { has_cv: boolean; has_preferences: boolean }
  match_preferences_saved: {
    /** Var preferenserna ändrades. */
    source: 'profil' | 'matchningar'
    locations: number
    remote: boolean
    extent: 'heltid' | 'deltid' | ''
    /** Bara om lönen är satt, aldrig beloppet. Lön lämnar inte vår sida. */
    has_min_salary: boolean
  }
  match_search_run: {
    /** Antal annonser vi läst igenom. */
    ads_read: number
    /** Antal som passade, alltså träffarna i listan. */
    matches: number
    custom_query: boolean
  }
  match_viewed: { job_id: string; relevance?: number; position?: number }
  match_letter_started: { job_id: string; relevance?: number }
  match_applied: { job_id: string }
  /* ------------------------------------------ Jobbcoach på hemskärmen
     docs/plan-pwa.md avsnitt 6. Talet vi är ute efter är pwa_installed
     delat med pwa_prompt_shown, uppdelat per trigger: då ser vi vilket av
     de fyra ögonblicken som faktiskt förtjänar frågan. pwa_launch mäter det
     som är hela poängen, alltså att ikonen ger återkomster. */
  pwa_prompt_shown: { trigger: InstallTrigger; platform: InstallPlatform }
  pwa_prompt_accepted: { trigger: InstallTrigger; platform: InstallPlatform }
  pwa_prompt_dismissed: { trigger: InstallTrigger; platform: InstallPlatform }
  pwa_installed: Record<string, never>
  pwa_launch: Record<string, never>
  /* ------------------------------------------------------- betalväggarna
     docs/plan-copy-inloggat.md avsnitt 6. Talet vi vill åt är
     paywall_cta_clicked delat med paywall_shown, uppdelat per variant: utan
     det paret går betalväggscopyn inte att mäta, och betalväggarna är fyra
     av sju konverteringspunkter. surface är sidan eller routen händelsen
     inträffade på, plan sätts först när ett produktval faktiskt finns. */
  paywall_shown: {
    /**
     * Betalväggarnas varianter, plus onboardingens två egna ytor. De senare
     * renderas inte av PaywallCard och bor därför inte i paywall-copy.ts,
     * men de ska mätas i samma par som resten (docs/plan-paket-och-onboarding.md).
     */
    variant: PaywallVariant | 'onboarding_paket' | 'fel-spar' | 'personlighet'
    /** Sidan eller routen kortet visades på. */
    surface: string
    plan?: PlanKey
    /** Funktionen som spärrade. Kopplar betalväggen till feature_blocked. */
    feature?: string
    /** Paketet knappen föreslår, ur suggestPlan. */
    suggestedPlan?: PlanKey
    /** Sant från 2026-09-24: kortet visar pris i knappen och en prisrad. */
    price_shown?: boolean
    /** Kampanjen vars pris kortet visade, null utan kampanj (K6, 2026-11-15). */
    kampanj?: KampanjNyckel | null
    /** Mallen väggen gäller (mallflödet, utbudets avsnitt 6), och dess nivå. */
    template?: string
    tier?: 'free' | 'premium'
    /** Tester v4 (A8): låsets skäl, t.ex. premium, kvot eller nivakoll_gjord. */
    lage?: string
    /** Testtypen väggen gäller (testflödet etapp 7). */
    test_kind?: string
  } & Partial<TesterV4Kontext>
  paywall_cta_clicked: {
    variant: PaywallVariant | 'onboarding_paket' | 'fel-spar' | 'personlighet'
    surface: string
    plan?: PlanKey
    /** Ink-knappen eller textlänken under den. */
    cta: 'primary' | 'secondary'
    /** Exponeringen knappen satt i, samma värde som i betalvagg_visad. */
    plats?: BetalvaggPlats
    /** Kampanjen vars pris knappen visade, null utan kampanj (K6, 2026-11-15). */
    kampanj?: KampanjNyckel | null
    /** Mallen knappen gällde (mallflödet), och dess nivå. */
    template?: string
    tier?: 'free' | 'premium'
    /** Kontots källa och val (jc_kontokalla), läggs på av capture(). */
    konto_kalla?: string
    mitt_test?: string
    /**
     * Tester v4 (A8): låsets skäl. Testväggarna i sessionsramen skickar
     * ramens läge här (etapp 7), samma värde som i betalvagg_visad.
     */
    lage?: string
    /** Testtypen väggen gäller, samma värde som i betalvagg_visad (etapp 7). */
    test_kind?: string
    /** Prisytan knappen satt i, samma värde som kalla i betalvagg_visad (2026-12-04). */
    kalla?: string
    /** Rummet när plats är kvot: brev, tester eller cv (2026-12-04). */
    rum?: KvotRum
    /** Säljkortet (kalla 'saljkort'): ytan, kortets läge, trappsteget och skärmbredden, som i betalvagg_visad. */
    yta?: 'kort' | 'fot'
    kort_variant?: 'gratispass' | 'nasta'
    trappsteg?: 1 | 2 | 3
    bredd?: 'mobil' | 'dator'
  } & Partial<TesterV4Kontext>
  /* Prissidan finns på två ytor: den publika /priser och den inloggade
     prenumerationsvyn (docs/plan-paket-och-onboarding.md, Fas 2D). surface
     skiljer dem åt, state säger vilket av de tre inloggade tillstånden som
     ritades. trigger står kvar för anroparna som bara har det. */
  pricing_viewed: ClusterContext & {
    trigger: PricingTrigger
    surface?: 'public' | 'account' | 'signup_forslag'
    /** Paketet som visades, när ytan visar ett enda (registreringens steg 3). */
    plan?: PlanKey
    /** Valet i registreringens steg 1. */
    intent?: SignupIntent | null
    logged_in?: boolean
    scope?: string | null
    track?: string | null
    state?: 'free' | 'track' | 'all'
  }
  /* ------------------------------------------ paket och onboarding
     docs/plan-paket-och-onboarding.md avsnitt 6. Tre mätpunkter: spårval
     till köp, köp till kommit igång inom 24 h, och förnyelse vecka 1 till
     vecka 2. feature_blocked är den viktigaste av alla: den mäter var fel
     spår tar i taket, alltså var uppförsäljningen finns. Dubbelräkning
     förstör den, så den skjuts en gång per montering. */
  track_selected: {
    track: 'cv' | 'tester' | 'allt' | null
    surface: string
    /** Skiljer den som valde spår för att köpa från den som valde gratis. */
    intent?: 'purchase' | 'free'
    /** Registreringens val, när spåret sparas från registreringen (steg 3 till 2026-12-02, sedan valkommen-sidan). */
    onboarding_intent?: SignupIntent | null
  }
  track_changed: { from: string | null; to: string | null; surface: string }
  /* Köpsteget (skärm 1.2 i ValjSparClient) och vägen till Stripe. Tratten i
     adminen läser pageview, signup_completed, track_selected,
     purchase_step_viewed, checkout_started och subscription_paid, med plan
     som uppdelning där den finns. consent_checked ligger mellan de två sista
     så att en bortfallen kryssruta går att skilja från en bortfallen kassa. */
  purchase_step_viewed: { plan: PlanKey; surface: string }
  /**
   * efter_besked och ms_efter_besked (2026-12-04): rutan kryssades efter att
   * beskedet om rutan visats, och tiden från första beskedet till krysset.
   */
  consent_checked: { plan: PlanKey; efter_besked?: boolean; ms_efter_besked?: number }
  /**
   * Tryck på "Till betalning" utan ikryssat samtycke (2026-12-04). Trycket
   * öppnar aldrig kassan; beskedet om rutan visas. gang räknar trycken utan
   * kryss i samma visning av köpsteget (1, 2, 3 ...). plats är köpstegets
   * ?plats=, null utan.
   */
  kop_utan_samtycke: { plan: PlanKey; plats: string | null; gang: number; kampanj: string | null }
  checkout_started: { plan: PlanKey; length: PlanLength; kampanj?: string | null }
  /* Kampanjerna (lib/kampanj). Raden visad och klickad, publikt och
     inloggat, och kassans besked när priset bytts medan köpsteget var öppet. */
  kampanj_rad_visad: { kampanj: string; yta: 'publikt' | 'inloggat' }
  kampanj_rad_klickad: { kampanj: string; yta: 'publikt' | 'inloggat' }
  kampanj_rad_stangd: { kampanj: string }
  kampanj_pris_andrat: { till: string }
  /* Välkomstskärmen efter köpet, /dashboard/vecka/start. */
  /* Tacksidan följer köpets källa (spec-tacksida-efter-kalla avsnitt 8).
     De fyra nya fälten är valfria så att gamla rader står kvar. lage är
     tacksidans läge, skal varför det valdes, kalla platsen köpet startade
     på (eller null), tillbaka sant när huvudknappen leder till sidan
     köparen stod på. */
  welcome_viewed: {
    paket: 'cv' | 'tester' | 'allt'
    has_cv: boolean
    lage?: 'tester' | 'cv' | 'brev' | 'jobb' | 'intervju'
    skal?: 'paket' | 'kalla' | 'sida' | 'rum' | 'val' | 'standard'
    kalla?: string | null
    tillbaka?: boolean
  }
  /* Ett tryck på tacksidan, en gång per tryck. mal är 'tillbaka', förvalets
     sökväg eller dörrens rum, aldrig en sökväg med id i. */
  welcome_cta_clicked: {
    lage: 'tester' | 'cv' | 'brev' | 'jobb' | 'intervju'
    cta: 'primary' | 'secondary' | 'dorr' | 'kryss'
    mal: string
    tillbaka: boolean
  }
  /* Kvitteringarna skjuts från servern (src/lib/analytics/server.ts) när
     brickan faktiskt provas; klienten skjuter bara spårvalet med index 0.
     paket är det köpta paketet, track finns kvar för spårvalet. */
  onboarding_step_completed: {
    paket?: 'cv' | 'tester' | 'allt' | null
    track?: 'cv' | 'tester' | 'allt' | null
    step: string
    index: number
    hours_since_purchase?: number
  }
  onboarding_completed: {
    paket?: 'cv' | 'tester' | 'allt' | null
    track?: 'cv' | 'tester' | 'allt' | null
    hours_since_purchase?: number
  }
  /* Hjälpredan Kom igång (spec-onboarding 2026-09-22): arket öppnat, och
     ett grått val tryckt i meny eller vy. surface säger varifrån arket
     öppnades: raden, profilmenyn eller välkomstskärmens "Visa allt som ingår". */
  komigang_opened: {
    paket: 'cv' | 'tester' | 'allt' | null
    provade: number
    totalt: number
    surface: KomIgangSurface
  }
  gray_option_tapped: { feature: string; scope: string | null; surface: string }
  /* Skjuts från servern vid Stripes invoice.payment_succeeded med
     billing_reason subscription_cycle. cycle är 1 för första förnyelsen. */
  renewal_succeeded: { plan: PlanKey; cycle: number }
  upgrade_shown: { from_scope: string | null; to_scope: string; surface: string }
  feature_blocked: { feature: string; scope: string | null; surface: string }
  /* Prissidan. Spåret väljs först, längden efteråt (ägarens beslut 4), så
     plan_length_changed mäter det andra valet: byter någon längd alls, och
     i så fall till vilken? Jämförelsen och frågorna mäts för att se om
     prissidan behöver mer eller mindre text. */
  plan_length_changed: { plan: PlanKey; surface: string }
  pricing_comparison_viewed: Record<string, never>
  pricing_faq_opened: { question: string }
  /* Uppsägningen. Talet vi följer är cancel_started delat med aktiva, och
     orsakerna ligger kvar i cancel_intents. */
  cancel_started: { plan: PlanKey; surface: string }
  subscription_paid: { plan: string; amount?: number }
  /* ---------------------------------------------- Inför intervjun
     docs/design/rod-trad-prov-spec-2026-09-24.md avsnitt 4. */
  interview_hub_viewed: {
    prov_count: number
    has_profile: 'none' | 'sample' | 'full'
    scope: string | null
    next_action: string
    /** Byggspec 9.7: sektionen Intervjuer på gång bär frågan "När är intervjun?" (listan är tom). */
    intervjufraga?: boolean
  }
  interview_practice_started: { question: FragaId; surface: 'dashboard' }
  interview_practice_completed: { question: FragaId; level: number; surface: 'dashboard' }
  next_action_shown: { kind: string; surface: 'infor-intervjun' | 'hem' }
  /* Bredden (beslut-registrering 2026-09-24, fråga 3): trycket på Nästa
     handling eller raden Prova också. outside_intent är sant när funktionen
     ligger utanför det område hon valde vid registreringen. */
  next_action_clicked: { kind: string; surface: 'hem'; slug?: string; outside_intent: boolean }
  /* Testmotorn, våg 3a av Rummen (spec-rummen avsnitt 7). Skjuts från
     servern i /api/traning/pass/complete. */
  nivamatning_klar: {
    niva: number
    over_tid: number
    familjer: string[]
    tid_s: number
    /** Antal frågor ur smakprovet som räknades in i mätningen (spec 14.5). */
    smakprov: number
    /** Testtypen (testplanen steg 1). Saknas för matrisen. */
    test_kind?: string
  }
  pass_klart: PassKlart
  /** Övningsprovet för I-prov 2025 (brief-tester-steg2 avsnitt 7). */
  provpaket_klart: { paket: 'iprov' | 'shl_gplus'; halvt: boolean; ratt_per_del: number[]; tid_per_del_s: number[]; obesvarade: number }
  /** Riktat text- eller sifferpass (beställning omgång 2, B3). Riktade matrispass skjuter pass_klart med typ riktat. */
  riktat_klart: PassKlart
  ommatning_klar: { niva: number; delta: number; test_kind?: string }
  generalrepetition_klar: { format: string; ratt: number; antal: number; test_kind?: string; obesvarade?: number; fran?: string | null }
  kalibreringsfraga_svarad: { fraga_id: string; typ: string; correct: boolean }
  /** Rapportknappen "Något ser fel ut" (tillagg-variation 3.2). */
  fraga_rapporterad: { fraga_id: string; orsak: string; test_kind: string }
  milstolpe_nadd: { nyckel: string }
  /* Mallsatsningen fas 0 (plan-mallar-2026-11-15 avsnitt 8): servern spärrade en
     nedladdning, och sanningskällan för en lyckad CV-fil. */
  export_blockerad: { reason: 'kvot' | 'mall' | 'word' | 'brev' | 'brev_kvot' | 'brev_mall'; template?: string; kalla?: 'server' | 'klient' }
  /* Fas 0 på dagens mallytor (baslinje före Black Week). surface: galleri,
     byggare, artikel. */
  mall_bytt: { template: string; method: 'tryck' | 'lista' | 'svep' | 'pil'; tier: 'free' | 'premium'; har_word: boolean; surface: string; index?: number }
  typsnitt_bytt: { font: string; surface: string; template?: string; tier?: 'free' | 'premium' }
  nedladdning_klickad: { template: string; format: 'pdf' | 'docx'; inloggad: boolean; surface: string; tier?: 'free' | 'premium' }
  /** hur: brevets mallvisare (våg 2) skiljer på miniatyr, svep och kikande kant. */
  mallvisning_mall_bytt: { slug: string; template: string; typ: 'cv' | 'brev' | 'par'; hur?: 'miniatyr' | 'svep' | 'kant' }
  /** mal: visaren CvOchBrevPar (typ par) skiljer på knappen till brevet och länken till CV:t. */
  mallvisning_klick: { slug: string; template: string; typ: 'cv' | 'brev' | 'par'; mal?: 'brev' | 'cv' }
  /* Mallsatsningen fas 2 (plan-mallar avsnitt 8, utbudets avsnitt 6): de nya
     ytorna. template och tier på alla händelser per mall. surface: mallsida,
     prova, galleri, byggare, artikel, yrkessida. */
  mall_visad: { template: string; tier: 'free' | 'premium'; har_word: boolean; surface: string; index?: number }
  farg_bytt: { template: string; tier: 'free' | 'premium'; farg: number; surface: string }
  ordning_bytt: { template: string; tier: 'free' | 'premium'; ordning: string; surface: string }
  rubrik_bytt: { template: string; tier: 'free' | 'premium'; sektion: string; val: 'standard' | 'forslag' | 'egen'; surface: string }
  sidantal_visat: { template: string; tier: 'free' | 'premium'; sidor: number; surface: string }
  forslag_visad: { grupp: string; templates: string; surface: string }
  forslag_vald: { grupp: string; position: number; template: string; tier: 'free' | 'premium'; surface: string }
  konto_ark_visat: { template: string; tier: 'free' | 'premium'; format: 'pdf' | 'docx'; inloggad: false; surface: string; orsak: 'nedladdning' | 'foto' | 'bild_pdf' }
  cv_eget_start: { method: 'pdf' | 'docx' | 'namn'; surface: string }
  cv_eget_inlast: { method: 'pdf' | 'docx'; ok: boolean; sektioner_hittade: number; surface: string }
  cv_eget_misslyckad: { method: 'pdf' | 'docx' | 'okand'; reason: string; surface: string }
  beloning_visad: { template: string; tier: 'free' | 'premium'; format: 'pdf' | 'docx'; nasta: 'jobb' | 'brev'; surface: string }
  fil_delad: { template: string; format: 'pdf' | 'docx'; metod: 'dela' | 'oppna'; surface: string }
  nasta_steg_klickad: { target: 'jobb' | 'fler_jobb' | 'brev' | 'analys' | 'mina_cv'; template: string; surface: string }
  /* CV-byggaren "Direkt på arket" (saas-lead-briefen 2026-11-16, beslut 8).
     Tratt: cv_bygg_start, cv_bygg_avsnitt_sparat, mall_bytt, nedladdning_klickad,
     cv_nedladdad (server, entry byggare), nasta_steg_klickad. */
  cv_bygg_start: { entry: 'mina_cv' | 'hemskarm' | 'sidomeny' | 'registrering' | 'mall' | 'ateruppta' | 'annan'; sparr: boolean }
  cv_start_val: { val: 'upp' | 'skriv'; titel: boolean }
  cv_bygg_avsnitt_sparat: { sektion: string; method: 'manuell' | 'jobbcoach' | 'uppladdat'; forsta: boolean }
  cv_bygg_ai_anvand: { typ: 'punkter' | 'profil' | 'kompetenser'; accepterad: boolean }
  cv_bygg_sparat: { cv_nytt: boolean; avsnitt_klara: number; miniminiva: boolean }
  merforsaljning_visad: { template: string; templates: string; surface: string }
  merforsaljning_klick: { template: string; position: number; val: 'kort' | 'kop' | 'nej'; surface: string }
  namn_ifyllt: { surface: 'artikel' | 'yrkessida' | 'mallsida'; slug?: string; yrke_slug?: string; falt: 'namn' | 'titel' }
  fortsatt_klickad: { surface: 'artikel' | 'yrkessida' | 'mallsida'; slug?: string; yrke_slug?: string; template: string }
  mallvisning_visad: { slug: string; template: string; typ?: 'cv' | 'brev' | 'par' }
  mallvisning_uppladdning_klick: { slug: string }
  cv_nedladdad: { template: string; format: 'pdf' | 'docx'; tier: 'free' | 'premium'; gratisexport: boolean; entry?: string | null; foto_pa?: boolean; sidor?: number | null }
  kom_igang_tile_clicked: { bricka: string; paket: 'cv' | 'tester' | 'allt' | null; intent: SignupIntent | null; outside_intent: boolean }
  /* ---------------------------------------------- Rummen, våg 1b
     spec-rummen-2026-10-10 avsnitt 7. rum_oppnat när rummet byts (eller
     vid landningen), sokta_tjanster_oppnad varje gång listan öppnas, så
     öppningarna kan jämföras före och efter navbytet. tema_bytt när
     Utseende ändras, i avatarmenyn eller på Inställningar. */
  rum_oppnat: {
    rum: 'tran' | 'cv' | 'brev' | 'jobb' | 'neutral'
    surface: 'dorr' | 'sidomeny' | 'lagesrad' | 'djuplank' | 'landning'
    /**
     * Registreringens val (copywriterns önskemål 2026-10-11): vilka som
     * trycker på Tester utan att ha valt tester, och om de lämnar rummet.
     * Bara mätning, styr aldrig menyn (kriterium 14).
     */
    intent?: SignupIntent | null
  }
  sokta_tjanster_oppnad: { surface: 'dorr' | 'sidomeny' | 'lagesrad' | 'djuplank' | 'landning' }
  /** kalla: segmentet i avatarmenyn eller sektionen på Inställningar (2026-10-13). */
  tema_bytt: { tema: 'ljust' | 'morkt' | 'system'; kalla: 'meny' | 'installningar' }
  /* ---------------------------------------------- Rummen, våg 2
     spec-rummen avsnitt 7. Ingången (E1 till E3), provdatumet och hemvyn i
     Rekryteringstester. */
  ingang_steg: { steg: 1 | 2 | 3; val: string; forsta: boolean }
  provdatum_satt: {
    dagar_kvar: number
    leverantor: string | null
    typer: string[]
    surface: 'ingang' | 'installningar' | 'efter_konto'
    /** Valet i "Mitt test", när det finns. */
    mitt_test?: string | null
    variant?: string | null
  } & Partial<TesterV4Kontext>
  /* ---------------------------------------------- Rekryteringstesterna v4
     docs/plan-tester-v4-bygg.md A8. Alla med plan_test, i_planens_test och
     plattform (TesterV4Kontext). */
  hint_visad: TesterV4Kontext & { hint_typ: string; hint_id: string; testtyp: string | null; plats: number }
  hint_klickad: TesterV4Kontext & { hint_typ: string; hint_id: string; testtyp: string | null; plats: number | string }
  plan_skapad: TesterV4Kontext & { kalla: 'ingang' | 'installningar' | 'artikel' | 'efter_konto' | string; har_datum?: boolean }
  dagsmal_satt: TesterV4Kontext & { dagsmal: number | null }
  trana_klart: TesterV4Kontext & { testtyp: string; ratt: number; antal: number; niva_efter?: number | null }
  nivakoll_gjord: TesterV4Kontext & { testtyp: string; niva: number | null; raknas?: boolean }
  kvot_slut_visad: TesterV4Kontext & { surface: string; testtyp?: string | null }
  /** Nya Hem (2026-11-19): en gång per besök. Inga personuppgifter. */
  hem_visad: { plan: boolean; niva: 'gratis' | 'premium'; matta_typer: number; plattform: 'webb' | 'app'; tjanstfraga?: boolean }
  /** Tryck i navigeringen Hem, Tester, Din utveckling; sida är den man stod på. */
  tester_nav_klickad: {
    mal: 'hem' | 'tester' | 'utveckling'
    sida: 'hem' | 'tester' | 'utveckling'
    plattform: 'webb' | 'app'
  }
  /** Tryck i ingångskorten på Hem: knappen (eller rubriklänken) eller ett typkort. */
  hem_ingang_klickad: {
    ingang: 'tester' | 'utveckling'
    kalla: 'knapp' | 'typkort'
    /** Typkortets testtyp (eller personlighet), null för knappen. */
    testtyp: string | null
    plattform: 'webb' | 'app'
  }
  bank_slut_visad: TesterV4Kontext & { testtyp: string; niva?: string | null }
  provdatum_hoppat_over: { steg: 2 | 3 | 'efter_konto'; mitt_test?: string | null }
  /** Provdatumskärmen efter kontot (beslut 4, 2026-11-10), för I-prov och lokförare. */
  provdatum_skarm_visad: { mitt_test: string }
  /** "Mitt test är …" (brief-tester-steg2 avsnitt 7). Läggs till, ersätter inte ingang_steg. */
  mitt_test_valt: {
    val: string
    variant: string | null
    /** artikel och hubb: valet följde med tyst från artikeln eller testsidan till kontot (beslut 6). */
    surface: 'ingang' | 'alla_tester' | 'hem' | 'artikel' | 'hubb'
    forsta: boolean
    kalla?: string
  }
  traning_hem_visad: {
    tillstand: 'ny' | 'tomt' | 'utan_datum' | 'mitt_i' | 'infor' | 'provdag' | 'efter' | 'personlighet' | 'annat_test' | 'fel'
    /** 'lagesrad' när visningen kom från lägesraden (beslut-hemvy 2026-10-11). */
    surface?: 'lagesrad'
  }
  efter_provet_svar: { svar: 'vidare' | 'vet_inte' | 'inte_vidare' }
  /* ---------------------------------------------- Rummen, våg 3b
     spec-rummen-2026-10-10 avsnitt 7. Klientens del: starten av mätningen
     och passet (slutet skjuts från servern i pass/complete), "Vet inte",
     kvittot och betalväggen. betalvagg_visad skickas när M1:s betalvägg
     visas (plats matning) och när ett pass spärras vid start (dag2, riktat,
     provlage, ommatning). */
  nivamatning_startad: { ommatning: boolean; smakprov: number; test_kind?: string }
  pass_startat: { typ: 'pass' | 'riktat' | 'general'; variant: 'grund' | 'niva' }
  vet_inte_tryckt: { fraga_index: number }
  milstolpe_kvitto_visat: { nyckel: string }
  betalvagg_visad: BetalvaggExponering
  /**
   * Prisytan kom i bild (2026-12-04): minst halva ytan, eller halva
   * fönstret när ytan är högre än så, låg inom synfältet. En gång per
   * montering, aldrig när ytan aldrig syns (dold med CSS, utanför
   * skärmen). Samma egenskaper som betalvagg_visad, som står kvar med sin
   * tidpunkt: köpradens betalvagg_visad (plats matning) skjuts fortfarande
   * när raden laddas, så att serien från före 2026-12-04 går att jämföra.
   */
  betalvagg_i_bild: BetalvaggExponering
  /**
   * Tryck på Träna när säljkortet står i läget gratispass (matrisens
   * Nivåkoll, dagens gratispass kvar). Visar om kortet tränger undan passet.
   */
  saljkort_trana: { test_kind: string; bredd: 'mobil' | 'dator' }
  /* ---------------------------------------------- Rummen, våg 4
     rum_bytt vid varje byte mellan två rum (inte landningen), med varifrån
     bytet kom. korsreferens_klick när en rad i ett rum leder till ett annat.
     sokta_tjanst_oppnad när en enskild sökt tjänst öppnas, så att
     öppningarna av Sökta tjänster kan läsas både som lista och per tjänst. */
  rum_bytt: {
    fran: 'tran' | 'cv' | 'brev' | 'jobb' | 'neutral'
    till: 'tran' | 'cv' | 'brev' | 'jobb' | 'neutral'
    surface: 'dorr' | 'sidomeny' | 'lagesrad' | 'djuplank' | 'landning'
  }
  korsreferens_klick: {
    fran: 'tran' | 'cv' | 'brev' | 'jobb'
    till: 'tran' | 'cv' | 'brev' | 'jobb'
    variant: 'niva' | 'aldrig_matt' | 'intervju' | 'spara_sokt'
  }
  sokta_tjanst_oppnad: { surface: 'dorr' | 'sidomeny' | 'lagesrad' | 'djuplank' | 'landning' }
  /* ---------------------------------------------- produktvideon
     docs/design/video-tester-brief-2026-10-13.md avsnitt 8. Talen vi är ute
     efter: video_watched_75 delat med video_started, och video_cta_clicked
     inom tio sekunder efter video_watched_75. Skicka via videoMatare i
     src/lib/analytics/publikt.ts, som räknar watched_pct och device och
     skickar varje steg en gång. */
  video_shown: VideoEgenskaper
  video_started: VideoEgenskaper
  video_watched_25: VideoEgenskaper
  video_watched_50: VideoEgenskaper
  video_watched_75: VideoEgenskaper
  video_completed: VideoEgenskaper
  video_sound_on: VideoEgenskaper
  video_cta_clicked: VideoEgenskaper
  /* ---------------------------------------------- Jobbkartan
     Teasern på andra sidor (visad, klickad), knapparna på kartan och
     delningen (bäddkoden eller CSV-filen). */
  jobbkartan_teaser_shown: { page: string }
  jobbkartan_teaser_clicked: { page: string }
  /** mal: vart knappen leder, till exempel '/register' eller '/verktyg/rekryteringstester'. */
  jobbkartan_cta_clicked: { mal: string }
  jobbkartan_delning: { typ: 'badd' | 'csv' }
  /* ---------------------------------------------- Sessionsramen
     plan-testflode-2026-11-20 avsnitt 8.2. Skjuts av ramen
     (src/components/session/handelser.ts), aldrig av typerna. Aldrig
     correct i mätlägen: facit finns inte i klienten. */
  test_start_viewed: SessionHandelseBas & {
    fortsatt_tillganglig: boolean
    sparrad: 'none' | 'quota' | 'premium'
  }
  test_session_started: SessionHandelseBas & { session_id: string; antal: number; tid_budget_s: number | null; resumed: boolean }
  test_question_answered: SessionHandelseBas & {
    session_id: string
    index: number
    elapsed_ms: number
    via: 'tap' | 'keyboard'
    vet_inte: boolean
    /** Bara Träna, där servern rättat. */
    ratt?: boolean
  }
  test_session_abandoned: SessionHandelseBas & { session_id: string; index: number; besvarade: number; elapsed_ms: number }
  test_session_completed: SessionHandelseBas & { session_id: string; besvarade: number; elapsed_ms: number; over_tid: boolean }
  test_submit_blocked: SessionHandelseBas & { session_id: string; obesvarade: number }
  traning_installning_andrad: { forklaring_efter_svar: boolean }
  /* Genomgången och Förklaringen (omgång 2 steg A, saas-leads prio 1 i
     docs/design/feedback-testflode-saas-lead-2026-11-21.md). Skjuts av
     ramen (src/components/session/handelser.ts via Genomgang,
     Uppgiftslistan och Forklaringen), aldrig av typerna. */
  /** kalla: ga_igenom är knappen ovanför listan, rad är "Öppna i genomgången", direkt när resultatet saknas och genomgången öppnas av sig själv. */
  genomgang_oppnad: SessionHandelseBas & { session_id: string | null; antal: number; fel: number; start_index: number; kalla: 'ga_igenom' | 'rad' | 'direkt' }
  /** En rad i Uppgiftslistan fälldes ut av ett tryck (de som står utfällda från början räknas inte). */
  genomgang_rad_utfalld: SessionHandelseBas & { session_id: string | null; index: number; antal: number; utfall: 'ratt' | 'fel' | 'obesvarad' }
  /** Ett steg i genomgången: uppgiften hon kom till och tiden hon stod på den förra. */
  genomgang_steg: SessionHandelseBas & { session_id: string | null; index: number; antal: number; riktning: 'fram' | 'tillbaka'; tid_ms: number }
  /** Sista uppgiften nådd och knappen tryckt. sett: antal olika uppgifter hon visats. */
  genomgang_klar: SessionHandelseBas & { session_id: string | null; antal: number; sett: number; elapsed_ms: number }
  /** Tiden Förklaringen stod framme, en gång per visning. plats: efter svaret (Träna), i genomgången eller i en utfälld rad. */
  forklaring_tid: SessionHandelseBas & { session_id: string | null; index: number; utfall: 'ratt' | 'fel' | 'vet_inte' | 'obesvarad'; tid_ms: number; plats: 'svar' | 'genomgang' | 'lista' }
  /* Jobbsöket omgång 1 (BYGGSPEC avsnitt 6, Mätning). Skjuts av rutterna
     under /api/jobbsok och händelserutterna, efter att skrivningen lyckats.
     Inga personuppgifter, inga arbetsgivarnamn. */
  /** F3: en rad sparad till Ska sökas. */
  ska_sokas_sparad: { kalla: 'match' | 'egen'; har_sista_dag: boolean; dagar_kvar: number | null; match_score: number | null; redan_sparad: boolean }
  /** F3: "Markera som sökt" (eller "Sökt ändå") på en Ska sökas-rad. */
  ska_sokas_markerad_sokt: { kalla: 'match' | 'egen'; sista_dag_passerad: boolean }
  /** F5: utkastet öppnat. kalla: sparat (fanns redan), ai, mall (reserv), ateranvant (gratis, samma tjänst igen). */
  uppfoljning_utkast_oppnat: { kalla: 'sparat' | 'ai' | 'mall' | 'ateranvant'; premium: boolean; orsak?: string | null; ms?: number; typ?: 'ansokan' | 'intervju' | 'provjobb' }
  /** F5: spärren stoppade ett nytt utkast. */
  uppfoljning_sparr: { lage: 'premium_required' | 'dygnstak'; typ?: 'ansokan' | 'intervju' | 'provjobb' }
  /** F5: "Skriv om kortare". */
  uppfoljning_kortare: { omskrivning: number; lyckades: boolean }
  /** F5: Följde upp loggad. med_utkast false = "Jag har redan skickat det". */
  uppfoljning_loggad: { via: 'epost' | 'kopierat' | 'eget'; med_utkast: boolean; dagar_tyst: number | null; typ?: 'ansokan' | 'intervju' | 'provjobb' }
  /** F6: intervjuns tid satt, ändrad eller borttagen. */
  intervjutid_satt: { andring: 'ny' | 'andrad' | 'borttagen'; har_klockslag: boolean; har_plats: boolean; dagar_kvar: number | null; kalla: 'kallelse' | 'andra_tid' | 'flyttad' | 'intervju-hubb' }
  /** Byggspec 9.7: frågan om tjänsten (testernas Hem, Inför intervjun). Den enda nya händelsen i omgång 2. */
  tjanstfraga_val: { plats: 'test-hem' | 'intervju-hubb'; val: 'oppnad' | 'hoppad' }
  /** F6: svaret på "Hur gick intervjun?". */
  intervju_utfall: { svar: 'genomford' | 'flyttad' | 'installd' }
  /** F4: veckans mål ändrat. */
  veckans_mal_andrat: { mal: number; forut: number; forval: boolean }
  /* CV-rummets genomgång för alla CV (beslutet 2026-11-21): poängen och de
     sju delarna utan kvot, Jobbcoachens förslag en gång gratis per konto. */
  /** Genomgången på Analys visades, en gång per montering. har_forslag: Jobbcoachens förslag är hämtade för CV:t. */
  cv_review_viewed: { tier: 'free' | 'premium'; cv_id: string; har_forslag: boolean }
  /** Hämtningen av Jobbcoachens förslag startade (servern tog emot den). forsta_gangen: kontot hade inga hämtade förslag förut. */
  cv_suggestions_fetched: { tier: 'free' | 'premium'; cv_id: string; forsta_gangen: boolean; kalla: 'genomgang' | 'ditt_cv' }
  /* Personlighetstestets nya resultat (docs/plan-personlighet-resultat-2026-12.md 6.7). */
  /**
   * Ett personlighetsresultat visades. antal 20 är snabbtestet (P2), som
   * aldrig bär farg_typ: färgen lämnar inte servern före kontot.
   */
  personality_result_viewed: {
    antal: 20 | 50 | 120
    version: string
    farg_typ?: 'ren' | 'tva' | 'mittemellan'
    nara_grans?: number
    slug?: string
  }
  /** Startskärmen för ett personlighetstest visades, med läget (P2, P4). */
  personality_start_viewed: {
    lage: 'ny' | 'fran_snabbtest' | 'snabbtest_gammal' | 'pagaende' | 'klar' | 'last'
    test: 'personlighet-grund' | 'personlighet-avancerad'
  }
  /** Länken från det inbäddade snabbtestet till /verktyg/personlighetstest (personlighetsklustret L1), per artikel. */
  personality_tool_link_clicked: { source_slug?: string }
  /** Exempelrapporten (Sara) öppnades, med ytan den öppnades från (P5). */
  report_example_opened: { surface: 'publik_sida' | 'snabbtest_resultat' | 'premiumkort' | 'personlighet_start' | 'direkt' }
  /** Exempelrapporten stängdes: hur många olika sidor som visades (P5). */
  report_example_pages: { surface: 'publik_sida' | 'snabbtest_resultat' | 'premiumkort' | 'personlighet_start' | 'direkt'; pages_viewed: number }
  /** Rapporten som PDF hämtades efter Personlighetstest Fördjupat (P5). Inga egenskaper om personen. */
  report_downloaded: Record<string, never>
  /**
   * Delningen av personlighetsresultatet (P6). Bara vad som delats som typ,
   * aldrig orden, färgen eller vem som öppnat länken.
   */
  share_created: { kind: 'words' | 'color' }
  share_revoked: { kind: 'words' | 'color' | null }
  share_image_saved: { kind: 'words' | 'color'; format: '4x5' | 'link' | '9x16' }
  /** Sidan mottagaren landar på; borttagen för G7. */
  share_page_viewed: { kind: 'words' | 'color' | 'borttagen' }
  share_cta_clicked: { kind: 'words' | 'color' | 'borttagen' }
}

/** Det betalvagg_visad och betalvagg_i_bild bär. */
export interface BetalvaggExponering {
  plats: BetalvaggPlats
  dagar_kvar: number | null
  /**
   * Varifrån (riktlinjer-tester-v2 1.8): 'provrad' när provraden i Alla
   * tester öppnade den. Sedan 2026-12-04 också prisytorna utan egen vägg,
   * inom platsen deras köpknapp leder till: 'gratisrad' (Alla tester, plats
   * testniva), 'premiumkort' (CV-mallarna, plats mall), 'kopruta'
   * (CV-analysens genomgång, plats analys). Rader utan kalla är väggarna som
   * mättes före 2026-12-04. 'saljkort': säljkortet under testresultaten,
   * som ersätter prisraderna på platserna matning, testresultat och efter_pass.
   */
  kalla?: string
  /** Testtypen väggen gäller (övningsprovet sedan förut, alla testväggar från etapp 7 i testflödet). */
  test_kind?: string
  /** Sessionsramens läge (plan-testflode-2026-11-20 avsnitt 8.2): nivakoll, nivatest, trana, ovningsprov, iprov, personlighet. */
  lage?: string
  /** Rummet när plats är kvot: brev, tester eller cv (2026-12-04). */
  rum?: KvotRum
  /** Kontots källa ('smakprov:<slug>', 'artikel:<slug>', 'hubb') och val, läggs på av capture(). */
  konto_kalla?: string
  mitt_test?: string
  /*
   * Säljkortet (kalla 'saljkort', brief-nivakoll-saljkort-2026-12-04 avsnitt
   * 7): ytan (kortet eller foten på telefon), kortets läge, skärmbredden,
   * kampanjen, nivån som heltal och trappsteget (1 Grund, 2 Provets nivå,
   * 3 Expert). Bara på kortets rader.
   */
  yta?: 'kort' | 'fot'
  kort_variant?: 'gratispass' | 'nasta'
  bredd?: 'mobil' | 'dator'
  kampanj?: KampanjNyckel | null
  niva_heltal?: number | null
  trappsteg?: 1 | 2 | 3
}

/** Det varje händelse från sessionsramen bär (avsnitt 8.2). */
export interface SessionHandelseBas {
  test_kind: string
  lage: 'nivakoll' | 'nivatest' | 'trana' | 'ovningsprov' | 'iprov' | 'personlighet' | 'publikt'
  niva: string | null
  format: string | null
}

/** 16:9 eller 9:16. */
export type VideoVariant = '169' | '916'

/** mobil under 768 px bredd, annars desktop (enhet() i publikt.ts). */
export type VideoEnhet = 'mobil' | 'desktop'

export interface VideoEgenskaper {
  /** Sidans sökväg, till exempel '/verktyg/rekryteringstester'. */
  page: string
  /** Var på sidan videon står, till exempel 'hero' eller 'sa_fungerar'. */
  position: string
  variant: VideoVariant
  device: VideoEnhet
  /** Hur långt den spelats, 0 till 100, den längsta punkten hittills. */
  watched_pct: number
}

export type VideoEventName = Extract<keyof AnalyticsEvents, `video_${string}`>
export type JobbkartanEventName = Extract<keyof AnalyticsEvents, `jobbkartan_${string}`>

export type AnalyticsEventName = keyof AnalyticsEvents

/**
 * posthog-js lägger sig på window när init har kört. Vi läser den därifrån i
 * stället för att importera modulen: en statisk import drar in hela
 * biblioteket (379 kB) i den delade runtimen, och då hämtas det på varje
 * publik sidladdning även om ingen händelse någonsin skickas.
 */
type PosthogKlient = {
  __loaded?: boolean
  capture: (
    event: string,
    properties?: Record<string, unknown>,
    options?: { send_instantly?: boolean; transport?: 'XHR' | 'fetch' | 'sendBeacon' }
  ) => void
  identify: (id: string, properties?: Record<string, unknown>) => void
}

/**
 * Händelser som skickas precis innan sidan lämnas för en annan domän.
 *
 * posthog-js samlar annars händelser i en kö som töms var tredje sekund.
 * checkout_started skjuts på raden före hoppet till Stripe, och då fanns
 * ingen sida kvar som kunde tömma kön: adminens "Gick till kassan" visade 3
 * på 28 dagar medan ungefär 5 köp gjordes (2026-12-04). De här händelserna
 * går därför förbi kön och skickas med sendBeacon, som webbläsaren levererar
 * även när sidan stängs. Anropet väntar inte på något svar, så köpet kan
 * aldrig bli hängande på mätningen.
 */
export const SKICKAS_DIREKT: ReadonlySet<string> = new Set(['checkout_started'])

function posthogKlient(): PosthogKlient | null {
  if (typeof window === 'undefined') return null
  const p = (window as unknown as { posthog?: PosthogKlient }).posthog
  // __loaded sätts av posthog-js när init hunnit klart. Saknas den är
  // skriptet blockerat eller ännu inte igång.
  return p?.__loaded ? p : null
}

/**
 * Händelser som inträffade innan klienten hunnit initieras.
 *
 * PostHogIdentify startar init:en först efter LCP (inloggad) eller efter
 * load när webbläsaren är ledig (publika sidor). Allt som mäts vid
 * montering ligger alltså före klienten, och en tyst no-op skulle tappa just de händelserna. Kön är avsiktligt liten: den
 * håller ett rimligt antal och släpper de äldsta om något skulle spamma.
 */
const KO_TAK = 50
let ko: Array<[string, Record<string, unknown> | undefined]> = []
let tomningSchemalagd = false

/**
 * Väggen per källa och val (saas-leads beslut 6, 2026-11-10): kontots källa
 * och "Mitt test" ur jc_kontokalla läggs på betalväggens två händelser, utan
 * att varje vägg behöver läsa planen själv.
 */
const MED_KONTOKALLA = new Set(['betalvagg_visad', 'betalvagg_i_bild', 'paywall_cta_clicked'])

function medKontokalla(event: string, properties?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (!MED_KONTOKALLA.has(event)) return properties
  try {
    const k = lasKontokallaKlient()
    if (!k) return properties
    return {
      ...(k.kalla ? { konto_kalla: k.kalla } : {}),
      ...(k.mitt_test ? { mitt_test: k.mitt_test } : {}),
      ...properties,
    }
  } catch {
    return properties
  }
}

function skicka(ph: PosthogKlient, event: string, properties?: Record<string, unknown>): void {
  try {
    if (SKICKAS_DIREKT.has(event)) {
      ph.capture(event, medKontokalla(event, properties), { send_instantly: true, transport: 'sendBeacon' })
      return
    }
    ph.capture(event, medKontokalla(event, properties))
  } catch {
    // Mätning får aldrig kasta vidare.
  }
}

function tomKo(): void {
  const ph = posthogKlient()
  if (!ph) {
    // Klienten är fortfarande inte uppe. Titta igen om en stund, så länge
    // det finns något att skicka.
    if (ko.length > 0) setTimeout(tomKo, 1000)
    else tomningSchemalagd = false
    return
  }
  tomningSchemalagd = false
  const väntande = ko
  ko = []
  for (const [event, properties] of väntande) skicka(ph, event, properties)
}

/**
 * Skickar ett event. Köas när PostHog ännu inte hunnit initieras och skickas
 * då så snart klienten finns.
 */
export function capture<E extends AnalyticsEventName>(
  event: E,
  properties?: AnalyticsEvents[E]
): void {
  if (typeof window === 'undefined') return
  const props = properties as Record<string, unknown> | undefined
  const ph = posthogKlient()
  if (ph) {
    skicka(ph, event, props)
    return
  }
  ko.push([event, props])
  if (ko.length > KO_TAK) ko.shift()
  if (!tomningSchemalagd) {
    tomningSchemalagd = true
    setTimeout(tomKo, 1000)
  }
}

/**
 * Kopplar ett registrerat konto till den anonyma sessionen. Anropas av spår B
 * direkt efter lyckad registrering eller inloggning.
 */
export function identifyUser(userId: string, properties?: Record<string, unknown>): void {
  const ph = posthogKlient()
  if (!ph) return
  try {
    ph.identify(userId, properties)
  } catch {
    // Se ovan.
  }
}
