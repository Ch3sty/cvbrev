/**
 * Numeriskt, underlagsversion 6 (2026-12-30): 60 underlag per nivå med fem
 * frågor var. Bankerna byggs av scripts/numerisk5 ur kalla/*.txt.
 *
 * Svarssätten: v välj ett av fem, w peka ut en rad, s skriv talet, f fyll i
 * den dolda rutan, t ställ in stapeln eller delen, r rangordna.
 *
 * Svaret är ett heltal i ramen och en sträng i databasen:
 *   v och w   alternativets plats (a, b, c ... som id)
 *   s, f, t   talet gånger 100
 *   r         1 följt av radernas platser i den valda ordningen
 */
export type Form6 = 'v' | 'w' | 's' | 'f' | 't' | 'r'
export type Slag6 = 'tabell' | 'prislista' | 'schema' | 'stapel' | 'grupp' | 'linje' | 'cirkel'

export interface Cell6 {
  v: number | string | null
  t: string
}
export interface Rad6 {
  namn: string
  summa?: boolean
  v: Cell6[]
}
/** Underlaget som klienten ser. Den dolda rutans värde är borttaget. */
export interface Underlag6 {
  id: string
  slag: Slag6
  titel: string
  intro: string
  fakta: { t: string }[]
  meningar: string[]
  kol: { namn: string; enhet: string }[]
  rader: Rad6[]
  /** Rutan som en av frågorna ber om (a1 till e9 eller aT). Visas som ? i alla frågor. */
  dolj?: string
  /** Skalans högsta värde när den dolda stapeln ska ställas in. */
  max?: number
}
/** Frågan som klienten ser, utan facit. Texten och alternativen står i uppgiften. */
export interface Fraga6 {
  form: Form6
  under: string
  enhet: string
  dec: number
  /** Raderna att ordna, i underlagets ordning. */
  namn?: string[]
  /** Ställ in: högsta värdet och hur mycket ett tryck ändrar. */
  stall?: { max: number; hopp: number }
}
export interface Tok6 {
  t: string
  ref?: string
  steg?: number
  o?: number
}
export interface Steg6 {
  titel: string
  lis?: { ref: string; namn: string; v: string }[]
  fakta?: string[]
  tok?: Tok6[]
  res?: string
  ung?: boolean
}
export interface Rang6 {
  rad: number
  namn: string
  lit: string
  v: number
  vt: string
  ung: boolean
  tok: Tok6[] | null
  refs: string[]
}
export interface Fel6 {
  v?: number
  typ: string
  text: string
}
/** Facit: lämnar servern först efter svaret. */
export interface Facit6 {
  form: Form6
  facit: number
  facittext: string
  enhet: string
  dec: number
  steg?: Steg6[]
  lista?: Rang6[]
  ordning?: number[]
  rikt?: 'min' | 'max'
  enk?: boolean
  pc?: boolean
  genvag: string | null
  /** v och w: en per alternativ, null för det rätta. s, f och t: kända felsvar med talet i v. */
  fel: (Fel6 | null)[]
  dolj?: string
  /** Den dolda rutans text i underlaget. */
  cell?: string
}
