'use client'

/**
 * Kropparna och de platta figurerna i spatial förmåga från bankversion 8
 * (2026-12-30): nio sorter på samma bräde. Efter svaret visar brädet lösningen
 * steg för steg: kroppen vrids, blicken flyttas, sågen går igenom eller
 * delarna läggs på plats.
 *
 * Bilden är SVG som text ur spatialV1/kropp8/motor.js, räknad ur uppgiftens
 * egna klossar, så bild och text kan inte säga olika saker. Brädet och stegen
 * i domen delar läge per uppgift i lagringen här. Allt som rör sig beror bara
 * på x (0 är frågan, 1 är efter första steget och så vidare), så det går att
 * spela, dra i reglaget eller trycka på ett steg. Med minskad rörelse visas
 * stegens slutbilder. På telefonen står ett steg i taget i panelen.
 */

import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { useRubrikTagg } from '@/components/tests/RubrikTagg'
import { HJALP, SORT, altBild, brade, steg } from '@/lib/spatialV1/kropp8/motor'
import type { Kropp8, Kropp8Visad, Sort8, Steg8 } from '@/lib/spatialV1/kropp8/typer'
import type { GenomgangSpatial, VisadSpatial } from '@/lib/spatialV1/types'
import { BOKSTAV, SvarRad, SvarRuta, tillstandFor } from '../Svarskort'

const lugn = () => typeof window === 'undefined' || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Det brädet påminner om före svaret. */
const SKYLT: Record<Sort8, string> = {
  vrid: 'Får vridas åt alla håll',
  udda: 'Får vridas åt alla håll',
  vy: 'Pilen visar varifrån du tittar',
  vyer: 'Samma kropp från tre håll',
  antal: 'Dolda klossar räknas också',
  snitt: 'Sågen går längs den orange linjen',
  fattas: 'Biten får vridas åt alla håll',
  platt: 'Får vridas, inte vändas',
  ihop: 'Får vridas, inte vändas',
}

/* ---------------------------------------------------- Läget, per uppgift */

interface Lage {
  x: number
  gar: boolean
}
const START: Lage = { x: 0, gar: false }
const lagen = new Map<string, Lage>()
const lyssnare = new Set<() => void>()
const avbryt = new Map<string, () => void>()
const satt = (n: string, d: Partial<Lage>) => {
  lagen.set(n, { ...(lagen.get(n) ?? START), ...d })
  lyssnare.forEach((f) => f())
}
const prenumerera = (f: () => void) => {
  lyssnare.add(f)
  return () => void lyssnare.delete(f)
}
const useLage = (n: string): Lage => useSyncExternalStore(prenumerera, () => lagen.get(n) ?? START, () => START)
const stoppa = (n: string) => {
  avbryt.get(n)?.()
  avbryt.delete(n)
}

const TID: Record<string, number> = { drag: 1500, drag4: 1700, udda: 1700, kam: 1900, las: 1300, vyer: 1600, vyerfel: 1600, lager: 900, sag: 1700, sagkam: 1500, bit: 300, bitdrag: 1400, in: 1600, plattdrag: 1500, lagg: 1200 }
const tidFor = (s: Steg8) => (TID[s.typ] ?? 0) * (s.typ === 'drag4' ? Math.max(1, s.vag?.length ?? 1) : 1)
/** Paus efter steget, så att texten hinner läsas. */
const paus = (s: Steg8) => Math.max(1400, s.text.length * 24)

/** Spelar steget `fran` till och med `till`. */
function spela(n: string, S: Steg8[], fran: number, till: number) {
  stoppa(n)
  let ram = 0
  let klocka: ReturnType<typeof setTimeout> | undefined
  let stopp = false
  avbryt.set(n, () => {
    stopp = true
    cancelAnimationFrame(ram)
    clearTimeout(klocka)
  })
  const ett = (i: number) => {
    const T = lugn() ? 0 : tidFor(S[i])
    const slut = () => {
      satt(n, { x: i + 1, gar: i < till })
      if (i < till) klocka = setTimeout(() => !stopp && ett(i + 1), paus(S[i]))
    }
    if (!T) return slut()
    satt(n, { x: i + 0.0001, gar: true })
    let t0: number | null = null
    const bild = (nu: number) => {
      if (stopp) return
      t0 ??= nu
      const p = (nu - t0) / T
      if (p >= 1) return slut()
      satt(n, { x: i + Math.max(0.0001, p), gar: true })
      ram = requestAnimationFrame(bild)
    }
    ram = requestAnimationFrame(bild)
  }
  ett(fran)
}

/** Bara det felvalda svaret ger ett extra steg som visar skillnaden. */
const stegen = (k: Kropp8, valt: number | null): Steg8[] => steg(k, valt !== null && valt >= 0 ? valt : null)

/* ------------------------------------------------------------------ Bilden */

const Bild = ({ svg, className }: { svg: string; className?: string }) => <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />

/** Brädet som liten bild i listor och miniatyrer. */
export const Kropp8Mini = ({ k, className = '' }: { k: Kropp8Visad; className?: string }) => <Bild svg={brade(k)} className={`k8-mini ${className}`} />

/** Frågans bräde, och efter svaret lösningen med knapp och reglage. */
export function Kropp8Brade({ nyckel, k, facit = null, valt = null, auto = false, sida = true }: { nyckel: string; k: Kropp8Visad; facit?: Kropp8 | null; valt?: number | null; auto?: boolean; sida?: boolean }) {
  const { x, gar } = useLage(nyckel)
  const S = useMemo(() => (facit ? stegen(facit, valt) : []), [facit, valt])
  const ref = useRef<HTMLDivElement | null>(null)
  const nr = Math.ceil(x - 1e-9) - 1
  const svg = useMemo(() => (facit && nr >= 0 && nr < S.length ? brade(facit, nr, x - nr, valt) : brade(k)), [facit, nr, S.length, x, valt, k])

  // Spelas av sig själv när svaret kom medan uppgiften stod framme. På telefonen bara första steget.
  const spelad = useRef(false)
  useEffect(() => {
    if (!facit || !auto || spelad.current || !S.length) return
    spelad.current = true
    const panel = Boolean(ref.current?.closest('[data-ram-kolumn]')) && typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 1023px)').matches
    if (!panel) return spela(nyckel, S, 0, lugn() ? 0 : S.length - 1)
    // Panelen lägger sig över sidan: rulla upp brädet, så att första steget syns när det spelas.
    const el = ref.current
    const klocka = setTimeout(() => {
      el?.scrollIntoView?.({ block: 'start', behavior: lugn() ? 'auto' : 'smooth' })
      spela(nyckel, S, 0, 0)
    }, 450)
    return () => clearTimeout(klocka)
  }, [facit, auto, S, nyckel])
  useEffect(
    () => () => {
      stoppa(nyckel)
      lagen.delete(nyckel)
    },
    [nyckel]
  )

  const klar = S.length > 0 && x >= S.length
  return (
    <div ref={ref} className="matrisyta sess-brade sess-spatialbrade k8-brade" {...(sida ? { 'data-brade-sida': '' } : {})} data-spatial-referens data-kropp8={k.sort} data-kropp8-nyckel={nyckel} data-x={Math.round(x * 100) / 100}>
      <div role="img" aria-label={`${SORT[k.sort]}. Bilden hör till frågan.`} className="k8-bild">
        <Bild svg={svg} />
      </div>
      <div className="flex min-h-[44px] items-center gap-3">
        {facit ? (
          <>
            <button
              type="button"
              className="tarn-knapp"
              data-kropp8-spela
              onClick={() => {
                if (!gar) return spela(nyckel, S, klar ? 0 : Math.min(S.length - 1, Math.floor(x)), S.length - 1)
                stoppa(nyckel)
                satt(nyckel, { gar: false })
              }}
            >
              {gar ? 'Stoppa' : klar ? 'Spela igen' : 'Spela'}
            </button>
            <input
              type="range"
              min={0}
              max={S.length * 100}
              value={Math.round(x * 100)}
              onChange={(e) => {
                stoppa(nyckel)
                satt(nyckel, { x: Number(e.target.value) / 100, gar: false })
              }}
              className="tarn-reglage"
              aria-label="Lösningen, från frågan till svaret"
              aria-valuetext={nr < 0 ? 'Frågan' : `Steg ${Math.min(nr + 1, S.length)} av ${S.length}`}
            />
          </>
        ) : (
          <span className="sess-skylt">{SKYLT[k.sort]}</span>
        )}
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- Uppgiften */

export interface Kropp8Props {
  nyckel: string
  v: VisadSpatial & { kropp8: Kropp8Visad }
  g: GenomgangSpatial | null
  vald: number | null
  facit: number | null
  efterFel?: boolean
  last: boolean
  onValj?: (i: number) => void
  /** Utanför ramen (adminen, listor): brädet ligger kvar i flödet. */
  fri?: boolean
}

export const arKropp8 = (v: unknown): v is VisadSpatial & { kropp8: Kropp8Visad } => !!(v as Partial<VisadSpatial> | null)?.kropp8

export function Kropp8Svar({ v, vald, facit, efterFel, last, onValj }: Omit<Kropp8Props, 'nyckel' | 'g' | 'fri'>) {
  const k = v.kropp8
  const ord = k.sort === 'udda' || k.sort === 'antal'
  return (
    <div role="radiogroup" aria-label="Svarsalternativ" className={`grid grid-cols-2 gap-2.5 lg:gap-3 ${ord ? '' : 'k8-svar'}`} data-steg2-alternativ>
      {k.alt.map((a, i) => {
        const falt = { i, tillstand: tillstandFor(i, vald, facit), ditt: facit != null && vald === i, efterFel, disabled: last, onValj }
        return ord ? (
          <SvarRad key={i} {...falt}>
            {k.sort === 'antal' ? `${a} klossar` : `Kropp ${BOKSTAV(i)}`}
          </SvarRad>
        ) : (
          <SvarRuta key={i} {...falt}>
            <Bild svg={altBild(k, i) ?? ''} className="k8-alt" />
          </SvarRuta>
        )
      })}
    </div>
  )
}

export function Kropp8Uppgift(p: Kropp8Props) {
  const { nyckel, v, g, vald, facit, fri } = p
  const Rubrik = useRubrikTagg()
  // Sant bara när facit kom medan uppgiften stod framme obesvarad.
  const foreSvaret = useRef(facit == null)
  const k = v.kropp8
  return (
    <div className="flex flex-col gap-3.5 lg:gap-5" data-steg2-uppgift="spatial" data-form={v.form} data-brade-layout={fri ? undefined : 'sida'}>
      <Kropp8Brade nyckel={nyckel} k={k} facit={facit != null ? (g?.kropp8 ?? null) : null} valt={vald} auto={foreSvaret.current} sida={!fri} />
      <div className="min-w-0 lg:pt-1" data-spatial-kort>
        <p className="text-[12px] font-semibold uppercase leading-4 tracking-[.08em] text-ink-3">{SORT[k.sort]}</p>
        <Rubrik tabIndex={-1} data-uppgift-rubrik className="text-fraga mt-1.5 text-ink-1 outline-none lg:mt-2">
          {v.fraga}
        </Rubrik>
        <p className="mt-1.5 text-[14px] leading-5 text-ink-2">{HJALP[k.sort](k)}</p>
      </div>
      <Kropp8Svar {...p} />
    </div>
  )
}

/* -------------------------------------------------------------- Förklaringen */

const ORDLISTA: [RegExp, string, string][] = [
  [/medurs/i, 'Medurs', 'åt samma håll som visarna på en klocka.'],
  [/moturs/i, 'Moturs', 'åt motsatt håll mot visarna på en klocka.'],
  [/kvarts varv/, 'Ett kvarts varv', '90 grader.'],
  [/spegelbild|spegelvänt/i, 'Spegelbild', 'som i en spegel, höger och vänster har bytt plats.'],
  [/kolumn/, 'Kolumn', 'rutor som står på varandra.'],
]

/** Stegen i ord, varför det egna svaret blev fel och orden som behöver förklaras. */
export function Kropp8Forklaring({ nyckel, k, valt, misstag, ettITaget }: { nyckel: string; k: Kropp8; valt: number | null; misstag?: string | null; ettITaget: boolean }) {
  const { x } = useLage(nyckel)
  const S = useMemo(() => stegen(k, valt), [k, valt])
  const ref = useRef<HTMLDivElement | null>(null)
  const nu = Math.min(S.length - 1, Math.max(0, Math.ceil(x - 1e-9) - 1))
  const igang = x > 0
  const visa = (i: number) => {
    spela(nyckel, S, i, i)
    const el = [...document.querySelectorAll<HTMLElement>('[data-kropp8-nyckel]')].find((e) => e.dataset.kropp8Nyckel === nyckel)
    if (!el) return
    const panel = ref.current?.closest<HTMLElement>('[data-panel]')
    // Telefonens panel täcker nederkanten: brädet ska stå överst. Annars räcker det att det syns.
    el.scrollIntoView?.({ block: panel ? 'start' : 'nearest', behavior: lugn() ? 'auto' : 'smooth' })
  }
  const alltText = [misstag ?? '', ...S.map((s) => s.text)].join(' ')
  const ord = ORDLISTA.filter(([r]) => r.test(alltText))
  return (
    <div ref={ref} className="v5-los k8-los" data-kropp8-steg={nu + 1} data-ett-i-taget={ettITaget ? '' : undefined}>
      {/* Det sista steget efter ett fel svar börjar med samma mening. */}
      {misstag && !(ettITaget && S[nu]?.text.startsWith(misstag)) ? (
        <p className="k8-varfor" data-kropp8-fel>
          {misstag}
        </p>
      ) : null}
      <ol aria-label="Så löser du uppgiften">
        {S.map((s, i) => (
          <li key={i} data-nu={i === nu ? '' : undefined}>
            <button type="button" className="tarn-steg" aria-pressed={igang && i === nu} onClick={() => visa(i)}>
              <b>{`Steg ${i + 1} av ${S.length}`}</b>
              <span>{s.text}</span>
            </button>
          </li>
        ))}
      </ol>
      {ettITaget ? (
        <div className="v5-styr">
          <button type="button" className="tarn-flik" disabled={nu === 0} onClick={() => visa(nu - 1)} data-kropp8-bak>
            Tillbaka
          </button>
          <button type="button" className="tarn-flik" onClick={() => visa(!igang ? 0 : nu >= S.length - 1 ? 0 : nu + 1)} data-kropp8-fram>
            {!igang ? 'Visa' : nu >= S.length - 1 ? 'Visa igen' : 'Nästa steg'}
          </button>
        </div>
      ) : null}
      {ord.length ? (
        <div className="k8-ord">
          <b>Ord i förklaringen</b>
          {ord.map(([r, namn, text]) => (
            <p key={namn} data-nu={r.test(S[nu]?.text ?? '') ? '' : undefined}>
              <b>{namn}:</b> {text}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** Uppgiften med facit utanför testet: adminen och de äldre resultatvyerna. */
export function Kropp8Genomgang({ g, valt }: { g: GenomgangSpatial; valt: number | null }) {
  if (!g.kropp8) return null
  const nyckel = `g:${g.id}`
  const fel = valt !== null && valt !== g.rattVisat ? g.misstag[valt] || null : null
  return (
    <div className="flex flex-col gap-3" data-steg2-genomgang="spatial">
      <Kropp8Uppgift nyckel={nyckel} v={g as VisadSpatial & { kropp8: Kropp8Visad }} g={g} vald={valt} facit={g.rattVisat} last fri />
      <Kropp8Forklaring nyckel={nyckel} k={g.kropp8} valt={valt} misstag={fel} ettITaget={false} />
    </div>
  )
}
