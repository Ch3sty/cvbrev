// src/lib/logicTestV7/m8/bank.server.ts
// =============================================================================
// Bankversion 8 (docs/design/testtyper-lyft-2026-12-30/matriser): 840 nya
// matriser, 280 per nivå. Filerna har sorten, rutorna, svaren och reglerna;
// här blir de LayeredQuestion, så att urval, rättning, pass, admin och mejl
// läser dem som alla andra. Bara server: filerna har facit.
// =============================================================================

import type { LayeredQuestion } from '../layered.v7';
import type { MatrisFamilj } from '../familjer';
import type { M8Cell } from '../types.v7';
import grund from './bank-grund.json';
import avancerad from './bank-avancerad.json';
import expert from './bank-expert.json';
import pensionerade from './pensionerade.json';
import type { M8Varden } from './ritare';
import { art, steg8, varldNamn, type M8Rad } from './regler.server';

export const M8_VERSION = 8;

/** De 439 äldre frågorna som tas ur bruk från version 8. Resten av de gamla (60) är kvar som jämförelse. */
export const PENSIONERADE_8: ReadonlySet<string> = new Set(pensionerade as string[]);

/**
 * Mönsterfamiljen, till "Var du tappar" och riktad träning: den regel som
 * kännetecknar uppgiften. Rörelser går före jämförelser, jämförelser före
 * antal, och det som bara är lika i raden bestämmer aldrig familjen.
 */
export function familj8(q: Pick<M8Rad, 'v' | 'r'>): MatrisFamilj | undefined {
  const r = q.r.map((x) => ({ ...x, art: art(q.v, x.a) }));
  if (r.some((x) => ['alla', 'skiljer', 'gemensam', 'bort'].includes(x.t))) return 'overlagring';
  const ror = r.find((x) => x.t === 'ror');
  if (ror) return `${ror.m}${ror.m2 ?? ''}`.includes('spegel') ? 'spegling' : ror.m!.startsWith('vrid') ? 'monsterrotation' : 'vandring';
  const rorelser = r.filter((x) => (x.t === 'steg' || x.t === 'vand') && (x.art === 'grad' || x.art === 'flytt'));
  if (rorelser.length > 1) return 'tva-rorelser';
  if (rorelser.length === 1) {
    if (rorelser[0].art === 'flytt') return 'vandring';
    return r.some((x) => x !== rorelser[0] && x.t !== 'lika') ? 'rotation-med-byte' : 'vridning';
  }
  if (r.some((x) => ['plus', 'minus', 'steg', 'vand'].includes(x.t))) return 'antal-andras';
  const tre = r.filter((x) => x.t === 'tre');
  if (tre.length > 1) return 'latin-flera';
  if (r.some((x) => x.t === 'vaxel')) return 'vaxling';
  if (tre.length === 1) return tre[0].art === 'tal' ? 'latin-antal' : 'latin-form';
  return undefined;
}

const SVARIGHET = { grund: 1, avancerad: 2, expert: 3 } as const;

export type M8Fraga = LayeredQuestion & { fran_version: 8; recept: string; m8: M8Rad };

function fran(q: M8Rad): M8Fraga {
  const cell = (c: M8Varden): M8Cell => ({ kind: 'm8', v: q.v, c });
  const c = q.c.map(cell);
  return {
    id: q.id,
    title: varldNamn(q.v),
    rule: steg8(q).map((s) => `${s.rubrik}.`).join(' '),
    difficulty: SVARIGHET[q.niva],
    family: familj8(q),
    recept: `${q.v}:${q.r.map((x) => x.t).sort().join('+')}`,
    p_prior: q.p,
    fran_version: 8,
    grid: [c.slice(0, 3), c.slice(3, 6), [...c.slice(6, 8), null]],
    options: q.alt.map(cell),
    correctAnswer: q.svar,
    misstag: q.fel,
    m8: q,
  };
}

export const GRUND_V8: M8Fraga[] = (grund as unknown as M8Rad[]).map(fran);
export const AVANCERAD_V8: M8Fraga[] = (avancerad as unknown as M8Rad[]).map(fran);
export const EXPERT_V8: M8Fraga[] = (expert as unknown as M8Rad[]).map(fran);
