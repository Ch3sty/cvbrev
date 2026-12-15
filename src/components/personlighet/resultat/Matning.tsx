'use client'

/**
 * Mätningen i resultatet (docs/plan-personlighet-resultat-2026-12.md 6.7).
 *
 *   ResultatVisad  personality_result_viewed en gång per montering, med
 *                  antal, version, färgens typ och antal personlighetsdrag
 *                  nära en gräns. Inga ord, inga nivåer.
 *   PrisYta        paywall_shown och betalvagg_visad när ytan kommer i bild
 *                  (de ligger långt ned, matNarRitad-mönstret med vidIBild),
 *                  bara när ytan visar pris. Samma par som PaywallCard.
 *   TillKortet     knappen i C3b och C4b: paywall_cta_clicked med ytan och
 *                  en mjuk rullning till Premiumkortet.
 *
 * Mätning får aldrig hindra något: capture kastar aldrig, observatörerna i
 * try/catch.
 */

import { useEffect, useRef, type ReactNode } from 'react'
import { capture, type BetalvaggPlats } from '@/lib/analytics/events'
import { vidIBild } from '@/hooks/useBetalvaggSynlig'
import { SALD_PLAN } from '@/lib/plans/plans'
import { useKampanjPris } from '@/components/kampanj/KampanjPrisKontext'
import type { FargTyp } from '@/lib/personlighet/typer'
import { IkonPil } from './Bilder'
import { PREMIUMKORT_ID } from './resultat-copy'

export function ResultatVisad({ antal, version, fargTyp, naraGrans }: { antal: 50 | 120; version: string; fargTyp: FargTyp; naraGrans: number }) {
  const skickad = useRef(false)
  useEffect(() => {
    if (skickad.current) return
    skickad.current = true
    capture('personality_result_viewed', { antal, version, farg_typ: fargTyp, nara_grans: naraGrans })
  }, [antal, version, fargTyp, naraGrans])
  return null
}

export function PrisYta({ plats, aktiv, className, id, children }: { plats: BetalvaggPlats; aktiv: boolean; className?: string; id?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const kampanj = useKampanjPris()
  const kampanjNyckel = kampanj?.nyckel ?? null
  useEffect(() => {
    const el = ref.current
    if (!aktiv || !el) return
    try {
      return vidIBild(el, () => {
        capture('paywall_shown', {
          variant: 'personlighet',
          surface: plats,
          feature: 'tests_above_base',
          suggestedPlan: SALD_PLAN,
          price_shown: plats === 'personlighet_resultat_kort',
          kampanj: kampanjNyckel,
        })
        capture('betalvagg_visad', { plats, dagar_kvar: null, lage: 'personlighet', test_kind: 'personlighet' })
      })
    } catch {
      return
    }
  }, [aktiv, plats, kampanjNyckel])
  return (
    <div ref={ref} id={id} className={className} data-prisyta={plats}>
      {children}
    </div>
  )
}

/** Den vita knappen i C3b och C4b: till Premiumkortet. */
export function TillKortet({ plats, aktiv, text, ikon }: { plats: BetalvaggPlats; aktiv: boolean; text: string; ikon?: ReactNode }) {
  const kampanj = useKampanjPris()
  return (
    <a
      href={`#${PREMIUMKORT_ID}`}
      className="pers-knapp-vit"
      data-till-kortet={plats}
      onClick={(e) => {
        if (aktiv) {
          capture('paywall_cta_clicked', {
            variant: 'personlighet',
            surface: plats,
            cta: 'secondary',
            plan: SALD_PLAN,
            plats,
            kampanj: kampanj?.nyckel ?? null,
            lage: 'personlighet',
            test_kind: 'personlighet',
          })
        }
        const mal = document.getElementById(PREMIUMKORT_ID)
        if (mal) {
          e.preventDefault()
          const lugn = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
          mal.scrollIntoView({ behavior: lugn ? 'auto' : 'smooth', block: 'start' })
        }
      }}
    >
      {ikon ?? null}
      {text}
      {ikon ? null : <IkonPil />}
    </a>
  )
}
