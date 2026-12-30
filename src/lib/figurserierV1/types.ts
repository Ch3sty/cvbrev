// src/lib/figurserierV1/types.ts
// =============================================================================
// Figurseriernas frågor (beställningen omgång 2, A2). En fråga är fem
// figurer i rad och sex alternativ; luckan är alltid sist. Figurerna är
// V7-celler (renderers.v7.tsx), duo inräknad.
// =============================================================================

import type { V7Cell } from '@/lib/logicTestV7/types.v7';
import type { SerieFamilj } from './familjer';
import type { Fraga6 } from './f6/genomgang';
import type { Facit6, Visad6 } from './f6/rita';

export type SerieNiva = 'grund' | 'avancerad' | 'expert';

/**
 * Frågans form (beställning omgång 3, A1): härnäst (fem figurer, luckan sist,
 * sex alternativ) eller bryter mönstret (sex figurer som är alternativen,
 * `options` tom, `correctAnswer` pekar i `rad`). Saknas fältet: härnäst.
 * Bankversion 6: härnäst kan ha luckan var som helst (visad6.lucka) och sex
 * till åtta figurer, bryter har nio figurer i fast ordning, och bygg har inga
 * alternativ (svaret är delarnas värden som ett tal, f6/rita.ts kodaBygg).
 */
export type SerieForm = 'harnast' | 'bryter' | 'bygg';

export interface SerieFraga {
  /** fs-<g|a|e>-<familj>-<nn>, bryter mönstret fsb-<g|a>-<familj>-<nn> */
  id: string;
  form?: SerieForm;
  niva: SerieNiva;
  family: SerieFamilj;
  /** Mallen F1 till F7, bryter mönstret B1 till B4. */
  recept: string;
  variant?: string;
  difficulty: 1 | 2 | 3 | 4;
  /** Andel rätt innan frågan har svar, per mall. */
  p_prior: number;
  title: string;
  /** Regeln, ordagrant i genomgången. */
  rule: string;
  /** Fem figurer; luckan (den sjätte) ritas av vyn. Bryter mönstret: sex. */
  rad: V7Cell[];
  options: V7Cell[];
  correctAnswer: number;
  /** Ett per alternativ på originalindex, tomt för facit. */
  misstag: string[];
  /** 1: de klassiska nivåtestens bank. 2: omgång 3 (parti 2 och bryter mönstret), bara i pass och övningsprov. 3: parti 3 (2026-11-19), i nivåtesten från serie_version 3 och i pass och prov. 4: parti 4 (2026-11-19, omgång 2), från serie_version 4. */
  fran_version: 1 | 2 | 3 | 4 | 5 | 6;
  /** Pensionerad från den här serie_version (väljs aldrig till nya sessioner, står kvar för gamla). */
  pensionerad_fran?: number;
  /** Generatorns regler per egenskap (för kontrollerna, visas aldrig). */
  regler?: unknown;
  /** Bankversion 6: frågan som klienten ser den. */
  visad6?: Visad6;
  /** Bankversion 6: frågan med regler och facit. Skickas aldrig till klienten. */
  fraga6?: Fraga6;
}

/** Frågan under testet: alternativen i visad ordning, utan facit, regel och misstag. */
export interface VisadSerie {
  id: string;
  form?: SerieForm;
  difficulty: number;
  rad: V7Cell[];
  options: V7Cell[];
  /** Bankversion 6: frågan i ord, luckans plats och reglagen. */
  v6?: Visad6;
}

/** Frågan i genomgången: visad ordning, var rätt svar stod, regeln och misstagen i visad ordning. */
export interface GenomgangSerie extends VisadSerie {
  title: string;
  rule: string;
  family: SerieFamilj;
  /** Härnäst: index bland alternativen. Bryter mönstret: index i raden. */
  rattVisat: number;
  /** Misstaget per visat index, tomt för facit. */
  misstag: string[];
  /** Bankversion 6: lösningen steg för steg. Regeln står då i den, inte i rule. */
  data?: Facit6 | null;
  /** Bankversion 6: varför just hennes svar blev fel. */
  valtMisstag?: string | null;
}
