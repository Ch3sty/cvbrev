/**
 * Delningen av personlighetsresultatet (docs/plan-personlighet-resultat-
 * 2026-12.md P6, skissen G1 till G7, beslut 4 med ägarens ändringar).
 *
 * Bara det användaren valt lämnar kontot: två eller tre positiva polord ur
 * profilen, eller färgen med djuret. Inget namn, aldrig nivåer, mätare,
 * siffror, svarsstil eller delar. I databasen ligger bara nycklarna
 * ('agreeableness:mer', 'gron'); texten renderas ur innehållet.
 *
 * Ren och klientsäker: dialogen räknar orden och servern kontrollerar dem
 * med samma funktioner.
 */

import { FARGER, MITTEMELLAN, NIVAER } from './innehall'
import { fargNyckel } from './farg'
import { iAbsZOrdning } from './sticker-ut'
import type { Farg, Faktor, PersonlighetResultat, Riktning } from './typer'

export type DelningsKind = 'words' | 'color'
/** Färgen som den lagras (kolumnens check): mittemellan heter 'mitt'. */
export type DelningsFarg = Farg | 'mitt'
export type OrdNyckel = `${Faktor}:${Riktning}`

export const MIN_ORD = 2
export const MAX_ORD = 3

/** Sökvägen mottagaren landar på (G4, G7). */
export const DELAT_BAS = '/personlighet/delat'
export const delatHref = (token: string) => `${DELAT_BAS}/${token}`

export type BildFormat = 'link' | '4x5' | '9x16'
export const BILD_MATT: Record<BildFormat, { width: number; height: number }> = {
  link: { width: 1200, height: 630 },
  '4x5': { width: 1080, height: 1350 },
  '9x16': { width: 1080, height: 1920 },
}
export function arBildFormat(v: unknown): v is BildFormat {
  return v === 'link' || v === '4x5' || v === '9x16'
}

/* ------------------------------------------------------------- token */

const TOKEN_RE = /^[A-Za-z0-9_-]{22}$/

/** 128 bitar slump som base64url utan utfyllnad: 22 tecken, inget konto-id. */
export function nyToken(): string {
  const b = new Uint8Array(16)
  globalThis.crypto.getRandomValues(b)
  let s = ''
  for (const x of b) s += String.fromCharCode(x)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function arToken(v: unknown): v is string {
  return typeof v === 'string' && TOKEN_RE.test(v)
}

/* ------------------------------------------------------------- orden */

export interface OrdVal {
  nyckel: OrdNyckel
  ord: string
  /** "Vad orden betyder" (G4). */
  betyder: string
  faktor: Faktor
  /** Förvalt i dialogen: de som sticker ut, aldrig Stabilitet (beslut 4). */
  forvald: boolean
}

type ResultatForDelning = Pick<PersonlighetResultat, 'drag' | 'stickerUt' | 'farg'>

function riktningFor(niva: PersonlighetResultat['drag'][Faktor]['niva']): Riktning | null {
  if (niva === 'nagotMer' || niva === 'tydligtMer') return 'mer'
  if (niva === 'nagotMindre' || niva === 'tydligtMindre') return 'mindre'
  return null
}

/**
 * Polorden personen kan dela: ett per personlighetsdrag som inte ligger som
 * de flesta, åt det håll personen ligger. Alla polord i innehållet är
 * skrivna som styrkor. De som sticker ut först, sedan resten efter |z|.
 * Förvalda är de som sticker ut utom Stabilitet, fyllt upp till två om det
 * finns fler att ta av.
 */
export function ordVal(r: ResultatForDelning): OrdVal[] {
  const z = Object.fromEntries(Object.entries(r.drag).map(([f, d]) => [f, d.z])) as Record<Faktor, number>
  const ordning = [...r.stickerUt, ...iAbsZOrdning(z).filter((f) => !r.stickerUt.includes(f))]
  const val: OrdVal[] = []
  for (const f of ordning) {
    const riktning = riktningFor(r.drag[f].niva)
    if (!riktning) continue
    val.push({
      nyckel: `${f}:${riktning}`,
      ord: NIVAER[f].delningsord[riktning],
      betyder: NIVAER[f].vadOrdenBetyder[riktning],
      faktor: f,
      forvald: false,
    })
  }
  let forvalda = 0
  for (const v of val) {
    if (forvalda >= MAX_ORD) break
    if (v.faktor === 'stability' || !r.stickerUt.includes(v.faktor)) continue
    v.forvald = true
    forvalda++
  }
  for (const v of val) {
    if (forvalda >= MIN_ORD) break
    if (v.forvald || v.faktor === 'stability') continue
    v.forvald = true
    forvalda++
  }
  return val
}

/** Kan personen dela ord alls? Det krävs minst två polord. */
export function kanDelaOrd(r: ResultatForDelning): boolean {
  return ordVal(r).length >= MIN_ORD
}

export function delningsFarg(r: Pick<PersonlighetResultat, 'farg'>): DelningsFarg {
  const n = fargNyckel(r.farg)
  return n === 'mittemellan' ? 'mitt' : n
}

/* ------------------------------------------------------- kontrollen */

export type Valt =
  | { kind: 'words'; words: OrdNyckel[]; color: null }
  | { kind: 'color'; words: null; color: DelningsFarg }

/**
 * Serverns kontroll av ett val mot personens eget resultat: orden måste vara
 * personens egna polord åt rätt håll, två eller tre och olika. Färgen tas
 * alltid ur resultatet, aldrig ur begäran.
 */
export function kontrolleraVal(r: ResultatForDelning, kind: unknown, words: unknown): { ok: true; valt: Valt } | { ok: false; fel: string } {
  if (kind === 'color') return { ok: true, valt: { kind: 'color', words: null, color: delningsFarg(r) } }
  if (kind !== 'words') return { ok: false, fel: 'Okänt val' }
  if (!Array.isArray(words) || words.some((w) => typeof w !== 'string')) return { ok: false, fel: 'Orden saknas' }
  const unika = [...new Set(words as string[])]
  if (unika.length !== words.length) return { ok: false, fel: 'Samma ord två gånger' }
  if (unika.length < MIN_ORD || unika.length > MAX_ORD) return { ok: false, fel: 'Välj två eller tre ord' }
  const tillatna = new Set(ordVal(r).map((v) => v.nyckel))
  if (!unika.every((w) => tillatna.has(w as OrdNyckel))) return { ok: false, fel: 'Orden finns inte i din profil' }
  return { ok: true, valt: { kind: 'words', words: unika as OrdNyckel[], color: null } }
}

/* ------------------------------------------------------- visningen */

export type DelatInnehall =
  | { kind: 'words'; ord: Array<{ ord: string; betyder: string; faktor: Faktor }> }
  | { kind: 'color'; farg: Farg | 'mittemellan'; namn: string; typnamn: string; djur: string; kort: string | null; iJobbet: string }

const FAKTORER = new Set<string>(['conscientiousness', 'extraversion', 'stability', 'agreeableness', 'openness'])

/**
 * Det mottagaren ser, ur det som sparats. Okända nycklar hoppas över, och
 * blir det för lite kvar visas inget (G7). Ingen nivå, inget tal.
 */
export function delatInnehall(rad: { kind: string; words: string[] | null; color: string | null }): DelatInnehall | null {
  if (rad.kind === 'words') {
    const ord: Array<{ ord: string; betyder: string; faktor: Faktor }> = []
    for (const w of rad.words ?? []) {
      const [f, riktning] = w.split(':')
      if (!FAKTORER.has(f) || (riktning !== 'mer' && riktning !== 'mindre')) continue
      const n = NIVAER[f as Faktor]
      ord.push({ ord: n.delningsord[riktning], betyder: n.vadOrdenBetyder[riktning], faktor: f as Faktor })
    }
    return ord.length >= MIN_ORD ? { kind: 'words', ord: ord.slice(0, MAX_ORD) } : null
  }
  if (rad.kind === 'color') return fargInnehall(rad.color)
  return null
}

export function fargInnehall(color: string | null): DelatInnehall | null {
  if (color === 'mitt') return { kind: 'color', farg: 'mittemellan', namn: MITTEMELLAN.namn, typnamn: MITTEMELLAN.typnamn, djur: MITTEMELLAN.djur, kort: null, iJobbet: MITTEMELLAN.iJobbet }
  if (color === 'rod' || color === 'gul' || color === 'gron' || color === 'bla') {
    const t = FARGER[color]
    return { kind: 'color', farg: color, namn: t.namn, typnamn: t.typnamn, djur: t.djur, kort: t.kort, iJobbet: t.iJobbet }
  }
  return null
}

/** Innehållet för ett val i dialogen, före länken (förhandsbilden och Spara bild). */
export function innehallForVal(valt: Valt): DelatInnehall | null {
  return valt.kind === 'words' ? delatInnehall({ kind: 'words', words: valt.words, color: null }) : fargInnehall(valt.color)
}
