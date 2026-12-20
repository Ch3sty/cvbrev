'use client'

/**
 * Den sökbara tabellen i /artiklar/sakra-yrken-ai, klientdelen. Laddas med next/dynamic
 * via mdx-klient.tsx, så att koden bara hämtas på artikeln som ritar den, och
 * serverrenderas med de STEG största yrkena (AiExponeringTabell.tsx skickar in dem).
 *
 * Alla 429 yrken hämtas som statisk fil (public/ai-jobben/yrken.json, cirka 12 kB
 * komprimerat) först när tabellen närmar sig skärmen eller läsaren rör sökfältet eller ett
 * filter. Inget i den första vyn väntar på filen, och raderna som servern ritade står kvar
 * på samma plats när den kommit: CLS 0.
 *
 * Mobil först (Pixel 7, 412 px): under md är varje rad ett kort med etiketter, från md en
 * vanlig tabell. Ingen horisontell scroll.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  DATA_URL,
  FALT_KORT,
  FALT_NAMN,
  FALT_ORDNING,
  STEG,
  afText,
  antalText,
  barometerText,
  forandringText,
  iloNiva,
  iloSortering,
  iloVarde,
  jobbkartanHref,
  matcharSok,
  percentilText,
  skillnadIloDaioe,
  skillnadText,
  type AiData,
  type AiYrke,
  type Falt,
} from './ai-exponering'

export interface AiExponeringTabellKlientProps {
  /** De STEG största yrkena, ritade på servern. */
  forsta: AiYrke[]
  antal: number
  falt: Partial<Record<Falt, number>>
  oense: number
  kvartal: number
  ar: string
  barometer: string
}

type Sortering = 'anstallda' | 'vaxande' | 'krympande' | 'exp-hog' | 'exp-lag' | 'daioe-hog' | 'skillnad' | 'namn'

const SORTERINGAR: { v: Sortering; text: string }[] = [
  { v: 'anstallda', text: 'Flest anställda' },
  { v: 'exp-hog', text: 'Högst AI-exponering' },
  { v: 'exp-lag', text: 'Lägst AI-exponering' },
  { v: 'daioe-hog', text: 'Högst enligt DAIOE' },
  { v: 'skillnad', text: 'Störst skillnad ILO och DAIOE' },
  { v: 'vaxande', text: 'Mest växande' },
  { v: 'krympande', text: 'Mest krympande' },
  { v: 'namn', text: 'Yrke A till Ö' },
]

const jamfor: Record<Sortering, (a: AiYrke, b: AiYrke) => number> = {
  anstallda: (a, b) => b.a - a.a,
  vaxande: (a, b) => b.f - a.f || b.a - a.a,
  krympande: (a, b) => a.f - b.f || b.a - a.a,
  'exp-hog': (a, b) => iloSortering(b) - iloSortering(a) || b.a - a.a,
  'exp-lag': (a, b) => {
    const x = iloSortering(a)
    const y = iloSortering(b)
    // Yrken utan ILO-data sist, inte först.
    if (x < 0 || y < 0) return y - x
    return x - y || b.a - a.a
  },
  // Yrken utan DAIOE-värde (-1) hamnar sist.
  'daioe-hog': (a, b) => (b.dp ?? -1) - (a.dp ?? -1) || b.a - a.a,
  skillnad: (a, b) => Math.abs(skillnadIloDaioe(b) ?? -1) - Math.abs(skillnadIloDaioe(a) ?? -1) || b.a - a.a,
  namn: (a, b) => a.n.localeCompare(b.n, 'sv'),
}

export default function AiExponeringTabellKlient(props: AiExponeringTabellKlientProps) {
  const { forsta, antal, falt, oense, kvartal, ar, barometer } = props
  const [alla, setAlla] = useState<AiYrke[] | null>(null)
  const [fel, setFel] = useState(false)
  const [sok, setSok] = useState('')
  const [valtFalt, setValtFalt] = useState<Falt | 'alla'>('alla')
  const [baraOense, setBaraOense] = useState(false)
  const [sortering, setSortering] = useState<Sortering>('anstallda')
  const [synliga, setSynliga] = useState(STEG)
  const rot = useRef<HTMLDivElement>(null)
  const hamtar = useRef(false)

  const ladda = useCallback(() => {
    if (hamtar.current) return
    hamtar.current = true
    fetch(DATA_URL)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.json() as Promise<AiData>
      })
      .then((d) => setAlla(d.yrken))
      .catch(() => {
        hamtar.current = false
        setFel(true)
      })
  }, [])

  // Hämta när tabellen är nära skärmen, så att sök och filter svarar direkt.
  useEffect(() => {
    const el = rot.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (poster) => {
        if (poster.some((p) => p.isIntersecting)) {
          ladda()
          io.disconnect()
        }
      },
      { rootMargin: '800px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ladda])

  const kalla = alla ?? forsta
  const filtrerade = useMemo(() => {
    return kalla
      .filter((y) => valtFalt === 'alla' || y.t === valtFalt)
      .filter((y) => !baraOense || !!y.o)
      .filter((y) => matcharSok(y, sok))
      .sort(jamfor[sortering])
  }, [kalla, sok, valtFalt, baraOense, sortering])

  const totalt = alla
    ? filtrerade.length
    : valtFalt === 'alla' && !baraOense && !sok
      ? antal
      : null
  const visade = filtrerade.slice(0, synliga)
  const andrat = () => {
    setSynliga(STEG)
    ladda()
  }

  return (
    <div ref={rot} className="not-prose my-8 rounded-2xl border border-kant bg-panel p-4 sm:p-5" id="sok-ditt-yrke-tabell">
      <div className="flex flex-col gap-3">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-ink-1">Sök ditt yrke</span>
          <input
            type="search"
            value={sok}
            onFocus={ladda}
            onChange={(e) => {
              setSok(e.target.value)
              andrat()
            }}
            placeholder="Till exempel controller, elektriker eller 2412"
            className="block w-full min-w-0 rounded-lg border border-kant-stark bg-panel px-3 py-2.5 text-base text-ink-1 placeholder:text-ink-3 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-mjuk"
            autoComplete="off"
            enterKeyHint="search"
          />
        </label>

        <fieldset className="min-w-0">
          <legend className="mb-1.5 text-sm font-semibold text-ink-1">AI-exponering och utveckling</legend>
          <div className="flex flex-wrap gap-1.5">
            <FiltKnapp vald={valtFalt === 'alla'} onClick={() => { setValtFalt('alla'); andrat() }} text="Alla" antal={antal} />
            {FALT_ORDNING.map((f) => (
              <FiltKnapp
                key={f}
                vald={valtFalt === f}
                onClick={() => {
                  setValtFalt(f)
                  andrat()
                }}
                text={FALT_KORT[f]}
                antal={falt[f] ?? 0}
                titel={FALT_NAMN[f]}
              />
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <label className="flex min-h-11 items-center gap-2 text-sm text-ink-2">
            <input
              type="checkbox"
              checked={baraOense}
              onChange={(e) => {
                setBaraOense(e.target.checked)
                andrat()
              }}
              className="h-4 w-4 accent-[var(--accent)]"
            />
            Bara där AF 2020 och ILO 2025 är oense ({oense})
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-semibold text-ink-1">Sortera</span>
            <select
              value={sortering}
              onChange={(e) => {
                setSortering(e.target.value as Sortering)
                andrat()
              }}
              className="block w-full rounded-lg border border-kant-stark bg-panel px-3 py-2 text-base text-ink-1 sm:w-auto"
            >
              {SORTERINGAR.map((s) => (
                <option key={s.v} value={s.v}>
                  {s.text}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mt-4 mb-2 text-sm text-ink-2" aria-live="polite">
        {fel
          ? 'Vi kunde inte hämta alla yrken. Ladda om sidan och försök igen.'
          : totalt == null
            ? 'Hämtar alla yrken …'
            : totalt === 0
              ? 'Inget yrke matchar. Prova ett kortare ord eller ett annat filter.'
              : `Visar ${Math.min(synliga, totalt)} av ${totalt} yrken`}
      </p>

      <table className="block w-full border-collapse text-left text-sm md:table">
        <caption className="sr-only">
          Svenska yrken med antal anställda {ar}, utveckling, AI-exponering enligt ILO 2025 med percentil, AI-exponering
          enligt DAIOE 2025 som percentil, automatiseringsgrad enligt Arbetsförmedlingen 2020 och yrkesbarometern {barometer}
        </caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-kant-stark text-xs uppercase tracking-wide text-ink-3">
            <th scope="col" className="py-2 pr-3 font-semibold">Yrke</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">Anställda {ar}</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">Utveckling</th>
            <th scope="col" className="py-2 pr-3 font-semibold">AI-exponering, ILO</th>
            <th scope="col" className="py-2 pr-3 font-semibold">AI-exponering, DAIOE</th>
            <th scope="col" className="py-2 pr-3 font-semibold">AF 2020</th>
            <th scope="col" className="py-2 font-semibold">Yrkesbarometern</th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {visade.map((y) => (
            <Rad key={y.k} y={y} kvartal={kvartal} ar={ar} />
          ))}
        </tbody>
      </table>

      {totalt != null && synliga < totalt ? (
        <button
          type="button"
          onClick={() => {
            ladda()
            setSynliga((s) => s + STEG * 2)
          }}
          className="mt-4 min-h-11 w-full rounded-lg border border-kant-stark bg-panel px-4 py-2.5 text-sm font-semibold text-ink-1 hover:bg-insunken sm:w-auto"
        >
          Visa fler yrken
        </button>
      ) : null}
    </div>
  )
}

function FiltKnapp(p: { vald: boolean; onClick: () => void; text: string; antal: number; titel?: string }) {
  return (
    <button
      type="button"
      aria-pressed={p.vald}
      title={p.titel}
      onClick={p.onClick}
      className={
        'min-h-9 rounded-full border px-3 py-1 text-sm font-medium transition-colors ' +
        (p.vald ? 'border-accent bg-accent-mjuk text-accent-ink' : 'border-kant bg-panel text-ink-2 hover:border-kant-stark')
      }
    >
      {p.text} <span className="tabular-nums text-ink-3">{p.antal}</span>
    </button>
  )
}

/** Liten mätare 0 till 1: spannet som en stapel, ett enda värde som en kort stapel. */
function Matare({ y }: { y: AiYrke }) {
  if (y.lo == null || y.hi == null) return null
  const fran = Math.max(0, Math.min(100, y.lo))
  const till = Math.max(fran + 2, Math.min(100, y.hi))
  const hog = y.e === 'h'
  return (
    <span className="relative mt-1 block h-1.5 w-24 rounded-full bg-insunken" aria-hidden="true">
      <span
        className={'absolute top-0 h-1.5 rounded-full ' + (hog ? 'bg-accent' : 'bg-ink-3')}
        style={{ left: `${fran}%`, width: `${till - fran}%` }}
      />
    </span>
  )
}

/** Percentilen 0 till 100 som en stapel från vänster, samma mått som ILO-mätaren. */
function PercentilMatare({ p }: { p: number }) {
  const bredd = Math.max(2, Math.min(100, p))
  return (
    <span className="relative mt-1 block h-1.5 w-24 rounded-full bg-insunken" aria-hidden="true">
      <span className="absolute left-0 top-0 h-1.5 rounded-full bg-ink-3" style={{ width: `${bredd}%` }} />
    </span>
  )
}

function FaltEtikett({ t }: { t: Falt }) {
  const hog = t === 'hv' || t === 'hk'
  return (
    <span
      className={
        'inline-block rounded-full px-2 py-0.5 text-xs font-medium ' +
        (hog ? 'bg-accent-mjuk text-accent-ink' : 'bg-insunken text-ink-2')
      }
    >
      {FALT_NAMN[t]}
    </span>
  )
}

const etikett = 'mb-0.5 block text-xs font-medium text-ink-3 md:hidden'
const cell = 'block min-w-0 md:table-cell md:border-b md:border-kant md:py-3 md:pr-3 md:align-top'

function Rad({ y, kvartal, ar }: { y: AiYrke; kvartal: number; ar: string }) {
  const varde = iloVarde(y)
  const niva = iloNiva(y)
  const af = afText(y)
  const yb = barometerText(y)
  const ip = percentilText(y.ip)
  const dp = percentilText(y.dp)
  const skillnad = skillnadText(y)
  return (
    <tr className="mb-3 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl border border-kant p-3 md:mb-0 md:table-row md:rounded-none md:border-0 md:p-0">
      <th scope="row" className={cell + ' col-span-2 text-left font-normal'}>
        <span className="block font-semibold text-ink-1">{y.n}</span>
        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3">
          <span>SSYK {y.k}</span>
          <FaltEtikett t={y.t} />
        </span>
        <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
          <a href={jobbkartanHref(y.k, kvartal)} className="font-medium text-accent-ink underline underline-offset-2">
            Jobbkartan
          </a>
          {y.cv ? (
            <a href={`/cv-exempel/${y.cv}`} className="font-medium text-accent-ink underline underline-offset-2">
              CV-exempel
            </a>
          ) : null}
        </span>
      </th>
      <td className={cell + ' md:text-right'}>
        <span className={etikett}>Anställda {ar}</span>
        <span className="tabular-nums text-ink-1">{antalText(y.a)}</span>
      </td>
      <td className={cell + ' md:text-right'}>
        <span className={etikett}>Utveckling</span>
        <span className="tabular-nums text-ink-1">{forandringText(y.f)}</span>
      </td>
      <td className={cell}>
        <span className={etikett}>AI-exponering, ILO</span>
        {varde ? (
          <>
            <span className="tabular-nums text-ink-1">{varde}</span>
            <Matare y={y} />
            <span className="mt-1 block text-xs text-ink-2">{niva}</span>
            {ip ? <span className="block text-xs tabular-nums text-ink-2">{ip}</span> : null}
            {y.u ? <span className="block text-xs text-ink-3">ofullständigt underlag</span> : null}
          </>
        ) : (
          <span className="text-ink-3">ILO saknar värde</span>
        )}
      </td>
      <td className={cell}>
        <span className={etikett}>AI-exponering, DAIOE</span>
        {dp ? (
          <>
            <span className="tabular-nums text-ink-1">{dp}</span>
            <PercentilMatare p={y.dp ?? 0} />
            {skillnad ? <span className="mt-1 block text-xs font-medium text-accent-ink">{skillnad}</span> : null}
          </>
        ) : (
          <span className="text-ink-3">DAIOE saknar värde</span>
        )}
      </td>
      <td className={cell + ' col-span-2 md:col-span-1'}>
        <span className={etikett}>AF 2020</span>
        <span className="text-ink-1">{af ?? 'Ingen bedömning'}</span>
        {y.o ? (
          <span className="mt-1 block text-xs font-medium text-accent-ink">
            {y.o === 1 ? 'Oense: ILO ger låg exponering' : 'Oense: ILO ger hög exponering'}
          </span>
        ) : null}
      </td>
      <td className={cell + ' col-span-2 md:pr-0'}>
        <span className={etikett}>Yrkesbarometern</span>
        {yb ? (
          <>
            <span className="block text-ink-1">{yb.nu}</span>
            {yb.sikt ? <span className="block text-xs text-ink-2">På fem års sikt: {yb.sikt}</span> : null}
            {y.d ? <span className="block text-xs text-ink-3">bara delar av yrket bedömda</span> : null}
          </>
        ) : (
          <span className="text-ink-3">Inte bedömt</span>
        )}
      </td>
    </tr>
  )
}
