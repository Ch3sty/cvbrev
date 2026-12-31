'use client'

/**
 * Deduktiv slutledning i bankversion 6, samma uppgift i alla lägen. De äldre
 * frågorna ritas av Deduktiv.tsx.
 *
 *   Texten    inledningen, frågan och villkoren. Ett villkor går att stryka.
 *   Brädet    raden, lodraden, skissen, dagen, paren, korten eller kalendern.
 *             Man drar eller trycker, eller använder tangentbordet. Svaret är
 *             placeringen som ett tal (d6/svar.ts).
 *   Svaren    för sorterna där man väljer bland alternativ.
 *   Facit     det egna svaret mot villkoren, sedan lösningen steg för steg på
 *             brädet. Bred: stegen som lista under brädet. Smal: ett steg i
 *             taget i brädet, med villkoret som steget bygger på.
 *
 * Gränsen gäller uppgiftens bredd, inte fönstrets (.d6 i globals.css).
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as Pek } from 'react'
import { arBrade, type Data6, type Facit6, type Sort6, type Steg6, type Visad6 } from '@/lib/deduktivV1/d6/typer'
import { avkoda, brutna, DAG, koda, krock } from '@/lib/deduktivV1/d6/svar'
import { useRubrikTagg } from '@/components/tests/RubrikTagg'
import { SvarRad, tillstandFor } from '../Svarskort'
import type { UppgiftProps } from '../typ'
import { useStegOrd } from '@/components/session/StegOrd'
import type { DeduktivU } from './Deduktiv'

const SMAL = 760
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect
const lugn = () => typeof window === 'undefined' || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches

const FARG = ['#F2A368', '#4FC3CB', '#E08BC0', '#E0B050', '#93A0EC', '#8FD3A0', '#D3B4FF', '#FFB3A8']
/** Heter sakerna färger får brickan den färgen. */
const NAMNFARG: Record<string, string> = { Röda: '#EE5A50', Blå: '#4C97F5', Gröna: '#4DB86B', Gula: '#FFD93B', Vita: '#FFFFFF', Svarta: '#05060B', Grå: '#9AA0AE' }
const PAR_FARG = ['#FFC58F', '#B9C6FF']
const BOK = 'ABCDEFGH'

const stil = (o: Record<string, string | number>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [`--${k}`, v])) as CSSProperties
const antal = (n: number) => Array.from({ length: n }, (_, i) => i)
const klocka = (h: number) => `${8 + Math.floor(h / 2)}.${h % 2 ? '30' : '00'}`
const langdText = (h: number) => (h === 1 ? '30 min' : h === 2 ? '1 timme' : `${String(h / 2).replace('.', ',')} timmar`)
const lista = (l: readonly (string | number)[], ord = 'och') => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ${ord} ${l[l.length - 1]}`)

/** Namnet på sak i: kortets text på brädet. */
function namnet(D: Data6, i: number): string {
  if (D.form === 'para') return i < D.personer.length ? D.A.k[i] : D.B.k[i - D.personer.length]
  return 'saker' in D ? D.saker[i] : ''
}
const antalSaker = (D: Data6) => (D.form === 'para' ? 2 * D.personer.length : 'saker' in D ? D.saker.length : 0)

function Marke({ ok }: { ok: boolean }) {
  return (
    <svg className="d6-ik" data-ok={ok ? '' : undefined} viewBox="0 0 16 16" role="img" aria-label={ok ? 'rätt' : 'fel'}>
      <path d={ok ? 'M3 8.5l3.2 3.2L13 4.8' : 'M4 4l8 8M12 4l-8 8'} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Den färgade brickan med så många bokstäver att ingen annan sak har samma. */
function Disk({ D, i, liten }: { D: Data6; i: number; liten?: boolean }) {
  const a = namnet(D, i)
  const alla = 'saker' in D ? D.saker : []
  let n = 1
  while (n < 4 && alla.some((x, j) => j !== i && x.slice(0, n) === a.slice(0, n))) n++
  const farg = NAMNFARG[a]
  return (
    <span className="d6-disk" data-liten={liten ? '' : undefined} data-n={n} data-farg={farg ? (a === 'Svarta' ? 'mork' : 'ljus') : undefined} style={stil({ f: farg ?? FARG[i % 8] })} aria-hidden="true">
      {a.slice(0, n)}
    </span>
  )
}

/* ----------------------------------------------------------------- Brädet */

/** Det brädet visar: placeringen medan man svarar, en hel placering eller ett steg i lösningen. */
type Lage = { spel: (number | null)[] } | { satt: readonly number[] } | { s: Steg6; f: Steg6 | null }

interface BradeProps {
  D: Data6
  L: Lage
  vald: number | null
  fast: (number | null)[]
  /** Följ reglerna och Hitta en tid efter svaret: rätt svar per kort. */
  ratt: readonly number[] | null
  slutsats?: string
  tryckPlats: (p: number) => void
  tryckSak: (i: number) => void
  valjFack: (kort: number, fack: number) => void
  valjTid: (h: number) => void
}

const satt = (L: Lage): readonly (number | null)[] | null => ('spel' in L ? L.spel : 'satt' in L ? L.satt : null)

/** En plats: kortet som ligger där, eller de små brickorna för dem som ännu kan hamna där. */
function Plats({ p, etikett, tryck, saker, ...b }: BradeProps & { p: number; etikett: string; tryck: number; saker: number[] }) {
  const { D, L } = b
  const par = D.form === 'para'
  const lagd = satt(L)
  let i = -1
  let kan: number[] = []
  let ny = false
  let prov = false
  if (lagd) i = saker.find((x) => lagd[x] === p) ?? -1
  else if ('s' in L) {
    const dom = L.s.dom ?? []
    kan = saker.filter((x) => dom[x]?.includes(p))
    i = kan.find((x) => dom[x].length === 1) ?? -1
    ny = i >= 0 && b.fast[i] == null && (!L.f?.dom || L.f.dom[i].length > 1)
    prov = i >= 0 && L.s.prov === i
  }
  const fast = i >= 0 && b.fast[i] != null
  const spel = 'spel' in L
  const text = i >= 0 ? `${namnet(D, i)}${fast ? ', fast plats' : ''}` : lagd ? 'tom' : `kan vara ${lista(kan.map((x) => namnet(D, x)), 'eller')}`
  return (
    <button
      type="button"
      className="d6-plats"
      data-p={tryck}
      data-sak={spel && i >= 0 && !fast ? i : undefined}
      data-full={i >= 0 ? '' : undefined}
      data-fast={fast ? '' : undefined}
      data-lyft={spel && i >= 0 && b.vald === i ? '' : undefined}
      data-ny={ny ? '' : undefined}
      data-prov={prov ? '' : undefined}
      aria-disabled={!spel || fast || undefined}
      aria-label={`${etikett}: ${text}`}
      onClick={() => spel && b.tryckPlats(tryck)}
      style={par && i >= 0 ? stil({ f: PAR_FARG[i < D.personer.length ? 0 : 1] }) : undefined}
    >
      {i >= 0 ? (
        <>
          {par ? null : <Disk D={D} i={i} />}
          <span className="d6-nm" lang="sv">
            {namnet(D, i)}
          </span>
        </>
      ) : lagd ? null : (
        <span className="d6-kan" data-text={par ? '' : undefined}>
          {kan.map((x) => (par ? <em key={x}>{namnet(D, x)}</em> : <Disk key={x} D={D} i={x} liten />))}
        </span>
      )}
    </button>
  )
}

function Rad(b: BradeProps & { D: Extract<Data6, { form: 'rad' | 'lod' }> }) {
  const { D } = b
  const n = D.saker.length
  const alla = antal(n)
  if (D.form === 'rad')
    return (
      <div className="d6-rad" data-tid={D.kl === 'tid' ? '' : undefined} style={stil({ n })}>
        {alla.map((p) => (
          <div key={p} className="d6-ruta">
            <span className="d6-nr" aria-hidden="true">
              {p + 1}
            </span>
            <Plats {...b} p={p} tryck={p} saker={alla} etikett={`Plats ${p + 1}`} />
          </div>
        ))}
        <p className="d6-andar" aria-hidden="true">
          <span>{D.andar[0]}</span>
          <i />
          <span>{D.andar[1]}</span>
        </p>
      </div>
    )
  const hojd = D.kl === 'hojd'
  const hus = hojd && D.ob === 'våning'
  return (
    <div className="d6-lod">
      {hus ? (
        <svg className="d6-tak" viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8 34L150 4L292 34Z" fill="#7A84C2" />
        </svg>
      ) : (
        <b aria-hidden="true">{D.andar[0]}</b>
      )}
      {alla.map((p) => (
        <div key={p} className="d6-ruta">
          <span className="d6-nr" aria-hidden="true">
            {hojd ? n - p : p + 1}
          </span>
          <Plats {...b} p={p} tryck={p} saker={alla} etikett={hojd ? `${hus ? 'Våning' : 'Hylla'} ${n - p}` : `Plats ${p + 1}`} />
        </div>
      ))}
      {hus ? <i className="d6-mark" aria-hidden="true" /> : <b aria-hidden="true">{D.andar[1]}</b>}
    </div>
  )
}

function Plan(b: BradeProps & { D: Extract<Data6, { form: 'plan' }> }) {
  const { D } = b
  const alla = antal(D.saker.length)
  const rad = (a: 0 | 1) => (
    <div className="d6-rad" data-under={a ? '' : undefined} style={stil({ n: D.kol })}>
      {antal(D.kol).map((c) => {
        const p = a * D.kol + c
        return (
          <div key={c} className="d6-ruta">
            <span className="d6-nr" aria-hidden="true">
              {p + 1}
            </span>
            <Plats {...b} p={p} tryck={p} saker={alla} etikett={`Plats ${p + 1}, ${D.sida[a].toLowerCase()}`} />
          </div>
        )
      })}
    </div>
  )
  return (
    <div className="d6-plan">
      <b>{D.sida[0]}</b>
      {rad(0)}
      <p className="d6-gang">
        <span>{D.ande[0]}</span>
        <em>{D.over}</em>
        <span>{D.ande[1]}</span>
      </p>
      {rad(1)}
      <b>{D.sida[1]}</b>
    </div>
  )
}

function Dag(b: BradeProps & { D: Extract<Data6, { form: 'dag' }> }) {
  const { D, L } = b
  const spel = 'spel' in L
  const dom = 's' in L ? (L.s.dom ?? []) : null
  const ligger = satt(L) ?? dom!.map((d) => (d.length === 1 ? d[0] : null))
  const oppna = dom ? antal(D.saker.length).filter((i) => (dom[i]?.length ?? 0) > 1) : []
  const stopp = (h: number) => D.bokat.some((x) => h >= x.fran && h < x.fran + x.langd)
  return (
    <>
      <div className="d6-dag" data-spar={oppna.length ? '' : undefined}>
        <div className="d6-tider" aria-hidden="true">
          {antal(10).map((i) => (
            <span key={i} style={stil({ h: i * 2 })}>{`${8 + i}.00`}</span>
          ))}
        </div>
        <div className="d6-yta">
          {spel
            ? antal(DAG).map((h) =>
                stopp(h) ? null : (
                  <button key={h} type="button" className="d6-halv" data-p={h} style={stil({ h })} tabIndex={b.vald != null ? 0 : -1} aria-label={`Börja ${klocka(h)}`} onClick={() => b.tryckPlats(h)} />
                )
              )
            : null}
          {D.bokat.map((x, i) => (
            <div key={i} className="d6-bok" style={stil({ h: x.fran, l: x.langd })}>
              <b>{x.namn}</b>
              <span>{`${klocka(x.fran)} till ${klocka(x.fran + x.langd)}`}</span>
            </div>
          ))}
          {ligger.map((h, i) => {
            if (h == null) return null
            const ny = 's' in L && (!L.f?.dom || L.f.dom[i].length > 1)
            return (
              <button
                key={i}
                type="button"
                className="d6-jobb"
                data-sak={spel ? i : undefined}
                data-lyft={spel && b.vald === i ? '' : undefined}
                data-ny={ny ? '' : undefined}
                data-prov={'s' in L && L.s.prov === i ? '' : undefined}
                aria-disabled={!spel || undefined}
                aria-label={`${D.saker[i]}, ${klocka(h)} till ${klocka(h + D.langd[i])}`}
                onClick={() => spel && b.tryckSak(i)}
                style={stil({ h, l: D.langd[i], f: FARG[i % 8] })}
              >
                <b>{D.saker[i]}</b>
                <span>{`${klocka(h)} till ${klocka(h + D.langd[i])}`}</span>
              </button>
            )
          })}
        </div>
        {oppna.length ? (
          <div className="d6-spar" aria-hidden="true">
            {oppna.map((i) => (
              <div key={i}>
                <Disk D={D} i={i} liten />
                {dom![i].map((h) => (
                  <i key={h} style={stil({ h, f: FARG[i % 8] })} />
                ))}
              </div>
            ))}
          </div>
        ) : null}
      </div>
      {oppna.length ? <p className="d6-not">Prickarna till höger visar vilka starttider som är kvar.</p> : null}
    </>
  )
}

function Para(b: BradeProps & { D: Extract<Data6, { form: 'para' }> }) {
  const { D } = b
  const n = D.personer.length
  return (
    <div className="d6-para">
      <span />
      <b>{D.A.namn}</b>
      <b>{D.B.namn}</b>
      {D.personer.flatMap((P, p) => [
        <strong key={P}>{P}</strong>,
        ...[0, 1].map((g) => (
          <Plats key={`${P}${g}`} {...b} p={p} tryck={g * n + p} saker={antal(n).map((x) => g * n + x)} etikett={`${P}, ${(g ? D.B : D.A).namn.toLowerCase()}`} />
        )),
      ])}
    </div>
  )
}

function Fack({ D, L, ratt, valjFack, valda }: BradeProps & { D: Extract<Data6, { form: 'fack' }>; valda: readonly (number | null)[] }) {
  const nu = 's' in L ? L.s.fall : undefined
  return (
    <div className="d6-fall">
      {D.fall.map((f, i) => (
        <div key={i} className="d6-kort" data-nu={nu === i ? '' : undefined}>
          <b>{`${D.sak} ${BOK[i]}`}</b>
          <dl>
            {f.map((v, j) => (
              <div key={j}>
                <dt>{D.kol[j]}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="d6-valj" role="radiogroup" aria-label={`Svar för ${D.sak.toLowerCase()} ${BOK[i]}`} data-n={D.fack.length} data-kort={D.fack.every((x) => x.length < 9) ? '' : undefined} style={stil({ n: D.fack.length })}>
            {D.fack.map((k, x) => {
              const dom = ratt ? (x === ratt[i] ? 'ratt' : x === valda[i] ? 'fel' : undefined) : undefined
              return (
                <button key={x} type="button" role="radio" aria-checked={valda[i] === x} disabled={ratt !== null} data-dom={dom} onClick={() => valjFack(i, x)}>
                  {k}
                  {dom ? <Marke ok={dom === 'ratt'} /> : null}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

function Kalender({ D, L, valjTid }: BradeProps & { D: Extract<Data6, { form: 'kal' }> }) {
  const spel = 'spel' in L
  const kvar = 's' in L ? (L.s.starter ?? null) : null
  const h = kvar ? (kvar.length === 1 ? kvar[0] : null) : (satt(L)?.[0] ?? null)
  const sist = DAG - D.langd
  const flytta = (d: number) => valjTid(h === null ? 0 : Math.max(0, Math.min(sist, h + d)))
  return (
    <>
      <div className="d6-kal">
        <div className="d6-kr" data-tid="" aria-hidden="true">
          <span />
          <div>
            {antal(9).map((i) => (
              <i key={i}>{8 + i}</i>
            ))}
          </div>
        </div>
        {D.personer.map((P, p) => (
          <div key={P} className="d6-kr">
            <span>{P}</span>
            <div role="img" aria-label={`${P} är upptagen ${upptagen(D.kal[p]) || 'aldrig'}`}>
              {antal(DAG).map((x) => (
                <i key={x} data-upp={D.kal[p][x] === '1' ? '' : undefined} />
              ))}
            </div>
          </div>
        ))}
        {kvar ? (
          <div className="d6-kr" data-kvar="">
            <span>Möjliga starttider</span>
            <div role="img" aria-label={lista(kvar.map(klocka), 'eller')}>
              {antal(DAG).map((x) => (
                <i key={x} data-ja={kvar.includes(x) ? '' : undefined} />
              ))}
            </div>
          </div>
        ) : null}
        <div className="d6-over" aria-hidden="true">
          <span />
          <div>
            {h !== null ? <b style={stil({ h, l: D.langd })} /> : null}
            {spel ? antal(sist + 1).map((x) => <button key={x} type="button" tabIndex={-1} data-start={x} style={stil({ h: x })} onClick={() => valjTid(x)} />) : null}
          </div>
        </div>
      </div>
      {spel ? (
        <div className="d6-tidval">
          <button type="button" aria-label="30 minuter tidigare" disabled={h === 0} onClick={() => flytta(-1)}>
            Tidigare
          </button>
          <output aria-live="polite">
            {h === null ? (
              'Välj en starttid'
            ) : (
              <>
                <b>{klocka(h)}</b> till {klocka(h + D.langd)}
              </>
            )}
          </output>
          <button type="button" aria-label="30 minuter senare" disabled={h === sist} onClick={() => flytta(1)}>
            Senare
          </button>
        </div>
      ) : h !== null ? (
        <p className="d6-not">{`${klocka(h)} till ${klocka(h + D.langd)}`}</p>
      ) : null}
    </>
  )
}

/** "9.00 till 10.30 och 13.00 till 14.00", för skärmläsaren. */
function upptagen(rad: string): string {
  const ut: string[] = []
  for (let a = 0; a < DAG; a++) {
    if (rad[a] !== '1') continue
    let b = a
    while (rad[b] === '1') b++
    ut.push(`${klocka(a)} till ${klocka(b)}`)
    a = b
  }
  return lista(ut)
}

function Tabell({ D, L, slutsats }: BradeProps & { D: Extract<Data6, { form: 'tabell' }> }) {
  const rader = 's' in L ? L.s.rader : null
  return (
    <>
      <blockquote className="d6-sats" data-liten={rader ? '' : undefined}>
        <small>Slutsats</small>
        {slutsats}
      </blockquote>
      {rader ? (
        <table className="d6-tab">
          <thead>
            <tr>
              <th>
                <span className="sr-only">Namn</span>
              </th>
              {D.kol.map((k) => (
                <th key={k} scope="col">
                  {k}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rader.map((r) => (
              <tr key={r.namn}>
                <th scope="row">{r.namn}</th>
                {r.c.map((c, i) => (
                  <td key={i} data-v={c ?? 'o'}>
                    {c === null ? 'vet inte' : c ? 'Ja' : 'Nej'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </>
  )
}

function Fakta({ D, L }: BradeProps & { D: Extract<Data6, { form: 'fakta' }> }) {
  const c = 's' in L ? L.s.celler : null
  const f = 's' in L ? (L.f?.celler ?? null) : null
  if (!c) return null
  return (
    <ul className="d6-fakta">
      {D.kol.map((k, i) => (
        <li key={k} data-ny={c[i] !== null && (!f || f[i] !== c[i]) ? '' : undefined}>
          <span>{k}</span>
          <b data-v={c[i] ?? 'o'}>{c[i] === null ? 'Vet inte än' : c[i] ? 'Ja' : 'Nej'}</b>
        </li>
      ))}
    </ul>
  )
}

function Brade(b: BradeProps & { valda: readonly (number | null)[] }) {
  switch (b.D.form) {
    case 'rad':
    case 'lod':
      return <Rad {...b} D={b.D} />
    case 'plan':
      return <Plan {...b} D={b.D} />
    case 'dag':
      return <Dag {...b} D={b.D} />
    case 'para':
      return <Para {...b} D={b.D} />
    case 'fack':
      return <Fack {...b} D={b.D} />
    case 'kal':
      return <Kalender {...b} D={b.D} />
    case 'tabell':
      return <Tabell {...b} D={b.D} />
    case 'fakta':
      return <Fakta {...b} D={b.D} />
    default:
      return null
  }
}

/* ------------------------------------------------------------------ Lådan */

function Lada({ D, ordning, sv, fast, vald, tryckSak }: { D: Data6; ordning: number[]; sv: (number | null)[]; fast: (number | null)[]; vald: number | null; tryckSak: (i: number) => void }) {
  const n = D.form === 'para' ? D.personer.length : 0
  const grupper: { namn: string; l: number[] }[] =
    D.form === 'para'
      ? [
          { namn: D.A.namn, l: ordning.filter((i) => i < n) },
          { namn: D.B.namn, l: ordning.filter((i) => i >= n) },
        ]
      : [{ namn: '', l: ordning.filter((i) => fast[i] == null) }]
  return (
    <>
      {grupper.map((g, k) => (
        <div key={k} className="d6-lada" role="group" aria-label={g.namn || 'Att placera'}>
          {g.namn ? <small>{g.namn}</small> : null}
          {g.l.map((i) => (
            <button
              key={i}
              type="button"
              className="d6-tok"
              data-sak={i}
              data-ute={sv[i] != null ? '' : undefined}
              data-ren={n ? '' : undefined}
              aria-pressed={vald === i}
              aria-label={`${namnet(D, i)}${D.form === 'dag' ? `, ${langdText(D.langd[i])}` : ''}${sv[i] != null ? ', placerad' : ''}`}
              onClick={() => tryckSak(i)}
              style={n ? stil({ f: PAR_FARG[k] }) : undefined}
            >
              {n ? null : <Disk D={D} i={i} />}
              <span>
                {namnet(D, i)}
                {D.form === 'dag' ? <small>{langdText(D.langd[i])}</small> : null}
              </span>
            </button>
          ))}
        </div>
      ))}
    </>
  )
}

/* ------------------------------------------------------------ Placeringen */

/**
 * Halvfärdiga placeringar, så att de står kvar när man går till en annan
 * uppgift i provet och tillbaka. Bara hela placeringar är svar.
 */
const utkast = new Map<string, { sv: (number | null)[]; nar: number }>()
const UTKAST_MS = 40 * 60_000

function usePlacering({ nyckel, v6, vald, klar, onValj }: { nyckel: string; v6: Visad6; vald: number | null; klar: boolean; onValj?: (i: number | null) => void }) {
  const D = v6.data
  const n = D.form === 'fack' ? D.fall.length : D.form === 'kal' ? 1 : antalSaker(D)
  const fast = v6.fast ?? antal(n).map(() => null)
  const [sv, setSv] = useState<(number | null)[]>(() => {
    const u = utkast.get(nyckel)
    return avkoda(D, vald) ?? (u && Date.now() - u.nar < UTKAST_MS ? u.sv : [...fast])
  })
  const [lyft, setLyft] = useState<number | null>(null)
  const [varning, setVarning] = useState<string | null>(null)
  const [sagt, setSagt] = useState('')
  useEffect(() => {
    if (klar) utkast.delete(nyckel)
  }, [klar, nyckel])

  const satt = (ny: (number | null)[], text: string) => {
    setSv(ny)
    setLyft(null)
    setVarning(null)
    setSagt(text)
    const hel = ny.every((x) => x !== null)
    if (hel) utkast.delete(nyckel)
    else utkast.set(nyckel, { sv: ny, nar: Date.now() })
    onValj?.(hel ? koda(D, ny as number[]) : null)
  }
  const lyftSak = (i: number | null) => {
    setLyft(i)
    setVarning(null)
    if (i !== null) setSagt(`${namnet(D, i)} vald. Välj plats.`)
  }

  /** Lägger sak i på plats p. Ligger något där byter de plats. */
  const lagg = (i: number, p: number) => {
    if (fast[i] != null) return
    const ny = [...sv]
    if (D.form === 'dag') {
      const k = krock(D, sv, i, p)
      if (k) {
        const text = 'slut' in k ? 'Uppgiften slutar efter 17.00.' : `Där krockar uppgiften med ${k.namn.toLowerCase()}.`
        setVarning(`${text} Välj en annan tid.`)
        setSagt(`${text} Välj en annan tid.`)
        return
      }
      ny[i] = p
      return satt(ny, `${namnet(D, i)} börjar ${klocka(p)}.`)
    }
    const grupp = D.form === 'para' ? D.personer.length : 0
    const plats = grupp ? p % grupp : p
    // Bara saker av samma slag delar platser i Para ihop.
    const j = sv.findIndex((x, k) => x === plats && (!grupp || Math.floor(k / grupp) === Math.floor(i / grupp)))
    if (j >= 0 && fast[j] != null) return
    if (j >= 0 && j !== i) ny[j] = sv[i]
    ny[i] = plats
    satt(ny, D.form === 'para' ? `${namnet(D, i)} ligger hos ${D.personer[plats]}.` : `${namnet(D, i)} ligger på plats ${plats + 1}.`)
  }
  const pa = (p: number): number => {
    if (D.form === 'dag') return -1
    if (D.form !== 'para') return sv.indexOf(p)
    const m = D.personer.length
    return sv.findIndex((x, k) => x === p % m && Math.floor(k / m) === Math.floor(p / m))
  }
  return {
    sv,
    fast,
    lyft,
    varning,
    sagt,
    lyftSak,
    lagg,
    tryckSak: (i: number) => lyftSak(lyft === i ? null : i),
    tryckPlats: (p: number) => {
      if (lyft !== null) return lagg(lyft, p)
      const j = pa(p)
      if (j >= 0 && fast[j] == null) lyftSak(j)
    },
    taBort: (i: number) => {
      if (sv[i] === null) return
      const ny = [...sv]
      ny[i] = null
      satt(ny, `${namnet(D, i)} ligger i lådan igen.`)
    },
    valjFack: (k: number, x: number) => {
      const ny = [...sv]
      ny[k] = x
      satt(ny, '')
    },
    valjTid: (h: number) => satt([h], ''),
    borjaOm: () => satt([...fast], 'Brädet är tomt.'),
  }
}

/** Dra: samma sak som att trycka på kortet och sedan på platsen. */
function useDrag({ rot, aktiv, lagg, taBort, skugga }: { rot: React.RefObject<HTMLDivElement | null>; aktiv: boolean; lagg: (i: number, p: number) => void; taBort: (i: number) => void; skugga: (i: number) => string }) {
  const nu = useRef({ lagg, taBort, skugga })
  nu.current = { lagg, taBort, skugga }
  const slutade = useRef(0)
  const stada = useRef<(() => void) | null>(null)
  useEffect(() => () => stada.current?.(), [])

  const ner = useCallback(
    (e: Pek<HTMLElement>) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-sak]')
      const r = rot.current
      if (!aktiv || e.button !== 0 || !el || !r || stada.current) return
      const i = Number(el.dataset.sak)
      const id = e.pointerId
      const [x0, y0] = [e.clientX, e.clientY]
      let bild: HTMLElement | null = null
      let mal: HTMLElement | null = null
      const under = (x: number, y: number) => {
        for (const n of document.elementsFromPoint(x, y)) {
          const p = n.closest<HTMLElement>('[data-p]')
          if (p && r.contains(p)) return p
        }
        return null
      }
      const markera = (p: HTMLElement | null) => {
        if (p === mal) return
        mal?.removeAttribute('data-mal')
        mal = p
        mal?.setAttribute('data-mal', '')
      }
      const ror = (v: PointerEvent) => {
        if (v.pointerId !== id) return
        if (!bild) {
          if (Math.hypot(v.clientX - x0, v.clientY - y0) < 7) return
          bild = document.createElement('div')
          bild.className = 'd6-skugga'
          bild.textContent = nu.current.skugga(i)
          document.body.appendChild(bild)
          r.setAttribute('data-drar', '')
        }
        bild.style.transform = `translate(${v.clientX - 24}px, ${v.clientY - 24}px)`
        markera(under(v.clientX, v.clientY))
      }
      const slut = () => {
        window.removeEventListener('pointermove', ror)
        window.removeEventListener('pointerup', upp)
        window.removeEventListener('pointercancel', avbryt)
        markera(null)
        bild?.remove()
        r.removeAttribute('data-drar')
        stada.current = null
      }
      const upp = (v: PointerEvent) => {
        if (v.pointerId !== id) return
        const drog = bild !== null
        const p = drog ? under(v.clientX, v.clientY) : null
        slut()
        if (!drog) return
        slutade.current = Date.now()
        if (p) nu.current.lagg(i, Number(p.dataset.p))
        else nu.current.taBort(i)
      }
      const avbryt = (v: PointerEvent) => v.pointerId === id && slut()
      window.addEventListener('pointermove', ror)
      window.addEventListener('pointerup', upp)
      window.addEventListener('pointercancel', avbryt)
      stada.current = slut
    },
    [aktiv, rot]
  )
  /** Klicket som webbläsaren skickar när man släpper är inte ett tryck. */
  const klick = useCallback((e: React.MouseEvent) => {
    if (Date.now() - slutade.current > 80) return
    e.preventDefault()
    e.stopPropagation()
  }, [])
  return { onPointerDown: ner, onClickCapture: klick }
}

/* --------------------------------------------------------------- Lösningen */

interface FacitSteg {
  rubrik: string
  nr: number[]
  text: string
  L: Lage
  /** Första steget: varje villkor får rätt eller fel. */
  brutna?: number[]
}

export function facitSteg(sort: Sort6, D: Data6, villkor: readonly string[], g: Facit6, vald: number | null): FacitSteg[] {
  const ut: FacitSteg[] = []
  if (vald !== null && arBrade(sort) && D.form !== 'fack') {
    const v = avkoda(D, vald)
    if (v) {
      const b = brutna(D, g.formell, v)
      ut.push({ rubrik: 'Ditt svar', nr: [], text: b.length ? (b.length === 1 ? `Villkor ${b[0]} följs inte.` : `Villkor ${lista(b)} följs inte.`) : 'Alla villkor följs.', L: { satt: v }, brutna: b })
    }
  }
  const f = !arBrade(sort) && vald !== null ? g.fel?.[vald] : null
  if (f?.varld) ut.push({ rubrik: 'Ditt svar', nr: [], text: f.text, L: { satt: f.varld } })
  g.steg.forEach((s, i) => ut.push({ rubrik: `Steg ${i + 1} av ${g.steg.length}`, nr: s.nr, text: s.text, L: { s, f: i ? g.steg[i - 1] : null } }))
  return ut
}

/** Villkoren ett steg bygger på, i ord: hela texten när de är ett eller två. */
function Grund({ nr, villkor, ord }: { nr: number[]; villkor: readonly string[]; ord: string }) {
  if (!nr.length) return null
  if (nr.length > 2) return <q data-flera="">{`${ord} ${lista(nr)}`}</q>
  return (
    <>
      {nr.map((n) => (
        <q key={n}>
          <i>{n}</i>
          <span className="sr-only">{`${ord} ${n}: `}</span>
          {villkor[n - 1]}
        </q>
      ))}
    </>
  )
}

/* ---------------------------------------------------------------- Uppgiften */

export default function Deduktiv6Uppgift({ u, vald, facit, efterFel, onValj, last, facitData }: UppgiftProps<DeduktivU>) {
  const stegOrd = useStegOrd()
  const v6 = u.v6!
  const D = v6.data
  const g = facit != null && arFacit6(facitData) ? facitData : null
  const klar = facit != null
  const brade = arBrade(v6.sort)
  const Rubrik = useRubrikTagg()
  const ord = v6.sort === 'sortera' ? 'Regel' : 'Villkor'

  const rot = useRef<HTMLDivElement | null>(null)
  const [smal, setSmal] = useState(false)
  useLayout(() => {
    const el = rot.current
    if (!el) return
    const las = () => setSmal(el.clientWidth > 0 && el.clientWidth < SMAL)
    las()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(las)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const P = usePlacering({ nyckel: u.nyckel, v6, vald, klar, onValj })
  const spelar = !klar && !last
  const lada = ['ordna', 'schema', 'placera', 'para'].includes(v6.sort)
  const drag = useDrag({ rot, aktiv: spelar && lada, lagg: P.lagg, taBort: P.taBort, skugga: (i) => namnet(D, i) })
  const [struket, setStruket] = useState<ReadonlySet<number>>(new Set())

  const steg = g ? facitSteg(v6.sort, D, u.villkor, g, vald) : null
  const [stegNr, setStegNr] = useState(0)
  const nu = steg ? steg[Math.min(stegNr, steg.length - 1)] : null
  const bradeRef = useRef<HTMLDivElement | null>(null)
  const ga = (i: number) => {
    setStegNr(i)
    if (smal) bradeRef.current?.scrollIntoView({ block: 'nearest', behavior: lugn() ? 'auto' : 'smooth' })
  }

  const valda = g && D.form === 'fack' ? (avkoda(D, vald) ?? D.fall.map(() => null)) : P.sv
  const L: Lage = nu ? nu.L : { spel: P.sv }
  // Kan inte stämma: brädet kommer först i lösningen. Om och så: tabellen med fakta likaså.
  const visaBrade = brade || D.form === 'tabell' || (klar && nu !== null && (D.form === 'fakta' || D.form === 'rad' || D.form === 'lod'))
  const kvar = lada ? P.sv.filter((x) => x === null).length : 0
  const tips = P.varning
    ? P.varning
    : P.lyft !== null
      ? v6.sort === 'schema'
        ? 'Tryck på tiden där uppgiften ska börja.'
        : 'Tryck på platsen där kortet ska ligga.'
      : kvar
        ? 'Dra ett kort till sin plats, eller tryck på kortet och sedan på platsen.'
        : 'Allt är placerat. Du kan flytta kort tills du svarar.'

  const tangent = (e: React.KeyboardEvent) => {
    if (!spelar || !lada) return
    if (e.key === 'Escape' && P.lyft !== null) {
      e.preventDefault()
      P.lyftSak(null)
      return
    }
    const mal = (e.target as HTMLElement).closest<HTMLElement>('[data-p]')
    if (!mal || !e.key.startsWith('Arrow')) return
    // Piltangenterna går mellan platserna, också när ramen använder dem till annat.
    e.preventDefault()
    const l = Array.from(rot.current?.querySelectorAll<HTMLElement>('[data-p]') ?? [])
    const K = D.form === 'plan' ? D.kol : D.form === 'para' ? 2 : 1
    const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: K, ArrowUp: -K }[e.key] ?? 0
    l[l.indexOf(mal) + d]?.focus()
  }

  const smalaSteg =
    steg && nu && smal ? (
      <div className="d6-smal" data-ded6-steg={stegNr + 1}>
        <ol aria-label="Så löser du uppgiften">
          {steg.map((s, i) => (
            <li key={i} data-nu={s === nu ? '' : undefined}>
              <b>{s.rubrik}</b>
              <Grund nr={s.nr} villkor={u.villkor} ord={ord} />
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="d6-styr">
          <button type="button" disabled={stegNr === 0} onClick={() => ga(stegNr - 1)} data-ded6-bak>
            Tillbaka
          </button>
          <button type="button" onClick={() => ga(stegNr >= steg.length - 1 ? 0 : stegNr + 1)} data-ded6-fram>
            {stegNr >= steg.length - 1 ? stegOrd.igen : stegOrd.nasta}
          </button>
        </div>
      </div>
    ) : null

  return (
    <div ref={rot} className="d6" data-brade-layout="ded" data-ded6={v6.sort} data-har-facit={g ? '' : undefined} onKeyDown={tangent} {...drag}>
      <div className="d6-tva">
        <div className="d6-text">
          <div className="d6-fraga">
            {u.intro ? <p>{u.intro}</p> : null}
            <Rubrik tabIndex={-1} data-uppgift-rubrik className="text-fraga text-ink-1 outline-none">
              {u.fraga}
            </Rubrik>
            <p>{v6.hjalp}</p>
          </div>
          <ol className="d6-vill" aria-label={ord === 'Regel' ? 'Regler' : 'Villkor'}>
            {u.villkor.map((v, i) => {
              const dom = nu?.brutna ? !nu.brutna.includes(i + 1) : null
              return (
                <li key={i} data-nu={nu?.nr.includes(i + 1) ? '' : undefined} data-dom={dom === null ? undefined : dom ? 'ratt' : 'fel'}>
                  <button
                    type="button"
                    disabled={klar || last}
                    aria-pressed={struket.has(i) && !klar}
                    onClick={() =>
                      setStruket((s) => {
                        const n = new Set(s)
                        if (!n.delete(i)) n.add(i)
                        return n
                      })
                    }
                  >
                    <i>{i + 1}</i>
                    <span>{v}</span>
                    {dom === null ? null : <Marke ok={dom} />}
                  </button>
                </li>
              )
            })}
          </ol>
          {klar ? null : <p className="d6-liten">{`Tryck på ${ord === 'Regel' ? 'en regel' : 'ett villkor'} för att stryka ${ord === 'Regel' ? 'den' : 'det'}. Tryck igen för att ångra.`}</p>}
          {v6.tydning ? <p className="d6-liten">{v6.tydning}</p> : null}
        </div>
        <div className="d6-spel">
          {visaBrade || smalaSteg ? (
            <div ref={bradeRef} className="sess-brade d6-brade" data-ded6-brade>
              {visaBrade ? (
                <Brade
                  D={D}
                  L={L}
                  vald={P.lyft}
                  fast={P.fast}
                  ratt={g && Array.isArray(g.ratt) ? g.ratt : null}
                  valda={valda}
                  slutsats={v6.pastaende}
                  tryckPlats={(p) => spelar && P.tryckPlats(p)}
                  tryckSak={(i) => spelar && P.tryckSak(i)}
                  valjFack={(k, x) => spelar && P.valjFack(k, x)}
                  valjTid={(h) => spelar && P.valjTid(h)}
                />
              ) : null}
              {smalaSteg}
            </div>
          ) : null}
          {lada && !klar ? (
            <>
              <Lada D={D} ordning={v6.bricka ?? antal(antalSaker(D))} sv={P.sv} fast={P.fast} vald={P.lyft} tryckSak={(i) => spelar && P.tryckSak(i)} />
              <div className="d6-under">
                <p data-varning={P.varning ? '' : undefined}>{tips}</p>
                <button type="button" disabled={last || P.sv.every((x, i) => x === P.fast[i])} onClick={P.borjaOm}>
                  Börja om
                </button>
              </div>
            </>
          ) : null}
          {brade ? null : (
            <div role="radiogroup" aria-label="Svarsalternativ" className="d6-svar" data-deduktiv-alt>
              {u.options.map((text, i) => (
                <SvarRad key={i} i={i} tillstand={tillstandFor(i, vald, facit)} ditt={klar && vald === i} efterFel={efterFel} disabled={last} onValj={onValj}>
                  {text}
                </SvarRad>
              ))}
            </div>
          )}
          {steg && !smal ? (
            <ol className="d6-stegs" aria-label="Så löser du uppgiften">
              {steg.map((s, i) => (
                <li key={i}>
                  <button type="button" className="tarn-steg" aria-pressed={s === nu} onClick={() => ga(i)} data-ded6-valj={i + 1}>
                    <i data-tom={s.nr.length ? undefined : ''}>{s.nr.join('+')}</i>
                    <span>
                      {s.rubrik === 'Ditt svar' ? <b>Ditt svar. </b> : null}
                      {s.text}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          ) : null}
          <p className="sr-only" aria-live="polite">
            {P.sagt}
          </p>
        </div>
      </div>
    </div>
  )
}

export const arFacit6 = (d: unknown): d is Facit6 => Boolean(d) && typeof d === 'object' && (d as Facit6).v === 6
