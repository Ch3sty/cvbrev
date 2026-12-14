/**
 * Typerna som de tre spåren i SEO-svepet december 2026 delar
 * (docs/seo-avstamning-2026-12-14.md, avsnitt 6). Varje spår fyller sina egna
 * moduler, redirects-svep-{a,b,c}.ts och sajtkarta-svep-{a,b,c}.ts, och
 * next.config.ts och src/app/sitemap.ts läser dem.
 */
import type { MetadataRoute } from 'next'

/** En permanent omdirigering (308 i Next), ett hopp, utan kedja. */
export type SvepOmdirigering = { source: string; destination: string; permanent: true }

/** Sajtkartans poster från ett spår. Bas-URL:en skickas in. */
export type SvepSajtkarta = (baseUrl: string) => MetadataRoute.Sitemap
