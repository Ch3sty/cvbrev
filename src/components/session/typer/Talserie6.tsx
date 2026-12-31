'use client'

/**
 * Talserierna i bankversion 6: ett tal sist, ett tal i mitten eller två tal,
 * samma uppgift i alla lägen. De äldre frågorna ritas av TalserieUppgift i
 * Steg2.tsx.
 *
 *   Före svaret   raden på brädet och fem tal. Två tal: första trycket fyller
 *                 ruta 1, nästa ruta 2, ett tryck till tar bort. I träningen
 *                 finns ledtråden och "Skriv själv" med siffertangenter.
 *   Facit, bred   raden med bågarna, Spela, reglage och tre steg som knappar.
 *   Facit, smal   under 560 px: raden står kvar som i frågan och lösningen
 *                 bläddras fram i tre steg med texten i brädet.
 *
 * Gränsen gäller brädets bredd, inte fönstrets: samma uppgift står i ramen,
 * i listan, i artiklarnas provruta och på det publika resultatet. Frågan
 * ritas i båda formerna och en container query väljer, så att servern och
 * webbläsaren ger samma bild och ingenting hoppar.
 *
 * Domen (Talserie6Dom) säger vad det egna svaret beror på. Bilden är SVG som
 * text ur m6/rita.ts, bara tal ur banken.
 */

import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  FORM_FRAGA,
  FORM_UNDER,
  arSkrivet,
  hela,
  kodaSkrivet,
  kodaSvar,
  luckor,
  m,
  misstag6,
  rita,
  ritaSmal,
  stegHtml,
  stegtid,
  talUrSvar,
  tidslinje,
  type Facit6,
  type Fraga6,
  type Visad6,
} from '@/lib/talserierV1/m6/rita'
import { hallIhop } from '@/lib/talserierV1/m6/hall-ihop'
import { useRubrikTagg } from '@/components/tests/RubrikTagg'
import { BOKSTAV, KLOSS, type Tillstand } from '../Svarskort'
import type { RamFacit } from '../typ'
import { useStegOrd } from '@/components/session/StegOrd'
import { LedtradKontext } from './ledtrad'

const SMAL = 560
const lugn = () => typeof window === 'undefined' || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect
const smalaKolumner = (n: number) => (n > 5 ? Math.ceil(n / 2) : n)

export const arF6 = (v: unknown): v is Visad6 => !!v && typeof v === 'object' && Array.isArray((v as Visad6).rad)
export const arG6 = (d: unknown): d is Facit6 => arF6(d) && Array.isArray((d as unknown as Facit6).steg)

/** Brädets bredd: smalt eller brett. Mäts före första bilden, så att facit aldrig byter form efteråt. */
function useSmal() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [smal, setSmal] = useState(false)
  useLayout(() => {
    const el = ref.current
    if (!el) return
    const las = () => setSmal(el.clientWidth > 0 && el.clientWidth < SMAL)
    las()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(las)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, smal }
}

const Bild = ({ svg, className }: { svg: string; className?: string }) => <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />

/** Raden som fråga, med de egna talen i rutorna. */
export function Rad6({ v, fyllt }: { v: Fraga6; fyllt?: (number | null)[] | null }) {
  return (
    <>
      <Bild className="t6-bred" svg={rita(v, { fyllt })} />
      <Bild className="t6-smal" svg={rita(v, { fyllt, cols: smalaKolumner(v.rad.length) })} />
    </>
  )
}

/** Ett värde som löper från ett tal till ett annat, eller hoppar när rörelser är avstängda. */
function useSpel(start: number) {
  const [t, setT] = useState(start)
  const [gar, setGar] = useState(false)
  const ram = useRef(0)
  const stopp = useCallback(() => {
    cancelAnimationFrame(ram.current)
    setGar(false)
  }, [])
  useEffect(() => () => cancelAnimationFrame(ram.current), [])
  const till = useCallback((fran: number, mal: number, tid: number) => {
    cancelAnimationFrame(ram.current)
    if (lugn()) {
      setT(mal)
      return
    }
    setT(fran)
    setGar(true)
    const s = performance.now()
    const steg = (nu: number) => {
      const p = Math.min(1, Math.max(0, (nu - s) / tid))
      setT(fran + (mal - fran) * p)
      if (p < 1) ram.current = requestAnimationFrame(steg)
      else setGar(false)
    }
    ram.current = requestAnimationFrame(steg)
  }, [])
  return { t, setT, gar, till, stopp }
}

/** Facit på bred skärm: bågarna, reglaget och stegen. */
function FacitBred({ g, auto }: { g: Facit6; auto: boolean }) {
  const tl = useMemo(() => tidslinje(g), [g])
  const M = [0, tl.a / tl.tot, (tl.a + tl.b) / tl.tot, 1]
  const { t, setT, gar, till, stopp } = useSpel(auto && !lugn() ? 0 : 1)
  const spela = (fran: number, mal: number) => till(fran, mal, Math.max(500, (mal - fran) * tl.tot * 430))
  useEffect(() => {
    if (auto) spela(0, 1)
    // Spelas en gång, när svaret kom.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const nu = t <= 0 ? -1 : t <= M[1] + 1e-6 ? 0 : t <= M[2] + 1e-6 ? 1 : 2
  return (
    <>
      <div className="sess-brade t6-brade" data-tal6-brade data-talrad-kort data-facit="bred">
        <Bild svg={rita(g, { facit: true, t })} />
        <div className="t6-styr">
          <button type="button" className="tarn-knapp" onClick={() => (gar ? stopp() : spela(t >= 1 ? 0 : t, 1))} data-tal6-spela>
            {gar ? 'Stoppa' : t >= 1 ? 'Spela igen' : 'Spela'}
          </button>
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(t * 1000)}
            onChange={(e) => {
              stopp()
              setT(Number(e.target.value) / 1000)
            }}
            className="tarn-reglage"
            aria-label="Förklaringen, från frågan till svaret"
          />
        </div>
      </div>
      <ol className="t6-steg" aria-label="Så löser du uppgiften">
        {g.steg.map(([rubrik, text], i) => (
          <li key={i}>
            <button type="button" aria-pressed={i === nu} onClick={() => spela(M[i], M[i + 1])} className="tarn-steg" data-tal6-steg={i + 1}>
              <b>
                {i + 1}. {rubrik}
              </b>
              <span dangerouslySetInnerHTML={{ __html: stegHtml(text) }} />
            </button>
          </li>
        ))}
      </ol>
    </>
  )
}

/** Facit på smal skärm: ett steg i taget, texten i brädet. Alla steg har samma höjd. */
function FacitSmal({ g, auto }: { g: Facit6; auto: boolean }) {
  const stegOrd = useStegOrd()
  const { t: nu, setT, till, stopp } = useSpel(auto ? (lugn() ? 1 : 0) : 3)
  const spela = (s: number) => till(s - 1 + 0.0001, s, stegtid(g, s))
  useEffect(() => {
    if (auto) spela(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const steg = Math.max(1, Math.ceil(nu - 1e-6))
  return (
    <div className="sess-brade t6-brade" data-tal6-brade data-talrad-kort data-facit="smal">
      <Bild svg={ritaSmal(g, { nu })} />
      <ol className="t6-stegs" aria-label="Så löser du uppgiften">
        {g.steg.map(([rubrik, text], i) => (
          <li key={i} data-nu={i === steg - 1 ? '' : undefined} data-tal6-steg={i + 1}>
            <b>
              {i + 1}. {rubrik}
            </b>
            <span dangerouslySetInnerHTML={{ __html: stegHtml(text) }} />
          </li>
        ))}
      </ol>
      <div className="t6-styr2">
        <button
          type="button"
          disabled={steg === 1}
          onClick={() => {
            stopp()
            setT(steg - 1)
          }}
          data-tal6-bak
        >
          Tillbaka
        </button>
        <button type="button" onClick={() => spela(steg === 3 ? 1 : steg + 1)} data-tal6-fram>
          {steg === 3 ? stegOrd.igen : stegOrd.nasta}
        </button>
      </div>
    </div>
  )
}

/** Facit med stegen, i den form som brädet har plats för. `auto`: spelas när det visas. */
export function Facit6Vy({ g, auto = false }: { g: Facit6; auto?: boolean }) {
  const { ref, smal } = useSmal()
  return (
    <div ref={ref} className="t6-facit" data-tal6-facit>
      {smal ? <FacitSmal g={g} auto={auto} /> : <FacitBred g={g} auto={auto} />}
    </div>
  )
}

/** Varför det egna svaret blev fel, en rad per ruta. Innehållet i domen. */
export function Talserie6Dom({ facit, valt }: { facit: RamFacit; valt: number | null }) {
  const g = facit.data
  if (!arG6(g) || facit.correct) return null
  const fel = misstag6(g, valt)
  if (!fel.length) {
    return (
      <p className="text-[15px] font-semibold leading-[22px]" data-tal6-fel>
        Rätt svar är {g.facit.map(m).join(' och ')}.
      </p>
    )
  }
  return (
    <div className="grid gap-2 text-[15px] leading-[22px]" data-tal6-fel>
      {fel.map((f) => (
        <p key={f.dom}>
          <b className="block font-semibold">{f.dom}</b>
          {hallIhop(f.varfor)}
        </p>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ Svaren */

function Svar({ q, facit, egna, last, tryck }: { q: Fraga6; facit: number[] | null; egna: (number | null)[]; last: boolean; tryck: (tal: number) => void }) {
  const par = q.form === 'par'
  return (
    <div role={par ? 'group' : 'radiogroup'} aria-label="Svarsalternativ" className="t6-svar" data-steg2-alternativ>
      {q.val.map((v, i) => {
        const ratt = facit ? facit.indexOf(v) : -1
        const mitt = egna.indexOf(v)
        const t: Tillstand = facit ? (ratt >= 0 ? 'ratt' : mitt >= 0 ? 'fel' : 'dampad') : mitt >= 0 ? 'vald' : 'neutral'
        const under = facit ? (ratt >= 0 ? (par ? `ruta ${ratt + 1}` : mitt >= 0 ? 'rätt, ditt svar' : 'rätt svar') : mitt >= 0 ? 'ditt svar' : '') : par && mitt >= 0 ? `ruta ${mitt + 1}` : ''
        return (
          <button
            key={v}
            type="button"
            role={par ? undefined : 'radio'}
            aria-checked={par ? undefined : mitt >= 0}
            aria-pressed={par ? mitt >= 0 : undefined}
            aria-label={[m(v), under].filter(Boolean).join(', ')}
            disabled={last}
            onClick={() => tryck(v)}
            data-tillstand={t}
            data-svar={BOKSTAV(i)}
            className={KLOSS}
          >
            {m(v)}
            {under ? <small>{under}</small> : null}
          </button>
        )
      })}
    </div>
  )
}

/** Siffertangenterna. Fälten tar också emot tangentbordet, men öppnar inte telefonens. */
function Skriv({ antal, onAndra }: { antal: number; onAndra: (tal: (number | null)[]) => void }) {
  const [text, setText] = useState<string[]>(() => Array.from({ length: antal }, () => ''))
  const [akt, setAkt] = useState(0)
  const falt = useRef<(HTMLInputElement | null)[]>([])
  const ren = (s: string) => (/^\s*[-−]/.test(s) ? '−' : '') + s.replace(/\D/g, '').slice(0, 4)
  const tal = (s: string) => (/^−?\d+$/.test(s) ? Number(s.replace('−', '-')) : null)
  const satt = (k: number, s: string) => {
    const ny = text.map((x, i) => (i === k ? s : x))
    setText(ny)
    onAndra(ny.map(tal))
  }
  const knapp = (s: string) => {
    const x = text[akt]
    satt(akt, s === 'bort' ? x.slice(0, -1) : s === '-' ? (x.startsWith('−') ? x.slice(1) : '−' + x) : ren(x + s))
  }
  return (
    <div className="t6-skriv" data-tal6-skriv>
      <div className="t6-falt">
        {text.map((x, k) => (
          <label key={k}>
            {antal > 1 ? `Ruta ${k + 1}` : 'Ditt svar'}
            <input
              ref={(el) => {
                falt.current[k] = el
              }}
              type="text"
              inputMode="none"
              autoComplete="off"
              maxLength={5}
              value={x}
              data-akt={k === akt ? '' : undefined}
              onFocus={() => setAkt(k)}
              onChange={(e) => satt(k, ren(e.target.value))}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return
                e.preventDefault()
                if (falt.current[k + 1] && text.some((y) => tal(y) === null)) falt.current[k + 1]!.focus()
                else document.querySelector<HTMLButtonElement>('[data-primar="svara"]:not(:disabled)')?.click()
              }}
            />
          </label>
        ))}
      </div>
      <div className="t6-siff" role="group" aria-label="Sifferknappar">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '0', 'bort'].map((s) => (
          <button key={s} type="button" onClick={() => knapp(s)} aria-label={s === '-' ? 'Byt mellan plus och minus' : undefined} data-ord={/\d/.test(s) ? undefined : ''}>
            {s === '-' ? '+/−' : s === 'bort' ? 'Radera' : s}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Valet mellan att välja och skriva följer med till nästa uppgift. */
let skriverSjalv = false

export interface Talserie6Props {
  nyckel: string
  v: Visad6
  vald: number | null
  /** Facit med stegen, när svaret är dömt. */
  g: Facit6 | null
  last: boolean
  onValj?: (kod: number | null) => void
}

export default function Talserie6Uppgift(p: Talserie6Props) {
  return <Uppgift6 key={p.nyckel} {...p} />
}

function Uppgift6({ nyckel, v, vald, g, last, onValj }: Talserie6Props) {
  const Rubrik = useRubrikTagg()
  const anvandLedtrad = useContext(LedtradKontext)
  const trana = !!anvandLedtrad && !!v.ledtrad
  const antal = luckor(v).length
  const par = antal === 2
  const [ledtrad, setLedtrad] = useState(false)
  const [skriv, setSkriv] = useState(() => trana && skriverSjalv)
  const [egna, setEgna] = useState<(number | null)[]>(() => talUrSvar(v, vald) ?? Array.from({ length: antal }, () => null))
  // Svaret utifrån (tillbaka till en besvarad uppgift, tangenterna) går före det halva valet här.
  const visade = talUrSvar(v, vald) ?? egna
  // Spelas av sig själv bara när svaret kom medan uppgiften stod framme.
  const foreSvaret = useRef(g == null)

  const satt = (ny: (number | null)[], skrivet = false) => {
    setEgna(ny)
    const full = ny.every((x): x is number => x !== null)
    const kod = full ? (skrivet ? kodaSkrivet(ny) : kodaSvar(v, ny)) : null
    if (kod !== null || vald !== null) onValj?.(kod)
  }
  const tryck = (tal: number) => {
    if (!par) return satt([tal])
    const k = visade.indexOf(tal)
    if (k >= 0) return satt(visade.map((x, i) => (i === k ? null : x)))
    const tom = visade.indexOf(null)
    satt(visade.map((x, i) => (i === (tom < 0 ? 1 : tom) ? tal : x)))
  }

  // Två tal: ramens tangenter väljer ett svar, här väljer de ett tal i taget.
  const tangent = useRef(tryck)
  tangent.current = tryck
  useEffect(() => {
    if (!par || last || skriv || !onValj) return
    const ner = (e: KeyboardEvent) => {
      const mal = e.target as HTMLElement | null
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || mal?.closest?.('input, textarea, [role="dialog"]')) return
      const i = /^[1-5]$/.test(e.key) ? Number(e.key) - 1 : e.key.length === 1 ? 'abcde'.indexOf(e.key.toLowerCase()) : -1
      if (i < 0) return
      e.preventDefault()
      tangent.current(v.val[i])
    }
    window.addEventListener('keydown', ner)
    return () => window.removeEventListener('keydown', ner)
  }, [par, last, skriv, onValj, v])

  const halv = par && !skriv && visade.filter((x) => x !== null).length === 1
  const under = ledtrad
    ? v.ledtrad!
    : skriv && par
      ? 'Talen följer en regel. Skriv först talet till ruta 1 och sedan talet till ruta 2.'
      : halv
        ? `Välj nu talet till ruta ${visade.indexOf(null) + 1}.`
        : FORM_UNDER[v.form]

  return (
    <div className="t6 flex flex-col gap-3.5 lg:gap-5" data-steg2-uppgift="talserie" data-form={v.form} data-brade-layout="tal">
      <div className={g ? 'sr-only' : 'lg:order-first'}>
        <Rubrik tabIndex={-1} data-uppgift-rubrik className="text-fraga text-ink-1 outline-none">
          {FORM_FRAGA[v.form]}
        </Rubrik>
        {g ? null : (
          <p className="mt-1 text-[14px] leading-5 text-ink-2" role="status" data-ledtrad-text={ledtrad ? '' : undefined}>
            {under}
          </p>
        )}
      </div>
      {g ? (
        <div className="order-first lg:order-none">
          <Facit6Vy g={g} auto={foreSvaret.current} />
        </div>
      ) : (
        <div
          className="sess-brade t6-brade order-first lg:order-none"
          data-tal6-brade
          data-talrad-kort
          onClick={(e) => {
            // Ett tryck på en ifylld ruta tömmer den. Knapparna under gör samma sak från tangentbordet.
            const k = (e.target as HTMLElement).closest('[data-lucka]')?.getAttribute('data-lucka')
            if (par && !last && !skriv && k != null && visade[Number(k)] !== null) satt(visade.map((x, i) => (i === Number(k) ? null : x)))
          }}
        >
          <Rad6 v={v} fyllt={visade} />
        </div>
      )}
      {!g && skriv ? (
        <Skriv antal={antal} onAndra={(tal) => satt(tal, true)} />
      ) : g && vald !== null && arSkrivet(vald) ? null : (
        <Svar q={v} facit={g?.facit ?? null} egna={visade} last={last} tryck={tryck} />
      )}
      {g || last ? null : (
        <div className="t6-rad" data-tom={!trana && !par ? '' : undefined}>
          {trana && !ledtrad ? (
            <button
              type="button"
              className="t6-lugn"
              onClick={() => {
                setLedtrad(true)
                anvandLedtrad!(nyckel)
              }}
              data-ledtrad
            >
              Ledtråd
            </button>
          ) : null}
          {trana ? (
            <button
              type="button"
              className="t6-lugn"
              onClick={() => {
                skriverSjalv = !skriv
                setSkriv(!skriv)
                satt(visade.map(() => null))
              }}
              data-tal6-satt={skriv ? 'skriv' : 'valj'}
            >
              {skriv ? 'Välj bland fem tal' : 'Skriv själv'}
            </button>
          ) : null}
          {par && !skriv ? (
            <button type="button" className="t6-lugn" disabled={visade.every((x) => x === null)} onClick={() => satt([null, null])} data-tal6-rensa>
              Börja om
            </button>
          ) : null}
        </div>
      )}
      {!g && trana && (skriv || ledtrad) ? <p className="text-[13px] leading-[18px] text-ink-3">{skriv ? 'Svar du skriver själv räknas inte in i din nivå.' : 'Med ledtråd räknas uppgiften inte in i din nivå.'}</p> : null}
    </div>
  )
}

/** Raden till miniatyrerna, null där ett tal saknas. */
export const miniRad = (v: { visade: number[]; luckor: number } | Visad6): (number | null)[] => (arF6(v) ? v.rad : [...v.visade, ...Array.from({ length: v.luckor }, () => null)])
export { hela }
