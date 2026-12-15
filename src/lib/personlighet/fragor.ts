/**
 * Urvalet av intervjufrågor (docs/plan-personlighet-resultat-2026-12.md
 * avsnitt 3.9 och innehall-fragebank.md avsnitt 1).
 *
 * Riktningen följer läget: mer och mindre efter tecknet, och som de flesta
 * får bankens egna frågor för mitten (innehållet skriver två per drag och
 * mitt, så Premium alltid får två per drag).
 *
 * Det som inte är upplåst lämnar aldrig servern: låsta frågor skickas som de
 * fyra första orden och antalet ord, inget annat (C3b, B2).
 */

import type { Facet } from '@/lib/personalityTest/types'
import { DELAR, FRAGOR, NIVAER } from './innehall'
import { faktorForDel } from './norm'
import type { Fraga, Fragebank, Sida } from './innehall/typer'
import { arKanslig } from './skiljer'
import { iAbsZOrdning } from './sticker-ut'
import type { Faktor, Niva5, Riktning } from './typer'

export type Niva = 'prov' | 'gratis' | 'premium'

export interface FragaKalla {
  faktor: Faktor
  /** Satt för en fråga om det som skiljer dig. */
  del?: Facet
  sida: Sida | Riktning
  nr: 1 | 2
}

export type FragaVisning =
  | (FragaKalla & { last: false; fraga: Fraga })
  | (FragaKalla & { last: true; borjan: string; antalOrd: number })

export function sidaFor(niva: Niva5): Sida {
  if (niva === 'somDeFlesta') return 'somDeFlesta'
  return niva === 'nagotMer' || niva === 'tydligtMer' ? 'mer' : 'mindre'
}

/** De fyra första orden och antalet ord. Resten ritas som grå linjer. */
export function trunkera(text: string): { borjan: string; antalOrd: number } {
  const ord = text.trim().split(/\s+/)
  return { borjan: ord.slice(0, 4).join(' '), antalOrd: ord.length }
}

/**
 * Mallfrågan för en del utan egen fråga (innehall-fragebank.md avsnitt 3.2).
 * Grundstämning har ingen situation och ger aldrig en fråga.
 */
export function mallFraga(del: Facet, dragNiva: Niva5): Fraga | null {
  const d = DELAR[del]
  if (!d?.situation || dragNiva === 'somDeFlesta') return null
  const sida = sidaFor(dragNiva) as Riktning
  const styrka = dragNiva === 'tydligtMer' || dragNiva === 'tydligtMindre' ? 'tydligt' : 'något'
  const polord = NIVAER[faktorForDel(del)].polord[sida].toLowerCase()
  return {
    text: `Berätta om en gång när ${d.situation}.`,
    varfor: `Du är ${styrka} mer ${polord} än de flesta, men just ${d.namn.toLowerCase()} drar åt andra hållet. Där skiljer du dig från andra med samma resultat, och där brukar rekryterare fråga.`,
    lyssnarEfter: 'Hur det märks i ditt arbete, och hur du får det att fungera.',
    exempelRedo: `Ett tillfälle då ${d.situation}, och hur det slutade.`,
  }
}

function hamta(bank: Fragebank, k: FragaKalla, dragNiva: Niva5): Fraga | null {
  if (k.del) return bank.delar[k.del]?.[k.sida as Riktning] ?? mallFraga(k.del, dragNiva)
  return bank.drag[k.faktor][k.sida as Sida][k.nr - 1] ?? null
}

function visa(bank: Fragebank, k: FragaKalla, last: boolean, dragNiva: Niva5): FragaVisning | null {
  const f = hamta(bank, k, dragNiva)
  if (!f) return null
  return last ? { ...k, last: true, ...trunkera(f.text) } : { ...k, last: false, fraga: f }
}

export interface FragaUrvalIndata {
  drag: Record<Faktor, { z: number; niva: Niva5 }>
  stickerUt: readonly Faktor[]
  skiljer?: ReadonlyArray<{ del: Facet; faktor: Faktor; riktning: Riktning }>
}

export interface FragaUrval {
  /** Hela frågor, i visningsordning. */
  oppna: FragaVisning[]
  /** Suddade eller tonade: bara början och antal ord. */
  lasta: FragaVisning[]
}

/**
 * Gratis efter 50: fråga 1 för de tre som sticker ut, fyllt upp med störst
 * |z|; suddade: fråga 2 för de två med störst |z|. Premium efter 120: fråga 1
 * och 2 för alla fem i |z|-ordning, sedan en per "det som skiljer dig".
 * Snabbtestet: fråga 1 för det drag som sticker ut mest, tonad.
 */
export function valjFragor(r: FragaUrvalIndata, niva: Niva, bank: Fragebank = FRAGOR): FragaUrval {
  const z = Object.fromEntries(Object.entries(r.drag).map(([f, d]) => [f, d.z])) as Record<Faktor, number>
  const ordning = iAbsZOrdning(z)
  const kalla = (faktor: Faktor, nr: 1 | 2): FragaKalla => ({ faktor, sida: sidaFor(r.drag[faktor].niva), nr })
  const ut = (k: FragaKalla[], last: boolean) => k.map((x) => visa(bank, x, last, r.drag[x.faktor].niva)).filter((x): x is FragaVisning => x !== null)

  if (niva === 'prov') {
    const f = r.stickerUt[0] ?? ordning[0]
    return { oppna: [], lasta: ut([kalla(f, 1)], true) }
  }

  if (niva === 'gratis') {
    const tre = [...r.stickerUt.slice(0, 3)]
    for (const f of ordning) if (tre.length < 3 && !tre.includes(f)) tre.push(f)
    return {
      oppna: ut(tre.map((f) => kalla(f, 1)), false),
      lasta: ut(ordning.slice(0, 2).map((f) => kalla(f, 2)), true),
    }
  }

  const alla: FragaKalla[] = []
  for (const f of ordning) alla.push(kalla(f, 1), kalla(f, 2))
  for (const s of r.skiljer ?? []) {
    if (arKanslig(s.del)) continue
    alla.push({ faktor: s.faktor, del: s.del, sida: s.riktning, nr: 1 })
  }
  return { oppna: ut(alla, false), lasta: [] }
}
