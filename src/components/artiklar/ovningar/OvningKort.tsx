'use client'

/** Varje sort i sin egen fil, så att en artikel bara laddar de sorter den har. */
import dynamic from 'next/dynamic'

export const DeduktivKort = dynamic(() => import('./kort/Deduktiv'))
export const NumeriskKort = dynamic(() => import('./kort/Numerisk'))
export const TalKort = dynamic(() => import('./kort/Tal'))
export const OrdKort = dynamic(() => import('./kort/Ord'))
export const EnkelKort = dynamic(() => import('./kort/Enkel'))
export const KroppSteg = dynamic(() => import('./kort/KroppSteg'))
export const FigurSteg = dynamic(() => import('./kort/FigurSteg'))
