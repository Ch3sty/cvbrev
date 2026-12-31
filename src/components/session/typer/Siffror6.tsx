'use client'

/**
 * Siffror och tabeller från underlagsversion 6 (2026-12-30): underlaget på det
 * mörka brädet, sex svarssätt (välj, peka ut, skriv, fyll i, ställ in, ordna)
 * och uträkningen steg för steg.
 *
 * Efter svaret lyses talen upp i underlaget och flyttas ner till uträkningen
 * på brädet. Allt som rör sig beror bara på t (0 till 1), så det går att spela,
 * dra fram och tillbaka eller trycka på ett steg. Brädet står i ramens
 * underlag, stegen i domen och svaret i uppgiften: de delar läge här, per
 * uppgift. Med minskad rörelse visas slutbilden. På telefonen visas ett steg i
 * taget i panelen (samma form som Verbal5).
 *
 * Bilden är HTML och SVG som text ur numeriskV6/rita.ts, bara ur banken; det
 * som skrivs in är siffror. Facit kommer med domen, aldrig före svaret.
 */

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent } from 'react'
import { useRubrikTagg } from '@/components/tests/RubrikTagg'
import { fel6, kodOrdning, kodTal, ordningUrKod, talUrKod } from '@/lib/numeriskV6/kod'
import { esc, med, mjukt, NB, ord, plan, ritaUnderlag, snyggt, tabellik, tal, type Plan6 } from '@/lib/numeriskV6/rita'
import type { Facit6, Fraga6, Underlag6 } from '@/lib/numeriskV6/typer'
import type { ForklaringInnehallProps, UppgiftProps } from '../typ'
import { BOKSTAV, KLOSS, tillstandFor, type Tillstand } from '../Svarskort'
import { lasVnData } from './Siffror'
import { TillFragan } from './Verbal5'
import { useStegOrd } from '@/components/session/StegOrd'
import type { VnU } from './Vn'

export const arNum6 = (u: Pick<VnU, 'underlag' | 'fraga6'>): boolean => Boolean(u.underlag.num6 && u.fraga6)

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect
const lugn = () => typeof window === 'undefined' || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
const klamp = (x: number) => Math.max(0, Math.min(1, x))
const mjukGang = (p: number) => 1 - (1 - p) ** 3

/* ------------------------------------------------------ Läget, per uppgift */

interface Lage {
  /** Var i förklaringen brädet står. */
  t: number
  gar: boolean
  /** Det som är skrivet i eller inställt för den dolda rutan. */
  text?: string
  varde?: number | null
}
const START: Lage = { t: 1, gar: false }
const lagen = new Map<string, Lage>()
const lyssnare = new Set<() => void>()
const ramar = new Map<string, number>()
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
  cancelAnimationFrame(ramar.get(n) ?? 0)
  ramar.delete(n)
}
const glom = (n: string) => {
  stoppa(n)
  lagen.delete(n)
}
/** Spelar från ett läge till ett annat, eller hoppar när rörelser är avstängda. */
function spela(n: string, fran: number, mal: number, tot: number) {
  stoppa(n)
  if (lugn()) return satt(n, { t: mal, gar: false })
  const ms = Math.max(500, (mal - fran) * Math.min(tot * 560, 14000))
  const s = performance.now()
  const steg = (nu: number) => {
    const p = klamp((nu - s) / ms)
    if (p < 1) ramar.set(n, requestAnimationFrame(steg))
    else ramar.delete(n)
    satt(n, { t: fran + (mal - fran) * p, gar: p < 1 })
  }
  satt(n, { t: fran, gar: true })
  ramar.set(n, requestAnimationFrame(steg))
}

/* -------------------------------------------------- Uträkningen på brädet */

function remsa(P: Plan6, g: Facit6): string {
  const lista = Boolean(g.lista)
  const lang = P.rader.some((r) => r.tok.map((x) => x.t).join('').length + (r.namn ? r.namn.length + 8 : 0) > 24)
  const rader = P.rader.map((r, i) => {
    const tok = r.tok.map((x, k) => `<span class="n6-tk${x.o ? ' op' : ''}${x.t === '(' ? ' v' : x.t === ')' ? ' h' : ''}" data-tk="${i}-${k}">${esc(x.t)}</span>`).join('')
    const res = r.res ? `<span class="n6-res" data-res="${i}"><i>${r.ung ? '≈' : '='}</i> <b>${esc(r.res)}</b></span>` : ''
    return `<div class="n6-rad${!lista && i === P.rader.length - 1 ? ' sist' : ''}">${lista ? `<em data-rang="${i}"></em><span class="namn">${esc(r.namn)}</span>` : ''}${tok}${res}</div>`
  })
  return `<div class="n6-remsa${P.rader.length > 4 || lang ? ' tat' : ''}">${rader.join('')}</div>`
}

const alla = (el: Element, s: string) => [...el.querySelectorAll<HTMLElement>(s)]
const mitt = (e: Element) => {
  const r = e.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

/** Flyttar stapeln i den färdiga bilden utan att rita om den. */
function stapelTill(g: SVGGElement, v: number, text: string, ditt: number | null) {
  const s = g.ownerSVGElement!
  const [H, T, M] = [Number(s.dataset.h), Number(s.dataset.t), Number(s.dataset.m)]
  const y = H - (H - T) * klamp(v / M)
  const [x0, b] = [Number(g.dataset.x), Number(g.dataset.b)]
  const et = g.querySelector('.n6-et')!
  const ev = g.querySelector('.n6-ev')!
  const lw = Math.max(text.length * Number(ev.getAttribute('font-size')) * 0.6 + 8, 20)
  const satter = (e: Element, a: Record<string, number>) => Object.entries(a).forEach(([k, z]) => e.setAttribute(k, String(z)))
  satter(g.querySelector('.n6-pil')!, { y, height: H - y })
  satter(et, { y: y - 24, x: x0 + b / 2 - lw / 2, width: lw })
  satter(ev, { y: y - 8.5 })
  ev.textContent = text
  if (ditt === null) return
  let d = s.querySelector('.n6-ditt')
  if (!d) {
    d = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    d.setAttribute('class', 'n6-ditt')
  }
  if (ditt < v) {
    d.setAttribute('data-inne', '')
    s.append(d)
  } else s.insertBefore(d, g)
  const yd = H - (H - T) * klamp(ditt / M)
  satter(d, { x: x0 + 2, width: b - 4, y: yd, height: Math.max(0, H - yd), rx: 6 })
}

/** Målar läget t på brädet: vilka tal som lyser, vad som flyger och vad som är framme. */
function mala(el: HTMLElement, u: Underlag6, g: Facit6, P: Plan6, t: number, ditt: number | null) {
  const T = t * P.tot
  const B = el.getBoundingClientRect()
  const cellen = (r: string) => alla(el, `[data-ref="${r}"]`)
  const flyg: string[] = []
  const flytta = (fran: Element, till: Element, p: number, text: string, klass = '') => {
    const [a, b, z] = [mitt(fran), mitt(till), mjukGang(p)]
    flyg.push(`<span${klass} style="left:${a.x + (b.x - a.x) * z - B.left}px;top:${a.y + (b.y - a.y) * z - B.top}px">${esc(text)}</span>`)
  }
  alla(el, '.las,.akt,.ratt').forEach((e) => e.classList.remove('las', 'akt', 'ratt'))
  for (const e of P.h) {
    const p = klamp((T - e.a) / (e.b - e.a))
    if (e.s === 'las') {
      if (p > 0) cellen(e.r!).forEach((c) => c.classList.add('las'))
    } else if (e.s === 'visa' || e.s === 'flyg') {
      const tk = el.querySelector<HTMLElement>(`[data-tk="${e.i}-${e.k}"]`)
      if (!tk) continue
      tk.style.opacity = String(e.s === 'visa' ? p : p >= 1 ? 1 : 0)
      if (e.s === 'visa' || p <= 0 || !e.t) continue
      const fran = e.t.ref ? cellen(e.t.ref) : alla(el, `[data-res="${(e.t.steg ?? 1) - 1}"] b`)
      if (t < 1 && T <= (g.lista ? e.b + 0.5 : P.M[e.i! + 2]) - 1e-6) fran.forEach((c) => c.classList.add('akt'))
      const kalla = fran[fran.length - 1]
      if (p < 1 && kalla) flytta(kalla.querySelector('.n6-ev') ?? kalla, tk, p, e.t.t)
    } else if (e.s === 'res') {
      const r = el.querySelector<HTMLElement>(`[data-res="${e.i}"]`)
      if (!r) continue
      r.style.opacity = String(p)
      if (p > 0 && !g.lista && e.i === P.rader.length - 1) r.querySelector('b')?.classList.add('ratt')
    } else if (e.s === 'rang') {
      const r = el.querySelector<HTMLElement>(`[data-rang="${e.i}"]`)
      if (!r) continue
      const peka = g.form === 'w'
      r.textContent = peka ? '' : String(e.n)
      r.style.opacity = String(peka ? 0 : p)
      r.parentElement!.classList.toggle('vinst', peka && p > 0 && e.n === 1)
    } else if (e.s === 'fyll' && g.dolj) {
      const c = cellen(g.dolj)
      const svaret = el.querySelector(`[data-res="${P.rader.length - 1}"] b`)
      const mal = c[c.length - 1]
      if (p > 0 && p < 1 && svaret && mal) flytta(svaret, mal.querySelector('.n6-ev') ?? mal, p, g.facittext, ' class="gr"')
      const bred = B.width >= SMAL
      c.forEach((x) => {
        const cell = x.classList.contains('n6-cell')
        x.classList.toggle('ratt', p >= 1)
        const text = x.querySelector('.n6-ev') ?? (cell ? x : x.querySelector('text'))
        const enhet = u.slag === 'cirkel' && (cell || bred) ? `${NB}%` : ''
        if (text) text.textContent = p >= 1 ? (tabellik(u) ? g.cell ?? '' : tal(g.facit, g.dec)) + enhet : '?'
      })
      const stapel = el.querySelector<SVGGElement>(`svg.n6-dia [data-ref="${g.dolj}"]`)
      if (stapel) stapelTill(stapel, g.facit * mjukGang(p), p >= 1 ? tal(g.facit, g.dec) : '?', ditt)
    }
  }
  el.querySelector('[data-num6-bild]')?.classList.toggle('tand', Boolean(el.querySelector('.las,.akt,.ratt')))
  const lager = el.querySelector('.n6-flyg')
  if (lager) lager.innerHTML = flyg.join('')
}

const SMAL = 560

/** Underlaget på brädet, och uträkningen under när facit har kommit. */
export function Brade6({ nyckel, u, form, g, auto = false, titel, rubrik = null }: { nyckel: string; u: Underlag6; form?: Fraga6['form']; g: Facit6 | null; auto?: boolean; titel: string; rubrik?: 'h3' | 'p' | null }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const matt = useRef<HTMLDivElement | null>(null)
  const [w, setW] = useState(0)
  const lage = useLage(nyckel)
  const P = useMemo(() => (g ? plan(g) : null), [g])

  useLayout(() => {
    const el = matt.current
    if (!el) return
    const las = () => setW((f) => (el.clientWidth > 50 && Math.abs(el.clientWidth - f) > 1 ? el.clientWidth : f))
    las()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(las)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const egen = !g && (form === 'f' || form === 't')
  const val = useMemo(
    () => ({ intro: false, varde: egen ? (form === 't' ? tal(lage.varde ?? 0) : lage.text) || '?' : '?', tal: egen ? lage.varde ?? 0 : g?.dolj ? g.facit : 0 }),
    [egen, form, g, lage.varde, lage.text]
  )
  // Före mätningen (och på servern) ritas båda formerna, och CSS väljer.
  const bredder = w ? [w] : [326, 640]
  const under = useMemo(() => (g && P ? remsa(P, g) + '<div class="n6-flyg" aria-hidden="true"></div>' : ''), [g, P])

  useLayout(() => {
    if (ref.current && g && P && w) mala(ref.current, u, g, P, lage.t, form === 't' && lage.varde != null && kodTal(lage.varde) !== kodTal(g.facit) ? lage.varde : null)
  }, [w, u, g, P, lage.t, form])

  // Spelas av sig själv när svaret kom medan uppgiften stod framme. På telefonen bara första steget.
  const spelad = useRef('')
  useLayout(() => {
    if (!g || !P || !auto || spelad.current === nyckel) return
    spelad.current = nyckel
    if (lugn()) return
    const panel = Boolean(ref.current?.closest('[data-ram-kolumn]')) && window.matchMedia('(max-width: 1023px)').matches
    spela(nyckel, 0, panel ? P.M[1] / P.tot : 1, P.tot)
  }, [g, P, auto, nyckel])

  /** Stapeln går att dra. */
  const dra = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const s = el.querySelector<SVGSVGElement>('svg.n6-dia')
    if (!s) return
    if (e.type === 'pointerdown') {
      if (!(e.target as Element).closest('.n6-st.lucka')) return
      el.setPointerCapture(e.pointerId)
    } else if (!el.hasPointerCapture(e.pointerId)) return
    const R = s.getBoundingClientRect()
    const [H, T, M] = [Number(s.dataset.h), Number(s.dataset.t), Number(s.dataset.m)]
    const y = (e.clientY - R.top) / (R.height / s.viewBox.baseVal.height)
    dragna.get(nyckel)?.(((H - y) / (H - T)) * M)
  }

  const Titel = rubrik
  return (
    <div ref={ref} className="sess-brade n6 n6-brade" data-num6-brade={nyckel} data-facit={g ? '' : undefined}>
      {Titel ? <Titel className="n6-titel">{titel}</Titel> : null}
      <p className="n6-intro">{snyggt(u.intro)}</p>
      <div ref={matt} data-num6-bild="" onPointerDown={form === 't' && !g ? dra : undefined} onPointerMove={form === 't' && !g ? dra : undefined}>
        {bredder.map((b) => (
          <div key={`${nyckel}${g ? 'f' : ''}${b}`} className={w ? undefined : b < SMAL ? 'n6-smal' : 'n6-bred'} dangerouslySetInnerHTML={{ __html: ritaUnderlag(u, b, val) }} />
        ))}
      </div>
      {under && P ? (
        <>
          <div key={nyckel} dangerouslySetInnerHTML={{ __html: under }} />
          <div className="n6-styr">
            <button type="button" className="tarn-knapp" onClick={() => (lage.gar ? (stoppa(nyckel), satt(nyckel, { gar: false })) : spela(nyckel, lage.t >= 1 ? 0 : lage.t, 1, P.tot))} data-num6-spela>
              {lage.gar ? 'Stoppa' : lage.t >= 1 ? 'Spela igen' : 'Spela'}
            </button>
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(lage.t * 1000)}
              onChange={(e) => {
                stoppa(nyckel)
                satt(nyckel, { t: Number(e.target.value) / 1000, gar: false })
              }}
              className="tarn-reglage"
              aria-label="Uträkningen, från början till svaret"
            />
          </div>
        </>
      ) : null}
    </div>
  )
}

/** Mottagaren av dragningen i stapeln, per uppgift. */
const dragna = new Map<string, (v: number) => void>()

export function UnderlagNum6({ u, titel, genomgang, facitData }: { u: VnU; titel: string; genomgang?: boolean; facitData?: unknown }) {
  const g = lasVnData(facitData)?.num6 ?? null
  const Titel = useRubrikTagg() === 'p' ? 'p' : 'h3'
  // Uppgiften stod framme utan facit: då spelas uträkningen upp när facit kommer.
  const obesvarad = useRef<string | null>(null)
  useEffect(() => {
    if (!g) obesvarad.current = u.nyckel
  }, [g, u.nyckel])
  return (
    <section aria-label={titel} data-num6={u.nyckel} data-vn-underlag="siffror" data-genomgang={genomgang ? '' : undefined}>
      <Brade6 nyckel={u.nyckel} u={u.underlag.num6!} form={u.fraga6?.form} g={g} auto={!genomgang && obesvarad.current === u.nyckel} titel={titel} rubrik={Titel} />
      {genomgang || g ? null : <TillFragan u={u} />}
    </section>
  )
}

/* ------------------------------------------------------------------- Svaren */

/** Talet och en lång enhet får stå på var sin rad. */
const brytbar = (x: string) => {
  const m = /^(\S+(?:[\s\u00a0]\d{3})*)[\s\u00a0](\D{4,})$/.exec(x)
  return m ? `${m[1]} ${m[2]}` : x.replace(/ /g, NB)
}
/** Hur många svar som får plats på en rad. */
const klass = (a: string[]) => {
  const m = Math.max(...a.map((x) => x.length))
  return m <= 5 && !a.some((x) => /[a-zå-ö]/i.test(x)) ? 'k5' : m <= 8 ? 'k3' : 'k2'
}
const under = (t: Tillstand, ditt: boolean) => (t === 'ratt' ? (ditt ? 'rätt, ditt svar' : 'rätt svar') : t === 'fel' ? 'ditt svar' : '')

type Falt = { u: VnU; vald: number | null; last: boolean; onValj?: (i: number | null) => void }

function Valj({ u, vald, facit, efterFel, last, onValj }: Falt & { facit: number | null; efterFel?: boolean }) {
  const peka = u.fraga6!.form === 'w'
  const texter = u.alternativ.map((a) => a.text)
  return (
    <div role="radiogroup" aria-label="Ditt svar" className={`n6-svar ${peka ? 'namn' : klass(texter)}`}>
      {texter.map((x, i) => {
        const t = tillstandFor(i, vald, facit)
        const ditt = facit != null && vald === i
        const e = facit != null ? under(t, ditt) : ''
        return (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={t === 'vald' || t === 'fel' || (t === 'ratt' && ditt)}
            aria-label={[x, e].filter(Boolean).join(', ')}
            disabled={last}
            onClick={() => onValj?.(i)}
            data-tillstand={t}
            data-efter-fel={efterFel && t === 'ratt' ? '' : undefined}
            data-svar={BOKSTAV(i)}
            className={KLOSS}
          >
            {peka ? mjukt(x) : brytbar(x)}
            {e ? <small>{e}</small> : null}
          </button>
        )
      })}
    </div>
  )
}

const parse = (s: string): number | null => {
  const t = s.replace(/[\s\u00a0]/g, '').replace(/,$/, '').replace(',', '.')
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null
}
const grupperat = (s: string) => {
  const [h, d] = s.split(',')
  return h.replace(/\B(?=(\d{3})+$)/g, NB) + (d === undefined ? '' : `,${d}`)
}
const enhetOrd = (e: string) => (e === 'kr' ? 'kronor' : e === '%' ? 'procent' : e === 'tkr' ? 'tusen kronor' : e === 'mkr' ? 'miljoner kronor' : e === 'st' ? 'antal' : e)

/** Det som räknas i antal: "antal kunder", inte "i kunder". */
const ANTAL = new Set(['kunder', 'personer', 'medlemmar', 'hundar', 'portioner', 'klick', 'utlån'])

/** Skriv talet. Fältet tar också emot tangentbordet, men öppnar inte telefonens. */
function Skriv({ u, vald, onValj }: Falt) {
  const f = u.fraga6!
  const [text, setText] = useState(() => (vald === null ? '' : tal(talUrKod(vald), undefined).replace('.', ',')))
  useEffect(() => {
    if (f.form === 'f') satt(u.nyckel, { text })
  }, [f.form, u.nyckel, text])
  const nytt = (s: string) => {
    let r = s.replace(/[^\d,.]/g, '').replace('.', ',')
    const k = r.indexOf(',')
    if (k >= 0) r = r.slice(0, k + 1) + r.slice(k + 1).replace(/,/g, '').slice(0, 2)
    if (r[0] === ',') r = `0${r}`
    r = r.slice(0, 9)
    setText(grupperat(r))
    const v = parse(r)
    if (v !== null || vald !== null) onValj?.(v === null ? null : kodTal(v))
  }
  return (
    <div className="t6-skriv n6-skriv" data-num6-skriv>
      <div className="t6-falt">
        <label>
          {!f.enhet ? 'Ditt svar' : ANTAL.has(f.enhet) ? `Ditt svar, antal ${f.enhet}` : f.enhet === 'st' ? 'Ditt svar, antal' : `Ditt svar, i ${enhetOrd(f.enhet)}`}
          <input
            type="text"
            inputMode="none"
            autoComplete="off"
            maxLength={12}
            value={text}
            data-akt=""
            onChange={(e) => nytt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter') return
              e.preventDefault()
              document.querySelector<HTMLButtonElement>('[data-primar="svara"]:not(:disabled)')?.click()
            }}
          />
        </label>
      </div>
      <div className="t6-siff" role="group" aria-label="Sifferknappar">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', 'bort'].map((s) => (
          <button key={s} type="button" onClick={() => nytt(s === 'bort' ? text.replace(/[\s\u00a0]/g, '').slice(0, -1) : text + s)} aria-label={s === ',' ? 'Kommatecken' : undefined} data-ord={s === 'bort' ? '' : undefined}>
            {s === 'bort' ? 'Radera' : s}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Ställ in stapeln eller delen: plus, minus, reglaget eller dra i stapeln. */
function Stall({ u, vald, onValj }: Falt) {
  const f = u.fraga6!
  const { max, hopp: steg } = f.stall!
  const v = vald === null ? 0 : talUrKod(vald)
  const nytt = (x: number) => {
    const y = Math.round(Math.max(0, Math.min(max, Math.round(x / steg) * steg)) * 100) / 100
    if (y !== v) onValj?.(y === 0 ? null : kodTal(y))
  }
  useEffect(() => satt(u.nyckel, { varde: v }), [u.nyckel, v])
  const senast = useRef(nytt)
  senast.current = nytt
  useEffect(() => {
    dragna.set(u.nyckel, (x) => senast.current(x))
    return () => void dragna.delete(u.nyckel)
  }, [u.nyckel])
  const text = med(tal(v), f.enhet)
  return (
    <div data-num6-stall>
      <output className="n6-ut-tal">{text}</output>
      <div className="n6-stall">
        <button type="button" className="t6-lugn" onClick={() => nytt(v - steg)} aria-label={`Minska med ${tal(steg)}`} data-num6-minus>
          −
        </button>
        <input type="range" min={0} max={max} step={steg} value={v} onChange={(e) => nytt(Number(e.target.value))} aria-label={`Värdet, i ${enhetOrd(f.enhet)}`} aria-valuetext={text} />
        <button type="button" className="t6-lugn" onClick={() => nytt(v + steg)} aria-label={`Öka med ${tal(steg)}`} data-num6-plus>
          +
        </button>
      </div>
    </div>
  )
}

/** Tryck på namnen i ordning. Ett tryck till tar bort namnet och de efter. */
function Ordna({ u, vald, onValj }: Falt) {
  const namn = u.fraga6!.namn!
  const [val, setVal] = useState<number[]>(() => (vald === null ? [] : ordningUrKod(vald)))
  const nytt = (ny: number[]) => {
    setVal(ny)
    if (ny.length === namn.length) onValj?.(kodOrdning(ny))
    else if (vald !== null) onValj?.(null)
  }
  return (
    <div data-num6-ordna>
      <div role="group" aria-label="Tryck på namnen i ordning" className="n6-svar namn ordna">
        {namn.map((x, i) => {
          const k = val.indexOf(i)
          return (
            <button
              key={i}
              type="button"
              aria-pressed={k >= 0}
              aria-label={k >= 0 ? `${x}, plats ${k + 1}` : x}
              onClick={() => nytt(k >= 0 ? val.slice(0, k) : [...val, i])}
              data-tillstand={k >= 0 ? 'vald' : 'neutral'}
              className={KLOSS}
            >
              <em aria-hidden="true">{k >= 0 ? k + 1 : ''}</em>
              <span>{mjukt(x)}</span>
            </button>
          )
        })}
      </div>
      <button type="button" className="t6-lugn n6-om" disabled={!val.length} onClick={() => nytt([])}>
        Börja om
      </button>
    </div>
  )
}

export function UppgiftNum6(p: UppgiftProps<VnU> & { eyebrow: string }) {
  return <Uppgiften key={p.u.nyckel} {...p} />
}

function Uppgiften({ u, vald, facit, efterFel, onValj, last, eyebrow }: UppgiftProps<VnU> & { eyebrow: string }) {
  const Rubrik = useRubrikTagg()
  const f = u.fraga6!
  const klar = facit != null
  useEffect(() => () => glom(u.nyckel), [u.nyckel])
  const falt = { u, vald, last, onValj }
  return (
    <div className="n6 n6-uppgift flex flex-col gap-3 lg:gap-5" data-vn-uppgift={u.nyckel} data-num6-form={f.form}>
      <div>
        <p className="text-ey uppercase text-ink-3">{eyebrow}</p>
        <Rubrik
          tabIndex={-1}
          data-uppgift-rubrik
          className="mt-1 font-sess-display text-[20px] font-extrabold leading-[25px] tracking-[-.01em] text-ink-1 outline-none [text-wrap:pretty] lg:mt-2 lg:text-[24px] lg:leading-[30px]"
        >
          {snyggt(u.text)}
        </Rubrik>
        {klar ? null : <p className="mt-1 text-[14px] leading-5 text-ink-2 lg:text-[15px] lg:leading-[22px]">{snyggt(f.under)}</p>}
      </div>
      {f.form === 'v' || f.form === 'w' ? (
        <Valj {...falt} facit={facit} efterFel={efterFel} />
      ) : klar ? null : last ? (
        vald === null ? null : <p className="text-[15px] font-semibold leading-[22px] text-ink-1">{egetSvar(f, vald)}</p>
      ) : f.form === 't' ? (
        <Stall {...falt} />
      ) : f.form === 'r' ? (
        <Ordna {...falt} />
      ) : (
        <Skriv {...falt} />
      )}
    </div>
  )
}

/* -------------------------------------------------------------- Förklaringen */

/** Svaret i ord: "115 kr" eller namnen i ordning. */
export function svarText6(f: Fraga6, vald: number): string {
  if (f.form === 'r') return ordningUrKod(vald).map((i) => f.namn?.[i] ?? '').join(', ')
  return med(tal(talUrKod(vald)), f.enhet)
}
const egetSvar = (f: Fraga6, vald: number) => (f.form === 'r' ? `Din ordning: ${svarText6(f, vald)}.` : `Ditt svar: ${svarText6(f, vald)}.`)

/** Vad det egna svaret beror på. Tomt för rätt svar. */
export function felRad6(f: Fraga6, g: Facit6, valt: number | null): string | null {
  if (valt === null) return null
  const fel = fel6(g, valt)
  if (fel) return snyggt(fel.text)
  return f.form === 'v' || f.form === 'w' || f.form === 'r' ? null : 'Vi känner inte igen felet i det talet. Jämför din uträkning med stegen här nedanför.'
}

export function ForklaringNum6({ u, facit, valt, plats }: ForklaringInnehallProps<VnU>) {
  const stegOrd = useStegOrd()
  const g = lasVnData(facit.data)?.num6 ?? null
  const num = u.underlag.num6
  const lage = useLage(u.nyckel)
  const ref = useRef<HTMLDivElement | null>(null)
  const P = useMemo(() => (g ? plan(g) : null), [g])
  const S = useMemo(() => (g && num ? ord(g, num) : []), [g, num])
  if (!g || !num || !P || !u.fraga6) return null
  const f = u.fraga6
  const fri = f.form !== 'v' && f.form !== 'w'
  const fel = facit.correct ? null : felRad6(f, g, valt)
  const T = lage.t * P.tot
  const nu = Math.max(0, P.M.findIndex((m, i) => i > 0 && T <= m + 1e-6) - 1)

  /** Spelar steget, och rullar fram brädet när panelen eller sidan döljer det. */
  const visa = (i: number) => {
    spela(u.nyckel, P.M[i] / P.tot, P.M[i + 1] / P.tot, P.tot)
    const brade = [...document.querySelectorAll<HTMLElement>('[data-num6-brade]')].find((e) => e.dataset.num6Brade === u.nyckel)
    const mal = (i === 0 ? brade?.querySelector('[data-num6-bild]') : brade?.querySelector('.n6-remsa'))?.getBoundingClientRect()
    if (!brade || !mal) return
    const panel = ref.current?.closest<HTMLElement>('[data-panel]')
    const main = brade.closest('main')
    const rullar = main && main.scrollHeight > main.clientHeight + 4 && getComputedStyle(main).overflowY !== 'visible' ? main : null
    const tak = (rullar ? rullar.getBoundingClientRect().top : 0) + 8
    const golv = (panel && getComputedStyle(panel).position === 'sticky' ? window.innerHeight - panel.offsetHeight : window.innerHeight) - 8
    if (mal.top >= tak && mal.bottom <= golv) return
    ;(rullar ?? window).scrollBy?.({ top: mal.bottom - mal.top > golv - tak || i === 0 ? mal.top - tak : mal.bottom - golv, behavior: lugn() ? 'auto' : 'smooth' })
  }

  return (
    <div ref={ref} className="v5-los n6-los" data-num6-steg={nu + 1} data-num6-sist={nu === S.length - 1 ? '' : undefined} data-ett-i-taget={plats === 'svar' ? '' : undefined}>
      {fel || (fri && !facit.correct && valt !== null) ? (
        <p className="n6-varfor" data-num6-fel>
          {fri && valt !== null ? <b>{egetSvar(f, valt)} </b> : null}
          {fel}
        </p>
      ) : null}
      <ol aria-label="Så räknar du">
        {S.map((s, i) => (
          <li key={i} data-nu={i === nu ? '' : undefined}>
            <button type="button" className="tarn-steg" aria-pressed={i === nu && lage.t < 1} onClick={() => visa(i)}>
              <b>{`${i + 1}. ${s.rubrik}`}</b>
              {s.rader.map((r, k) => (
                <span key={k}>{r}</span>
              ))}
            </button>
          </li>
        ))}
      </ol>
      {g.genvag ? (
        <p className="n6-genvag">
          <b>Snabbare i huvudet:</b> {snyggt(g.genvag)}
        </p>
      ) : null}
      {plats === 'svar' ? (
        <div className="v5-styr">
          <button type="button" className="tarn-flik" disabled={nu === 0} onClick={() => visa(nu - 1)} data-num6-bak>
            Tillbaka
          </button>
          <button type="button" className="tarn-flik" onClick={() => visa(nu >= S.length - 1 ? 0 : nu + 1)} data-num6-fram>
            {nu >= S.length - 1 ? stegOrd.igen : stegOrd.nasta}
          </button>
        </div>
      ) : null}
    </div>
  )
}
