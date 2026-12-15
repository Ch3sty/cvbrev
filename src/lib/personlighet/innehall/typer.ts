/**
 * Formen på personlighetsresultatets innehåll
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 5).
 *
 * Handskriven. Datan i syskonfilerna genereras av
 * scripts/personlighet/importera-innehall.ts ur
 * docs/design/personlighet-resultat-2026-12-15/innehall-*.md och redigeras
 * aldrig för hand.
 */

import type { Facet } from '@/lib/personalityTest/types'
import type { Farg, Faktor, Niva5, Riktning } from '../typer'

export type Sida = 'mindre' | 'somDeFlesta' | 'mer'

export interface NivaTexter {
  rubrik: string
  /** Fortsätter etiketten "I jobbet", gemen först. */
  iJobbet: string
  /** Samma som egen mening, för rapporten. */
  iJobbetRapport: string
  styrkan: string
  baksidan: string
  /** Fyller "Kan läsas som …". */
  kanLasasSom: string
  /** Fyller "Var beredd på en fråga om …". Null för som de flesta. */
  fragaOm: string | null
}

export interface DragInnehall {
  namn: string
  undertext: string
  polord: { mindre: string; mer: string }
  delningsord: { mindre: string; mer: string }
  /** "Vad orden betyder", en rad per polord (G4). */
  vadOrdenBetyder: { mindre: string; mer: string }
  /** Raden om den andra sidan, nyckeln är sidan personen ligger på. */
  andraSidan: { mindre: string; mer: string }
  nivaer: Record<Niva5, NivaTexter>
  /** Snabbtestets tre lägen: rubrik och rekryterarrad. */
  troligen: Record<Sida, { rubrik: string; rad: string }>
}

export interface Fraga {
  text: string
  varfor: string
  lyssnarEfter: string
  exempelRedo: string
}

export interface Fragebank {
  drag: Record<Faktor, Record<Sida, [Fraga, Fraga]>>
  /** Frågan för det som skiljer dig, per del och delens riktning. */
  delar: Partial<Record<Facet, Partial<Record<Riktning, Fraga>>>>
}

export interface FargInnehall {
  namn: string
  typnamn: string
  /** Bestämd form, "Ditt djur: golden retrievern". */
  djur: string
  djurObestamd: string
  kort: string
  beskrivning: string
  iJobbet: string
  baksidan: string
}

export interface MittemellanInnehall {
  namn: string
  typnamn: string
  djur: string
  beskrivning: string
  iJobbet: string
  baksidan: string
  avslut: string
  toppen: string
}

export interface TvaFargerText {
  forsta: string
  inslag: string
}

export interface DelInnehall {
  namn: string
  undertext: string
  /** Beskriver delen när den ligger högt. Null för Grundstämning. */
  hogFras: string | null
  lagFras: string | null
  /** För mallfrågan. Null för Grundstämning. */
  situation: string | null
}

export interface SkiljerKort {
  rubrik: string
  forklaring: string
}

export type Kravniva = 'hog' | 'mittPlus'

export interface Yrkesomrade {
  /** Arbetsförmedlingens id (JobTech taxonomy, occupation-field). */
  id: string
  /** Arbetsförmedlingens namn, exakt. */
  namn: string
  krav: Array<{ faktor: Faktor; niva: Kravniva }>
  delkrav: Array<{ del: Facet; niva: Kravniva }>
  /** Texten efter "Brukar kräva". */
  bruka: string
  /** Källan för kraven (Wilmot & Ones-gruppen och övriga). */
  kalla: string
  styrka: 'A' | 'B'
}

export interface DragFraser {
  krav: string
  svarRedoFras: string
  /** Mall med {något|tydligt}. */
  skalFras: string
}

export interface GratisMappning {
  kravprofil: string
  omradeId: string
}

export type { Farg }
