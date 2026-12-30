'use client'

/**
 * TestHubPage: startsidan för ett enskilt test (tester-lyftet, Provbladet).
 *
 *   väggen      testets rubrik, formatraden per testtyp (vilka prov det
 *               liknar) och, på dator, provbladets bild (illu-vagg)
 *   lyftkortet  nivån, testets fråga, faktaraden (frågor, minuter; provet
 *               även nivåer) som tal över etiketter, och vyns enda
 *               kopparknapp: starta eller gör om
 *   golvet      Ditt bästa (ett tal och en ruta per fråga) och Dina försök
 *               (antalet och en prickserie, listan i detaljvyn), sist
 *               hjälpraden med vad nivån betyder (hjälprutorna C5 och B)
 *
 * Ägarens regel: ett tal bär ytan, aldrig tal i löptext med mittpunkter.
 *
 * Försöken läses på servern (getForsok.ts). Saknas de (null) hämtar sidan
 * själv via testets session-API och reserverar kortens plats under tiden.
 *
 * Kvoten räknas serverside i quotaService (en slutförd session per test och
 * dygn på grundnivån utan tests_above_base). Är dagens session redan gjord
 * enligt försöken som servern läste visas betalväggen "test-tak" direkt vid
 * sidladdning i stället för knappen (testansvarig 2026-10-11, punkt 4).
 * Svarar API:t ändå 429 visas samma vägg efter klicket, som förut.
 */

import { KNAPP_PRIMAR } from '@/components/shell/knappar'
import RumHuvud from '@/components/rum/RumHuvud'
import Golv from '@/components/rum/Golv'
import { useCallback, useEffect, useState, type ComponentType } from 'react'
import { useRouter } from 'next/navigation'
import PaywallCard from '@/components/paywall/PaywallCard'
import { PREMIUM_HREF } from '@/lib/premium/premiumEntry'
import { useProfile } from '@/hooks/use-profile'
import { useDashboardData } from '@/contexts/DashboardDataContext'
import { scopeHasFeature } from '@/lib/access/features'
import { KIND_LABEL, arSteg2Kind, testPaths, totalForSession, type TestConfig, type TestKind } from '@/app/dashboard/tester/testConfig'
import type { Startlage } from '@/app/dashboard/tester/[slug]/getStartlage'
import VikExempel from '@/lib/spatialV1/VikExempel'
import TarningExempel from '@/lib/spatialV1/TarningVy'
import Startskarm from '@/components/session/Startskarm'
import { SESSION } from '@/components/session/copy'
import Topprad from '@/components/rum/Topprad'
import { sessionRubrik } from '@/lib/traning/rubrik'
import { IlluDeduktiv, IlluMatris, IlluNumeriskt, IlluOrdforrad, IlluProvlage, IlluSpatial, IlluTalserie, IlluVerbalt, type IlluProvbladProps } from '@/components/traning/illu'
import { HjalpKnapp, HjalpProvider, HjalpRad } from '@/components/hjalp'
import type { HjalpId } from '@/lib/traning/hjalp-copy'
import { FORMATRAD, NIVA_NAMN, NIVA_TAL, PROVETS_FRAGA, TESTETS_FRAGA, TESTSIDA, sakord } from '@/lib/tester/copy'
import { dagSthlm } from '@/lib/traning/datum'
import BastaKort from '@/components/tests/testsida/BastaKort'
import ForsokKort, { type ForsokRad } from '@/components/tests/testsida/ForsokKort'
import { testTypForKind } from '@/components/illustrations/TestGlyfer'
import { GRUND_GRATISRAD } from '@/lib/tester/v4/copy'

interface QuotaLock {
  feature: string
  nextResetAt: string
}

/** Kvoterna nollställs vid midnatt svensk tid. Fallback när API:t tiger. */
function nextMidnightISO(): string {
  const d = new Date()
  d.setHours(24, 0, 0, 0)
  return d.toISOString()
}

const BILD: Record<Exclude<TestKind, 'personlighet'>, ComponentType<IlluProvbladProps>> = {
  matris: IlluMatris,
  figurserie: IlluMatris,
  deduktiv: IlluDeduktiv,
  talserie: IlluTalserie,
  spatial: IlluSpatial,
  ordforrad: IlluOrdforrad,
  verbal: IlluVerbalt,
  numerisk: IlluNumeriskt,
}

/** Hjälprutorna om nivån och testtypen. Rutor som väntar på verifiering hoppas över. */
const HJALP: Record<Exclude<TestKind, 'personlighet'>, HjalpId[]> = {
  matris: ['C5', 'B1', 'B2'],
  figurserie: ['C5', 'B10'],
  deduktiv: ['C5', 'B11'],
  talserie: ['C5', 'B12'],
  spatial: ['C5', 'B13'],
  ordforrad: ['C5', 'B14'],
  verbal: ['C5', 'B3', 'B4'],
  numerisk: ['C5', 'B5', 'B6'],
}

/** Testtypens i-knapp på lyftkortet: vad testet mäter. */
const MATER: Record<Exclude<TestKind, 'personlighet'>, HjalpId> = {
  matris: 'B1',
  figurserie: 'B10',
  deduktiv: 'B11',
  talserie: 'B12',
  spatial: 'B13',
  ordforrad: 'B14',
  verbal: 'B3',
  numerisk: 'B5',
}

/** Typens namn i ramen (ordlistan, plan-testflode-2026-11-20 avsnitt 6). */
const RAM_NAMN: Partial<Record<TestKind, string>> = {
  verbal: 'Ord och text',
  numerisk: 'Siffror och tabeller',
  // Etapp 3.
  matris: 'Figurer och mönster',
  deduktiv: 'Deduktiv slutledning',
}

const HJALP_RUBRIK = {
  grund: 'Vad betyder grundnivån?',
  avancerad: 'Vad betyder avancerad nivå?',
  expert: 'Vad betyder expertnivån?',
  prov: TESTSIDA.hjalpRubrikProv,
} as const

function Fakta({ tal, etikett }: { tal: string | number; etikett: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-px whitespace-nowrap text-[11px] leading-[14px] text-ink-3">{etikett}</dt>
      <dd className="whitespace-nowrap font-display text-lg font-bold leading-[22px] tracking-[-0.02em] tabular-nums text-ink-1">{tal}</dd>
    </div>
  )
}

export default function TestHubPage({
  config,
  forsok,
  grundKvot,
  startlage = null,
}: {
  config: TestConfig
  forsok?: ForsokRad[] | null
  /** Tester v4: grundnivåkvoten över alla testtyper, läst på servern. Utelämnad: sidans egen kontroll. */
  grundKvot?: { kvar: number; nextResetAt: string } | null
  /** Sessionsramen (figurserier, etapp 1): påbörjad session och nivåns spärr, lästa på servern. */
  startlage?: Startlage | null
}) {
  const router = useRouter()
  const { loading: profileLoading } = useProfile()
  const { summary } = useDashboardData()
  const franServern = Array.isArray(forsok)
  const [sessions, setSessions] = useState<ForsokRad[]>(() => (franServern ? (forsok as ForsokRad[]) : []))
  /** Bara när servern inte kunde läsa försöken: korten reserverar sin plats. */
  const [sessionsLoading, setSessionsLoading] = useState(!franServern)
  const [isStarting, setIsStarting] = useState(false)
  const [quotaLock, setQuotaLock] = useState<QuotaLock | null>(null)
  const [startError, setStartError] = useState<string | null>(null)

  // Paketet och spåret kommer ur hemskärmens data. PaywallCard ritar samma
  // betalvägg med eller utan paket (spec-rummen 17.5).
  const scope = summary?.paket?.scope ?? null
  const track = summary?.paket?.track ?? null
  const requiredFeature = config.requiresFeature ?? null
  const hasFeature = scopeHasFeature(scope, requiredFeature ?? 'tests_above_base')
  const isLocked = requiredFeature !== null && !hasFeature && !profileLoading

  useEffect(() => {
    if (franServern) return
    if (isLocked) {
      setSessionsLoading(false)
      return
    }
    let cancelled = false
    const url = config.sessionQuery ? `${config.api}/session?${config.sessionQuery}` : `${config.api}/session`
    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || !Array.isArray(data.sessions)) return
        const completed = (data.sessions as ForsokRad[])
          .filter((s) => s.completed_at)
          .sort((a, b) => new Date(b.completed_at!).getTime() - new Date(a.completed_at!).getTime())
        setSessions(completed)
      })
      .catch(() => {
        /* Tidigare resultat är ett tillägg. Fel här får inte blockera start. */
      })
      .finally(() => {
        if (!cancelled) setSessionsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [config.api, config.sessionQuery, isLocked, franServern])

  const handleStart = useCallback(async () => {
    setIsStarting(true)
    setStartError(null)
    try {
      const res = await fetch(`${config.api}/session`, {
        method: 'POST',
        ...(config.startBody
          ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(config.startBody) }
          : {}),
      })

      // Dagskvoten är slut. Betalväggen visas här, inte vid klicket på hubben.
      if (res.status === 429) {
        const data = await res.json().catch(() => null)
        setQuotaLock({
          feature: data?.feature ?? config.quotaFeature,
          nextResetAt: data?.nextResetAt ?? data?.nextAvailableAt ?? nextMidnightISO(),
        })
        setIsStarting(false)
        return
      }

      if (res.status === 402 || res.status === 403) {
        router.push(PREMIUM_HREF)
        return
      }

      const data = await res.json().catch(() => null)
      if (data?.session?.id) {
        router.push(testPaths.run(config.slug, data.session.id))
        return
      }

      setStartError(TESTSIDA.fel.start)
      setIsStarting(false)
    } catch {
      setStartError(TESTSIDA.fel.natet)
      setIsStarting(false)
    }
  }, [config, router])

  const kind = config.kind as Exclude<TestKind, 'personlighet'>
  const arProv = config.level === 'prov'
  const Bild = arProv ? IlluProvlage : BILD[kind]
  const sak = sakord(config.kind, config.slug)
  const minuter = config.examMinutes ?? config.minutes

  // Dagens grundsession redan gjord på gratisnivån: kvoten är använd.
  // Bara när paketet är känt (summary laddad), så att en betalande aldrig
  // ser väggen medan hennes data laddar.
  const idag = dagSthlm()
  const kvotAnvand =
    (!!summary &&
      requiredFeature === null &&
      !scopeHasFeature(scope, 'tests_above_base') &&
      sessions.some((s) => !!s.completed_at && dagSthlm(s.completed_at) === idag)) ||
    grundKvot?.kvar === 0
  const tak: QuotaLock | null =
    quotaLock ??
    (kvotAnvand ? { feature: config.quotaFeature, nextResetAt: grundKvot?.kvar === 0 ? grundKvot.nextResetAt : nextMidnightISO() } : null)

  // Bäst räknat i andel, mot varje sessions eget antal (de kortade testen 2026-10-11).
  const andel = (s: ForsokRad) => (s.score ?? 0) / (totalForSession(config.slug, s.meta) || config.totalQuestions)
  const bast = sessions.reduce<ForsokRad | null>((b, s) => (!b || andel(s) > andel(b) ? s : b), null)
  const bastPoang = bast?.score ?? 0
  const harForsok = sessions.length > 0
  // Omgång 3: kvotspärrens siffror ur dagens avslutade försök i typen (resultatet
  // och genomgången). Inget försök i dag i typen: raderna faller bort.
  const dagens = sessions.find((s) => !!s.completed_at && dagSthlm(s.completed_at) === idag && typeof s.score === 'number') ?? null
  const dagensSparr = dagens
    ? { resultat: { ratt: dagens.score ?? 0, antal: totalForSession(config.slug, dagens.meta) || config.totalQuestions }, gaIgenomHref: testPaths.results(config.slug, dagens.id) }
    : null

  const startText = isStarting
    ? TESTSIDA.startar
    : harForsok
      ? arProv
        ? TESTSIDA.gorOmProv
        : TESTSIDA.gorOm
      : arProv
        ? TESTSIDA.startProv
        : TESTSIDA.start

  // Sessionsramens startark (plan-testflode-2026-11-20 avsnitt 4.1, etapp 1):
  // figurserierna får startskärmen ovanför Ditt bästa och Dina försök.
  // Etapp 2: ord och text, siffror och tabeller får samma startark.
  // Etapp 3: Figurer och mönster och Deduktiv slutledning likaså.
  // Etapp 4: talserier, spatial förmåga och ordförråd.
  if (config.kind === 'figurserie' || arSteg2Kind(config.kind) || ((config.kind === 'verbal' || config.kind === 'numerisk' || config.kind === 'matris' || config.kind === 'deduktiv') && !arProv)) {
    const last = startlage ? startlage.last : isLocked
    const pagaende = startlage?.pagaende ?? null
    const sparrad: 'none' | 'quota' | 'premium' = last ? 'premium' : tak && !pagaende ? 'quota' : 'none'
    const gratisGrund = !last && grundKvot && grundKvot.kvar > 0
    const golv = (
      <div className="w-full max-w-3xl space-y-4">
        {sessionsLoading ? (
          <div className="grid gap-4 sm:grid-cols-2" aria-hidden="true">
            <div className="h-[172px] rounded-2xl border border-kant bg-papper" />
            <div className="h-[172px] rounded-2xl border border-kant bg-papper" />
          </div>
        ) : harForsok && bast && !last ? (
          <div className="grid items-start gap-4 sm:grid-cols-2" data-testsida-resultat>
            <BastaKort ratt={bastPoang} totalt={totalForSession(config.slug, bast.meta)} href={testPaths.results(config.slug, bast.id)} />
            <ForsokKort slug={config.slug} forsok={sessions} totalt={config.totalQuestions} />
          </div>
        ) : null}
        <HjalpRad ids={HJALP[kind]} rubrik={HJALP_RUBRIK[config.level]} />
        {/* Sist, så att raden aldrig flyttar något när försöken har laddats. */}
        {config.kind === 'spatial' && !last ? <VikExempel former={['D', 'B']} fallbar={!sessionsLoading && !harForsok ? 'oppen' : 'stangd'} /> : null}
        {config.kind === 'spatial' && !last ? <TarningExempel fallbar="stangd" /> : null}
      </div>
    )
    return (
      <HjalpProvider dold={null} forsta={!harForsok && !sessionsLoading}>
        <Startskarm
          inline
          topprad={<Topprad />}
          bas={{ test_kind: config.kind, lage: 'nivatest', niva: config.level, format: null }}
          eyebrow={RAM_NAMN[config.kind] ?? KIND_LABEL[config.kind]}
          rubrik={
            RAM_NAMN[config.kind]
              ? sessionRubrik(config.kind as 'verbal' | 'numerisk' | 'matris' | 'deduktiv', config.level as 'grund' | 'avancerad' | 'expert')
              : config.title
          }
          scen={config.kind}
          rita={!pagaende && !last && sparrad === 'none'}
          regler={[
            {
              titel: `${config.totalQuestions} uppgifter. Provets tid är ${minuter} minuter, klockan stoppar dig inte.`,
              text: 'Tiden över syns i resultatet.',
            },
            {
              titel: 'Rätt svar efteråt, med genomgång.',
              text:
                config.kind === 'deduktiv'
                  ? 'Utgå bara från det som står. Du kan gå tillbaka och ändra svar tills du lämnar in.'
                  : 'Du kan gå tillbaka och ändra svar tills du lämnar in.',
            },
            { titel: 'Resultatet syns i Din utveckling.', text: gratisGrund ? GRUND_GRATISRAD : null },
          ]}
          sparrad={sparrad}
          fortsattTillganglig={Boolean(pagaende)}
          sparr={
            pagaende ? null : last ? (
              <PaywallCard
                variant="testniva"
                testTyp={testTypForKind(config.kind)}
                feature={requiredFeature ?? undefined}
                scope={scope}
                track={track}
                plats="testniva"
                matning={{ test_kind: config.kind, lage: 'nivatest' }}
              />
            ) : tak ? (
              <PaywallCard
                variant="test-tak"
                testTyp={testTypForKind(config.kind)}
                scope={scope}
                track={track}
                quota={{ feature: tak.feature, nextResetAt: tak.nextResetAt }}
                matning={{ test_kind: config.kind, lage: 'nivatest' }}
                sparrData={dagensSparr}
              />
            ) : null
          }
          knapp={{
            text: pagaende ? SESSION.start.fortsatt.nivatest : harForsok ? SESSION.start.gorOm : SESSION.start.starta.nivatest,
            onClick: pagaende ? () => router.push(testPaths.run(config.slug, pagaende.id)) : () => void handleStart(),
            laddar: isStarting,
          }}
          kortRad={
            startError ? (
              <span role="alert" className="text-ink-1">
                {startError}
              </span>
            ) : pagaende ? (
              SESSION.start.kvar(pagaende.kvar)
            ) : null
          }
          fotnot="Avbryter du sparas svaren, och du fortsätter där du var."
          efter={golv}
        />
      </HjalpProvider>
    )
  }

  return (
    <HjalpProvider dold={null} forsta={!harForsok && !sessionsLoading}>
      <RumHuvud
        title={config.title}
        description={FORMATRAD[kind]}
        tat={false}
        instrument={
          // Bara på dator: på mobil trycker bilden ner lyftkortet under vecket.
          <div className="illu-vagg hidden lg:block">
            <Bild className="h-24 w-auto max-w-[160px] lg:ml-auto lg:h-auto lg:w-60 lg:max-w-none" />
          </div>
        }
      />
      <Golv lyft>
        <section
          aria-label={config.title}
          className="relative z-[2] -mt-[30px] w-full max-w-3xl rounded-2xl border border-[color:var(--lyft-kant)] bg-papper p-4 shadow-lyft sm:p-5"
        >
          <p className="flex items-center gap-1 text-ey text-koppar-ink">
            {NIVA_NAMN[config.level]}
            <HjalpKnapp id={arProv ? 'B8' : MATER[kind]} />
          </p>
          <h2 className="mt-1 text-kort-t text-ink-1">{arProv ? PROVETS_FRAGA : TESTETS_FRAGA[kind]}</h2>
          {/* Kvoten slut: på mobil står beskrivningen bara på datorn, så att
              betalväggens knapp syns utan att rulla (QA efter lyftet, 360 px). */}
          <p className={`mt-1.5 text-sm leading-[21px] text-ink-2 ${tak && !isLocked ? 'hidden sm:block' : ''}`}>{config.levelBlurb}</p>
          <dl className="mt-3.5 flex flex-wrap gap-x-6 gap-y-2" data-fakta>
            <Fakta tal={config.totalQuestions} etikett={sak.flera} />
            <Fakta tal={minuter} etikett={TESTSIDA.fakta.minuter} />
            {/* Nivån står redan i eyebrow och rubrik; provet behåller "3 nivåer". */}
            {arProv ? <Fakta tal={NIVA_TAL[config.level]} etikett={TESTSIDA.fakta.nivaer} /> : null}
          </dl>
          {/* Låst eller kvoten slut: betalväggen nedan bär sin egen knapp. */}
          {isLocked || tak ? null : (
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <button type="button" onClick={handleStart} disabled={isStarting} className={`${KNAPP_PRIMAR} sm:w-auto`}>
                {startText}
              </button>
            </div>
          )}
          {!isLocked && !tak && grundKvot && grundKvot.kvar > 0 ? (
            <p className="mt-2.5 text-sm text-ink-2" data-gratisrad>
              {GRUND_GRATISRAD}
            </p>
          ) : null}
          {startError ? (
            <p className="mt-3 text-sm text-ink-1" role="alert">
              {startError}
            </p>
          ) : null}
        </section>

        <div className="w-full max-w-3xl space-y-4">
          {tak && !isLocked ? (
            <PaywallCard
              // Provlägets äldre sida står på golvet: kortet, inte väggen.
              utseende="kort"
              variant="test-tak"
              testTyp={testTypForKind(config.kind)}
              scope={scope}
              track={track}
              quota={{ feature: tak.feature, nextResetAt: tak.nextResetAt }}
            />
          ) : null}

          {isLocked ? (
            <PaywallCard
              variant="testniva"
              testTyp={testTypForKind(config.kind)}
              feature={requiredFeature ?? undefined}
              scope={scope}
              track={track}
              plats={arProv ? 'provlage' : 'testniva'}
            />
          ) : sessionsLoading ? (
            // Platshållare i kortens mått medan försöken hämtas (reservvägen).
            <div className="grid gap-4 sm:grid-cols-2" aria-hidden="true">
              <div className="h-[172px] rounded-2xl border border-kant bg-papper" />
              <div className="h-[172px] rounded-2xl border border-kant bg-papper" />
            </div>
          ) : harForsok && bast ? (
            <div className="grid items-start gap-4 sm:grid-cols-2" data-testsida-resultat>
              <BastaKort ratt={bastPoang} totalt={totalForSession(config.slug, bast.meta)} href={testPaths.results(config.slug, bast.id)} />
              <ForsokKort slug={config.slug} forsok={sessions} totalt={config.totalQuestions} />
            </div>
          ) : null}

          <HjalpRad ids={arProv ? ['B8', 'B9'] : HJALP[kind]} rubrik={HJALP_RUBRIK[config.level]} />
        </div>
      </Golv>
    </HjalpProvider>
  )
}
