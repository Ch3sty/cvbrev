/**
 * Snabbtestets publika svar (docs/plan-personlighet-resultat-2026-12.md
 * avsnitt 3 och P2, skissen B1 och B2).
 *
 * Det enda som lämnar servern före kontot: tre lägen med "troligen", z för
 * mätaren och bandet, de som sticker ut, en rekryterarrad per
 * personlighetsdrag, frågan som fyra ord och tre yrkesområdesnamn utan
 * utfall. Färgen räknas i raknaProv men skickas aldrig: svaret säger bara
 * att den finns (fargDold). Inget djur, ingen hel fråga, inga yrkesutfall,
 * inga råpoäng.
 *
 * Ren och klientsäker, men importeras bara av rutten.
 */

import type { BigFiveScores } from '@/lib/personalityTest/types'
import { BAND } from './band'
import { valjFragor } from './fragor'
import { jamforelseKalla, type JamforelseKalla } from './jamforelse'
import { NIVAER } from './innehall'
import type { Norm } from './norm'
import { raknaProv } from './resultat'
import { iAbsZOrdning } from './sticker-ut'
import type { Faktor, Niva5, NivaProv, ProvResultat } from './typer'
import { suddadeYrkesnamn } from './yrken'

export interface ProvDrag {
  key: Faktor
  namn: string
  undertext: string
  niva: NivaProv
  /** "Troligen mer omtänksam", "Troligen som de flesta". */
  nivaOrd: string
  /** Avrundat till en decimal, bara för mätarens punkt. */
  z: number
  polord: { mindre: string; mer: string }
  stickerUt: boolean
  /** Rekryterarraden: "Kan läsas som … Var beredd på en fråga om …". */
  rad: string
}

export interface ProvSvar {
  rubrik: string
  /** I |z|-ordning: de som sticker ut först. */
  drag: ProvDrag[]
  /** Bandets halva bredd efter 20 och efter 50, för mätarna och spannbilden. */
  band: { nu: number; med50: number }
  /** Färgen och djuret är framräknade men skickas aldrig. */
  fargDold: true
  /** Frågan för det drag som sticker ut mest: fyra ord och antalet ord. */
  fraga: { borjan: string; antalOrd: number } | null
  /** Tre yrkesområden utan bedömning. */
  yrken: string[]
  /** Vad jämförelsen bygger på, ur provnormens version (jamforelse.ts). */
  jamforelse: JamforelseKalla
}

const SIDA: Record<NivaProv, 'mindre' | 'somDeFlesta' | 'mer'> = {
  troligenMindre: 'mindre',
  troligenSomDeFlesta: 'somDeFlesta',
  troligenMer: 'mer',
}

/** Snabbtestets läge som femläge för frågebanken och yrkeskraven: troligen mer räknas som något mer. */
const SOM_NIVA5: Record<NivaProv, Niva5> = {
  troligenMindre: 'nagotMindre',
  troligenSomDeFlesta: 'somDeFlesta',
  troligenMer: 'nagotMer',
}

/** "Troligen omtänksam, eftertänksam och strukturerad" (innehall-niva-texter.md avsnitt 4). */
export function provRubrik(r: Pick<ProvResultat, 'drag' | 'stickerUt'>): string {
  const ord = r.stickerUt.map((f) => NIVAER[f].polord[SIDA[r.drag[f].niva] === 'mer' ? 'mer' : 'mindre'].toLowerCase())
  if (ord.length === 0) return 'Troligen en jämn profil'
  if (ord.length === 1) return `Troligen ${ord[0]}`
  return `Troligen ${ord.slice(0, -1).join(', ')} och ${ord[ord.length - 1]}`
}

export function provSvar(r: ProvResultat): ProvSvar {
  const z = Object.fromEntries(Object.entries(r.drag).map(([f, d]) => [f, d.z])) as Record<Faktor, number>
  const ordning = iAbsZOrdning(z)
  const drag5 = Object.fromEntries(
    ordning.map((f) => [f, { z: r.drag[f].z, niva: SOM_NIVA5[r.drag[f].niva] }])
  ) as Record<Faktor, { z: number; niva: Niva5 }>

  const fraga = valjFragor({ drag: drag5, stickerUt: r.stickerUt }, 'prov').lasta[0]

  return {
    rubrik: provRubrik(r),
    drag: ordning.map((f) => {
      const n = NIVAER[f]
      const sida = SIDA[r.drag[f].niva]
      return {
        key: f,
        namn: n.namn,
        undertext: n.undertext,
        niva: r.drag[f].niva,
        nivaOrd: n.troligen[sida].rubrik,
        z: Math.round(r.drag[f].z * 10) / 10,
        polord: n.polord,
        stickerUt: r.stickerUt.includes(f),
        rad: n.troligen[sida].rad,
      }
    }),
    band: { nu: BAND.prov, med50: BAND.grund },
    fargDold: true,
    fraga: fraga && fraga.last ? { borjan: fraga.borjan, antalOrd: fraga.antalOrd } : null,
    yrken: suddadeYrkesnamn({ drag: drag5 }),
    jamforelse: jamforelseKalla(r.normVersion),
  }
}

/** Hela svaret ur provets poäng. */
export function provSvarUrPoang(scores: BigFiveScores, norm: Norm): ProvSvar {
  return provSvar(raknaProv(scores, norm))
}
