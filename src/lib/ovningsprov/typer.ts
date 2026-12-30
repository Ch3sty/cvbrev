// src/lib/ovningsprov/typer.ts
// =============================================================================
// Övningsprovets klientform för verbalt och numeriskt (riktlinjer-tester-v2
// 1.9). Inget facit lämnar servern förrän provet är avslutat: under provet
// får klienten texterna och underlagen, påståendena och frågorna med
// alternativ, och de egna svaren. Genomgången och resultatet kommer först
// efter avslutet.
// =============================================================================

import type { Ovningsformat } from './format';

export type OvningsTyp = 'verbal' | 'numerisk' | 'figurer' | 'deduktiv';

/** test_type i logic_test_v4_sessions. Logikens övningsprov är matrislogik-general. */
export const OVNINGSPROV_TEST_TYPE: Readonly<Record<OvningsTyp, string>> = {
  verbal: 'verbal-general',
  numerisk: 'numerisk-general',
  /** Figurseriernas övningsprov (beställning omgång 3, A4). */
  figurer: 'figurserie-prov',
  /** Deduktivens övningsprov (testplanen steg 1). */
  deduktiv: 'deduktiv-prov',
};

export const OVNINGSPROV_TEST_TYPER = ['verbal-general', 'numerisk-general', 'figurserie-prov', 'deduktiv-prov'] as const;

export function arOvningsprovTestTyp(t: unknown): boolean {
  return typeof t === 'string' && (OVNINGSPROV_TEST_TYPER as readonly string[]).includes(t);
}

/** Svarsvärdena i verbalt, samma som bankens correctAnswer. */
export type VerbaltSvar = 'true' | 'false' | 'cannot_say';

export interface VerbalDel {
  id: string;
  titel: string;
  text: string;
  /** Påståendena i ordning, utan facit. */
  pastaenden: string[];
}

export interface NumeriskFraga {
  id: string;
  text: string;
  /** Alternativen i sessionens blandade ordning, utan facit. */
  alternativ: { id: string; text: string }[];
  fraga6?: import('@/lib/numeriskV6/typer').Fraga6;
}

export interface NumeriskDel {
  id: string;
  titel: string;
  kontext: string;
  tabell: { headers: string[]; rows: (string | number)[][]; caption?: string; highlightLastRow?: boolean } | null;
  diagram: unknown | null;
  num6?: import('@/lib/numeriskV6/typer').Underlag6;
  fragor: NumeriskFraga[];
}

/**
 * En figurserie i provet (omgång 3, A4): härnäst med raden och sex alternativ
 * i sessionens blandade ordning, eller bryter mönstret med de sex figurerna
 * blandade. Utan facit, regel och misstag.
 */
export interface FigurDel {
  id: string;
  form: import('@/lib/figurserierV1/types').SerieForm;
  rad: import('@/lib/logicTestV7/types.v7').V7Cell[];
  options: import('@/lib/logicTestV7/types.v7').V7Cell[];
  v6?: import('@/lib/figurserierV1/f6/rita').Visad6;
}

/**
 * En deduktiv uppgift i provet (testplanen steg 1): villkoren, frågan och
 * alternativen i sessionens blandade ordning. Utan facit och lösning.
 */
export interface DeduktivDel {
  id: string;
  intro: string | null;
  villkor: string[];
  fraga: string;
  options: string[];
  /** D1 har premisser, D2 och D3 villkor. */
  premisser: boolean;
  /** Antal platser när uppgiften har en remsa, annars null (omgång 2, B1). */
  platser?: number | null;
  /** Villkorens form för bilderna och kladdytorna (omgång 3, steg 2b), utan facit. */
  struktur?: import('@/lib/deduktivV1/struktur').DeduktivStruktur | null;
  dv6?: import('@/lib/deduktivV1/d6/typer').Visad6;
}

/** En uppgift i provet, i ordning: del (text eller underlag) och punkt i delen. */
export interface Punkt {
  /** "delId:index" (verbalt) eller "delId:frågeId" (numeriskt). */
  nyckel: string;
  del: string;
  /** Verbalt: påståendets index. Numeriskt: frågans id. */
  punkt: string;
  /** Delens nummer, ettbaserat. */
  delNr: number;
  /** Punktens nummer i delen, ettbaserat. */
  iDel: number;
}

export interface Genomgangspunkt {
  nyckel: string;
  /** Hennes svar, null när obesvarad. Verbalt: true/false/cannot_say, numeriskt alternativets id. */
  svar: string | null;
  ratt: string;
  korrekt: boolean;
  forklaring: string | null;
  tid_s: number;
  /** Figurserier och deduktivt: misstaget för hennes val, null när rätt eller obesvarad. */
  misstag?: string | null;
  /** Figurserier i bankversion 6: lösningen steg för steg. */
  figurFacit?: import('@/lib/figurserierV1/f6/rita').Facit6 | null;
  /** Deduktivt: lösningsgången och remsan efter avslutet. */
  losning?: import('@/lib/deduktivV1/types').DeduktivLosning | null;
  /** Deduktivt: kedjans namn på leden (omgång 3, steg 2b). */
  ledNamn?: import('@/lib/deduktivV1/types').DeduktivLedNamn | null;
  /** Ord och text, siffror och tabeller: räknevägen och stödmeningarna efter avslutet (omgång 3, steg 2b). */
  vnFacit?: import('@/lib/tester/pass-typer').VnFacitData | null;
  /** Figurserier och deduktivt: mönstrets namn (familjen i klartext), taggen i genomgången (omgång 3, steg 4). */
  monster?: string | null;
}

export interface Ovningsresultat {
  ratt: number;
  antal: number;
  obesvarade: number;
  /** Väggklocka från start till inlämning, högst provets tid. */
  tid_s: number;
  /** Lämnades provet in av klockan? */
  avTiden: boolean;
  /** Per text eller underlag: rätt, antal, tid mot delens budget. */
  delar: { id: string; titel: string; ratt: number; antal: number; obesvarade: number; tid_s: number; budget_s: number }[];
  /** Var hon tappade: verbalt per svarstyp, numeriskt per underlagets typ. Bara grupper med missar, svagast först. */
  tappade: { namn: string; ratt: number; antal: number }[];
}

export interface Ovningsvy {
  id: string;
  typ: OvningsTyp;
  format: Ovningsformat;
  /** Sessionens start (started_at), klockan räknas härifrån. */
  startad: string;
  tidsgrans_s: number;
  avslutad: boolean;
  delar: VerbalDel[] | NumeriskDel[] | FigurDel[] | DeduktivDel[];
  punkter: Punkt[];
  /** Hennes svar per punktnyckel. */
  svar: Record<string, string>;
  /** Tid per punkt i sekunder, som klienten skickat (summerad över besöken). */
  tider: Record<string, number>;
  /** Efter avslutet. */
  genomgang: Genomgangspunkt[] | null;
  resultat: Ovningsresultat | null;
}
