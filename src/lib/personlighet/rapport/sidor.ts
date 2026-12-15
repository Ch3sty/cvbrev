/**
 * Rapportens sidindelning (docs/plan-personlighet-resultat-2026-12.md P5,
 * skissen F1 till F3): omslag, innehåll, sammanfattning, dina fem
 * personlighetsdrag, det som gör profilen din, delarna, färg och djur,
 * rekryteringstest, arbetsstil, frågor (två eller tre sidor), yrkesområden
 * (två sidor), om testet. Sidantalet räknas, "/ {sidor}" skrivs aldrig för hand.
 *
 * Frågorna och yrkesområdena delas på sidor efter en uppskattad höjd i
 * sidans bredd (cqw, A4 är 141,4 cqw hög). Uppskattningen är medvetet
 * försiktig; scripts/personlighet/rapport-sidor.ts renderar sidorna och
 * kontrollerar att inget klipps.
 */

import type { VyFraga, VyYrke } from '@/components/personlighet/resultat/vy'
import type { Faktor } from '../typer'
import type { RapportData } from './data'

export type RapportSida =
  | { typ: 'omslag' }
  | { typ: 'innehall' }
  | { typ: 'sammanfattning' }
  | { typ: 'drag' }
  | { typ: 'skiljer' }
  | { typ: 'delar' }
  | { typ: 'farg' }
  | { typ: 'rekryt' }
  | { typ: 'arbetsstil' }
  | { typ: 'fragor'; forsta: boolean; sista: boolean; fragor: VyFraga[] }
  | { typ: 'yrken'; forsta: boolean; sista: boolean; yrken: VyYrke[] }
  | { typ: 'omtestet' }

export type Avsnitt = 'sammanfattning' | 'drag' | 'skiljer' | 'farg' | 'rekryt' | 'arbetsstil' | 'fragor' | 'yrken' | 'omtestet'

/** Avsnitten i innehållsförteckningen, i ordning (textfacit F1). */
export const AVSNITT: ReadonlyArray<{ typ: Avsnitt; rubrik: string; under: string; kort?: string }> = [
  { typ: 'sammanfattning', rubrik: 'Sammanfattning', under: 'Profilen på en sida' },
  { typ: 'drag', rubrik: 'Dina fem personlighetsdrag', under: 'Var du ligger, din styrka och baksidan i varje personlighetsdrag' },
  { typ: 'skiljer', rubrik: 'Det som gör profilen din', under: 'Var du skiljer dig från andra med samma resultat' },
  { typ: 'farg', rubrik: 'Din färg och ditt djur', under: 'En förenklad bild av två personlighetsdrag' },
  { typ: 'rekryt', rubrik: 'Det här säger din personlighet i ett rekryteringstest', under: 'Vad rekryteraren ser och följer upp', kort: 'I ett rekryteringstest' },
  { typ: 'arbetsstil', rubrik: 'Din arbetsstil', under: 'Hur du jobbar och vad som ger och tar energi' },
  { typ: 'fragor', rubrik: 'Frågor du kan förvänta dig', under: 'Alla frågor din profil sannolikt väcker, med exempel att ha redo' },
  { typ: 'yrken', rubrik: 'Yrkesområden', under: 'Där din profil är en styrka, och där du bör ha ett svar redo' },
  { typ: 'omtestet', rubrik: 'Om testet och källor', under: 'Modell, jämförelse och hur länge resultatet gäller' },
]

/* ---------------------------------------------------- höjduppskattning */

/** Rader text i en spalt med ungefär `tecken` tecken per rad. */
function rader(text: string | undefined, tecken: number): number {
  if (!text) return 0
  return Math.max(1, Math.ceil(text.length / tecken))
}

/** Innehållets höjd på en vanlig sida, i cqw (A4: 141,4 hög, utfyllnad, sidhuvud, sidfot och mellanrum borträknade). */
const INNEHALL = 109
/** Kicker, rubrik och inledning överst på första sidan av ett avsnitt. */
const FORSTA_FRAGOR = 28
const FORSTA_YRKEN = 43
/** Rutan "Ett råd för alla frågor" och yrkessidans fot. */
const SISTA_FRAGOR = 16
const SISTA_YRKEN = 13
/** Rutornas rubrikrad överst på varje yrkessida. */
const PER_SIDA_YRKEN = 13

export function fragaHojd(f: VyFraga, nyGrupp: boolean): number {
  const fraga = rader(f.text, 66) * 3.0
  const spalt = (t: string | undefined, extra = 0) => 2.0 + rader(t, 37) * 2.1 + extra
  const spalter = Math.max(spalt(f.forklaring), spalt(f.lyssnarEfter), spalt(f.exempelRedo, 0.9))
  return (nyGrupp ? 5.4 : 0) + (f.skiljer ? 3 : 0) + fraga + 0.9 + spalter + 2.8
}

export function yrkeHojd(y: VyYrke): number {
  const namn = y.namn.length + y.chip.length > 55 ? 5.2 : 2.8
  const meta = `${y.skal ?? ''} Underlag: ${y.kalla ?? ''}.`
  return namn + rader(y.bruka, 96) * 2.0 + rader(meta, 102) * 1.8 + 1.3
}

/** Höjden för en post; `forstPaSidan` när posten inleder en sida. */
type Hojd<T> = (x: T, forstPaSidan: boolean) => number

function dela<T>(lista: readonly T[], hojd: Hojd<T>, forsta: number, sista: number, perSida = 0): T[][] {
  const sidor: T[][] = []
  let nu: T[] = []
  let kvar = INNEHALL - forsta - perSida
  for (const x of lista) {
    if (nu.length && hojd(x, false) > kvar) {
      sidor.push(nu)
      nu = []
      kvar = INNEHALL - perSida
    }
    kvar -= hojd(x, nu.length === 0)
    nu.push(x)
  }
  if (nu.length) sidor.push(nu)
  // Får foten inte plats på sista sidan flyttas poster till en egen sida tills den får det.
  const sistaSidan = sidor[sidor.length - 1]
  if (sistaSidan && sistaSidan.length > 1) {
    const bas = (sidor.length === 1 ? INNEHALL - forsta : INNEHALL) - perSida
    const flyttade: T[] = []
    const anvant = () => sistaSidan.reduce((s, x, j) => s + hojd(x, j === 0), 0)
    while (sistaSidan.length > 1 && anvant() + sista > bas) flyttade.unshift(sistaSidan.pop() as T)
    if (flyttade.length) sidor.push(flyttade)
  }
  return sidor
}

export function delaFragor(fragor: readonly VyFraga[]): VyFraga[][] {
  let forra: Faktor | null = null
  const nyGrupp = new Map<VyFraga, boolean>()
  for (const f of fragor) {
    nyGrupp.set(f, f.faktor !== forra)
    forra = f.faktor
  }
  // En ny sida börjar alltid med sitt personlighetsdrags rubrik.
  return dela(fragor, (f, forst) => fragaHojd(f, forst || (nyGrupp.get(f) ?? false)), FORSTA_FRAGOR, SISTA_FRAGOR)
}

export function delaYrken(yrken: readonly VyYrke[]): VyYrke[][] {
  return dela(yrken, (y) => yrkeHojd(y), FORSTA_YRKEN, SISTA_YRKEN, PER_SIDA_YRKEN)
}

/** Alla sidor i ordning. */
export function rapportSidor(data: RapportData): RapportSida[] {
  const v = data.vy
  const sidor: RapportSida[] = [{ typ: 'omslag' }, { typ: 'innehall' }, { typ: 'sammanfattning' }, { typ: 'drag' }, { typ: 'skiljer' }]
  if (v.delar && v.delar.length > 1) sidor.push({ typ: 'delar' })
  sidor.push({ typ: 'farg' }, { typ: 'rekryt' })
  if (v.arbetsstil) sidor.push({ typ: 'arbetsstil' })
  const fr = delaFragor(v.fragor.oppna)
  fr.forEach((fragor, i) => sidor.push({ typ: 'fragor', forsta: i === 0, sista: i === fr.length - 1, fragor }))
  const yr = delaYrken(v.yrken.lista)
  yr.forEach((yrken, i) => sidor.push({ typ: 'yrken', forsta: i === 0, sista: i === yr.length - 1, yrken }))
  sidor.push({ typ: 'omtestet' })
  return sidor
}

/** Sidnumret (1-baserat) där ett avsnitt börjar, eller null om avsnittet saknas. */
export function avsnittSida(sidor: readonly RapportSida[], typ: Avsnitt): number | null {
  const i = sidor.findIndex((s) => s.typ === typ)
  return i >= 0 ? i + 1 : null
}
