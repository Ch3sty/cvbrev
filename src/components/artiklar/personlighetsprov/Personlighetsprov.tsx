'use client'

/**
 * Personlighetstest Snabbtest (docs/plan-personlighet-resultat-2026-12.md P2,
 * skissen skiss-personlighet-resultat-2026-12-15.html sektion B), i omgång
 * 3:s formspråk för publika prov.
 *
 * En scen på golvet som byter innehåll på plats: ingången (B0), svarar,
 * laddar, resultat, plus fel och kvot. Huvudet har typens namn, stapeln i
 * bitar (tio bitar om två påståenden) och kapseln "7 av 20". Påståendet står
 * på papper (.sess-personlighet-kort) och skalan är det inloggade testets
 * fem ringar (LikertScale) med provets egna ord för lägena.
 *
 * Ingången (B0) säger före påstående 1 att färgen och djuret syns med ett
 * gratiskonto. Resultatet (B1): rubriken med "troligen", det suddade
 * färgkortet, de fem personlighetsdragen med tre lägen, mätare med brett
 * band och en rekryterarrad per drag. Förhandsvisningen (B2): färgkortet
 * suddat, frågan som fyra ord och grå linjer, tre yrkesområden utan
 * bedömning, bandet efter 20 och 50, kontoknappen och exempelrapporten.
 *
 * Färgen och djuret lämnar aldrig servern före kontot: kortet är samma
 * suddade bild för alla. Frågan kommer som fyra ord och antalet ord,
 * yrkesområdena utan utfall.
 *
 * `sida` (verktygssidan /verktyg/personlighetstest): sidans h1 och ingress
 * står ovanför, så panelens eget huvud ritas inte. Resultatet och
 * förhandsvisningen står i två kolumner från 960 px, och på telefonen ligger
 * kontoknappen i ett fast ark i tumgrepp. I artiklarna står panelens huvud
 * kvar och allt står i en kolumn.
 *
 * Ett tryck svarar och går vidare efter 160 ms. Påstående 1 och skalan
 * ritas på servern. Rubrikerna är p med display-stil, aldrig h1 till h6, så
 * sidans och artikelns rubrikträd är orört. Inga data-cta-position-attribut.
 * Laddningen behåller påståendets kort och skalans höjd (CLS 0).
 */

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { capture } from '@/lib/analytics/events'
import { storePendingPersonlighet } from '@/lib/letters/claim-draft-client'
import { useFriSikt } from '@/components/shared/useFriSikt'
import LoadingSkeleton from '@/components/shell/LoadingSkeleton'
import FlowError from '@/components/shell/FlowError'
import StatusRow from '@/components/shell/StatusRow'
import LikertScale from '@/components/personalityTest/LikertScale'
import { KNAPP_PRIMAR } from '@/components/shell/knappar'
import { AllaDjur } from '@/components/personlighet/Djur'
import FargkortSuddat from '@/components/personlighet/FargkortSuddat'
import Matare from '@/components/personlighet/Matare'
import Spannbild from '@/components/personlighet/Spannbild'
import {
  ANTAL_PASTAENDEN,
  SKALA,
  SMAKPROV_PASTAENDEN,
  blandaOrdning,
  textFor,
  type SkalVarde,
  type SmakprovId,
} from '@/lib/personlighet/smakprov-pastaenden'
import type { ProvSvar } from '@/lib/personlighet/prov-svar'
import { COPY, EXEMPEL_HREF } from './personlighetsprov-copy'

export interface PersonlighetsprovProps {
  /** Artikelns slug eller 'verktyg/personlighetstest', för eventen och source_page. */
  slug?: string
  /** Verktygssidan: inget eget huvud, två kolumner i resultatet, fast ark på telefonen. */
  sida?: boolean
  /**
   * Faktorns "i arbetet"-text per namn (verktygssidans avsnitt De fem
   * faktorerna). Används inte sedan P2: rekryterarraden per
   * personlighetsdrag kommer ur innehållet. Står kvar så att sidan inte
   * behöver ändras.
   */
  iArbetet?: Record<string, string>
}

type Phase = 'inbjudan' | 'svarar' | 'laddar' | 'resultat'
type FelTyp = 'server' | 'natverk'

/** Serverns svar (prov-svar.ts) plus token, giltighet och, för inloggad, vägen in. */
export type Resultat = ProvSvar & {
  token: string
  expiresAt: string | null
  href?: string
}

interface Sparat {
  token: string
  svar: Partial<Record<SmakprovId, SkalVarde>>
  start?: number
}

const EYEBROW = 'text-[11px] font-semibold uppercase leading-4 tracking-[.08em]'
const ETIKETTER = SKALA.map((s) => s.label)

/** Tio bitar om två påståenden. */
const BITAR = 10
const PER_BIT = ANTAL_PASTAENDEN / BITAR

/** Ett tryck går vidare efter 160 ms, så att valet hinner synas. */
const VIDARE_MS = 160
/** Skelettet står minst så här länge, så att bytet inte blinkar. */
const MIN_LADDNING_MS = 450

const LAGRING = (token: string) => `jc_smakprov_${token}`
const AKTIV = 'jc_smakprov_aktiv'

function lasSparat(): Sparat | null {
  try {
    const token = sessionStorage.getItem(AKTIV)
    if (!token) return null
    const raw = sessionStorage.getItem(LAGRING(token))
    if (!raw) return null
    const data = JSON.parse(raw) as Sparat
    return data && data.token === token ? data : null
  } catch {
    return null
  }
}

function spara(data: Sparat) {
  try {
    sessionStorage.setItem(AKTIV, data.token)
    sessionStorage.setItem(LAGRING(data.token), JSON.stringify(data))
  } catch {
    // Privat läge: provet fungerar, men överlever inte en omladdning.
  }
}

function rensa(token: string | null) {
  try {
    sessionStorage.removeItem(AKTIV)
    if (token) sessionStorage.removeItem(LAGRING(token))
  } catch {
    // Inget att städa.
  }
}

/**
 * En ny token vars ordning börjar på påstående 1, som redan syns i
 * inbjudan. I snitt tjugo försök, inget märkbart.
 */
function nyToken(forsta: SmakprovId): { token: string; ordning: SmakprovId[] } {
  for (let i = 0; i < 500; i++) {
    const token = crypto.randomUUID()
    const ordning = blandaOrdning(token)
    if (ordning[0] === forsta) return { token, ordning }
  }
  const token = crypto.randomUUID()
  return { token, ordning: blandaOrdning(token) }
}

const FORSTA = SMAKPROV_PASTAENDEN[0].id

/** Grå linjer för resten av frågan: ungefär sju ord per linje, högst tre. */
function gloggLinjer(antalOrd: number): string[] {
  const kvar = Math.max(0, antalOrd - 4)
  const n = Math.min(3, Math.max(1, Math.ceil(kvar / 7)))
  return ['94%', '76%', '58%'].slice(3 - n)
}

export default function Personlighetsprov({ slug, sida = false }: PersonlighetsprovProps) {
  const rubrikId = useId()
  const citatId = useId()

  const [phase, setPhase] = useState<Phase>('inbjudan')
  const [token, setToken] = useState<string | null>(null)
  const [ordning, setOrdning] = useState<SmakprovId[]>([FORSTA])
  const [svar, setSvar] = useState<Partial<Record<SmakprovId, SkalVarde>>>({})
  const [index, setIndex] = useState(0)
  const [valt, setValt] = useState<SkalVarde | null>(null)
  const [fel, setFel] = useState<FelTyp | null>(null)
  const [kvot, setKvot] = useState<string | null>(null)
  const [resultat, setResultat] = useState<Resultat | null>(null)
  const [kortetSyns, setKortetSyns] = useState(false)

  const citatRef = useRef<HTMLParagraphElement>(null)
  const resultatRef = useRef<HTMLParagraphElement>(null)
  const felRef = useRef<HTMLDivElement>(null)
  const sparrRef = useRef<HTMLElement>(null)
  const knapparRef = useRef<HTMLDivElement>(null)
  const startRef = useRef<number | null>(null)
  const vidareRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const flyttaFokusRef = useRef(false)
  useFriSikt(sparrRef, phase === 'resultat' || kvot !== null)

  const kallsida = slug ? (slug.startsWith('verktyg/') ? `/${slug}` : `/artiklar/${slug}`) : undefined
  const aktuellt = ordning[index] ?? FORSTA

  // Återuppta ett påbörjat prov efter omladdning, på rätt påstående och med samma ordning.
  useEffect(() => {
    const s = lasSparat()
    if (!s) return
    const o = blandaOrdning(s.token)
    const n = o.findIndex((id) => s.svar[id] === undefined)
    if (n <= 0) {
      rensa(s.token)
      return
    }
    setToken(s.token)
    setOrdning(o)
    setSvar(s.svar)
    setIndex(n)
    setPhase('svarar')
    startRef.current = s.start ?? Date.now()
  }, [])

  useEffect(
    () => () => {
      if (vidareRef.current) clearTimeout(vidareRef.current)
    },
    []
  )

  // Fokus till påståendet vid varje byte, men bara efter ett val.
  useEffect(() => {
    if (!flyttaFokusRef.current) return
    flyttaFokusRef.current = false
    citatRef.current?.focus({ preventScroll: true })
  }, [index])

  // Resultatet: fokus, mätning, token inför registreringen.
  useEffect(() => {
    if (phase !== 'resultat' || !resultat) return
    resultatRef.current?.focus()
    capture('sample_completed', {
      kind: 'personality',
      cluster: 'test',
      slug,
      duration_ms: startRef.current ? Date.now() - startRef.current : undefined,
    })
    capture('personality_result_viewed', { antal: 20, version: 'prov', slug })
    if (!resultat.href) {
      storePendingPersonlighet(resultat.token)
      capture('signup_gate_shown', { kind: 'personality', cluster: 'test', slug })
    }
  }, [phase, resultat, slug])

  // Det fasta arket på telefonen viker undan när kortets egna knappar syns.
  useEffect(() => {
    if (!sida || phase !== 'resultat') return
    const el = knapparRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setKortetSyns(e.isIntersecting), { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [sida, phase])

  useEffect(() => {
    if (fel) felRef.current?.focus()
  }, [fel])

  const skicka = useCallback(
    async (t: string, o: SmakprovId[], alla: Partial<Record<SmakprovId, SkalVarde>>) => {
      setFel(null)
      setPhase('laddar')
      const start = Date.now()
      const vanta = () => new Promise((r) => setTimeout(r, Math.max(0, MIN_LADDNING_MS - (Date.now() - start))))
      try {
        const res = await fetch('/api/public/personlighetsprov', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: t, answers: o.map((id) => ({ id, value: alla[id] })), slug }),
        })
        const data = await res.json().catch(() => ({}))
        await vanta()
        if (res.ok) {
          rensa(t)
          setResultat(data as Resultat)
          setPhase('resultat')
          return
        }
        if (res.status === 429) {
          setKvot(typeof data.message === 'string' ? data.message : COPY.kvot.ip)
          setPhase('svarar')
          return
        }
        setPhase('svarar')
        setFel('server')
      } catch {
        await vanta()
        setPhase('svarar')
        setFel('natverk')
      }
    },
    [slug]
  )

  /** Ett tryck på en ring. Går vidare efter 160 ms. */
  function valj(v: SkalVarde) {
    if (phase === 'laddar' || phase === 'resultat') return
    if (vidareRef.current) clearTimeout(vidareRef.current)
    setValt(v)
    setFel(null)

    let t = token
    let o = ordning
    if (!t) {
      const ny = nyToken(FORSTA)
      t = ny.token
      o = ny.ordning
      setToken(t)
      setOrdning(o)
      startRef.current = Date.now()
      capture('sample_started', { kind: 'personality', cluster: 'test', slug })
    }

    const id = o[index]
    const nya = { ...svar, [id]: v }
    setSvar(nya)
    spara({ token: t, svar: nya, start: startRef.current ?? Date.now() })

    const tt = t
    const oo = o
    vidareRef.current = setTimeout(() => {
      vidareRef.current = null
      if (index >= ANTAL_PASTAENDEN - 1) {
        void skicka(tt, oo, nya)
        return
      }
      const nasta = index + 1
      flyttaFokusRef.current = true
      setPhase('svarar')
      setIndex(nasta)
      setValt(nya[oo[nasta]] ?? null)
    }, VIDARE_MS)
  }

  function foregaende() {
    if (index === 0) return
    if (vidareRef.current) clearTimeout(vidareRef.current)
    const f = index - 1
    flyttaFokusRef.current = true
    setIndex(f)
    setValt(svar[ordning[f]] ?? null)
    setFel(null)
  }

  function gorOm() {
    rensa(token)
    setResultat(null)
    setKvot(null)
    setToken(null)
    setOrdning([FORSTA])
    setSvar({})
    setIndex(0)
    setValt(null)
    setFel(null)
    setKortetSyns(false)
    startRef.current = null
    setPhase('inbjudan')
    requestAnimationFrame(() => citatRef.current?.focus())
  }

  const ram = `prov-rum not-prose pp-ram pers ${sida ? 'pp-sida' : 'my-8'}`
  const etikett = sida ? { 'aria-label': COPY.eyebrow } : { 'aria-labelledby': rubrikId }

  /* -------------------------------------------------------------- huvudet */
  const huvud = sida ? null : (
    <div className="mb-4">
      <p id={rubrikId} className={`${EYEBROW} text-koppar-ink`}>
        {COPY.eyebrow}
      </p>
      <p className="mt-1.5 font-display text-[26px] font-extrabold leading-[30px] tracking-[-0.02em] text-ink-1 [text-wrap:balance] sm:text-[32px] sm:leading-[36px]">
        {COPY.rubrik}
      </p>
    </div>
  )

  /*
   * L1 (personlighetsklustrets plan 3.2): i artiklarna en rad i panelens fot
   * med länken hem till verktyget, i alla lägen och i den serverrenderade
   * HTML:en. Aldrig på verktyget självt (sida).
   */
  const hem = sida ? null : (
    <p className="pp-hem" data-personlighet-hem>
      {COPY.hem.fore}
      <Link href="/verktyg/personlighetstest" onClick={() => capture('personality_tool_link_clicked', { source_slug: slug })}>
        {COPY.hem.lank}
      </Link>
      {COPY.hem.efter}
    </p>
  )

  /* -------------------------------------------------------------- kvoten */
  if (kvot) {
    return (
      <aside ref={sparrRef} className={ram} {...etikett}>
        {huvud}
        <div className="pp-scen pp-scen-prov">
          <div className="sess-personlighet-kort">
            <StatusRow tone="neutral" showDot wrap>
              {kvot}
            </StatusRow>
            <Link
              href="/register"
              data-cta="personlighetsprov-gate"
              onClick={() => capture('signup_started', { cluster: 'test', source_page: kallsida })}
              className={`mt-4 ${KNAPP_PRIMAR} sm:w-auto sm:min-w-[240px]`}
            >
              {COPY.kvotKnapp}
            </Link>
            <p className="mt-3 text-[13px] leading-[18px] text-ink-3">{COPY.kvotVillkor}</p>
          </div>
        </div>
        {hem}
      </aside>
    )
  }

  /* ----------------------------------------------------------- resultatet */
  if (phase === 'resultat' && resultat) {
    const inloggad = Boolean(resultat.href)
    const kontoHref = resultat.href ?? `/register?personlighet=${encodeURIComponent(resultat.token)}`
    const startaKonto = () => capture('signup_started', { cluster: 'test', source_page: kallsida })
    const toppZ = resultat.drag[0]?.z ?? 0

    return (
      <div className={ram}>
        {huvud}
        <div className="pp-scen pp-scen-res" data-personlighet-resultat>
          <aside {...etikett} aria-live="polite" className="pp-res" data-personlighet-profil>
            {/* B1: toppen på väggen */}
            <div className="pers-vaggkort">
              <p className="pers-vk-namn">
                {COPY.resultat.namn}
                <small>{COPY.resultat.under}</small>
              </p>
              <p className={`${EYEBROW} pers-vk-ey`}>{COPY.resultat.eyebrow}</p>
              <p ref={resultatRef} tabIndex={-1} className="pers-vk-rubrik focus:outline-none" data-prov-rubrik>
                {resultat.rubrik}
              </p>
              <p className="pers-vk-text">{COPY.resultat.text}</p>
            </div>

            <div className="mt-3">
              <FargkortSuddat ey={COPY.resultat.fargEy} klar={COPY.resultat.fargKlar} />
            </div>

            <div className="pers-kort mt-3" data-prov-drag>
              <p className="pers-kort-ey">{COPY.resultat.dragRubrik}</p>
              <p className="pers-liten">{COPY.resultat.dragUnder}</p>
              <ul className="pers-draglista">
                {resultat.drag.map((d) => (
                  <li key={d.key} className="pers-drag" data-drag={d.key} data-niva={d.niva}>
                    <div className="pers-drag-topp">
                      <span className="pers-drag-namn">
                        {d.namn}
                        <small>{d.undertext}</small>
                      </span>
                      {d.stickerUt ? <span className="pers-chip">{COPY.resultat.stickerUt}</span> : null}
                    </div>
                    <p className="pers-drag-niva">{d.nivaOrd}</p>
                    <Matare z={d.z} band={resultat.band.nu} prov etikett={COPY.resultat.matare(d.namn)} />
                    <div className="pers-poler" aria-hidden="true">
                      <span>{d.polord.mindre}</span>
                      <span>{d.polord.mer}</span>
                    </div>
                    <p className="pers-drag-rad" data-lasning>
                      {d.rad}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="pers-arlig">
                <IkonInfo />
                <span>{COPY.resultat.bandet(resultat.jamforelse ?? 'svenska')}</span>
              </p>
            </div>
          </aside>

          {/* B2: förhandsvisningen */}
          <section ref={sparrRef} aria-label={COPY.sparr.eyebrow} className="pp-sparr pers-sparr" data-personlighet-sparr>
            <p className={`${EYEBROW} pp-sparr-kick`}>{COPY.sparr.eyebrow}</p>
            <p className="pp-sparr-rubrik">{COPY.sparr.rubrik}</p>

            <div className="pers-framsteg pers-framsteg-mork">
              <div className="pers-framsteg-bar" role="img" aria-label={COPY.sparr.framsteg.aria}>
                <i style={{ width: '40%' }} />
              </div>
              <div className="pers-framsteg-etik">
                <span>{COPY.sparr.framsteg.vanster}</span>
                <span>{COPY.sparr.framsteg.hoger}</span>
              </div>
            </div>

            <FargkortSuddat ey={COPY.sparr.fargEy} klar={COPY.sparr.fargKlar} stor />

            {resultat.fraga ? (
              <div className="pers-fh" data-prov-fraga>
                <p className="pers-fh-ey">{COPY.sparr.fragaEy}</p>
                <div className="pers-glimt" role="img" aria-label={COPY.sparr.fragaAria}>
                  <p className="pers-glimt-forsta">
                    <span>”{resultat.fraga.borjan}</span>
                    <i />
                  </p>
                  {gloggLinjer(resultat.fraga.antalOrd).map((w) => (
                    <i key={w} style={{ width: w }} />
                  ))}
                </div>
              </div>
            ) : null}

            {resultat.yrken.length ? (
              <div className="pers-fh" data-prov-yrken>
                <p className="pers-fh-ey">{COPY.sparr.jobbEy}</p>
                <ul className="pers-fh-jobb">
                  {resultat.yrken.map((y) => (
                    <li key={y}>
                      <span>{y}</span>
                      <i aria-hidden="true" />
                      <span className="sr-only">{COPY.sparr.jobbAria}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="pers-fh">
              <p className="pers-fh-ey">{COPY.sparr.spannEy}</p>
              <Spannbild z={toppZ} nu={COPY.sparr.spannNu} efter={COPY.sparr.spannMed} />
            </div>

            <div ref={knapparRef} className="pp-knappar">
              <Link
                href={kontoHref}
                data-cta={inloggad ? 'personlighetsprov-konto' : 'personlighetsprov-gate'}
                onClick={inloggad ? undefined : startaKonto}
                className={`${KNAPP_PRIMAR} sess-knapp pers-knapp`}
              >
                {inloggad ? COPY.inloggad.knapp : COPY.sparr.knapp}
              </Link>
              <p className="pers-foljer">{COPY.sparr.foljer}</p>
              <div className="pers-under">
                <Link href={EXEMPEL_HREF} className="pers-exlank" data-exempelrapport="snabbtest_resultat">
                  <IkonRapport />
                  {COPY.sparr.exempel}
                </Link>
                <button type="button" onClick={gorOm} className="pp-om">
                  {COPY.sparr.igen}
                </button>
              </div>
            </div>
          </section>
        </div>

        {hem}
        {sida && !inloggad ? (
          <div className="pp-ark" data-personlighet-ark data-dold={kortetSyns ? '' : undefined} aria-hidden={kortetSyns || undefined}>
            <Link
              href={kontoHref}
              data-cta="personlighetsprov-gate"
              data-plats="ark"
              onClick={startaKonto}
              tabIndex={kortetSyns ? -1 : undefined}
              className={`${KNAPP_PRIMAR} sess-knapp pers-knapp`}
            >
              {COPY.sparr.knapp}
            </Link>
          </div>
        ) : null}
      </div>
    )
  }

  /* ------------------------------------------ inbjudan, svarar, laddar */
  const laddar = phase === 'laddar'
  const n = laddar ? ANTAL_PASTAENDEN : index + 1
  const felCopy = fel === 'natverk' ? COPY.fel.natverk : COPY.fel.server
  const aktuellBit = Math.floor(index / PER_BIT)
  const bitLage = (i: number) => (laddar || (i + 1) * PER_BIT <= index ? 'besvarad' : i === aktuellBit ? 'aktuell' : undefined)
  const ingang = phase === 'inbjudan' && index === 0 && !token

  return (
    <aside className={ram} {...etikett}>
      {huvud}
      <div className="pp-scen pp-scen-prov" data-personlighet-prov>
        {ingang ? (
          <div className="pers-ingang" data-ingang>
            <IngangBild />
            <p className="pers-ingang-text">{COPY.ingang}</p>
          </div>
        ) : null}
        <div className="pp-huvud pp-huvud-prov">
          <div className="pp-huvud-typ">
            <span className="pp-ik" aria-hidden="true">
              <Citat />
            </span>
            <p className="pp-typ">
              <span>{COPY.typ}</span>
              <small>{laddar || fel ? COPY.steg.klart : COPY.steg.hoger}</small>
            </p>
          </div>
          <div className="sess-bitar pp-bitar" style={{ gridTemplateColumns: `repeat(${BITAR}, minmax(0, 1fr))` }} aria-hidden="true">
            {Array.from({ length: BITAR }, (_, i) => (
              <span key={i} className="sess-bit" data-bit={bitLage(i)} />
            ))}
          </div>
          <span className="sess-kapsel pp-raknare" aria-hidden="true">
            <b>{n}</b> av {ANTAL_PASTAENDEN}
          </span>
          <span className="sr-only" aria-live="polite">
            {COPY.steg.raknare(n)}
          </span>
        </div>

        <div className="sess-personlighet-kort pp-kort">
          <Citat stor />
          {laddar ? (
            // Sista påståendet står kvar osynligt under skelettet, så att kortet behåller höjden (CLS 0).
            <div className="pp-laddar-ram">
              <p className="pp-pastaende invisible" aria-hidden="true">
                {textFor(aktuellt)}
              </p>
              <LoadingSkeleton variant="writing" label={COPY.laddar.rubrik} meta={COPY.laddar.meta} className="pp-laddar" />
            </div>
          ) : (
            <p id={citatId} ref={citatRef} tabIndex={-1} className="pp-pastaende focus:outline-none" data-pastaende>
              {textFor(aktuellt)}
            </p>
          )}
        </div>

        {fel ? (
          <div ref={felRef} tabIndex={-1} className="pp-fel focus:outline-none">
            <FlowError title={felCopy.rubrik} message={felCopy.text} retryLabel={felCopy.lank} onRetry={() => token && void skicka(token, ordning, svar)} />
          </div>
        ) : (
          <div className={laddar ? 'pp-skala invisible' : 'pp-skala'} aria-hidden={laddar || undefined}>
            <p className="pp-fraga" aria-hidden="true">
              {COPY.fraga}
            </p>
            <LikertScale
              value={laddar ? null : valt}
              onChange={(v) => valj(v as SkalVarde)}
              disabled={laddar}
              etiketter={ETIKETTER}
              ariaLabel={COPY.reglage.etikett}
              ariaDescribedBy={citatId}
            />
          </div>
        )}

        <div className="pp-fotrad">
          <button
            type="button"
            onClick={foregaende}
            aria-label={COPY.tillbaka}
            disabled={index === 0 || laddar}
            className={`sess-kryss pp-tillbaka ${index === 0 || laddar ? 'invisible' : ''}`.trim()}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <p>{COPY.instruktion}</p>
        </div>
      </div>
      <p className="pp-fotnot">{COPY.fotnot}</p>
      {hem}
    </aside>
  )
}

/* ---------------------------------------------------------------- bilder */

function Citat({ stor = false }: { stor?: boolean }) {
  return (
    <svg viewBox="0 0 56 44" aria-hidden="true" className={stor ? 'pp-citat' : undefined} width={stor ? undefined : 22} height={stor ? undefined : 17}>
      <path d="M0 44V26C0 11 8 2 22 0v9c-6 2-9 7-9 13h9v22H0Zm30 0V26C30 11 38 2 52 0v9c-6 2-9 7-9 13h9v22H30Z" fill="var(--sess-lucka)" />
    </svg>
  )
}

function IkonInfo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function IkonRapport() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 2h8l5 5v15H6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 2v5h5M9 13h6M9 17h6" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

/**
 * Ingångens bild (skissen B0, .ingang-bild): 20 kort, tre minuter och de
 * fyra djuren bakom ett frågetecken. Ritad av ur skissen.
 */
function IngangBild() {
  return (
    <svg className="pers-ingang-bild" viewBox="0 0 360 150" role="img" aria-label={COPY.ingangBild}>
      <g transform="translate(12 18)">
        <rect x="18" y="14" width="96" height="112" rx="14" fill="#2B3470" transform="rotate(-8 66 70)" />
        <rect x="10" y="8" width="96" height="112" rx="14" fill="#354290" transform="rotate(-3 58 64)" />
        <rect x="6" y="4" width="96" height="112" rx="14" fill="#F5F6FC" />
        <rect x="20" y="20" width="58" height="7" rx="3.5" fill="#1B2246" />
        <rect x="20" y="32" width="44" height="7" rx="3.5" fill="#C9CEEA" />
        <g transform="translate(20 58)">
          <circle cx="6" cy="6" r="6" fill="#DFE3F6" />
          <circle cx="23" cy="6" r="6" fill="#DFE3F6" />
          <circle cx="40" cy="6" r="6" fill="#E07A2F" />
          <circle cx="57" cy="6" r="6" fill="#DFE3F6" />
          <circle cx="74" cy="6" r="6" fill="#DFE3F6" />
        </g>
        <text x="20" y="100" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="22" fill="#1B2246">
          1
        </text>
        <text x="34" y="100" fontFamily="Inter, sans-serif" fontSize="11" fill="#65656E">
          av 20
        </text>
      </g>
      <g transform="translate(150 22)">
        <circle cx="38" cy="44" r="34" fill="#2B3470" />
        <circle cx="38" cy="44" r="27" fill="#F5F6FC" />
        <path d="M38 44 L38 22 A22 22 0 0 1 57 33 Z" fill="#F4B98A" />
        <rect x="32" y="2" width="12" height="7" rx="3" fill="#F4B98A" />
        <text x="38" y="58" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="16" fill="#1B2246">
          3 min
        </text>
      </g>
      <defs>
        <filter id="pers-f-vit" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.97  0 0 0 0 0.99  0 0 0 .9 0" />
        </filter>
      </defs>
      <g transform="translate(240 10)">
        <rect x="0" y="0" width="112" height="128" rx="18" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.22)" strokeWidth="1.5" strokeDasharray="5 5" />
        <g filter="url(#pers-f-vit)">
          <AllaDjur />
        </g>
        <circle cx="56" cy="62" r="17" fill="#F4B98A" />
        <text x="56" y="69" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="19" fill="#1A1206">
          ?
        </text>
      </g>
    </svg>
  )
}
