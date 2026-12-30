'use client'

/**
 * Genomgången regel för regel i Figurer och mönster (bankversion 8).
 *
 * Stegen står i förklaringen (RegelSteg) och visas på uppgiftens eget bräde
 * (BradeRutor i typer/Matris.tsx): raderna eller kolumnerna lyser en i taget,
 * det regeln inte handlar om tonas ner, rutorna får ett kort märke och de
 * svar som regeln stryker bleknar. De två delarna sitter på olika ställen i
 * ramen och delar därför läget här, per uppgift.
 *
 * Reglerna kommer med domen från servern (MatrisRegler), aldrig före svaret.
 * Med prefers-reduced-motion visas varje regel färdig direkt.
 */

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import type { MatrisRegler } from '@/lib/logicTestV7/layered.v7'
import type { RamFacit } from '../typ'

interface Lage {
  /** Regeln som visas, null när brädet står som efter svaret. */
  steg: number | null
  /** Raden, kolumnen eller gruppen som lyser. */
  linje: number | null
  /** Regeln är visad färdigt: dess svar stryks och svaret växer fram i luckan. */
  klar: boolean
}
const TOMT: Lage = { steg: null, linje: null, klar: false }
const lagen = new Map<string, Lage>()
const lyssnare = new Set<() => void>()
const prenumerera = (f: () => void) => {
  lyssnare.add(f)
  return () => void lyssnare.delete(f)
}
const satt = (nyckel: string, l: Lage | null) => {
  if (l) lagen.set(nyckel, l)
  else lagen.delete(nyckel)
  lyssnare.forEach((f) => f())
}

export const useRegelLage = (nyckel: string): Lage => useSyncExternalStore(prenumerera, () => lagen.get(nyckel) ?? TOMT, () => TOMT)

export const arRegler = (d: unknown): d is MatrisRegler => !!d && typeof d === 'object' && Array.isArray((d as MatrisRegler).steg) && (d as MatrisRegler).steg.length > 0

/** Hör rutan (0 till 8) till det som lyser? */
export function lyser(regler: MatrisRegler, l: Lage, i: number): boolean {
  if (l.steg === null || l.linje === null) return false
  const s = regler.steg[l.steg]
  const r = Math.floor(i / 3)
  const k = i % 3
  return (s.schack ? (r + k) % 2 : s.ax === 'r' ? r : k) === l.linje
}

/** Svaren som är strukna så långt i uppspelningen. */
export function strukna(regler: MatrisRegler, l: Lage): boolean[] | null {
  if (l.steg === null) return null
  const visade = regler.steg.slice(0, l.steg + (l.klar ? 1 : 0))
  return regler.steg[0].stryk.map((_, i) => visade.some((s) => s.stryk[i]))
}

const ORDLISTA: [RegExp, string, string][] = [
  [/medurs/, 'Medurs', 'åt samma håll som visarna på en klocka.'],
  [/moturs/, 'Moturs', 'åt motsatt håll mot visarna på en klocka.'],
  [/\bgrader\b/, 'Grader', '90 grader är ett kvarts varv, 45 grader är hälften så mycket.'],
  [/halvt varv/, 'Ett halvt varv', 'figuren hamnar upp och ned.'],
  [/fyllning/i, 'Fyllning', 'färgen inuti en form: vit, grå eller mörk.'],
  [/fält/, 'Fält', 'en av de nio små kvadraterna inuti figuren.'],
  [/speglas/, 'Speglas', 'figuren vänds som i en spegel.'],
  [/kolumn/, 'Kolumn', 'tre rutor under varandra.'],
  [/\brad(en)?\b/, 'Rad', 'tre rutor bredvid varandra.'],
]

const lugn = () => typeof window === 'undefined' || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Tiden varje rad, kolumn eller grupp lyser. */
const PER_LINJE = 1300

export function RegelSteg({ nyckel, regler, misstag }: { nyckel: string; regler: MatrisRegler; misstag?: string | null }) {
  const { steg, lika } = regler
  const lage = useRegelLage(nyckel)
  const klockor = useRef<ReturnType<typeof setTimeout>[]>([])
  const ref = useRef<HTMLDivElement | null>(null)

  const stopp = useCallback(() => {
    klockor.current.forEach(clearTimeout)
    klockor.current = []
  }, [])
  useEffect(
    () => () => {
      stopp()
      satt(nyckel, null)
    },
    [nyckel, stopp]
  )

  // Brädet ska synas när reglerna visas, också där förklaringen är längre än skärmen.
  const framMedBradet = () => {
    const brade = [...document.querySelectorAll<HTMLElement>('[data-matris-nyckel]')].find((e) => e.dataset.matrisNyckel === nyckel)
    const b = brade?.getBoundingClientRect()
    if (!brade || !b) return
    // I artiklarna ligger sidhuvudet fast överst: brädets scroll-margin är dess höjd.
    const huvud = parseFloat(getComputedStyle(brade).scrollMarginTop) || 0
    if (b.top >= huvud && b.bottom <= window.innerHeight) return
    brade.scrollIntoView?.({ block: 'nearest', behavior: lugn() ? 'auto' : 'smooth' })
  }

  const visaSteg = (n: number, sedan?: () => void) => {
    stopp()
    const ordning = steg[n].schack ? [1, 0] : [0, 1, 2]
    const sista = ordning[ordning.length - 1]
    if (lugn()) {
      satt(nyckel, { steg: n, linje: sista, klar: true })
      return
    }
    satt(nyckel, { steg: n, linje: ordning[0], klar: false })
    ordning.slice(1).forEach((l, j) => klockor.current.push(setTimeout(() => satt(nyckel, { steg: n, linje: l, klar: false }), (j + 1) * PER_LINJE)))
    const slut = ordning.length * PER_LINJE
    klockor.current.push(setTimeout(() => satt(nyckel, { steg: n, linje: sista, klar: true }), slut - 300))
    if (sedan) klockor.current.push(setTimeout(sedan, slut + 1400))
  }

  const spela = () => {
    framMedBradet()
    if (lugn()) return visaSteg(0)
    const nasta = (n: number): void => {
      if (n < steg.length) visaSteg(n, () => nasta(n + 1))
      else satt(nyckel, null)
    }
    nasta(0)
  }

  // I panelen på mobilen rullar stegen för sig: håll det som visas framme.
  useEffect(() => {
    if (lage.steg === null) return
    const knapp = ref.current?.querySelector<HTMLElement>(`[data-regel-nr="${lage.steg}"]`)
    const lada = knapp?.closest<HTMLElement>('[data-panel] [data-forklaring-kropp]')
    if (!knapp || !lada || lada.scrollHeight <= lada.clientHeight) return
    lada.scrollTop += knapp.getBoundingClientRect().top - lada.getBoundingClientRect().top - 4
  }, [lage.steg])

  const allt = `${steg.map((s) => `${s.rubrik} ${s.text}`).join(' ')} ${misstag ?? ''}`
  const ord = ORDLISTA.filter(([r]) => r.test(allt))
  const flera = steg.length > 1
  return (
    <div ref={ref} data-matris-steg>
      <button type="button" onClick={spela} className="tarn-flik m8-spela" data-regel-spela>
        {flera ? 'Visa reglerna på bilden' : 'Visa regeln på bilden'}
      </button>
      <ol className="m-0 mt-2 grid list-none gap-1 p-0" aria-label={flera ? 'Reglerna i uppgiften' : 'Regeln i uppgiften'}>
        {steg.map((s, i) => (
          <li key={i} className="m-0">
            <button
              type="button"
              aria-pressed={lage.steg === i}
              onClick={() => {
                framMedBradet()
                visaSteg(i)
              }}
              className="tarn-steg"
              data-regel-nr={i}
            >
              <b>{flera ? `${i + 1}. ${s.rubrik}` : s.rubrik}</b>
              <span>{s.text}</span>
            </button>
          </li>
        ))}
      </ol>
      {lika ? <p className="m-0 mt-1.5 px-3 text-[14px] leading-[20px]">{lika}</p> : null}
      {ord.length ? (
        <div className="mt-2.5 px-3 text-[13px] leading-[19px]" data-ordlista>
          <p className="m-0 font-bold">Ord i förklaringen</p>
          {ord.map(([, namn, betyder]) => (
            <p key={namn} className="m-0">
              <b>{namn}:</b> {betyder}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** Frågans facit i ramens form, samma i alla lägen. Frågor utan steg (äldre banker) får regeln som text. */
export function matrisFacit(
  nyckel: string,
  g: { rattVisat: number; regel: string | null; regler?: MatrisRegler | null; misstag: string | null },
  valt: number | null,
  correct = valt === g.rattVisat
): RamFacit {
  const misstag = correct ? null : g.misstag || null
  const bas = { ratt: g.rattVisat, correct, misstag }
  if (!arRegler(g.regler)) return { ...bas, regel: g.regel || null }
  return { ...bas, regel: null, data: g.regler, detalj: <RegelSteg nyckel={nyckel} regler={g.regler} misstag={misstag} /> }
}
