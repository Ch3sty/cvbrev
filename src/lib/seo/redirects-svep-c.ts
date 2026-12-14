/**
 * Spår C i SEO-svepet december 2026 (docs/seo-avstamning-2026-12-14.md, avsnitt 6).
 * Spårets permanenta omdirigeringar. next.config.ts läser listan. Ett hopp,
 * utan kedjor: målet får inte självt vara en källa i någon av modulerna.
 *
 * Artiklarna som slås ihop (5.1, 5.2 och plan-serp-karnord E). Varje fil är
 * raderad i content/artiklar i samma commit som raden läggs till.
 */
import type { SvepOmdirigering } from './svep-typer'

export const OMDIRIGERINGAR_SVEP_C: SvepOmdirigering[] = [
  // E: två CV-guider blir en. Det unika, bland annat avsnittet om verktygen, flyttade in.
  { source: '/artiklar/skriva-cv-guide', destination: '/artiklar/hur-skriver-man-cv', permanent: true },
]
