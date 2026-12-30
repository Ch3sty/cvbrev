// src/lib/spatialV1/bankTarning.ts
// =============================================================================
// Bankversion 6: tärningarna (docs/plan-tarningar-2026-12-30.md). Filerna
// tarningar-<niva>.json har bara vyerna och svaret; här blir de SpatialFraga
// med frågan, svaren, feltyperna och texterna, räknade ur samma lösare som
// ritar bilden. 300 per nivå: 90 par, 90 tre, 60 fyra och 60 nat.
//
// Fortfarande form C, så statistik och riktade pass på formen fungerar som
// förut. Bara serverkod: filerna har facit.
// =============================================================================

import grund from './tarningar-grund.json';
import avancerad from './tarningar-avancerad.json';
import expert from './tarningar-expert.json';
import { PAR_SVAR, TRE_PAR, TRE_SVAR, forklara, forklaraNat, type Metod, type Vy } from './tarning';
import type { KubFigur, KubNatCell, KubSida, KubSymbol, SpatialFigur, SpatialFraga, SpatialNiva, TarningSort } from './types';

export interface TarningRad {
  id: string;
  sort: string;
  ref?: string;
  nat?: string;
  v: string[];
  svar: number;
}

const FRAGA: Record<TarningSort, string> = {
  par: 'Kan tärningarna vara lika?',
  tre: 'Vilka tärningar kan vara lika?',
  fyra: 'Vilken tärning kan vara samma som den här?',
  nat: 'Vilken tärning får du när du viker ihop rutorna?',
};

/**
 * Väntad andel rätt innan frågan har egna svar. Ren gissning ger 50 procent
 * med två svar, 20 med fem och 25 med fyra, och är inräknad.
 */
const P_PRIOR: Record<TarningSort, Record<SpatialNiva, number>> = {
  par: { grund: 0.86, avancerad: 0.76, expert: 0.66 },
  tre: { grund: 0.76, avancerad: 0.58, expert: 0.42 },
  fyra: { grund: 0.78, avancerad: 0.6, expert: 0.44 },
  nat: { grund: 0.74, avancerad: 0.56, expert: 0.4 },
};
const DIFFICULTY: Record<SpatialNiva, 1 | 2 | 3 | 4> = { grund: 2, avancerad: 3, expert: 4 };

const lasSida = (s: string): KubSida => ({ symbol: s.slice(0, -1) as KubSymbol, riktning: Number(s.at(-1)) as KubSida['riktning'] });
const lasVy = (s: string): KubFigur => {
  const [t, r, l] = s.split(' ').map(lasSida);
  return { kind: 'kub', t, l, r };
};
const lasNat = (s: string): KubNatCell[] =>
  s.split(' ').map((c) => {
    const [x, y, sym] = c.split(',');
    return { x: Number(x), y: Number(y), ...lasSida(sym) };
  });

/** Felet i en mening, när bara utfallet ska sägas. */
export const ORSAK_TEXT: Record<Exclude<Metod['orsak'], 'lika'>, string> = {
  ordning: 'Symbolerna är samma, men ordningen runt hörnet är omvänd. Det är en spegelbild.',
  riktning: 'En symbol är vriden åt fel håll.',
  plats: 'Två olika symboler skulle behöva sitta på samma sida.',
  motstaende: 'Två av symbolerna sitter mittemot varandra och kan aldrig synas samtidigt.',
};
const loptext = (f: Metod) => [...f.steg.map(([, t]) => t), f.slut].join(' ');
const vad = (f: Metod) => (f.orsak === 'lika' ? '' : ORSAK_TEXT[f.orsak]);

function bygg(rad: TarningRad, niva: SpatialNiva): SpatialFraga {
  const sort = rad.sort as TarningSort;
  const v = rad.v.map(lasVy);
  const text = (t: string): SpatialFigur => ({ kind: 'text', text: t });
  let options: SpatialFigur[] = v;
  let referens: SpatialFraga['referens'];
  let typer: string[];
  let misstag: string[];
  let forklaring: string;
  if (sort === 'par') {
    const f = forklara(v[0], v[1], 'tärning 1', 'tärning 2');
    referens = { kind: 'kub-rad', vyer: v.map(({ t, l, r }) => ({ t, l, r })) };
    options = PAR_SVAR.map(text);
    typer = options.map((_, i) => (i === rad.svar ? '' : f.orsak));
    misstag = options.map((_, i) => (i === rad.svar ? '' : f.lika ? 'Inget du ser säger emot att det är samma tärning, vriden.' : vad(f)));
    forklaring = loptext(f);
  } else if (sort === 'tre') {
    const par = TRE_PAR.map(([i, j]) => forklara(v[i], v[j], `tärning ${i + 1}`, `tärning ${j + 1}`));
    const namn = (k: number) => TRE_PAR[k].map((i) => i + 1).join(' och ');
    referens = { kind: 'kub-rad', vyer: v.map(({ t, l, r }) => ({ t, l, r })) };
    options = TRE_SVAR.map(text);
    const skild = par.findIndex((f) => !f.lika);
    typer = options.map((_, i) => (i === rad.svar ? '' : i < 3 ? par[i].orsak : i === 3 ? par[skild].orsak : 'lika'));
    misstag = options.map((_, i) => {
      if (i === rad.svar) return '';
      if (i < 3) return par[i].lika ? 'De två kan vara lika, men det kan den tredje också.' : `Tärning ${namn(i)} är olika. ${vad(par[i])}`;
      if (i === 3) return `Tärning ${namn(skild)} är olika. ${vad(par[skild])}`;
      return rad.svar === 3 ? 'Inget du ser säger emot att alla tre är samma tärning.' : `Tärning ${namn(rad.svar)} kan vara samma tärning, vriden.`;
    });
    forklaring =
      rad.svar === 3
        ? 'De tre går ihop till en och samma tärning. Inget du ser säger emot det.'
        : rad.svar === 4
          ? par.map((f, k) => `${namn(k)}: ${vad(f)}`).join(' ')
          : `Tärning ${namn(rad.svar)}: ${loptext(par[rad.svar])}`;
  } else {
    const celler = rad.nat ? lasNat(rad.nat) : null;
    const ref = rad.ref ? lasVy(rad.ref) : null;
    referens = celler ? { kind: 'kub-nat', celler } : ref!;
    const f = v.map((x) => (celler ? forklaraNat(celler, x) : forklara(ref as Vy, x, 'den första', 'alternativet')));
    typer = f.map((x, i) => (i === rad.svar ? '' : x.orsak));
    misstag = f.map((x, i) => (i === rad.svar ? '' : `${x.steg[x.steg.length - 1][1]} ${vad(x)}`));
    forklaring = loptext(f[rad.svar]);
  }
  return { id: rad.id, niva, form: 'C', tarning: sort, difficulty: DIFFICULTY[niva], p_prior: P_PRIOR[sort][niva], fraga: FRAGA[sort], referens, options, correctAnswer: rad.svar, typer, misstag, forklaring, fran_version: 6 };
}

/** Raderna som de står i filerna, för kontrollerna. */
export const TARNING_RADER: Record<SpatialNiva, TarningRad[]> = { grund, avancerad, expert };

export const TARNING_BANK: Record<SpatialNiva, SpatialFraga[]> = {
  grund: grund.map((r) => bygg(r, 'grund')),
  avancerad: avancerad.map((r) => bygg(r, 'avancerad')),
  expert: expert.map((r) => bygg(r, 'expert')),
};

/** Felet frågan prövar, för "Var du tappar": det första som inte är lika. Null när allt är lika. */
export function tarningFel(q: Pick<SpatialFraga, 'typer'>): Exclude<Metod['orsak'], 'lika'> | null {
  return (q.typer.find((t) => t && t !== 'lika') as Exclude<Metod['orsak'], 'lika'> | undefined) ?? null;
}
