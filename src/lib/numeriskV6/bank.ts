/**
 * Bankerna i underlagsversion 6, i samma form som de äldre underlagen
 * (Passage) plus num6. Serverkod: filen bär facit och får aldrig importeras av
 * en klientkomponent.
 */
import 'server-only'
import type { Passage, Question } from '@/lib/numericalTest/types'
import grund from './bank-grund.json'
import avancerad from './bank-avancerad.json'
import expert from './bank-expert.json'
import demo from './bank-demo.json'
import { arKod, fel6, kodOrdning, kodTal } from './kod'
import { axmax, stegStorlek, stegText } from './rita'
import type { Facit6, Fel6, Form6, Fraga6, Rang6, Steg6, Underlag6 } from './typer'

export type Niva6 = 'grund' | 'avancerad' | 'expert'
export type Familj6 = 'fel_rad' | 'fel_kolumn' | 'steg_saknas' | 'fel_enhet' | 'fel_bas'

interface RaFraga {
  id: string
  underlag: string
  form: Form6
  text: string
  under: string
  enhet?: string
  dec?: number
  facit?: number
  facittext: string
  steg?: Steg6[]
  lista?: Rang6[]
  ordning?: number[]
  rikt?: 'min' | 'max'
  enk?: boolean
  pc?: boolean
  genvag?: string | null
  fel?: (Fel6 | null)[]
  val?: number[]
  valt?: string[]
  dolj?: string
}
interface RaBank {
  underlag: (Omit<Underlag6, 'dolj' | 'max'> & { niva: string })[]
  fragor: RaFraga[]
}

export type Question6 = Question & { fraga6: Fraga6; facit6: Facit6; options: (Question['options'][number] & { misstag?: { typ?: string } })[] }
export type Passage6 = Omit<Passage, 'questions'> & { num6: Underlag6; questions: Question6[] }

const FAMILJ: Record<string, Familj6> = { rad: 'fel_rad', kolumn: 'fel_kolumn', steg: 'steg_saknas', bara: 'steg_saknas', enhet: 'fel_enhet', bas: 'fel_bas', niva: 'fel_bas', bak: 'fel_bas', hall: 'fel_bas' }
const BILD = ['stapel', 'grupp', 'linje', 'cirkel']
const plats = (dolj: string, rader: { namn: string }[]) => ({ k: dolj.charCodeAt(0) - 97, r: dolj[1] === 'T' ? rader.length - 1 : Number(dolj.slice(1)) - 1 })

function tillPassage(ra: RaBank['underlag'][number], fragor: RaFraga[], svarighet: 1 | 2 | 3): Passage6 {
  const { niva: _niva, ...u } = ra
  const dolj = fragor.find((q) => q.dolj)?.dolj
  const d = dolj ? plats(dolj, u.rader) : null
  const cell = d ? u.rader[d.r].v[d.k].t : undefined
  const stall = fragor.find((q) => q.form === 't')
  const max = stall ? (u.slag === 'cirkel' ? 100 : axmax(u)) : undefined
  const num6: Underlag6 = {
    ...u,
    rader: u.rader.map((r, i) => (d && i === d.r ? { ...r, v: r.v.map((c, k) => (k === d.k ? { v: null, t: '?' } : c)) } : r)),
    ...(dolj ? { dolj } : {}),
    ...(max ? { max } : {}),
  }
  return {
    id: u.id,
    title: u.titel,
    type: BILD.includes(u.slag) ? 'graph' : 'table',
    topic: '',
    difficulty: svarighet,
    contextText: u.intro,
    num6,
    questions: fragor.map((q, i) => {
      const facit: Facit6 = {
        form: q.form,
        facit: q.facit ?? 0,
        facittext: q.facittext,
        enhet: q.enhet ?? '',
        dec: q.dec ?? 0,
        ...(q.steg ? { steg: q.steg } : {}),
        ...(q.lista ? { lista: q.lista, ordning: q.ordning, rikt: q.rikt, enk: q.enk, pc: q.pc } : {}),
        genvag: q.genvag ?? null,
        fel: q.fel ?? [],
        ...(q.dolj ? { dolj: q.dolj, cell } : {}),
      }
      const alt = q.form === 'v' ? q.valt! : q.form === 'w' ? q.lista!.map((l) => l.namn) : []
      const ratt = q.form === 'v' ? q.val!.indexOf(q.facit!) : q.form === 'w' ? q.facit! : -1
      return {
        id: q.id,
        passageId: u.id,
        questionNumber: i + 1,
        questionText: q.text,
        options: alt.map((text, k) => {
          const typ = FAMILJ[q.fel?.[k]?.typ ?? '']
          return { id: String.fromCharCode(97 + k), text, isCorrect: k === ratt, ...(typ ? { misstag: { typ } } : {}) }
        }),
        correctAnswerId: ratt >= 0 ? String.fromCharCode(97 + ratt) : String(q.form === 'r' ? kodOrdning(q.ordning!) : kodTal(q.facit!)),
        explanation: stegText(facit, num6),
        difficulty: svarighet,
        fraga6: {
          form: q.form,
          under: q.under,
          enhet: q.enhet ?? '',
          dec: q.dec ?? 0,
          ...(q.form === 'r' ? { namn: q.lista!.map((l) => l.namn) } : {}),
          ...(q.form === 't' ? { stall: { max: max!, hopp: stegStorlek(max!, q.facit!) } } : {}),
        },
        facit6: facit,
      }
    }),
  }
}

/** Gör en bankfils rådata till underlag med frågor. Används också för artiklarnas egna övningar. */
export function lasBank6(b: unknown, svarighet: 1 | 2 | 3): Passage6[] {
  const { underlag, fragor } = b as RaBank
  const per = new Map<string, RaFraga[]>()
  for (const q of fragor) per.set(q.underlag, [...(per.get(q.underlag) ?? []), q])
  return underlag.map((u) => tillPassage(u, per.get(u.id) ?? [], svarighet))
}

export const GRUND6 = lasBank6(grund, 1)
export const AVANCERAD6 = lasBank6(avancerad, 2)
export const EXPERT6 = lasBank6(expert, 3)
/** Artiklarnas egna exempel. Står aldrig i testen, så facit får visas. */
export const DEMO6 = lasBank6(demo, 1)

export const POOL6: Record<Niva6, Passage6[]> = { grund: GRUND6, avancerad: AVANCERAD6, expert: EXPERT6 }
export const ALLA6: Passage6[] = [...GRUND6, ...AVANCERAD6, ...EXPERT6]
const PER_ID = new Map(ALLA6.map((p) => [p.id, p]))
const FRAGA = new Map(ALLA6.flatMap((p) => p.questions.map((q) => [q.id, q] as const)))

export const UNDERLAG_PER_TEST6 = 4
export const FRAGOR_PER_UNDERLAG6 = 5
export const FRAGOR_PER_TEST6 = UNDERLAG_PER_TEST6 * FRAGOR_PER_UNDERLAG6

export const underlag6 = (id: string): Passage6 | null => PER_ID.get(id) ?? null
export const hittaFraga6 = (id: string): Question6 | null => FRAGA.get(id) ?? null

type MedFraga6 = { options: readonly { id: string }[]; fraga6?: Fraga6 }

/** Är svaret giltigt? Fria svarssätt tar en kod, de andra ett av alternativen. */
export function giltigt6(q: MedFraga6, svar: unknown): svar is string {
  const f = q.fraga6
  if (!f || f.form === 'v' || f.form === 'w') return typeof svar === 'string' && q.options.some((o) => o.id === svar)
  if (!arKod(svar)) return false
  if (f.form !== 'r') return true
  const n = f.namn?.length ?? 0
  return svar[0] === '1' && svar.length === n + 1 && new Set(svar.slice(1)).size === n && [...svar.slice(1)].every((x) => Number(x) < n)
}

/** Svarets plats i frågestatistiken: alternativet, annars 0 för rätt, 1 och uppåt för kända fel och 9 för övriga. */
export function plats6(q: Question6, svar: string): number {
  const i = q.options.findIndex((o) => o.id === svar)
  if (i >= 0) return i
  if (svar === q.correctAnswerId) return 0
  const k = q.facit6.form === 'r' ? -1 : q.facit6.fel.findIndex((x) => x?.v !== undefined && String(kodTal(x.v)) === svar)
  return k >= 0 && k < 8 ? k + 1 : 9
}

/** Misstagstypen bakom ett felaktigt svar, null när den inte hör till en familj. */
export function familj6(q: Question6, svar: string): Familj6 | null {
  const i = q.options.findIndex((o) => o.id === svar)
  return FAMILJ[fel6(q.facit6, i >= 0 ? i : arKod(svar) ? Number(svar) : null)?.typ ?? ''] ?? null
}

/** Familjerna som frågans kända fel hör till. */
export function familjer6(q: Question6): Familj6[] {
  return [...new Set(q.facit6.fel.map((x) => FAMILJ[x?.typ ?? '']).filter(Boolean))]
}
