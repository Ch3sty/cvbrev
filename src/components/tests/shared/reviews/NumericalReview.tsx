'use client'

/**
 * Genomgången av numeriskt test när resultatet inte visas i sessionsramen
 * (de äldre proven, och reservvägen). Uppgifterna, svaren och facit kommer
 * färdiga från servern (vnGenomgang), så att bankerna inte följer med hit.
 */

import { useMemo } from 'react'
import Uppgiftslistan from '@/components/session/Uppgiftslistan'
import { NUMERISK } from '@/components/session/typer/Vn'
import { vnGenomgangPoster } from '@/components/session/vn/delar'
import type { VnNivatestGenomgang } from '@/lib/tester/vn-nivatest'

export default function NumericalReview({ sessionId, genomgang }: { sessionId: string; genomgang: VnNivatestGenomgang | null | undefined }) {
  const poster = useMemo(() => (genomgang ? vnGenomgangPoster('numerisk', genomgang) : []), [genomgang])
  if (!poster.length) return null
  return <Uppgiftslistan ritare={NUMERISK} lage="nivatest" poster={poster} sessionId={sessionId} utfallda="inga" />
}
