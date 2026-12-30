'use client'

/**
 * Ord och text från underlagsversion 5 (2026-12-30): kort text i stycken, hela
 * texten synlig på telefonen, frågan utskriven och de tre svaren på en rad.
 *
 * Efter svaret markeras meningen som avgör i texten, och orden som ska
 * jämföras stryks under i både texten och påståendet. Förklaringen i domen går
 * i tre steg: hitta stället, jämför orden, svaret. Stegen (i domen) och texten
 * (i underlaget) sitter på olika ställen i ramen och delar läge här, per
 * uppgift. Facit kommer med domen från servern, aldrig före svaret.
 */

import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { useRubrikTagg } from '@/components/tests/RubrikTagg'
import { visningstitel } from '@/lib/tester/titel'
import type { Jamfor5, Stalle5 } from '@/lib/verbalV5/typer'
import { BOKSTAV, tillstandFor, type Tillstand } from '../Svarskort'
import type { ForklaringInnehallProps } from '../typ'
import { lasVnData } from './Siffror'
import type { VnU } from './Vn'

/** Texterna i version 5 har egna id (scripts/verbal5): vb-g, vb-a, vb-e och vb-v. */
export const arVerbal5 = (u: Pick<VnU, 'kind' | 'del'>): boolean => u.kind === 'verbal' && u.del.startsWith('vb-')

/* ------------------------------------------------ Steget som visas, per uppgift */

const lagen = new Map<string, number>()
const lyssnare = new Set<() => void>()
const prenumerera = (f: () => void) => {
  lyssnare.add(f)
  return () => void lyssnare.delete(f)
}
const satt = (nyckel: string, steg: number | null) => {
  if (steg === null) lagen.delete(nyckel)
  else lagen.set(nyckel, steg)
  lyssnare.forEach((f) => f())
}
const useSteg = (nyckel: string): number | null => useSyncExternalStore(prenumerera, () => lagen.get(nyckel) ?? null, () => null)

/* ------------------------------------------------------------------- Texten */

export const stycken5 = (text: string): string[] => text.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean)

/** Texten med de givna orden inom ett element. */
function medOrd(text: string, ord: string[], klass: string): ReactNode {
  const lagen5 = ord
    .map((o) => ({ i: text.indexOf(o), o }))
    .filter((x) => x.o && x.i >= 0)
    .sort((a, b) => a.i - b.i)
  const ut: ReactNode[] = []
  let fran = 0
  for (const { i, o } of lagen5) {
    if (i < fran) continue
    ut.push(text.slice(fran, i), <span key={i} className={klass}>{o}</span>)
    fran = i + o.length
  }
  ut.push(text.slice(fran))
  return ut.map((x, i) => <Fragment key={i}>{x}</Fragment>)
}

/** Ett stycke med meningarna som avgör markerade. */
function Stycke({ text, stallen, nara }: { text: string; stallen: Stalle5[]; nara: boolean }) {
  const meningar = [...new Set(stallen.map((x) => x.mening))]
    .map((m) => ({ m, i: text.indexOf(m) }))
    .filter((x) => x.i >= 0)
    .sort((a, b) => a.i - b.i)
  const ut: ReactNode[] = []
  let fran = 0
  for (const { m, i } of meningar) {
    if (i < fran) continue
    const inne = medOrd(m, stallen.filter((x) => x.mening === m).map((x) => x.nyckel), 'v5-ord')
    ut.push(
      text.slice(fran, i),
      <mark key={i} className="v5-mening" data-nara={nara ? '' : undefined} data-stod-mening={nara ? 'narmast' : 'stod'}>
        {inne}
      </mark>
    )
    fran = i + m.length
  }
  ut.push(text.slice(fran))
  return (
    <p>
      {ut.map((x, i) => (
        <Fragment key={i}>{x}</Fragment>
      ))}
    </p>
  )
}

/**
 * Telefonen: långa texter fyller skärmen, och då syns det inte att påståendet
 * står under. Knappen visar vägen tills påståendet är framme.
 */
export function TillFragan({ u }: { u: VnU }) {
  const [dold, setDold] = useState(true)
  const fraga = useRef<HTMLElement | null>(null)
  useEffect(() => {
    fraga.current = [...document.querySelectorAll<HTMLElement>('[data-vn-uppgift]')].find((e) => e.dataset.vnUppgift === u.nyckel) ?? null
    const mal = fraga.current?.querySelector('.sess-pastaende, [data-uppgift-rubrik]')
    if (!mal || typeof IntersectionObserver === 'undefined') return
    // Framme: minst halva påståendet syns, eller så har hon rullat förbi det.
    const io = new IntersectionObserver(([e]) => setDold(e.intersectionRatio >= 0.5 || e.boundingClientRect.bottom < window.innerHeight / 2), { threshold: [0, 0.5] })
    io.observe(mal)
    return () => io.disconnect()
  }, [u.nyckel])
  if (dold) return null
  return (
    <div className="v5-ner">
      <button
        type="button"
        onClick={() => fraga.current?.scrollIntoView({ block: 'end', behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
        data-verbal5-ner
      >
        {u.form === 'tre' ? 'Till påståendet' : 'Till frågan'}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
  )
}

export function Underlag5({ u, amne, genomgang, facitData }: { u: VnU; amne: string | null; genomgang?: boolean; facitData?: unknown }) {
  const ul = u.underlag
  const Titel = useRubrikTagg() === 'p' ? 'p' : 'h3'
  const steg = useSteg(u.nyckel)
  const data = lasVnData(facitData)
  const jamfor: Jamfor5 | null = data?.jamfor ?? null
  const nara = Boolean(data?.narmast)
  const kallor = useMemo(() => (ul.kallor?.length ? ul.kallor : [{ rubrik: '', text: ul.text ?? '' }]), [ul.kallor, ul.text])
  const titel = visningstitel(ul.titel)
  return (
    <article aria-label={titel} className="sess-papper v5-text" data-verbal5={u.nyckel} data-vn-underlag={ul.typ} data-steg={jamfor && steg !== null ? steg + 1 : undefined} data-genomgang={genomgang ? '' : undefined}>
      {amne ? <span className="sess-chip">{amne}</span> : null}
      <Titel className="v5-titel">{titel}</Titel>
      {kallor.map((k, i) => (
        <div key={i} className="v5-kalla" data-kalla={i}>
          {k.rubrik ? <p className="v5-rubrik">{k.rubrik}</p> : null}
          {stycken5(k.text).map((t, j) => (
            <Stycke key={j} text={t} stallen={(jamfor?.stallen ?? []).filter((s) => s.kalla === i)} nara={nara} />
          ))}
        </div>
      ))}
      {genomgang || jamfor ? null : <TillFragan u={u} />}
    </article>
  )
}

/* ------------------------------------------------------------------- Frågan */

/** Påståendet; efter svaret med orden som jämförs understrukna. */
export function Fraga5({ u, facitData }: { u: VnU; facitData?: unknown }) {
  const nyckel = lasVnData(facitData)?.jamfor?.nyckel
  const steg = useSteg(u.nyckel)
  return <>{nyckel && steg !== 0 ? medOrd(u.text, [nyckel], 'v5-ord v5-ord-mork') : u.text}</>
}

export function Fragerad5({ u }: { u: VnU }) {
  const tva = (u.underlag.kallor?.length ?? 1) > 1
  return (
    <div className="v5-fraga">
      <p>{u.form === 'tre' ? 'Är påståendet sant eller falskt, eller går det inte att avgöra?' : 'Bara ett av svaren är rätt.'}</p>
      <p>{tva ? 'Utgå bara från de två texterna. Du kan behöva båda.' : 'Utgå bara från texten, även om du vet mer.'}</p>
    </div>
  )
}

const etikett = (t: Tillstand, ditt: boolean) => (t === 'fel' ? 'Ditt svar' : t === 'ratt' ? (ditt ? 'Rätt, ditt svar' : 'Rätt svar') : null)

export function TreRad5({ u, vald, facit, efterFel, onValj, disabled }: { u: VnU; vald: number | null; facit: number | null; efterFel?: boolean; onValj?: (i: number) => void; disabled: boolean }) {
  return (
    <div role="radiogroup" aria-label="Ditt svar" className="v5-tre" data-vn-tre>
      {u.alternativ.map((a, i) => {
        const t = tillstandFor(i, vald, facit)
        const ditt = facit != null && vald === i
        const e = etikett(t, ditt)
        return (
          <button
            key={a.id}
            type="button"
            role="radio"
            aria-checked={t === 'vald' || t === 'fel' || (t === 'ratt' && ditt)}
            disabled={disabled}
            onClick={() => onValj?.(i)}
            data-tillstand={t}
            data-efter-fel={efterFel && t === 'ratt' ? '' : undefined}
            data-svar={BOKSTAV(i)}
            className="sess-kloss touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--fokus,var(--ink-1))] disabled:cursor-default"
          >
            <b>{a.text}</b>
            {e ? <small>{e}</small> : null}
          </button>
        )
      })}
    </div>
  )
}

/** Frågor med fyra svar: varför svaret stämmer eller inte, under svaret efter facit. */
export function Varfor5({ id, facitData }: { id: string; facitData?: unknown }) {
  const t = lasVnData(facitData)?.jamfor?.varfor?.[id]
  return t ? <span className="v5-varfor">{t}</span> : null
}

/* -------------------------------------------------------------- Förklaringen */

function Jamforelse({ u, jamfor, svar }: { u: VnU; jamfor: Jamfor5; svar: string }) {
  const gar = svar === 'cannot_say'
  return (
    <span className="v5-par">
      {jamfor.stallen.map((s, i) => (
        <span key={i} className="v5-citat">
          <small>{gar ? 'Närmast i texten' : u.underlag.kallor?.[s.kalla]?.rubrik || 'Texten säger'}</small>”{s.nyckel}”
        </span>
      ))}
      <span className="v5-citat">
        <small>Påståendet säger</small>”{jamfor.nyckel}”
      </span>
      <strong data-svar={svar}>{svar === 'true' ? 'Det stämmer överens.' : gar ? 'Texten räcker inte för att svara.' : 'Det går inte ihop.'}</strong>
    </span>
  )
}

function stegen(u: VnU, jamfor: Jamfor5, ratt: number, text: string | null): { rubrik: string; text?: string | null; par?: ReactNode }[] {
  const svar = u.alternativ[ratt]?.id ?? ''
  const n = new Set(jamfor.stallen.map((s) => s.mening)).size
  const tva = new Set(jamfor.stallen.map((s) => s.kalla)).size > 1
  const forsta = {
    rubrik: n > 1 ? 'Hitta ställena' : 'Hitta stället',
    text: tva
      ? 'Svaret bygger på en mening i varje text. Båda är markerade.'
      : n > 1
        ? 'Svaret bygger på två meningar. Båda är markerade i texten.'
        : u.form === 'tre' && svar === 'cannot_say'
          ? 'Den här meningen ligger närmast. Den är understruken i texten.'
          : 'Meningen som avgör är markerad i texten.',
  }
  if (u.form !== 'tre') return [forsta, { rubrik: 'Pröva svaren', text: 'Under varje svar står varför det stämmer eller inte.' }, { rubrik: `Rätt svar är ${BOKSTAV(ratt)}`, text }]
  return [forsta, { rubrik: 'Jämför orden', par: <Jamforelse u={u} jamfor={jamfor} svar={svar} /> }, { rubrik: `Svaret: ${u.alternativ[ratt]?.text ?? ''}`, text }]
}

export function Forklaring5({ u, facit, plats }: ForklaringInnehallProps<VnU>) {
  const data = lasVnData(facit.data)
  const jamfor = data?.jamfor ?? null
  const steg = useSteg(u.nyckel)
  const ref = useRef<HTMLDivElement | null>(null)
  useEffect(() => () => satt(u.nyckel, null), [u.nyckel])
  if (!jamfor) return null
  const S = stegen(u, jamfor, facit.ratt, data?.helForklaring ?? null)
  const nu = steg ?? 0

  /** Meningen ska synas ovanför panelen när hon går genom stegen. */
  const visa = (n: number) => {
    satt(u.nyckel, n)
    // Fyra svar: steg 2 läses vid svaren, så rulla fram dem.
    const svaren = u.form === 'rader' && n === 1
    const text = [...document.querySelectorAll<HTMLElement>('[data-verbal5]')].find((e) => e.dataset.verbal5 === u.nyckel)
    const uppgift = [...document.querySelectorAll<HTMLElement>('[data-vn-uppgift]')].find((e) => e.dataset.vnUppgift === u.nyckel)
    const m = (svaren ? uppgift?.querySelector<HTMLElement>('[role="radiogroup"]') : text?.querySelector<HTMLElement>('[data-stod-mening]'))?.getBoundingClientRect()
    if (!text || !m) return
    const panel = ref.current?.closest<HTMLElement>('[data-panel]')
    const main = text.closest('main')
    const rullar = main && main.scrollHeight > main.clientHeight + 4 && getComputedStyle(main).overflowY !== 'visible' ? main : null
    const tak = (rullar ? rullar.getBoundingClientRect().top : parseFloat(getComputedStyle(text).scrollMarginTop) || 0) + 8
    const golv = panel && getComputedStyle(panel).position === 'sticky' ? window.innerHeight - panel.offsetHeight : window.innerHeight
    if (m.top >= tak && m.bottom <= golv) return
    const lugn = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ;(rullar ?? window).scrollBy?.({ top: m.top - tak - Math.max(0, Math.min(80, (golv - tak - m.height) / 2)), behavior: lugn ? 'auto' : 'smooth' })
  }

  return (
    <div ref={ref} className="v5-los" data-verbal5-steg={nu + 1} data-ett-i-taget={plats === 'svar' ? '' : undefined}>
      <ol aria-label="Så löser du uppgiften">
        {S.map((s, i) => (
          <li key={i} data-nu={i === nu ? '' : undefined}>
            <button type="button" className="tarn-steg" aria-pressed={steg === i} onClick={() => visa(i)}>
              <b>{`${i + 1}. ${s.rubrik}`}</b>
              {s.text ? <span>{s.text}</span> : null}
              {s.par}
            </button>
          </li>
        ))}
      </ol>
      {plats === 'svar' ? (
        <div className="v5-styr">
          <button type="button" className="tarn-flik" disabled={nu === 0} onClick={() => visa(nu - 1)} data-verbal5-bak>
            Tillbaka
          </button>
          <button type="button" className="tarn-flik" onClick={() => visa(nu >= S.length - 1 ? 0 : nu + 1)} data-verbal5-fram>
            {nu >= S.length - 1 ? 'Visa igen' : 'Nästa steg'}
          </button>
        </div>
      ) : null}
    </div>
  )
}
