'use client'

/**
 * Figurserierna i bankversion 6, samma uppgift i alla lägen. De äldre
 * frågorna ritas av Figurserie.tsx.
 *
 *   Den tomma rutan  härnäst, lucka i raden och lägg ihop: raden på brädet
 *                    och sex alternativ
 *   Hör inte dit     bryter mönstret och hör inte ihop: de nio figurerna är
 *                    själva svaren, numrerade 1 till 9
 *   Bygg själv       en kopia av den sista figuren och knappar för varje del
 *
 *   Facit, bred      raden med etiketter mellan figurerna, stegen som knappar
 *                    och en stor ruta där delen rör sig
 *   Facit, smal      raden står kvar som i frågan, en regel i taget med texten
 *                    i brädet
 *
 * Gränsen gäller uppgiftens bredd, inte fönstrets. Bilderna är svg som text
 * ur f6/ritare.ts, bara värden ur banken.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { arFacit6, giltigFs6, kodaBygg, lasBygg, svgFs6, vridBygg, type Facit6, type Visad6 } from '@/lib/figurserierV1/f6/rita'
import { jamfor, radBred, radSmal, stegLangd, stor, type Bild, type Ruta } from '@/lib/figurserierV1/f6/spel'
import type { Fs6Cell, V7Cell } from '@/lib/logicTestV7/types.v7'
import { FigurV7 } from '@/lib/logicTestV7/layered.v7'
import { useRubrikTagg } from '@/components/tests/RubrikTagg'
import { SvarRuta, tillstandFor, type Tillstand } from '../Svarskort'
import { BYGGD_FIGUR } from '../copy'
import type { UppgiftProps } from '../typ'
import { useStegOrd } from '@/components/session/StegOrd'
import type { FigurserieU } from './Figurserie'

const SMAL = 620
const KLAR = Number.POSITIVE_INFINITY
const lugn = () => typeof window === 'undefined' || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

const Svg = ({ svg }: { svg: string }) => <span className="f6-svg" dangerouslySetInnerHTML={{ __html: svg }} />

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

/** Steget som visas och tiden i det. */
export function useSteg6(g: Facit6 | null, smal: boolean, auto: boolean) {
  const [lage, setLage] = useState<{ i: number; t: number }>({ i: 0, t: auto ? 0 : KLAR })
  const ram = useRef(0)
  const stopp = useCallback(() => cancelAnimationFrame(ram.current), [])
  const ga = useCallback(
    (i: number, spela: boolean) => {
      stopp()
      const steg = g ? (smal ? g.smal : g.steg)[i] : null
      const slut = g && steg ? stegLangd(g, steg) : 0
      if (!spela || !slut || lugn()) return setLage({ i, t: KLAR })
      setLage({ i, t: 0 })
      const start = performance.now()
      const nasta = (nu: number) => {
        const t = nu - start
        if (t >= slut) return setLage({ i, t: KLAR })
        setLage({ i, t: Math.max(0, t) })
        ram.current = requestAnimationFrame(nasta)
      }
      ram.current = requestAnimationFrame(nasta)
    },
    [g, smal, stopp]
  )
  // Börjar om när facit kommer och när brädet byter form.
  const forst = useRef(true)
  useLayout(() => {
    if (g) ga(0, auto && forst.current)
    if (g) forst.current = false
    return stopp
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g, smal])
  const antal = g ? (smal ? g.smal : g.steg).length : 0
  return { i: Math.min(lage.i, Math.max(0, antal - 1)), t: lage.t, ga }
}

/* ------------------------------------------------------------------ Raden */

const TECKEN = ['+', '=', null, '+', '=', null]

function Rad({ rutor, ihop, pilar, knapp, nummer }: { rutor: Ruta[]; ihop: boolean; pilar?: (string | null)[]; knapp?: (i: number, r: Ruta, inre: ReactNode) => ReactNode; nummer?: (i: number) => ReactNode }) {
  return (
    <div className="f6-rad" data-n={rutor.length} data-ihop={ihop ? '' : undefined} data-serie>
      {rutor.map((r, i) => {
        const inre = r.svg === null ? <span aria-hidden="true">?</span> : <Svg svg={r.svg} />
        return (
          <div key={i} className="f6-plats" data-tecken={ihop ? (TECKEN[i] ?? undefined) : undefined}>
            {knapp ? (
              knapp(i, r, inre)
            ) : (
              <div className="f6-ruta" data-tom={r.svg === null ? '' : undefined} data-lage={r.lage} data-svag={r.svag ? '' : undefined}>
                {inre}
              </div>
            )}
            <span className="f6-nr" aria-hidden="true">
              {nummer ? nummer(i) : i + 1}
            </span>
            {pilar?.[i] ? (
              <span className="f6-pil" aria-hidden="true">
                {pilar[i]}
              </span>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

/** Raden före svaret ur frågans celler. */
export function radFraga(rad: readonly V7Cell[], lucka: number | null): Ruta[] {
  const rutor: Ruta[] = rad.map((c) => ({ svg: svgFs6(c as Fs6Cell) }))
  if (lucka !== null) rutor.splice(lucka, 0, { svg: null })
  return rutor
}

/* ----------------------------------------------------------- Förklaringen */

/** Stegen på smal skärm, i brädet. Alla steg står i samma ruta, så att höjden är densamma. */
export function SmalaSteg({ g, i, text, ga }: { g: Facit6; i: number; text: string; ga: (i: number, spela: boolean) => void }) {
  const stegOrd = useStegOrd()
  const jmf = jamfor(g)
  const nr = g.svar + 1
  const sist = i === g.smal.length - 1
  return (
    <div className="f6-smal" data-fs6-steg={i + 1}>
      <p className="f6-nyss" aria-hidden="true">
        {text}
      </p>
      <ol className="f6-stegs" aria-label="Så löser du uppgiften">
        {g.smal.map((s, k) => (
          <li key={k} data-nu={k === i ? '' : undefined}>
            <b>
              {k + 1}. {s.rubrik}
            </b>
            <span>{s.text}</span>
            {s.slut && jmf ? (
              <div className="f6-jmf">
                <div>
                  <div className="f6-ruta">
                    <Svg svg={jmf.har} />
                  </div>
                  <span>Figur {nr} i raden</span>
                </div>
                <div>
                  <div className="f6-ruta">
                    <Svg svg={jmf.borde} />
                  </div>
                  <span>Så borde figur {nr} se ut</span>
                </div>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="f6-styr">
        <button type="button" disabled={i === 0} onClick={() => ga(i - 1, false)} data-fs6-bak>
          Tillbaka
        </button>
        <button type="button" onClick={() => ga(sist ? 0 : i + 1, true)} data-fs6-fram>
          {sist ? stegOrd.igen : stegOrd.nasta}
        </button>
      </div>
    </div>
  )
}

/** Stegen på bred skärm: listan och den stora rutan. */
export function BredaSteg({ g, i, t, ga }: { g: Facit6; i: number; t: number; ga: (i: number, spela: boolean) => void }) {
  const b = stor(g, i, t)
  const j = g.steg[i].j
  const ror = stegLangd(g, g.steg[i]) > 0
  const tecken = g.format !== 'ihop' && g.format !== 'klass' && !g.steg[i].slut && j !== undefined ? g.delar[j]?.tecken : ''
  return (
    <div className="f6-gen" data-fs6-steg={i + 1}>
      <ol aria-label="Så löser du uppgiften">
        {g.steg.map((s, k) => (
          <li key={k}>
            <button type="button" className="tarn-steg" aria-pressed={k === i} onClick={() => ga(k, true)} data-fs6-valj={k + 1}>
              <b>{s.rubrik}</b>
              <span>{s.text}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="f6-stor">
        <div className="f6-ruta">
          <Svg svg={b.svg} />
        </div>
        <p aria-hidden="true">{b.text}</p>
        <button type="button" className="tarn-knapp" onClick={() => ga(i, true)} style={ror ? undefined : { visibility: 'hidden' }} data-fs6-spela>
          Spela igen
        </button>
        {tecken ? <small>{tecken}</small> : null}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- Bygg själv */

function Bygget({ v6, cell, vald, ratt, last, onValj }: { v6: Visad6; cell: Fs6Cell; vald: number | null; ratt: number[] | null; last: boolean; onValj?: (i: number | null) => void }) {
  const b = v6.bygg!
  const s = vald === null ? b.start : lasBygg(vald, b.delar.length)
  const allt = ratt !== null && ratt.every((v, j) => v === s[j])
  return (
    <div className="f6-bygg" data-fs6-bygg>
      <div className="f6-figpar" data-tva={ratt && !allt ? '' : undefined}>
        <div data-utfall={ratt ? (allt ? 'ratt' : 'fel') : undefined}>
          <div className="f6-ruta" role="img" aria-label={ratt ? 'Figuren du byggde' : 'Figuren du bygger'}>
            <Svg svg={svgFs6({ ...cell, s })} />
          </div>
          {ratt ? <span>{allt ? 'Din figur är rätt' : 'Din figur'}</span> : null}
        </div>
        {ratt && !allt ? (
          <div data-utfall="ratt">
            <div className="f6-ruta" role="img" aria-label="Den rätta figuren">
              <Svg svg={svgFs6({ ...cell, s: ratt })} />
            </div>
            <span>Rätt figur</span>
          </div>
        ) : null}
      </div>
      <div className="f6-reglage">
        {b.delar.map((d, j) => {
          const ok = ratt ? ratt[j] === s[j] : null
          const namn = d.varden?.[s[j]] ?? null
          const rattNamn = ratt ? (d.varden?.[ratt[j]] ?? null) : null
          return (
            <div key={j} data-utfall={ok === null ? undefined : ok ? 'ratt' : 'fel'}>
              <span>
                {d.namn}
                <small aria-live="polite">{ok === false ? (namn && rattNamn ? `Ditt svar: ${namn.toLowerCase()}. Rätt: ${rattNamn.toLowerCase()}.` : '') : (namn ?? (ratt ? '' : 'Ändra läget med knapparna'))}</small>
              </span>
              {ok === null ? (
                <span className="f6-knappar">
                  {d.knappar.map((k, x) => {
                    const hall = d.knappar.length === 1 || x ? 1 : -1
                    const nasta = vridBygg(cell, b, s, j, hall)
                    return (
                      <button key={k} type="button" disabled={last || nasta[j] === s[j]} aria-label={`${d.namn}: ${k}`} onClick={() => giltigFs6({ ...cell, s: nasta }) && onValj?.(kodaBygg(nasta))}>
                        {k}
                      </button>
                    )
                  })}
                </span>
              ) : (
                <b className="f6-utfall">{ok ? 'Rätt' : 'Fel'}</b>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- Uppgiften */

export default function Figurserie6Uppgift({ u, vald, facit, efterFel, onValj, last, facitData }: UppgiftProps<FigurserieU>) {
  const v6 = u.v6!
  const g = facit != null && arFacit6(facitData) ? facitData : null
  const { ref, smal } = useSmal()
  // Spelas av sig själv efter ett svar, inte i genomgången (där är facit med från början).
  const [fanns] = useState(() => facit != null)
  const { i, t, ga } = useSteg6(g, smal, !fanns)
  const Rubrik = useRubrikTagg()
  const ihop = v6.format === 'ihop'
  const udda = v6.lucka === null
  const bild: Bild = g ? (smal ? radSmal(g, i, t) : radBred(g, i, t)) : { rutor: radFraga(u.rad, v6.lucka), text: '' }

  const brade = useRef<HTMLDivElement | null>(null)
  /** Raden ska synas när ett steg spelas. */
  const gaSmal = (k: number, spela: boolean) => {
    ga(k, spela)
    brade.current?.scrollIntoView({ block: 'nearest', behavior: lugn() ? 'auto' : 'smooth' })
  }

  const knapp = (k: number, r: Ruta, inre: ReactNode) => {
    const till: Tillstand = tillstandFor(k, vald, facit)
    return (
      <button
        type="button"
        role="radio"
        aria-checked={vald === k}
        aria-label={`Figur ${k + 1}${till === 'ratt' ? (vald === k ? ', rätt svar, ditt svar' : ', rätt svar') : till === 'fel' ? ', ditt svar, fel' : ''}`}
        disabled={last}
        onClick={() => onValj?.(k)}
        className="f6-ruta touch-manipulation"
        data-tillstand={till}
        data-lage={r.lage}
        data-svag={r.svag ? '' : undefined}
        data-svar={k + 1}
      >
        {inre}
      </button>
    )
  }
  const nummer = (k: number): ReactNode => {
    const s = facit == null ? null : k === facit ? 'Rätt svar' : k === vald ? 'Ditt svar' : null
    return s ? (
      <span data-dom={k === facit ? 'ratt' : 'fel'}>
        {k + 1} <i>{s}</i>
      </span>
    ) : (
      k + 1
    )
  }
  const etikett = udda ? undefined : `${u.rad.length} figurer och en tom ruta på plats ${v6.lucka! + 1}`

  return (
    <div ref={ref} className="f6 flex flex-1 flex-col" data-figurserie-uppgift={u.form} data-fs6={v6.format} data-har-facit={g ? '' : undefined}>
      <div className="f6-fraga">
        <Rubrik tabIndex={-1} data-uppgift-rubrik className="text-fraga text-ink-1 outline-none">
          {v6.rubrik}
        </Rubrik>
        {udda || v6.bygg ? <p className="mt-1 text-sm leading-5 text-ink-2">{v6.hjalp}</p> : null}
      </div>
      <div ref={brade} className="matrisyta sess-brade f6-brade" data-serie-kort data-fs6-brade>
        <div role={udda ? 'radiogroup' : 'img'} aria-label={udda ? 'Nio figurer, välj den som inte hör dit' : etikett}>
          <Rad rutor={bild.rutor} ihop={ihop} pilar={bild.pilar} knapp={udda ? knapp : undefined} nummer={udda ? nummer : undefined} />
        </div>
        {g && smal ? <SmalaSteg g={g} i={i} text={bild.text} ga={gaSmal} /> : null}
      </div>
      {u.form === 'harnast' ? (
        <div role="radiogroup" aria-label="Svarsalternativ" className="matrisyta sess-fig sess-alt-matris f6-svar" data-serie-alt>
          {u.options.map((o, k) => (
            <SvarRuta key={k} i={k} tillstand={tillstandFor(k, vald, facit)} ditt={facit != null && vald === k} efterFel={efterFel} disabled={last} onValj={onValj}>
              <FigurV7 cell={o} />
            </SvarRuta>
          ))}
        </div>
      ) : null}
      {v6.bygg ? <Bygget v6={v6} cell={u.rad[0] as Fs6Cell} vald={vald} ratt={facit == null ? null : lasBygg(facit, v6.bygg.delar.length)} last={last} onValj={onValj} /> : null}
      {!udda && !v6.bygg ? <p className="f6-hjalp text-sm leading-5 text-ink-2">{v6.hjalp}</p> : null}
      {g && !smal ? <BredaSteg g={g} i={i} t={t} ga={ga} /> : null}
    </div>
  )
}

/** Raden och lösningen utan frågan, för artiklarnas övningskort. */
export function Facit6Vy({ g }: { g: Facit6 }) {
  const { ref, smal } = useSmal()
  const { i, t, ga } = useSteg6(g, smal, true)
  const bild = smal ? radSmal(g, i, t) : radBred(g, i, t)
  return (
    <div ref={ref} className="f6 flex flex-col" data-fs6={g.format} data-fs6-facit>
      <div className="matrisyta sess-brade f6-brade" data-fs6-brade>
        <div role="img" aria-label={`Raden med ${g.s.length} figurer`}>
          <Rad rutor={bild.rutor} ihop={g.format === 'ihop'} pilar={bild.pilar} />
        </div>
        {smal ? <SmalaSteg g={g} i={i} text={bild.text} ga={ga} /> : null}
      </div>
      {smal ? null : <BredaSteg g={g} i={i} t={t} ga={ga} />}
    </div>
  )
}

/** Svarets namn i listor: bokstaven, figurens nummer eller "din figur". */
export const etikett6 = (v6: Visad6, i: number): string => (v6.bygg ? BYGGD_FIGUR : v6.lucka === null ? `figur ${i + 1}` : String.fromCharCode(65 + i))
