'use client'

/**
 * Orden på knappen som går framåt i en lösning. Testerna säger "Nästa steg"
 * och "Visa igen". I artiklarnas övningsruta står den bredvid "Nästa övning",
 * och där säger den ut att det gäller lösningen.
 */
import { createContext, useContext } from 'react'

export interface StegOrd {
  nasta: string
  igen: string
}
const StegOrdContext = createContext<StegOrd>({ nasta: 'Nästa steg', igen: 'Visa igen' })

export const StegOrdProvider = StegOrdContext.Provider
export const useStegOrd = (): StegOrd => useContext(StegOrdContext)
