'use client'

/**
 * Startskärmen för ett personlighetstest i sessionsramens mall
 * (plan-testflode-2026-11-20 avsnitt 4.1, etapp 5): eyebrow, rubrik, scenen,
 * tre regler och det lyfta kortet med en kopparknapp, i rummet som
 * nivåtestens startsida. Läget (försöken, en påbörjad session, snabbtestet
 * och om nivån är låst) läses på servern, så att skärmen målas rätt ur
 * första HTML.
 *
 * Personlighetstestet har lägena i docs/plan-personlighet-resultat-2026-12.md
 * 4.3 punkt 2 (skissen B3, H4, H6):
 *  - fran_snabbtest: snabbtestet hämtat för högst 90 dagar sedan. Färgen och
 *    djuret "troligen" över kortet, 20 av 50, "Fortsätt på påstående 21",
 *    och bandet efter 20 och 50 under kortet. Direkt efter kontot (?fran=)
 *    säger rubriken "Här är din färg och ditt djur" (B3).
 *  - snabbtest_gammal: den grå rutan, testet börjar på påstående 1.
 *  - ny, pagaende, klar: som förut.
 * Det fördjupade testet ändras i P4 (H4b).
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Topprad from '@/components/rum/Topprad'
import PaywallCard from '@/components/paywall/PaywallCard'
import Startskarm, { type StartRegel } from '@/components/session/Startskarm'
import { SESSION } from '@/components/session/copy'
import Fargkort from '@/components/personlighet/Fargkort'
import Spannbild from '@/components/personlighet/Spannbild'
import { PREMIUM_HREF } from '@/lib/premium/premiumEntry'
import { useDashboardData } from '@/contexts/DashboardDataContext'
import { scopeHasFeature } from '@/lib/access/features'
import { capture } from '@/lib/analytics/events'
import type { PersonlighetStartlage } from '@/lib/personalityTest/sparade.server'
import PersonalityProfileCard from './PersonalityProfileCard'
import { PERSONLIGHET_START as C } from './personlighet-start-copy'
import { testPaths, type TestConfig } from '@/app/dashboard/tester/testConfig'

function svensktDatum(iso: string): string {
  return new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', timeZone: 'Europe/Stockholm' }).format(new Date(iso))
}

/** Stapeln 20 av 50 (skissen .framsteg.ljus). */
function Framsteg() {
  return (
    <div className="pers-framsteg" data-framsteg="">
      <div className="pers-framsteg-bar" role="img" aria-label={C.framsteg.aria}>
        <i style={{ width: '40%' }} />
      </div>
      <div className="pers-framsteg-etik">
        <span>{C.framsteg.vanster}</span>
        <span>{C.framsteg.hoger}</span>
      </div>
    </div>
  )
}

export default function PersonalityHubPage({
  config,
  startlage,
  fran = null,
}: {
  config: TestConfig
  startlage: PersonlighetStartlage | null
  /** Token ur ?fran= när kontot nyss skapats från snabbtestet (B3). */
  fran?: string | null
}) {
  const router = useRouter()
  const { summary } = useDashboardData()
  const [startar, setStartar] = useState(false)
  const [fel, setFel] = useState<string | null>(null)

  // Betalväggen: serverns läge först; utan det paketet ur hemskärmens data.
  const scope = summary?.paket?.scope ?? null
  const track = summary?.paket?.track ?? null
  const kravs = config.requiresFeature ?? null
  const last = startlage ? startlage.last : kravs !== null && !scopeHasFeature(scope, kravs)
  const forsok = startlage?.forsok ?? []
  const senaste = forsok[0] ?? null
  const pagaende = last ? null : startlage?.pagaende ?? null

  const grund = config.slug === 'personlighet-grund'
  const lage = startlage?.lage ?? (last ? 'last' : 'ny')
  const snabbtest = startlage?.snabbtest ?? null
  const franSnabbtest = grund && lage === 'fran_snabbtest' && snabbtest ? snabbtest : null
  const gammalt = grund && lage === 'snabbtest_gammal' && snabbtest ? snabbtest : null
  const b3 = Boolean(franSnabbtest?.farg && fran && fran === franSnabbtest.token)

  const visad = useRef(false)
  useEffect(() => {
    if (visad.current) return
    visad.current = true
    capture('personality_start_viewed', { lage, test: grund ? 'personlighet-grund' : 'personlighet-avancerad' })
    // En gång per montering.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const starta = useCallback(async () => {
    if (pagaende) {
      setStartar(true)
      router.push(testPaths.run(config.slug, pagaende.id))
      return
    }
    setStartar(true)
    setFel(null)
    try {
      const body = franSnabbtest ? { ...(config.startBody ?? {}), franSnabbtest: franSnabbtest.token } : config.startBody ?? {}
      const res = await fetch(`${config.api}/session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      // Premiumkravet avgörs på servern, precis som kvoterna.
      if (res.status === 402 || res.status === 403) {
        router.push(PREMIUM_HREF)
        return
      }
      const data = await res.json().catch(() => null)
      if (data?.session?.id) {
        router.push(testPaths.run(config.slug, data.session.id))
        return
      }
      setFel(SESSION.fel.start)
      setStartar(false)
    } catch {
      setFel(SESSION.fel.natet)
      setStartar(false)
    }
  }, [config, franSnabbtest, pagaende, router])

  const sparrad = last ? 'premium' : 'none'
  const knappText = franSnabbtest
    ? C.fortsatt
    : pagaende
      ? SESSION.start.fortsatt.personlighet
      : senaste
        ? SESSION.start.gorOm
        : SESSION.start.starta.personlighet
  const kvarRad = franSnabbtest
    ? null
    : pagaende
      ? pagaende.kvar === 1
        ? 'Du har ett påstående kvar.'
        : `Du har ${pagaende.kvar} påståenden kvar.`
      : null

  const regler: [StartRegel, StartRegel, StartRegel] = grund
    ? [franSnabbtest ? C.regler.franSnabbtest : C.regler.ny(config.totalQuestions, config.minutes), C.regler.inget, C.regler.serDu]
    : [
        { titel: `${config.totalQuestions} påståenden, cirka ${config.minutes} minuter.`, text: 'Ett tryck per påstående. Du kan gå tillbaka och ändra.' },
        { titel: 'Inget rätt eller fel.', text: 'Gå på första känslan. Ingen klocka, men tänk inte för länge.' },
        { titel: 'Din profil sparas.', text: 'Du ser den direkt efteråt, med hur en rekryterare brukar läsa den.' },
      ]

  const felRad = fel ? (
    <span role="alert" className="text-ink-1">
      {fel}
    </span>
  ) : null

  const kortRad = franSnabbtest ? (
    <div className="pers grid gap-2.5">
      {b3 ? (
        <div>
          <p className="pers-kort-ey">{C.b3.kortEy}</p>
          <p className="mt-1 font-display text-[20px] font-extrabold leading-6 tracking-[-.015em] text-ink-1">{C.b3.kortRubrik}</p>
        </div>
      ) : null}
      <Framsteg />
      <p className="text-sm leading-5 text-ink-1">{C.kvar}</p>
      {b3 ? <p className="text-[12.5px] leading-[18px] text-ink-3">{C.b3.darfor}</p> : null}
      {felRad}
    </div>
  ) : (
    felRad ?? kvarRad
  )

  return (
    <Startskarm
      inline
      topprad={<Topprad />}
      bas={{ test_kind: 'personlighet', lage: 'personlighet', niva: config.level, format: null }}
      eyebrow={b3 ? C.b3.eyebrow : grund ? C.eyebrow : 'Personlighet'}
      rubrik={b3 ? C.b3.rubrik : config.title}
      formatrad={b3 ? C.b3.under : null}
      scen="personlighet"
      rita={!pagaende && !last}
      regler={regler}
      sparrad={sparrad}
      fortsattTillganglig={Boolean(pagaende) || Boolean(franSnabbtest)}
      sparr={
        last ? (
          <PaywallCard variant="testniva" testTyp="personlighet" feature={kravs ?? undefined} scope={scope} track={track} plats="testniva" matning={{ test_kind: 'personlighet', lage: 'personlighet' }} />
        ) : null
      }
      fore={
        franSnabbtest?.farg ? (
          <div className="pers">
            <Fargkort farg={franSnabbtest.farg} ey={C.fargEy} andas />
          </div>
        ) : null
      }
      knapp={last ? null : { text: knappText, onClick: () => void starta(), laddar: startar }}
      kortRad={kortRad}
      fotnot={last ? null : C.fotnot}
      efter={
        <div className="w-full max-w-3xl space-y-4 pb-8">
          {last ? (
            <p className="text-sm text-ink-2">
              Du kan börja med{' '}
              <Link href={testPaths.hub('personlighet-grund')} className="font-medium text-ink-1 underline underline-offset-4">
                grundtestet
              </Link>{' '}
              gratis.
            </p>
          ) : null}
          {gammalt ? (
            <section className="pers-gra-ruta" data-snabbtest-gammal="">
              <p className="pers-gra-ey">{C.gammal.ey}</p>
              <p className="mt-1 text-sm leading-[21px] text-ink-2">{C.gammal.text(svensktDatum(gammalt.created_at))}</p>
            </section>
          ) : null}
          {franSnabbtest ? (
            <section className="pers rounded-xl border border-kant bg-papper p-4 sm:p-5" data-spann-kort="">
              <p className="pers-kort-ey">{C.spann.ey}</p>
              <div className="mt-3">
                <Spannbild z={franSnabbtest.z ?? 0} nu={C.spann.nu} efter={C.spann.efter} />
              </div>
            </section>
          ) : null}
          {!last && !franSnabbtest && senaste?.scores ? (
            <PersonalityProfileCard
              scores={senaste.scores}
              lastCompletedAt={senaste.completed_at}
              attempts={forsok.length}
              resultsHref={testPaths.results(config.slug, senaste.id)}
            />
          ) : null}
          {franSnabbtest ? null : (
            <section className="rounded-xl border border-kant bg-papper p-4 sm:p-5">
              <h2 className="text-kort text-ink-1">Så läser du din profil</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{config.levelBlurb}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                Det finns inga rätt svar och ingen poäng. Du får en profil på fem dimensioner och en beskrivning av hur en rekryterare brukar
                läsa den.
              </p>
            </section>
          )}
        </div>
      }
    />
  )
}
