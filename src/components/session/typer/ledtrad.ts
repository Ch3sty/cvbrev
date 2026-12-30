'use client'

// Ledtråden för tärningarna: bara i träningspass (Steg2Trana sätter värdet).
// Utan värde, i nivåtest och övningsprov, finns ingen knapp. En uppgift med
// ledtråd räknas inte in i nivån (steg2pass/svar, `ledtrad`).
import { createContext } from 'react'

export const LedtradKontext = createContext<((nyckel: string) => void) | null>(null)
