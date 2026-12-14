/**
 * Spår A i SEO-svepet december 2026 (docs/seo-avstamning-2026-12-14.md, avsnitt 6).
 * Spårets permanenta omdirigeringar. next.config.ts läser listan. Ett hopp,
 * utan kedjor: målet får inte självt vara en källa i någon av modulerna.
 */
import type { SvepOmdirigering } from './svep-typer'

export const OMDIRIGERINGAR_SVEP_A: SvepOmdirigering[] = [
  // Strukturen i fyra delar har flyttat till mallsidan (avstämningen 5.1).
  { source: '/artiklar/personligt-brev-mall-gratis', destination: '/personligt-brev-mallar', permanent: true },
]
