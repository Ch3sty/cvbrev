'use client'

/**
 * Delningsdialogen (skissen G1, G1b, G6; P6). Två val, en förhandsbild,
 * två knappar, en rad. Valet gäller vad man delar: ord ur profilen eller
 * färg och djur. Inget namn, och inget val för det.
 *
 * Öppnas den när kontot redan har en länk visas G1b, och där tas länken
 * bort (ingen sida i Inställningar). "Kopiera länk" skapar länken första
 * gången. "Spara bild" hämtar 1080 × 1350 för det som är valt, utan länk.
 *
 * Servern kontrollerar orden igen; dialogen skickar bara nycklar.
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import Sheet from '@/components/shell/Sheet'
import { capture } from '@/lib/analytics/events'
import { MAX_ORD, MIN_ORD, type DelatInnehall, type DelningsKind, type OrdNyckel, type OrdVal } from '@/lib/personlighet/delning'
import { IkonBock, IkonDela } from '../resultat/Bilder'
import Forhandsbild from './Forhandsbild'
import { DELNING } from './delning-copy'

export interface DelningsdialogProps {
  open: boolean
  onClose: () => void
  sessionId: string
  ord: OrdVal[]
  farg: DelatInnehall
  /** Fliken som är vald när dialogen öppnas. Färgkortets knapp väljer färgen. */
  start: DelningsKind
  /** Meddelar knappen när en länk finns eller tagits bort. */
  onLank?: (finns: boolean) => void
}

type Lage = { steg: 'laddar' } | { steg: 'val' } | { steg: 'klar'; href: string; kind: DelningsKind } | { steg: 'tabort'; href: string; kind: DelningsKind }

export default function Delningsdialog({ open, onClose, sessionId, ord, farg, start, onLank }: DelningsdialogProps) {
  const D = DELNING
  const kanOrd = ord.length >= MIN_ORD
  const [lage, setLage] = useState<Lage>({ steg: 'laddar' })
  const [flik, setFlik] = useState<DelningsKind>(kanOrd ? start : 'color')
  const [valda, setValda] = useState<OrdNyckel[]>(() => ord.filter((o) => o.forvald).map((o) => o.nyckel))
  const [upptagen, setUpptagen] = useState(false)
  const [fel, setFel] = useState<string | null>(null)
  const [kopierad, setKopierad] = useState(false)

  // Vid varje öppning: finns redan en länk visas G1b.
  useEffect(() => {
    if (!open) return
    let avbruten = false
    setFel(null)
    setKopierad(false)
    setFlik(kanOrd ? start : 'color')
    setLage({ steg: 'laddar' })
    void (async () => {
      try {
        const res = await fetch('/api/personlighet/delning', { cache: 'no-store' })
        const data = res.ok ? await res.json() : null
        if (avbruten) return
        const d = data?.delning as { href: string; kind: DelningsKind } | null | undefined
        setLage(d ? { steg: 'klar', href: d.href, kind: d.kind } : { steg: 'val' })
        onLank?.(Boolean(d))
      } catch {
        if (!avbruten) setLage({ steg: 'val' })
      }
    })()
    return () => {
      avbruten = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const valt = useMemo<DelatInnehall | null>(() => {
    if (flik === 'color') return farg
    const lista = valda.map((n) => ord.find((o) => o.nyckel === n)).filter((o): o is OrdVal => Boolean(o))
    if (lista.length < MIN_ORD) return null
    return { kind: 'words', ord: lista.map((o) => ({ ord: o.ord, betyder: o.betyder, faktor: o.faktor })) }
  }, [flik, valda, ord, farg])

  const vaxla = useCallback((n: OrdNyckel) => {
    setValda((v) => (v.includes(n) ? v.filter((x) => x !== n) : v.length >= MAX_ORD ? v : [...v, n]))
  }, [])

  const kopiera = async (href: string) => {
    const url = `${window.location.origin}${href}`
    try {
      await navigator.clipboard.writeText(url)
      setKopierad(true)
    } catch {
      setKopierad(false)
    }
  }

  const skapa = async () => {
    if (!valt || upptagen) return
    setUpptagen(true)
    setFel(null)
    try {
      const res = await fetch('/api/personlighet/delning', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(flik === 'words' ? { sessionId, kind: 'words', words: valda } : { sessionId, kind: 'color' }),
      })
      const data = await res.json().catch(() => null)
      const d = data?.delning as { href: string; kind: DelningsKind } | undefined
      if (!res.ok || !d) {
        setFel(D.dialog.fel)
        return
      }
      if (!data.befintlig) capture('share_created', { kind: d.kind })
      setLage({ steg: 'klar', href: d.href, kind: d.kind })
      onLank?.(true)
      await kopiera(d.href)
    } catch {
      setFel(D.dialog.fel)
    } finally {
      setUpptagen(false)
    }
  }

  const sparaBild = async () => {
    if (!valt || upptagen) return
    setUpptagen(true)
    setFel(null)
    try {
      const q = new URLSearchParams({ session: sessionId, kind: flik, format: '4x5' })
      if (flik === 'words') q.set('ord', valda.join(','))
      const res = await fetch(`/api/personlighet/delning/bild?${q.toString()}`, { cache: 'no-store' })
      if (!res.ok) {
        setFel(D.dialog.bildFel)
        return
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = flik === 'words' ? 'mina-styrkor.png' : 'min-farg-och-mitt-djur.png'
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 4000)
      capture('share_image_saved', { kind: flik, format: '4x5' })
    } catch {
      setFel(D.dialog.bildFel)
    } finally {
      setUpptagen(false)
    }
  }

  const taBort = async (kind: DelningsKind) => {
    if (upptagen) return
    setUpptagen(true)
    setFel(null)
    try {
      const res = await fetch('/api/personlighet/delning', { method: 'DELETE' })
      if (!res.ok) {
        setFel(D.dialog.fel)
        return
      }
      capture('share_revoked', { kind })
      onLank?.(false)
      setKopierad(false)
      setLage({ steg: 'val' })
    } catch {
      setFel(D.dialog.fel)
    } finally {
      setUpptagen(false)
    }
  }

  const felRad = fel ? (
    <p role="alert" className="pers-dela-fel">
      {fel}
    </p>
  ) : null

  return (
    <Sheet open={open} onClose={upptagen ? () => {} : onClose} size="md" bare>
      <div className="pers pers-dela font-sess-text" data-delningsdialog={lage.steg}>
        {/* Stäng syns från 640 px; på telefonen är arket draget nedåt eller dimman (QA 2026-12-15). */}
        <button type="button" className="pers-dela-stang" aria-label={D.dialog.stang} onClick={upptagen ? undefined : onClose} disabled={upptagen}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {lage.steg === 'laddar' ? (
          <p aria-busy="true" className="pers-dela-laddar">
            {D.dialog.rubrik}
          </p>
        ) : null}

        {lage.steg === 'val' ? (
          <>
            <h2 className="pers-dela-h">{D.dialog.rubrik}</h2>
            <div className="pers-dela-flikar" role="tablist" aria-label={D.dialog.rubrik}>
              <button type="button" role="tab" aria-selected={flik === 'words'} disabled={!kanOrd} className={flik === 'words' ? 'pa' : undefined} onClick={() => setFlik('words')} data-flik="words">
                {D.dialog.flikOrd}
              </button>
              <button type="button" role="tab" aria-selected={flik === 'color'} className={flik === 'color' ? 'pa' : undefined} onClick={() => setFlik('color')} data-flik="color">
                {D.dialog.flikFarg}
              </button>
            </div>
            {flik === 'words' ? (
              <fieldset className="pers-dela-ord">
                <legend className="sr-only">{D.dialog.flikOrd}</legend>
                <div className="pers-dela-chips">
                  {ord.map((o) => {
                    const pa = valda.includes(o.nyckel)
                    return (
                      <button
                        key={o.nyckel}
                        type="button"
                        aria-pressed={pa}
                        className={pa ? 'pa' : undefined}
                        disabled={!pa && valda.length >= MAX_ORD}
                        onClick={() => vaxla(o.nyckel)}
                        data-ord={o.nyckel}
                      >
                        {pa ? <IkonBock storlek={14} /> : null}
                        {o.ord}
                      </button>
                    )
                  })}
                </div>
                <p className="pers-dela-hjalp">{D.dialog.ordHjalp}</p>
              </fieldset>
            ) : null}
            {!kanOrd ? <p className="pers-dela-hjalp">{D.dialog.ordForFa}</p> : null}
            <div className="pers-dela-forhand" aria-label={D.dialog.forhand} role="img">
              {valt ? <Forhandsbild innehall={valt} /> : null}
            </div>
            <div className="pers-dela-knappar">
              <button type="button" className="pers-knapp-vit" onClick={() => void sparaBild()} disabled={!valt || upptagen} data-spara-bild="">
                {D.dialog.sparaBild}
              </button>
              <button type="button" className="pers-kop" onClick={() => void skapa()} disabled={!valt || upptagen} data-kopiera-lank="">
                {D.dialog.kopieraLank}
              </button>
            </div>
            {felRad}
            <p className="pers-dela-rad">{D.dialog.rad}</p>
          </>
        ) : null}

        {lage.steg === 'klar' ? (
          <>
            <div className="pers-dela-klar">
              <span className="pers-dela-klar-ikon" aria-hidden="true">
                <IkonBock storlek={30} />
              </span>
              <h2 className="pers-dela-h">{D.klar.rubrik}</h2>
            </div>
            <div className="pers-dela-lank" data-delad-lank="">
              <IkonDela storlek={18} />
              <span>{lankText(lage.href)}</span>
            </div>
            <button type="button" className="pers-kop" onClick={() => void kopiera(lage.href)} data-kopiera-igen="">
              {kopierad ? D.klar.kopierad : D.klar.kopiera}
            </button>
            <button type="button" className="pers-knapp-vit pers-dela-fara" onClick={() => setLage({ steg: 'tabort', href: lage.href, kind: lage.kind })} data-ta-bort="">
              {D.klar.taBort}
            </button>
            {felRad}
          </>
        ) : null}

        {lage.steg === 'tabort' ? (
          <>
            <h2 className="pers-dela-h">{D.taBort.rubrik}</h2>
            <button type="button" className="pers-dela-tabort" onClick={() => void taBort(lage.kind)} disabled={upptagen} data-bekrafta-ta-bort="">
              {D.taBort.ja}
            </button>
            <button type="button" className="pers-knapp-vit" onClick={() => setLage({ steg: 'klar', href: lage.href, kind: lage.kind })} disabled={upptagen}>
              {D.taBort.avbryt}
            </button>
            {felRad}
          </>
        ) : null}
      </div>
    </Sheet>
  )
}

/** "jobbcoach.ai/personlighet/delat/…" utan protokoll, som skissen G1b. */
function lankText(href: string): string {
  if (typeof window === 'undefined') return href
  return `${window.location.host.replace(/^www\./, '')}${href}`
}
