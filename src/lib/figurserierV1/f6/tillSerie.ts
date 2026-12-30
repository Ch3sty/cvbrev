// src/lib/figurserierV1/f6/tillSerie.ts
// =============================================================================
// En fråga ur bankversion 6 i samma form som de äldre (SerieFraga), så att
// rutterna, minnet, admin och mejlen läser båda. Texterna räknas ut först när
// någon läser dem. Bara serverkod: här finns facit.
// =============================================================================

import type { SerieFamilj } from '../familjer';
import type { SerieForm, SerieFraga } from '../types';
import { byggRatt, cell, figurer, foljerRegeln, rattFigur, regel6, varforFel, visad6, type Fraga6 } from './genomgang';
import { kodaBygg, lasBygg } from './rita';

/** Den svåraste regeln bestämmer familjen. */
const ORDNING: [string[], SerieFamilj][] = [
  [['folj'], 'styr'],
  [['byte'], 'byte'],
  [['tva'], 'vaxelvis'],
  [['vaxa', 'fibo'], 'vaxande'],
  [['tre', 'studs', 'vaxla'], 'vaxlande'],
];
const SLAG: Record<string, SerieFamilj> = { vrid: 'vridning', rand: 'vridning', antal: 'antal', hojd: 'antal', langd: 'antal', storlek: 'antal' };

export function familjFor(q: Fraga6, slagFor: (j: number) => { typ: string; slag: string }): SerieFamilj {
  if (q.format === 'ihop') return 'ihop';
  if (q.format === 'klass') return 'gemensamt';
  const delar = q.format === 'bryter' ? [q.fel![0]] : q.delar.map((_, j) => j);
  const typer = delar.map((j) => q.delar[j].r[0] as string);
  for (const [t, f] of ORDNING) if (typer.some((x, i) => t.includes(x) && slagFor(delar[i]).typ !== 'kat') || (typer.some((x) => t.includes(x)) && (f === 'styr' || f === 'byte'))) return f;
  const steg = delar.filter((j) => q.delar[j].r[0] === 'steg' && slagFor(j).typ !== 'kat');
  if (steg.length) return SLAG[slagFor(steg[0]).slag] ?? 'vandring';
  return 'fyllning';
}

const svarighet = (q: Fraga6): SerieFraga['difficulty'] => (q.p >= 0.75 ? 1 : q.p >= 0.6 ? 2 : q.p >= 0.45 ? 3 : 4);

const FORM: Record<Fraga6['format'], SerieForm> = { nast: 'harnast', saknas: 'harnast', ihop: 'harnast', bryter: 'bryter', klass: 'bryter', bygg: 'bygg' };

export function tillSerie(q: Fraga6, slagFor: (q: Fraga6, j: number) => { typ: string; slag: string }): SerieFraga {
  const v = visad6(q);
  const alla = figurer(q);
  return {
    id: q.id,
    form: FORM[q.format],
    niva: q.niva,
    family: familjFor(q, (j) => slagFor(q, j)),
    recept: `F6-${q.format}`,
    difficulty: svarighet(q),
    p_prior: q.p,
    title: v.rubrik,
    get rule() {
      return regel6(q);
    },
    rad: alla.filter((_, i) => i !== q.lucka).map((s) => cell(q, s)),
    options: (q.alt ?? []).map((s) => cell(q, s)),
    correctAnswer: q.format === 'bygg' ? kodaBygg(rattFigur(q)) : q.svar!,
    get misstag() {
      if (q.alt) return q.alt.map((s, i) => (i === q.svar ? '' : varforFel(q, s)));
      if (q.rad) return q.rad.map((_, i) => (i === q.svar ? '' : `Figur ${i + 1} följer ${foljerRegeln(q)}.`));
      return [];
    },
    fran_version: 6,
    visad6: v,
    fraga6: q,
  };
}

/** Vad som är fel i den figur hon byggde. */
export function byggMisstag(q: Fraga6, kod: number): string {
  const s = lasBygg(kod, q.delar.length);
  const ratt = byggRatt(q, s);
  if (ratt === q.delar.length) return '';
  return `${ratt ? `${ratt} av ${q.delar.length} delar är rätt. ` : ''}${varforFel(q, s)}`;
}
