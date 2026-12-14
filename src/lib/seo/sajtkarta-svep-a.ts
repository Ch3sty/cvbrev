/**
 * Spår A i SEO-svepet december 2026: spårets egna poster i sajtkartan och
 * adresser som ska bort ur den. src/app/sitemap.ts läser modulen. Omdirigerade
 * adresser tas bort automatiskt och behöver inte stå i UTESLUTNA.
 */
import type { SvepSajtkarta } from './svep-typer'

export const sajtkartaSvepA: SvepSajtkarta = () => []

/** Sökvägar (utan bas-URL) som inte ska stå i sajtkartan, till exempel noindex-sidor. */
export const UTESLUTNA_SVEP_A: string[] = [
  // /exempel är noindex, follow sedan svepet (avstämningen 6, spår A punkt 2).
  '/exempel',
]
