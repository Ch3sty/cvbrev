// src/lib/tester/steg2/motor.server.ts
// =============================================================================
// Testplanens steg 2: en gemensam väg från motorerna (src/lib/talserierV1,
// src/lib/spatialV1 och, när den finns, ordförrådet) till rutterna och
// vyerna. Motorerna äger bankerna, urvalet, rättningen och statistiken;
// den här filen ger dem samma form, så att nivåtestets rutter
// (/api/steg2/[kind]), passet och I-prov-provet inte behöver en gren per typ.
//
// Talserierna blandar aldrig alternativen (sorterade som en tallinje), så
// visat svar är originalets svar. Två tal kodas som ett (m6/rita.ts, kodaSvar). Spatial förmåga blandar per session.
// Bara serverkod: bankerna har facit.
// =============================================================================

import 'server-only';
import { arBlandad } from '@/lib/logicTestV7/blanda';
import type { Steg2Kind } from '@/app/dashboard/tester/testConfig';
import * as T from '@/lib/talserierV1/fragor.server';
import { poolFor as talPool, valjTal6, FRAGOR_PER_SESSION as TAL_ANTAL, TALSERIE_VERSION, SEKUNDER_PER_UPPGIFT as TAL_S, type AllaTalserier } from '@/lib/talserierV1/select';
import * as S from '@/lib/spatialV1/fragor.server';
import { poolFor as spatialPool, SPATIAL_VERSION, SEKUNDER_PER_UPPGIFT as SPATIAL_S } from '@/lib/spatialV1/select';
import type { SpatialFraga } from '@/lib/spatialV1/types';
import * as O from '@/lib/ordforradV1/fragor.server';
import { poolFor as ordPool, ORD_VERSION, SEKUNDER_PER_UPPGIFT as ORD_S } from '@/lib/ordforradV1/select';
import type { OrdFraga } from '@/lib/ordforradV1/types';
import { ordforradRedo } from '@/lib/ordforradV1/status';
import { cDel, type CDel } from '@/lib/spatialV1/select';
import { tarningFel } from '@/lib/spatialV1/bankTarning';
import type { Sedda } from '../pass-urval';
import type { Dag } from '@/lib/traning/datum';
import { valj8 } from '@/lib/spatialV1/kropp8/valj';
import { valjOrd5 } from '@/lib/ordforradV1/v5/valj';
import { FORM_NAMN, ORD_TYP_NAMN } from './namn';

export type Niva = 'grund' | 'avancerad' | 'expert';

export interface Bedomt {
  selected: number;
  visat: number;
  correct: boolean;
}

export interface Svar {
  q_id: string;
  selected: number;
  correct: boolean;
  time_spent?: number;
}

export interface Steg2Motor {
  kind: Steg2Kind;
  arTestTyp(t: unknown): boolean;
  nivaFor(testType: string): Niva;
  meta(testType: string): Record<string, unknown>;
  innehall(session: { id: string; test_type?: string | null; meta?: unknown; completed_at?: string | null }): {
    fragor: unknown[];
    genomgang: unknown[] | null;
  };
  /** Uppgiften som klienten ser i ett pass eller prov, seedad på passets id. */
  visa(id: string, seed: string): unknown | null;
  /** Genomgången av en uppgift, seedad på samma id. */
  genomga(id: string, seed: string): { rattVisat: number; misstag: string[] } & Record<string, unknown>;
  /** `skrivet`: tal skrivna med egna siffror godtas (talserier i träningen). */
  bedom(id: string, seed: string, meta: unknown, visat: unknown, skrivet?: boolean): Bedomt | null;
  ratta(answers: readonly unknown[]): number;
  statistik(answers: readonly { q_id: string; correct: boolean; time_spent?: number; selected: number }[]): unknown[];
  /** Gruppen uppgiften räknas i för "Var du tappar" (regelfamilj eller uppgiftsform), i klartext. */
  grupp(id: string): string | null;
  /** Gruppens nyckel (familj eller form), för riktade pass. */
  gruppNyckel(id: string): string | null;
  /** Spatial, form C: tärning med svar i ord eller bild, eller kropp. Null för allt annat. */
  cDel?(id: string): CDel | null;
  /**
   * Typens eget urval (talserier, version 6): osedda först, fast blandning av
   * former och sorter. Utelämnad: anroparens generella urval ur poolen.
   */
  valj?(args: { niva: Niva; antal?: number; grupp?: string | null; sedda: Sedda; idag: Dag; seed: string }): { ids: string[]; upprepad: boolean };
  /** Ledtråden i träningen: var man börjar, aldrig svaret. */
  ledtrad?(id: string): string | null;
  /** Nivåns pool för passet. */
  pool(niva: Niva): { id: string }[];
  /** Provets tid per uppgift i sekunder. */
  budget(id: string): number;
  version: number;
}

const talserie: Steg2Motor = {
  kind: 'talserie',
  arTestTyp: T.arTalserieTestTyp,
  nivaFor: (t) => t.replace(/^talserier-/, '') as Niva,
  meta: (t) => T.talserieMeta(t.replace(/^talserier-/, '') as Niva),
  innehall: T.talserieInnehall,
  visa: (id) => {
    const q = T.hittaTalserie(id);
    return q ? T.visaTalserie(q) : null;
  },
  genomga: (id) => T.genomgaTalserie(T.hittaTalserie(id) as AllaTalserier) as never,
  bedom: (id, _seed, _meta, visat, skrivet) => {
    const q = T.hittaTalserie(id);
    return q ? T.bedomTalserieSvar(q, visat, skrivet) : null;
  },
  ratta: T.rattaTalserieSvar,
  statistik: T.talserieStatistik,
  grupp: (id) => {
    const q = T.hittaTalserie(id);
    return q ? T.talserieSortNamn(q) : null;
  },
  gruppNyckel: (id) => {
    const q = T.hittaTalserie(id);
    return q ? T.talserieSort(q) : null;
  },
  valj: ({ niva, antal = TAL_ANTAL, grupp, sedda, idag, seed }) => valjTal6({ niva, antal, seed, sort: grupp, sedda, idag }),
  ledtrad: (id) => {
    const q = T.hittaTalserie(id);
    return q ? T.talserieLedtrad(q) : null;
  },
  pool: (n) => talPool(n),
  budget: () => TAL_S,
  version: TALSERIE_VERSION,
};

const spatial: Steg2Motor = {
  kind: 'spatial',
  arTestTyp: S.arSpatialTestTyp,
  nivaFor: (t) => t.replace(/^spatial-/, '') as Niva,
  meta: (t) => S.spatialMeta(t.replace(/^spatial-/, '') as Niva),
  innehall: S.spatialInnehall,
  visa: (id, seed) => {
    const q = S.hittaSpatial(id);
    return q ? S.visaSpatial(q, seed, true) : null;
  },
  genomga: (id, seed) => S.genomgaSpatial(S.hittaSpatial(id) as SpatialFraga, seed, true) as never,
  bedom: (id, seed, meta, visat) => {
    const q = S.hittaSpatial(id);
    return q ? S.bedomSpatialSvar(q, seed, meta === true ? true : arBlandad(meta), visat) : null;
  },
  ratta: S.rattaSpatialSvar,
  statistik: S.spatialStatistik,
  grupp: (id) => {
    const q = S.hittaSpatial(id);
    if (!q) return null;
    const fel = q.tarning ? tarningFel(q) : null;
    if (fel) return FORM_NAMN[`C${fel}`];
    if (q.kropp8) return FORM_NAMN[q.form === 'A' ? 'A' : 'Ckropp'];
    return q.form === 'B' && q.klipp ? FORM_NAMN.Bklipp : FORM_NAMN[q.form];
  },
  cDel: (id) => {
    const q = S.hittaSpatial(id);
    return q?.form === 'C' ? cDel(q) : null;
  },
  gruppNyckel: (id) => S.hittaSpatial(id)?.form ?? null,
  pool: (n) => spatialPool(n),
  valj: ({ niva, antal, grupp, sedda, idag, seed }) => valj8(spatialPool(niva), { antal, grupp, sedda, idag, seed }),
  budget: (id) => SPATIAL_S[S.hittaSpatial(id)?.form ?? 'A'],
  version: SPATIAL_VERSION,
};


const ordforrad: Steg2Motor = {
  kind: 'ordforrad',
  arTestTyp: O.arOrdTestTyp,
  nivaFor: (t) => t.replace(/^ordforrad-/, '') as Niva,
  meta: (t) => O.ordMeta(t.replace(/^ordforrad-/, '') as Niva),
  innehall: O.ordInnehall,
  visa: (id, seed) => {
    const q = O.hittaOrd(id);
    return q ? O.visaOrd(q, seed, true) : null;
  },
  genomga: (id, seed) => O.genomgaOrd(O.hittaOrd(id) as OrdFraga, seed, true) as never,
  bedom: (id, seed, meta, visat) => {
    const q = O.hittaOrd(id);
    return q ? O.bedomOrdSvar(q, seed, meta === true ? true : arBlandad(meta), visat) : null;
  },
  ratta: O.rattaOrdSvar,
  statistik: O.ordStatistik,
  grupp: (id) => {
    const q = O.hittaOrd(id);
    return q ? ORD_TYP_NAMN[q.typ] : null;
  },
  gruppNyckel: (id) => O.hittaOrd(id)?.typ ?? null,
  valj: ({ niva, antal, grupp, sedda, idag, seed }) => valjOrd5({ niva, antal, grupp, sedda, idag, seed }),
  pool: (n) => ordPool(n),
  // En mening eller två ordpar tar längre tid att läsa än ett ord.
  budget: (id) => (['ordmening', 'ordpar'].includes(O.hittaOrd(id)?.typ ?? '') ? 30 : ORD_S),
  version: ORD_VERSION,
};

const MOTORER: Partial<Record<Steg2Kind, Steg2Motor>> = { talserie, spatial, ordforrad };

export function steg2Motor(kind: unknown): Steg2Motor | null {
  // Ordförrådet körs först när banken når briefens krav (motoragentens ordforradRedo).
  if (kind === 'ordforrad' && !ordforradRedo()) return null;
  return typeof kind === 'string' ? MOTORER[kind as Steg2Kind] ?? null : null;
}

/** Motorn för en test_type (nivåtestets slug), eller null. */
export function steg2MotorForTestTyp(testType: unknown): Steg2Motor | null {
  return Object.values(MOTORER).find((m) => m!.arTestTyp(testType)) ?? null;
}
