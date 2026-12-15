'use client'

/**
 * Mätningen på delningssidan (G4, G7): share_page_viewed en gång per
 * visning och share_cta_clicked på knappen. Bara typen, aldrig orden,
 * färgen eller något om den som öppnade länken.
 */

import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'
import { capture } from '@/lib/analytics/events'

type Kind = 'words' | 'color' | 'borttagen'

export function DelatVisad({ kind }: { kind: Kind }) {
  const visad = useRef(false)
  useEffect(() => {
    if (visad.current) return
    visad.current = true
    capture('share_page_viewed', { kind })
  }, [kind])
  return null
}

export function DelatKnapp({ kind, href, className, children }: { kind: Kind; href: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={className} data-delat-knapp="" onClick={() => capture('share_cta_clicked', { kind })}>
      {children}
    </Link>
  )
}
