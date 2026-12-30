// src/lib/spatialV1/select.ts
// =============================================================================
// Urvalet för Spatial förmåga (briefen avsnitt 2): 15 uppgifter per nivåtest,
// fördelade på formerna (perFormFor), blandade men aldrig två av samma form i följd. Seedat på
// sessionId som figurserierna, så att test- och resultatsida härleder samma
// urval. Poolen en session drar ur ändras aldrig: nya uppgifter kommer med ny
// SPATIAL_VERSION (meta.spatial_version), gamla pensioneras med
// pensionerad_fran. Bara serverkod: bankerna har facit.
//
// valjForm() är urvalet för passen och I-prov-provet (en form, till exempel
// B utan klipp eller C), med samma seedning.
// =============================================================================

import grund from './bankGrund.json';
import avancerad from './bankAvancerad.json';
import expert from './bankExpert.json';
import platta from './platta.json';
import { TARNING_BANK } from './bankTarning';
import { hashString, mulberry32 } from '@/lib/logicTestV7/blanda';
import type { SpatialForm, SpatialFraga, SpatialNiva } from './types';

export const FRAGOR_PER_SESSION = 15;
export const PER_FORM = 5;
/**
 * Version 2 (2026-11-10): form D, pappersvikning i I-provets riktning, kommer
 * in. Nivåtestet blir 4 A, 3 B, 4 C och 4 D. Sessioner med version 1 drar
 * som förut, fem av A, B och C (D har fran_version 2 och finns inte i deras pool).
 *
 * Bankversion 3 (frågebanken 2026-11-19, docs/fragebank/spatial-2026-11-19.md):
 * 99 nya uppgifter med fran_version 3 sist i bankfilerna (33 grund, 33
 * avancerad, 33 expert), aktiva sedan 2026-11-19 efter testansvarigs granskning;
 * nivåtestet har samma fördelning per form som version 2, och sessioner med
 * version 2 drar ur samma pool som förut.
 *
 * Bankversion 5 (docs/fragebank/spatial-2026-11-19-omg3.md): 90 nya uppgifter
 * med fran_version 5 i nya typer inom formerna (A spegling i två linjer, C
 * kroppar och snitt); samma fördelning per form. Aktiv sedan 2026-11-19.
 *
 * Bankversion 6 (docs/plan-tarningar-2026-12-30.md): 900 nya tärningar
 * (bankTarning.ts) ersätter de 119 gamla, som är pensionerade från version 6.
 * Nivåtestets fyra C är två tärningar och två kroppar. Backa genom att sätta
 * versionen till 5, inte genom att ta bort koden: påbörjade test behöver den.
 *
 * Bankversion 7 (2026-12-30, scripts/gen-spatial-v7.mjs): de 80 platta figurerna
 * på Avancerad och Expert har nya fel svar. I de gamla var alla tre samma
 * spegelbild, så rätt svar syntes utan att lösa. De gamla är pensionerade.
 */
export const SPATIAL_VERSION = 7;
export const FORMER: SpatialForm[] = ['A', 'B', 'C', 'D'];
/** Antal per form i nivåtestet, per version. */
export function perFormFor(version: number): Partial<Record<SpatialForm, number>> {
  return version >= 2 ? { A: 4, B: 3, C: 4, D: 4 } : { A: PER_FORM, B: PER_FORM, C: PER_FORM };
}
/** Ungefärlig tid för nivåtestet (briefen avsnitt 2). */
export const TIDSGRANS_S: Record<SpatialNiva, number> = { grund: 12 * 60, avancerad: 15 * 60, expert: 18 * 60 };
/** Tid per uppgift i provformat (briefen avsnitt 2.4), läses av passets tidsrad. */
export const SEKUNDER_PER_UPPGIFT: Record<SpatialForm, number> = { A: 30, B: 45, C: 45, D: 45 };

const PLATTA = platta as unknown as SpatialFraga[];
/** De platta figurerna från version 1 till 6 på Avancerad och Expert (inte spegling i två linjer). */
const utanGamlaPlatta = (q: SpatialFraga): SpatialFraga =>
  q.form === 'A' && q.referens?.kind === 'brick' && !q.referens.axlar ? { ...q, pensionerad_fran: 7 } : q;

const BANK: Record<SpatialNiva, SpatialFraga[]> = {
  grund: [...(grund as unknown as SpatialFraga[]), ...TARNING_BANK.grund],
  avancerad: [...(avancerad as unknown as SpatialFraga[]).map(utanGamlaPlatta), ...PLATTA.filter((q) => q.niva === 'avancerad'), ...TARNING_BANK.avancerad],
  expert: [...(expert as unknown as SpatialFraga[]).map(utanGamlaPlatta), ...PLATTA.filter((q) => q.niva === 'expert'), ...TARNING_BANK.expert],
};

export function spatialVersion(meta: unknown): number {
  const v = (meta as { spatial_version?: unknown } | null)?.spatial_version;
  return typeof v === 'number' ? v : SPATIAL_VERSION;
}

export function poolFor(niva: SpatialNiva, version: number = SPATIAL_VERSION): SpatialFraga[] {
  return BANK[niva].filter((q) => q.fran_version <= version && (!q.pensionerad_fran || q.pensionerad_fran > version));
}

export function allaSpatial(): SpatialFraga[] {
  return (['grund', 'avancerad', 'expert'] as const).flatMap((n) => BANK[n]);
}

function blanda<T>(a: T[], rng: () => number): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

/** Form C från version 6: tärning med svar i ord, tärning med svar i bild, eller kropp. */
export type CDel = 'ord' | 'bild' | 'kropp';
export function cDel(q: Pick<SpatialFraga, 'tarning' | 'referens'>): CDel | null {
  if (q.tarning) return q.tarning === 'par' || q.tarning === 'tre' ? 'ord' : 'bild';
  return q.referens?.kind === 'kropp' ? 'kropp' : null;
}
/** Ordningen form C tas i: varannan tärning, varannan kropp. */
export const C_ORDNING: readonly CDel[] = ['ord', 'kropp', 'bild', 'kropp'];

/** En form ur nivåns pool (pass, riktade pass, I-prov-provets deltest). `klipp` filtrerar form B. */
export function valjForm(
  niva: SpatialNiva,
  form: SpatialForm,
  seed: string,
  antal: number,
  opts: { klipp?: boolean; version?: number } = {}
): SpatialFraga[] {
  const pool = poolFor(niva, opts.version).filter((q) => q.form === form && (opts.klipp === undefined || !!q.klipp === opts.klipp));
  const ordnad = blanda(pool, mulberry32(hashString(`${seed}:${form}`)));
  if (form !== 'C' || (opts.version ?? SPATIAL_VERSION) < 6) return ordnad.slice(0, antal);
  const ut: SpatialFraga[] = [];
  const mal = Math.min(antal, ordnad.length);
  for (let i = 0; ut.length < mal; i++) {
    const j = ordnad.findIndex((q) => cDel(q) === C_ORDNING[i % C_ORDNING.length]);
    if (j >= 0) ut.push(...ordnad.splice(j, 1));
  }
  return ut;
}

/** Nivåtestet: formerna enligt versionen, aldrig två av samma form i följd. */
export function valjSpatial(niva: SpatialNiva, sessionId: string, version: number = SPATIAL_VERSION): SpatialFraga[] {
  const rng = mulberry32(hashString(sessionId));
  const antal = perFormFor(version);
  const former = FORMER.filter((f) => antal[f]);
  const perForm = new Map(former.map((f) => [f, valjForm(niva, f, sessionId, antal[f]!, { version })]));
  const ut: SpatialFraga[] = [];
  let forra: SpatialForm | null = null;
  const varv_ = Math.max(...former.map((f) => antal[f]!));
  for (let varv = 0; varv < varv_; varv++) {
    let ordning = blanda(former, rng).filter((f) => (perForm.get(f)?.length ?? 0) > varv);
    if (ordning.length > 1 && ordning[0] === forra) ordning = [...ordning.slice(1), ordning[0]];
    for (const f of ordning) {
      ut.push(perForm.get(f)![varv]);
      forra = f;
    }
  }
  return ut;
}
