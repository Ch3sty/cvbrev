'use client'

/**
 * En deduktiv uppgift på brädet i övningskortet: samma bräde som i testerna.
 * Ön får det läsaren ser (u), aldrig facit. Det hämtas när läsaren svarar
 * eller öppnar lösningen (/api/artiklar/losning/<id>), och då visar brädet
 * svaret steg för steg. Hämtningen börjar vid första trycket i kortet, så att
 * brädet byter läge direkt vid svaret och sidan inte hoppar på långsamma nät. Lösningen i ord står alltid i serverns HTML (children).
 */

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Marke from '@/components/session/Marke'
import { SESSION } from '@/components/session/copy'
import { DeduktivUppgift, type DeduktivU } from '@/components/session/typer/Deduktiv'
import { RubrikTaggProvider } from '@/components/tests/RubrikTagg'
import { KNAPP_PRIMAR_SMAL } from '@/components/shell/knappar'
import { misstag6, rattKod } from '@/lib/deduktivV1/d6/svar'
import type { Facit6 } from '@/lib/deduktivV1/d6/typer'
import { capture } from '@/lib/analytics/events'

export default function DeduktivKort({ u, slug, children }: { u: DeduktivU; slug: string; children: ReactNode }) {
  const [vald, setVald] = useState<number | null>(null)
  const [g, setG] = useState<Facit6 | null>(null)
  const [svarat, setSvarat] = useState(false)
  const [lage, setLage] = useState<'' | 'hamtar' | 'fel'>('')
  const oppnad = useRef(false)
  const details = useRef<HTMLDetailsElement>(null)
  const D = u.v6!.data
  const pagar = useRef<Promise<Facit6> | null>(null)

  const las = () => {
    pagar.current ??= fetch(`/api/artiklar/losning/${u.nyckel}`).then((r) => {
      if (!r.ok) throw new Error(String(r.status))
      return r.json() as Promise<Facit6>
    })
    return pagar.current
  }

  const hamta = async (svar: boolean) => {
    if (g) return
    setLage('hamtar')
    try {
      const f = await las()
      setG(f)
      setLage('')
      if (svar) {
        setSvarat(true)
        // Brädet med svaret ligger ovanför knappen. Rulla bara om det inte syns.
        requestAnimationFrame(() => details.current?.closest('.ov')?.querySelector('[data-ded6-brade]')?.scrollIntoView({ block: 'nearest' }))
        capture('example_task_answered', { slug, uppgift_id: u.nyckel, ratt: vald === rattKod(D, f.ratt), typ: 'brade' })
      }
    } catch {
      // Nästa försök hämtar på nytt.
      pagar.current = null
      setLage('fel')
    }
  }
  const hamtaRef = useRef(hamta)
  hamtaRef.current = hamta
  const lasRef = useRef(las)
  lasRef.current = las
  const svaratRef = useRef(false)
  svaratRef.current = svarat

  useEffect(() => {
    const el = details.current
    if (!el) return
    const onToggle = () => {
      if (!el.open || oppnad.current) return
      oppnad.current = true
      capture('example_solution_opened', { slug, uppgift_id: u.nyckel, efter_svar: svaratRef.current })
      void hamtaRef.current(false)
    }
    el.addEventListener('toggle', onToggle)
    // Öppnad innan skripten laddade.
    onToggle()
    const kort = el.closest('.ov')
    const forbered = () =>
      void lasRef.current().catch(() => {
        pagar.current = null
      })
    kort?.addEventListener('pointerdown', forbered, { once: true })
    return () => {
      el.removeEventListener('toggle', onToggle)
      kort?.removeEventListener('pointerdown', forbered)
    }
  }, [slug, u.nyckel])

  const ratt = g ? rattKod(D, g.ratt) : null
  const klar = g !== null
  const rattSvar = svarat && vald === ratt
  const varfor = g && svarat && !rattSvar ? misstag6(u.v6!.sort, D, u.villkor, g, vald) : null

  return (
    <>
      <RubrikTaggProvider value="p">
        <DeduktivUppgift u={u} nr={1} antal={1} vald={klar && !svarat ? null : vald} facit={ratt} facitData={g ?? undefined} efterFel={false} onValj={klar ? undefined : setVald} last={klar} kompakt />
      </RubrikTaggProvider>
      {klar ? null : (
        <button type="button" className={`${KNAPP_PRIMAR_SMAL} ov-ded-svara`} disabled={vald === null || lage === 'hamtar'} onClick={() => void hamta(true)} data-ov-ded-svara>
          {SESSION.knapp.svara}
        </button>
      )}
      <div className="ov-dom" data-dom={!svarat && lage !== 'fel' ? 'tom' : !svarat ? undefined : rattSvar ? 'ratt' : 'fel'} aria-live="polite">
        {svarat ? (
          <>
            <Marke typ={rattSvar ? 'ratt' : 'fel'} storlek={30} fylld pop />
            <span className="ov-dom-text">
              <span className="ov-d1">{rattSvar ? SESSION.forklaring.ratt : SESSION.forklaring.fel}</span>
              {varfor ? <span className="ov-d3">{varfor}</span> : null}
              <span className="ov-d2">På brädet kan du följa lösningen steg för steg.</span>
            </span>
          </>
        ) : lage === 'fel' ? (
          <span className="ov-dom-text">
            <span className="ov-d2">Svaret gick inte att hämta. Försök igen, eller läs lösningen här under.</span>
          </span>
        ) : null}
      </div>
      <details ref={details} className="ov-losning" data-losning="">
        {children}
      </details>
    </>
  )
}
