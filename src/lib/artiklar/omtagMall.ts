/**
 * Omtagets mall för testklustret (docs/plan-omtag-tester-v3-2026-12-28.md,
 * avsnitt 3.1 och 3.2). Styrs av frontmatter, aldrig av testtyp eller taggar:
 *
 *   mall: omtag       omskrivna sidor
 *   mall: omtag-ram   sidor där bara ramen ändras (map-test, alva-labs-personlighetstest)
 *
 * Båda ger samma ram: inget pris, ingen Premium-rad och inget säljkort före
 * första H2 (inget inline-kort efter andra stycket, inget paketkort i
 * sidospalten), hjältens knapp leder bara till provet på sidan, och
 * slutkortet efter texten är uppmaning 2. Sidor utan fältet (kontrollerna)
 * får exakt samma sida som förut.
 */

import { artikelProvTyp, harPersonlighetsprov, PERSONLIGHET_ANKARE, provHjalte } from '@/components/publikt/innehall/artikel-kluster'

export const OMTAG_MALLAR = ['omtag', 'omtag-ram'] as const
export type OmtagMall = (typeof OMTAG_MALLAR)[number]

/** Ankaret på provet i omtagets artiklar, målet för hjältens knapp. */
export const OMTAG_PROV_ANKARE = 'provet'

export function arOmtagsMall(mall: unknown): mall is OmtagMall {
  return typeof mall === 'string' && (OMTAG_MALLAR as readonly string[]).includes(mall)
}

/**
 * Hjältens knapp på en omtagssida: till provet på sidan, eller ingen knapp.
 * Texten är densamma som i dag ("Prova fem uppgifter gratis", "Gör
 * snabbtestet gratis"), bara målet stannar på sidan.
 */
export function omtagHjalte(mdx: string, provTyp: string | null = artikelProvTyp(mdx)): { text: string; href: string } | null {
  if (provTyp) return { text: provHjalte(provTyp).text, href: `#${OMTAG_PROV_ANKARE}` }
  if (harPersonlighetsprov(mdx)) return { text: 'Gör snabbtestet gratis', href: `#${PERSONLIGHET_ANKARE}` }
  return null
}
