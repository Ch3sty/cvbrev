// Urvalet i spatial förmåga från version 8: osedda uppgifter först och en fast
// blandning, aldrig samma slag två gånger i följd. Används av nivåtestet, Träna
// och de riktade passen. Bara serverkod.
import { blandaSeedat, valjFigurer } from '@/lib/tester/pass-figur';
import type { Sedda } from '@/lib/tester/pass-urval';
import type { Dag } from '@/lib/traning/datum';
import type { SpatialFraga } from '../types';
import type { Sort8 } from './typer';

/** K kropp, P platt figur, T tärning, B uppvikning, D pappersvikning. */
type Slag = 'K' | 'P' | 'T' | 'B' | 'D';
/** Nivåtestet: fem kroppar, två platta figurer, två tärningar och sex pappersvikningar. */
export const TEST8 = [...'KDPKBTKDBKPTDKB'] as Slag[];
/** Träna: sex uppgifter. */
export const PASS8 = [...'KDTPBK'] as Slag[];

const KROPPAR: readonly Sort8[] = ['vrid', 'udda', 'vy', 'vyer', 'antal', 'snitt', 'fattas'];

function slagFor(grupp: string | null | undefined, antal: number): Slag[] {
  if (grupp === 'C') return Array.from({ length: antal }, (_, i) => (i % 2 ? 'T' : 'K'));
  if (grupp) return Array.from({ length: antal }, () => (grupp === 'A' ? 'P' : grupp) as Slag);
  return antal <= PASS8.length ? PASS8.slice(0, antal) : TEST8.slice(0, antal);
}

export function valj8(pool: readonly SpatialFraga[], a: { antal?: number; grupp?: string | null; sedda?: Sedda; idag?: Dag; seed: string }): { ids: string[]; upprepad: boolean } {
  const kroppar = blandaSeedat([...KROPPAR], `${a.seed}:kroppar`);
  const platta = blandaSeedat(['platt', 'ihop'] as Sort8[], `${a.seed}:platta`);
  const tarningar = blandaSeedat(['ord', 'bild'], `${a.seed}:tarningar`);
  const n: Record<Slag, number> = { K: 0, P: 0, T: 0, B: 0, D: 0 };
  const ids: string[] = [];
  let upprepad = false;
  slagFor(a.grupp, a.antal ?? TEST8.length).forEach((s, i) => {
    const nr = n[s]++;
    const passar = (q: SpatialFraga): boolean => {
      if (s === 'K') return q.kropp8?.sort === kroppar[nr % kroppar.length];
      if (s === 'P') return q.kropp8?.sort === platta[nr % 2];
      if (s === 'T') return !!q.tarning && (q.tarning === 'par' || q.tarning === 'tre') === (tarningar[nr % 2] === 'ord');
      return q.form === s;
    };
    const v = valjFigurer(pool.filter((q) => passar(q) && !ids.includes(q.id)), 1, a.sedda ?? new Map(), a.idag ?? ('1970-01-01' as Dag), `${a.seed}:${i}`);
    ids.push(...v.ids);
    upprepad = upprepad || v.upprepad;
  });
  return { ids, upprepad };
}
