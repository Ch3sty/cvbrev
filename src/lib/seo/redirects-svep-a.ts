/**
 * Spår A i SEO-svepet december 2026 (docs/seo-avstamning-2026-12-14.md, avsnitt 6).
 * Spårets permanenta omdirigeringar. next.config.ts läser listan. Ett hopp,
 * utan kedjor: målet får inte självt vara en källa i någon av modulerna.
 */
import type { SvepOmdirigering } from './svep-typer'

export const OMDIRIGERINGAR_SVEP_A: SvepOmdirigering[] = [
  // Strukturen i fyra delar har flyttat till mallsidan (avstämningen 5.1).
  { source: '/artiklar/personligt-brev-mall-gratis', destination: '/personligt-brev-mallar', permanent: true },
  // Exempelartiklarna som flyttat in i hubbarna (avstämningen 5.1 och 5.2).
  // Spår C raderar filerna.
  { source: '/artiklar/personligt-brev-exempel-generella', destination: '/personligt-brev-exempel', permanent: true },
  { source: '/artiklar/fardiga-personliga-brev', destination: '/personligt-brev-exempel', permanent: true },
  { source: '/artiklar/personligt-brev-jobbansokan', destination: '/personligt-brev-exempel', permanent: true },
  { source: '/artiklar/cv-exempel-yrken', destination: '/cv-exempel', permanent: true },
]
