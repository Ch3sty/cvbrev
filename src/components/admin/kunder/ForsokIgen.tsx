'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { KNAPP } from './delar'

/** Läser om sidan. */
export default function ForsokIgen() {
  const router = useRouter()
  const [laser, start] = useTransition()
  return (
    <button type="button" disabled={laser} onClick={() => start(() => router.refresh())} className={KNAPP}>
      {laser ? 'Läser igen' : 'Försök igen'}
    </button>
  )
}
