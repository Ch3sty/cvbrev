'use client'

/**
 * Tacksidan (docs/design/spec-tacksida-efter-kalla-2026-11-23.md, avsnitt 6,
 * och skissen docs/design/skiss-tacksida-efter-kalla-2026-11-23.html).
 *
 * Tacksidan är rummet köparen kom för, med dörren öppen: väggen i rummets
 * färg (data-rum), rubriken och raden, bilden (trappan med bockar, CV:t med
 * ringen eller rummets scen), kortet "Det här är öppet nu", de andra rummen
 * som lugna dörrar och kvittoraden. Allt kommer färdigt från servern
 * (page.tsx, lib/onboarding/tack.ts); här väljs ingenting.
 *
 * Skärmen är ett läge, inte en sida: den tar hela skärmen med en egen
 * topprad (krysset till lägets rum och paketets namn). Telefon: knapparna i
 * den fasta foten. Dator (från 1024 px): knapparna på väggen och ingen fot.
 * Den uppsättning som inte syns är display: none, så tangentbord och
 * skärmläsare möter bara en, och ett tryck mäts en gång.
 *
 * Väntan på köpet: servern säger om kontots behörighet syns. Gör den inte
 * det står knapparna i "Ett ögonblick…" och sidan hämtas om varannan sekund,
 * högst fem gånger; efter tio sekunder släpps knapparna ändå. När köpet syns
 * läses summeringen om (useDashboardData().refresh, K2) innan knapparna
 * släpps. Krysset och dörrarna spärras aldrig.
 */

import './tack.css'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { X } from '@/components/illustrations/RumIkoner'
import { IlluValkommenCv } from '@/components/illustrations/OnboardingScener'
import { IlluScenBrev, IlluScenIntervju, IlluScenMatch } from '@/components/illustrations/PriserScener'
import { DORR_IKON } from '@/components/rum/Dorrnav'
import { DORRAR, type Rum } from '@/lib/rum/rum'
import type { Scope } from '@/lib/access/features'
import type { TackKnapp, TackKnappar, TackLage, TackSkal, TackText } from '@/lib/onboarding/tack'
import { useDashboardData } from '@/contexts/DashboardDataContext'
import { capture } from '@/lib/analytics/events'
import { TackCvPanel, TackTrappa } from './TackBilder'

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/** Väntan på köpet (UX-beskedet fråga 6, samma mönster som useKopretur). */
export const TACK_INTERVALL_MS = 2000
export const TACK_MAX_FORSOK = 5
export const TACK_SLAPP_MS = 10_000
/** Längsta väntan på summeringen innan knapparna släpps ändå. */
const SUMMERING_MAX_MS = 3000
export const TACK_VANTAR = 'Ett ögonblick…'

export interface ValkommenClientProps {
  paket: Scope
  harCv: boolean
  lage: TackLage
  skal: TackSkal
  kalla: string | null
  rum: Exclude<Rum, 'neutral'>
  topp: string
  text: TackText
  knappar: TackKnappar
  /** Servern ser kontots behörighet (webhooken har skrivit scopet). */
  behorighetSyns: boolean
}

function Pil() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function Bock({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 12.5l5 5L20 6.5" />
    </svg>
  )
}

function Bild({ text }: { text: TackText }) {
  switch (text.bild) {
    case 'trappa':
      return text.trappa ? (
        <div className="tack-scen tack-scen-trappa">
          <TackTrappa trappa={text.trappa} />
        </div>
      ) : null
    case 'cv-panel':
      return text.cvPanel ? (
        <div className="tack-scen tack-scen-cv">
          <TackCvPanel panel={text.cvPanel} />
        </div>
      ) : null
    case 'scen-cv':
      return (
        <div className="tack-scen tack-scen-bred">
          <IlluValkommenCv className="tack-illu" title="Två CV och en uppladdningspil" />
        </div>
      )
    case 'scen-brev':
      return (
        <div className="tack-scen tack-scen-smal">
          <IlluScenBrev className="tack-illu" title="Annonsen blir ditt personliga brev" />
        </div>
      )
    case 'scen-match':
      return (
        <div className="tack-scen tack-scen-smal">
          <IlluScenMatch className="tack-illu" utanTal title="Tre jobbträffar, den översta med en bock" />
        </div>
      )
    case 'scen-intervju':
      return (
        <div className="tack-scen tack-scen-smal">
          <IlluScenIntervju className="tack-illu" title="Två stolar och ett papper" />
        </div>
      )
  }
}

export default function ValkommenClient({
  paket,
  harCv,
  lage,
  skal,
  kalla,
  rum,
  topp,
  text,
  knappar,
  behorighetSyns,
}: ValkommenClientProps) {
  const router = useRouter()
  const { refresh } = useDashboardData()

  // Samma grepp som FlowShell: skalet äger hela skärmen, header och
  // bottennav döljs via attributet, och variabeln nollas så inget räknar
  // mot ett nav som inte syns. Före paint, så inget hoppar.
  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement
    const previous = root.style.getPropertyValue('--bottom-nav-h')
    root.style.setProperty('--bottom-nav-h', '0px')
    root.setAttribute('data-flow-active', 'true')
    return () => {
      if (previous) root.style.setProperty('--bottom-nav-h', previous)
      else root.style.removeProperty('--bottom-nav-h')
      root.removeAttribute('data-flow-active')
    }
  }, [])

  // welcome_viewed en gång per montering: läget, skälet, platsen och om
  // huvudknappen leder tillbaka (spec avsnitt 8).
  const matt = useRef(false)
  useEffect(() => {
    if (matt.current) return
    matt.current = true
    capture('welcome_viewed', { paket, has_cv: harCv, lage, skal, kalla, tillbaka: knappar.tillbaka })
  }, [paket, harCv, lage, skal, kalla, knappar.tillbaka])

  /* ------------------------------------------------- väntan på köpet */

  // Knapparna är släppta från början när servern redan ser köpet. Då är
  // layoutens summering hämtad i samma serveranrop och redan färsk; den
  // läses ändå om i bakgrunden, utan att knapparna väntar.
  const [slappt, setSlappt] = useState(behorighetSyns)
  const forsok = useRef(0)
  const lasteOm = useRef(false)

  useEffect(() => {
    if (behorighetSyns && slappt && !lasteOm.current) {
      lasteOm.current = true
      void refresh().catch(() => {})
    }
  }, [behorighetSyns, slappt, refresh])

  // Köpet syns efter en omhämtning: summeringen läses om, sedan släpps
  // knapparna (K2). Högst tre sekunder på summeringen.
  useEffect(() => {
    if (slappt || !behorighetSyns) return
    let aktiv = true
    lasteOm.current = true
    const tak = new Promise<void>((r) => window.setTimeout(r, SUMMERING_MAX_MS))
    void Promise.race([refresh().catch(() => {}), tak]).then(() => {
      if (aktiv) setSlappt(true)
    })
    return () => {
      aktiv = false
    }
  }, [behorighetSyns, slappt, refresh])

  // Köpet syns inte: hämta sidan om varannan sekund, högst fem gånger, och
  // släpp knapparna efter tio sekunder ändå.
  useEffect(() => {
    if (slappt || behorighetSyns) return
    const intervall = window.setInterval(() => {
      if (forsok.current >= TACK_MAX_FORSOK) {
        window.clearInterval(intervall)
        return
      }
      forsok.current += 1
      router.refresh()
    }, TACK_INTERVALL_MS)
    const slapp = window.setTimeout(() => setSlappt(true), TACK_SLAPP_MS)
    return () => {
      window.clearInterval(intervall)
      window.clearTimeout(slapp)
    }
  }, [slappt, behorighetSyns, router])

  /* ----------------------------------------------------------- trycken */

  const tryck = useCallback(
    (cta: 'primary' | 'secondary' | 'dorr' | 'kryss', mal: string, tillbaka: boolean) => {
      capture('welcome_cta_clicked', { lage, cta, mal, tillbaka })
    },
    [lage],
  )

  const knappKlick = (k: TackKnapp, cta: 'primary' | 'secondary') => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!slappt) {
      e.preventDefault()
      return
    }
    if (cta === 'primary') router.prefetch(k.href)
    tryck(cta, k.mal, cta === 'primary' ? knappar.tillbaka : false)
  }

  const knapparna = (klass: string) => (
    <>
      <Link
        href={knappar.primar.href}
        prefetch={false}
        className="tack-knapp"
        aria-disabled={slappt ? undefined : true}
        onClick={knappKlick(knappar.primar, 'primary')}
      >
        {slappt ? knappar.primar.text : TACK_VANTAR}
        {slappt ? <Pil /> : null}
      </Link>
      <Link
        href={knappar.sekundar.href}
        prefetch={false}
        className={`tack-sek ${klass}`}
        aria-disabled={slappt ? undefined : true}
        onClick={knappKlick(knappar.sekundar, 'secondary')}
      >
        {slappt ? knappar.sekundar.text : TACK_VANTAR}
      </Link>
    </>
  )

  const dorrar = DORRAR.filter((d) => text.dorrar.includes(d.rum))

  return (
    <div data-rum={rum} className="tack fixed inset-0 z-50 lg:left-[248px]" data-slappt={slappt ? 'ja' : 'nej'}>
      <header className="tack-topp">
        <Link
          href={knappar.kryss.href}
          prefetch={false}
          aria-label={knappar.kryss.namn}
          className="tack-x"
          onClick={() => tryck('kryss', knappar.kryss.href, false)}
        >
          <X className="h-6 w-6" strokeWidth={1.75} />
        </Link>
        <h1>{topp}</h1>
      </header>

      <main className="tack-main">
        <section className="tack-vagg">
          <div className="tack-vagg-in">
            <div className="tack-ord">
              <p className="tack-ey">
                <i aria-hidden="true">
                  <Bock size={12} />
                </i>
                {text.ey}
              </p>
              <h2 className="tack-h1">
                <span>{text.rubrik[0]}</span> <span>{text.rubrik[1]}</span>
              </h2>
              <p className="tack-rad">{text.rad}</p>
              <div className="tack-knappar tack-pa-vagg" aria-busy={slappt ? undefined : true}>
                {knapparna('tack-sek-vagg')}
              </div>
            </div>
            <Bild text={text} />
          </div>
        </section>

        <div className="tack-golv">
          <section className="tack-kort" aria-labelledby="tack-kort-ey">
            <p className="tack-kort-ey" id="tack-kort-ey">
              {text.kortEtikett}
            </p>
            <ul className="tack-lista">
              {text.lista.map(([fet, rest]) => (
                <li key={fet}>
                  <span className="tack-bock">
                    <Bock />
                  </span>
                  <span>
                    <b>{fet}</b>
                    {rest}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="tack-kort tack-kort-andra" aria-labelledby="tack-dorr-ey">
            <p className="tack-kort-ey" id="tack-dorr-ey">
              {text.dorrEtikett}
            </p>
            <ul className="tack-dorrar">
              {dorrar.map((d) => {
                const Ikon = DORR_IKON[d.rum]
                return (
                  <li key={d.rum} data-del={d.rum}>
                    <Link href={d.href} prefetch={false} onClick={() => tryck('dorr', d.rum, false)}>
                      <i aria-hidden="true">
                        <Ikon size={18} />
                      </i>
                      <span>{d.etikett}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <p className="tack-kvitto">
              {text.kvitto.fore}
              <Link href={text.kvitto.href} prefetch={false}>
                {text.kvitto.lank}
              </Link>
              {text.kvitto.efter}
            </p>
          </section>
        </div>
      </main>

      <footer className="tack-fot tack-knappar" aria-busy={slappt ? undefined : true}>
        {knapparna('')}
      </footer>
    </div>
  )
}
