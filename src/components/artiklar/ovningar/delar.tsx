'use client'

/**
 * Delarna som alla övningar i artiklarnas övningsruta delar: läget (inget
 * svar, svarat, visa lösningen), foten med Svara och Visa lösningen, och
 * svarsklossarna. Läget gäller bara den egna övningen: en knapp kan aldrig
 * öppna lösningen på en annan.
 */
import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react'
import Marke from '@/components/session/Marke'

export type Lage = '' | 'svar' | 'visa'

export interface OvLage {
  id: string
  slug: string
  lage: Lage
  /** Första steget, i rutan "Så börjar du". */
  tips: string
  sist: boolean
  /** "Gör fem nya uppgifter" när provet står på sidan, annars null. */
  tillProv: string | null
  svara: (ratt: boolean) => void
  visa: () => void
  nasta: () => void
  om: () => void
  bro: () => void
}

const Ctx = createContext<OvLage | null>(null)
export const OvLageProvider = Ctx.Provider
export function useOv(): OvLage {
  const c = useContext(Ctx)
  if (!c) throw new Error('useOv utanför övningsrutan')
  return c
}

/** Knapparna före svaret, omdömet efter. `children` är varför svaret blev fel. */
export function Fot({ kan, ratt, children }: { kan: boolean; ratt: boolean; children?: ReactNode }) {
  const o = useOv()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!o.lage) return
    ref.current?.focus({ preventScroll: true })
    ref.current?.scrollIntoView?.({ block: 'nearest' })
  }, [o.lage])
  if (!o.lage)
    return (
      <div className="yt-fore">
        <div className="yt-fot">
          <button type="button" className="yt-pri" disabled={!kan} onClick={() => o.svara(ratt)} data-yt="svara">
            Svara
          </button>
          <button type="button" className="yt-visa" onClick={o.visa} data-yt="visa">
            Visa lösningen
          </button>
        </div>
        <div className="yt-hjalp">
          <b>Så börjar du</b>
          <p>{o.tips}</p>
        </div>
      </div>
    )
  const ut = o.lage === 'visa' ? 'obesvarad' : ratt ? 'ratt' : 'fel'
  return (
    <div ref={ref} tabIndex={-1} className="sess-dom yt-dom" data-dom={ut} role="status">
      <p className="yt-domrad">
        {ut === 'obesvarad' ? null : <Marke typ={ut} storlek={40} fylld />}
        <span>{ut === 'obesvarad' ? 'Så här löser du den' : ut === 'ratt' ? 'Rätt!' : 'Inte riktigt'}</span>
      </p>
      {children}
      <div className="yt-fot">
        {!o.sist ? (
          <button type="button" className="yt-pri" onClick={o.nasta} data-yt="nasta">
            Nästa övning
          </button>
        ) : o.tillProv ? (
          <a className="yt-pri" href="#prova" onClick={o.bro} data-yt="prov">
            {o.tillProv}
          </a>
        ) : (
          <button type="button" className="yt-pri" onClick={o.nasta} data-yt="nasta">
            Till första övningen
          </button>
        )}
        <button type="button" className="yt-lank" onClick={o.om} data-yt="om">
          Försök igen
        </button>
      </div>
    </div>
  )
}

export interface SvarProps {
  alt: ReactNode[]
  /** Figurer i stället för text. */
  fig?: boolean
  /** Figurernas nummer eller bokstav, och det figuren visar i ord. */
  tecken?: string[]
  namn?: string[]
  ratt: number
  vald: number | null
  klar: boolean
  valj: (i: number) => void
  under?: (i: number) => ReactNode
}

export function Svar({ alt, fig, tecken, namn, ratt, vald, klar, valj, under }: SvarProps) {
  // Hela meningar och tre korta svar står under varandra, annars två i bredd.
  const rader = !fig && (alt.length === 3 || alt.some((a) => typeof a === 'string' && a.length > 24))
  return (
    <div className="yt-svar" data-rader={rader ? '' : undefined} data-fig={fig ? '' : undefined} data-n={alt.length} role="group" aria-label="Svarsalternativ">
      {alt.map((a, i) => {
        const t = !klar ? (vald === i ? 'vald' : 'neutral') : i === ratt ? 'ratt' : i === vald ? 'fel' : 'dampad'
        const b = tecken?.[i] ?? 'ABCDEF'[i]
        return (
          <button
            key={i}
            type="button"
            aria-pressed={vald === i}
            aria-label={fig ? `Svar ${b}${namn ? `, ${namn[i]}` : ''}` : undefined}
            className="sess-kloss"
            data-tillstand={t}
            disabled={klar}
            onClick={() => valj(i)}
            data-yt-svar={i}
          >
            <span className="sess-tangent" data-tangent={t === 'dampad' ? 'neutral' : t}>
              {b}
            </span>
            {fig ? (
              <span className="yt-figur" aria-hidden="true">
                {a}
              </span>
            ) : (
              <span className="yt-ord">
                <b>{a}</b>
                {klar && under ? under(i) : null}
              </span>
            )}
            {klar && (t === 'ratt' || t === 'fel') ? <em>{t === 'ratt' ? 'Rätt svar' : 'Ditt svar'}</em> : null}
          </button>
        )
      })}
    </div>
  )
}
