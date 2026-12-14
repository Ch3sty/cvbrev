/**
 * Spår B i SEO-svepet december 2026: poster i sajtkartan och adresser som ska
 * bort ur den. src/app/sitemap.ts läser modulen.
 */
import type { SvepSajtkarta } from './svep-typer'

export const sajtkartaSvepB: SvepSajtkarta = () => []

/** Sökvägar (utan bas-URL) som inte ska stå i sajtkartan. */
export const UTESLUTNA_SVEP_B: string[] = []
