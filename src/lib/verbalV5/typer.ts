/**
 * Verbalt, underlagsversion 5 (2026-12-30): styckeindelade texter där varje
 * uppgift bär stället i texten som avgör och orden som ska jämföras.
 * Bankerna byggs av scripts/verbal5/bygg.cjs ur kalla/*.txt.
 */
import type { Question } from '@/lib/verbalTestV1/types.v1'
import type { Passage } from '@/lib/numericalTest/types'

/** Stället som avgör: meningen ordagrant och orden i den som ska jämföras. */
export interface Stalle5 {
  /** Vilken av texterna, 0 när det bara finns en. */
  kalla: number
  mening: string
  nyckel: string
}

/** Facit för förklaringen i steg. Avslöjar svaret: skickas bara efter rättningen. */
export interface Jamfor5 {
  stallen: Stalle5[]
  /** Orden i påståendet som ska jämföras. Saknas i frågor med fyra svar. */
  nyckel?: string
  /** Frågor med fyra svar: varför varje svar stämmer eller inte, per alternativets id. */
  varfor?: Record<string, string>
}

export interface Kalla5 {
  rubrik: string
  text: string
}

export type Text5 = Omit<Question, 'statements'> & {
  statements: (Question['statements'][number] & { typ: string; sort: string; jamfor: Jamfor5 })[]
}

export type Expert5 = Omit<Passage, 'questions'> & {
  /** Två korta texter i stället för en. */
  kallor?: Kalla5[]
  questions: (Passage['questions'][number] & { form: 'tre' | 'rader'; sort: string; jamfor: Jamfor5 })[]
}
