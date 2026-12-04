'use client'

/**
 * betalvagg_visad en gång per montering (spec-rummen avsnitt 7, våg 5), för
 * betalväggar som inte är PaywallCard: kvotkort, låsta rader med egen
 * köpknapp. PaywallCard och GraValSheet skjuter händelsen själva.
 *
 * Refen överlever omritningar och StrictMode:s dubbelkörning, så nämnaren i
 * vägg till köp blir rätt. aktiv=false skjuter ingenting (kontot har
 * funktionen, eller väggen ritas inte).
 *
 * rum (2026-12-04): rummet när platsen är kvot (brev, tester eller cv).
 * Läggs bara på för plats kvot.
 */

import { useEffect, useRef } from 'react'
import { capture, type BetalvaggPlats, type KvotRum } from '@/lib/analytics/events'
import { kvotRum } from '@/lib/analytics/kvotRum'

export function useBetalvaggVisad(plats: BetalvaggPlats, aktiv = true, dagarKvar: number | null = null, rum: KvotRum | null = null): void {
  const skickad = useRef(false)
  useEffect(() => {
    if (!aktiv || skickad.current) return
    skickad.current = true
    capture('betalvagg_visad', { plats, dagar_kvar: dagarKvar, ...kvotRum(plats, rum) })
  }, [aktiv, plats, dagarKvar, rum])
}
