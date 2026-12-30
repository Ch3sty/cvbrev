// src/lib/deduktivV1/d6/typer.ts
// =============================================================================
// Bankversion 6 av deduktiv slutledning. Nio sorter, plus de behållna frågorna
// ur tidigare versioner.
//
//   På brädet     ordna, schema, placera, para, sortera, tid: svaret läggs ut
//                 och blir ett enda tal (svar.ts), så att alla lägen sparar
//                 det som ett vanligt svar
//   Välj svar     slutsats, villkor, mojligt, behallen
//
// Ren typfil, får importeras från klienten.
// =============================================================================

export const BRADSORTER = ['ordna', 'schema', 'placera', 'para', 'sortera', 'tid'] as const;
export type BradSort = (typeof BRADSORTER)[number];
export type Sort6 = BradSort | 'slutsats' | 'villkor' | 'mojligt' | 'behallen';

export interface Bokat {
  namn: string;
  fran: number;
  langd: number;
}

/** Brädet. Halvtimmar räknas från 8.00. */
export type Data6 =
  | { form: 'rad' | 'lod'; saker: string[]; andar: [string, string]; kl?: 'tid' | 'rank' | 'rad' | 'hojd'; ob?: string }
  | { form: 'plan'; kol: number; saker: string[]; sida: [string, string]; ande: [string, string]; over: string; fasta: number[] }
  | { form: 'dag'; saker: string[]; langd: number[]; bokat: Bokat[] }
  | { form: 'para'; personer: string[]; A: { namn: string; k: string[] }; B: { namn: string; k: string[] } }
  | { form: 'fack'; sak: string; kol: string[]; fall: string[][]; fack: string[] }
  | { form: 'kal'; personer: string[]; kal: string[]; langd: number; valfria: number[] }
  | { form: 'tabell'; kol: string[] }
  | { form: 'fakta'; kol: string[] }
  | { form: 'text' };

/** Ett steg i lösningen: villkoren det bygger på, texten och hur brädet ser ut efteråt. */
export interface Steg6 {
  nr: number[];
  text: string;
  /** Platserna som är kvar för varje sak. */
  dom?: number[][];
  celler?: (0 | 1 | null)[];
  rader?: { namn: string; c: (0 | 1 | null)[] }[];
  starter?: number[];
  fall?: number;
  /** Saken som prövas på en plats. */
  prov?: number;
}

/** Varför ett svar är fel. `varld`: en ordning som följer villkoren men inte svaret. */
export interface Fel6 {
  rubrik: string;
  text: string;
  varld?: number[];
}

/** Villkoret i den form rättningen räknar med. */
export interface Villkor6 {
  typ: string;
  x?: number[];
  k?: number;
  p?: number[];
  m?: number;
  d?: number | number[];
}

/** En fråga i bank6.json. */
export interface Fraga6 {
  id: string;
  niva: 'grund' | 'avancerad' | 'expert';
  sort: Sort6;
  /** Scenen (ordna, schema …). Samma scen kommer aldrig två gånger i ett test. */
  scen?: string;
  /** De behållna: familjen och frågan de ersätter. */
  familj?: string;
  ersatter?: string;
  p: number;
  intro: string;
  villkor: string[];
  fraga: string;
  hjalp: string;
  tydning?: string;
  slutsats?: string;
  data: Data6;
  /** Kortens ordning i lådan. */
  bricka?: number[];
  alternativ?: string[];
  fel?: (Fel6 | null)[];
  ratt: number | number[];
  formell?: Villkor6[];
  steg: Steg6[];
}

/** Det klienten får före svaret, utöver villkoren, frågan och alternativen. */
export interface Visad6 {
  sort: Sort6;
  hjalp: string;
  tydning?: string;
  /** Slutsatsen som ska prövas. Säger inget om facit. */
  pastaende?: string;
  data: Data6;
  bricka?: number[];
  /** Platsen för det som ligger fast från början, annars null. Bara placera. */
  fast?: (number | null)[];
}

/** Det klienten får efter svaret. */
export interface Facit6 {
  v: 6;
  ratt: number | number[];
  steg: Steg6[];
  formell?: Villkor6[];
  /** Felen i den ordning svaren visades. */
  fel?: (Fel6 | null)[];
}

export const arBrade = (sort: Sort6): sort is BradSort => (BRADSORTER as readonly string[]).includes(sort);
