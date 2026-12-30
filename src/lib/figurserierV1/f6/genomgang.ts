// src/lib/figurserierV1/f6/genomgang.ts
// =============================================================================
// Bankversion 6 till appens former: frågan utan facit (visad6), lösningen steg
// för steg (facit6) och varför ett svar är fel (varforFel).
//
// Bara serverkod: regler och facit. Klientens typer och ritning finns i
// rita.ts. Meningarna kommer ur motor.ts, som är skriven ur
// scripts/figurserier6/motor.cjs och kontrollerad mot alla 900 frågor.
// =============================================================================

import { St, feltext, forklara, fraga, lage, meta, rorelse, tecken, varfor, vdtext } from './motor';
import type { Bygg6, ByggDel, Facit6, Fs6Format, Steg6, Visad6 } from './rita';
import type { Fs6Cell } from '@/lib/logicTestV7/types.v7';

export interface Fraga6 {
  id: string;
  niva: 'grund' | 'avancerad' | 'expert';
  format: Fs6Format;
  varld: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  val: Record<string, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delar: { k: string; r: any[]; s?: number; s2?: number }[];
  n?: number;
  lucka?: number;
  svar?: number;
  alt?: number[][] | null;
  p: number;
  /** Frågor med samma grupp liknar varandra och hamnar aldrig i samma test. */
  g?: number;
  fel?: [number, number];
  rad?: number[][];
  op?: string;
  mang?: number[];
  rel?: string;
  c?: unknown;
}

const BOKSTAV = 'ABCDEF';
const nycklar = (q: Fraga6): string[] => (q.op ? ['m'] : q.delar.map((d) => d.k));

/** Alla figurer i ordning, luckans inräknad. */
export const figurer = (q: Fraga6): number[][] => q.rad ?? (q.op ? q.mang!.map((m) => [m]) : Array.from({ length: q.n! }, (_, i) => lage(q, i)));
/** Den rätta figuren i luckan. */
export const rattFigur = (q: Fraga6): number[] => figurer(q)[q.lucka!];
export const cell = (q: Fraga6, s: number[]): Fs6Cell => ({ kind: 'fs6', w: q.varld, val: q.val, k: nycklar(q), s });

/* ---------------------------------------------------------------- Frågan */

function knappar(m: ReturnType<typeof meta>): string[] {
  if (m.typ === 'kat') return ['Byt'];
  if (m.dir) return [St(m.dir[1]), St(m.dir[0])];
  if (m.typ === 'lin') return m.slag === 'antal' ? ['Färre', 'Fler'] : m.slag === 'storlek' ? ['Mindre', 'Större'] : m.slag === 'langd' ? ['Kortare', 'Längre'] : ['Lägre', 'Högre'];
  return m.slag === 'plats' ? ['Åt vänster', 'Åt höger'] : ['Moturs', 'Medurs'];
}

function byggFor(q: Fraga6): Bygg6 {
  const forsta = lage(q, 0);
  const delar = q.delar.map((d, j): ByggDel => {
    const m = meta(q, d);
    const n = m.typ === 'lin' ? m.max + 1 : m.n;
    const namnen = Array.from({ length: n }, (_, v) => {
      if (m.spegel) return v === forsta[j] ? 'Som i figur 1' : 'Spegelvänd mot figur 1';
      if (m.typ === 'lin' && v < m.min) return null;
      const t = vdtext(m, v);
      return t ? St(t) : null;
    });
    return {
      namn: St(m.spegel ? `${m.subj}, spegelbild` : m.subj),
      knappar: knappar(m),
      typ: m.typ,
      n,
      min: m.typ === 'lin' ? m.min : 0,
      max: m.typ === 'lin' ? m.max : n - 1,
      varden: namnen.some(Boolean) ? namnen : null,
    };
  });
  return { start: lage(q, q.lucka! - 1), delar };
}

/** Frågan som klienten ser: ingen regel och inget facit. */
export function visad6(q: Fraga6): Visad6 {
  const [rubrik, hjalp] = fraga(q) as [string, string];
  const bygg = q.format === 'bygg' ? byggFor(q) : undefined;
  const hall = bygg?.delar.some((d) => d.knappar[0] === 'Moturs') ? ' Medurs är åt samma håll som klockans visare går, moturs är åt andra hållet.' : '';
  return { format: q.format, rubrik, hjalp: hjalp.replace(' Tryck sedan på Svara.', '') + hall, lucka: q.lucka ?? null, ...(bygg ? { bygg } : {}) };
}

/* ------------------------------------------------------------- Lösningen */

/** Stegen för smal skärm: en regel i taget i själva raden, sist luckan. */
function smalaSteg(q: Fraga6, steg: Steg6[], bokstav: string | null): Steg6[] {
  const nr = (q.rad ? q.svar! : q.lucka!) + 1;
  const ratt = q.alt && bokstav ? ` Rätt svar är ${bokstav}.` : '';
  if (q.op) {
    return [
      { rubrik: 'Så blir figur 3', text: steg[0].text },
      { rubrik: 'Gör likadant med figur\u00a04\u00a0och\u00a05', text: steg[1].text + ratt, sist: true },
    ];
  }
  if (q.format === 'klass') {
    return [
      { rubrik: 'Det här har åtta figurer gemensamt', text: steg[0].text },
      { rubrik: `Figur ${nr} hör inte ihop med de andra`, text: steg[1].text, slut: true },
    ];
  }
  const regler = steg.filter((s) => !s.fast && !s.slut);
  const fasta = steg.filter((s) => s.fast).map((s) => s.text).join(' ');
  const slut = steg.find((s) => s.slut);
  const namn = (s: Steg6): string => meta(q, q.delar[s.j!]).subj;
  const ut: Steg6[] = regler.map((s, i) => ({ rubrik: `Titta på ${namn(s)}${regler.slice(0, i).some((x) => namn(x) === namn(s)) ? ' igen' : ''}`, text: s.text, j: s.j }));
  ut.push(
    slut
      ? { rubrik: `Figur ${nr} bryter mönstret`, text: slut.text, j: slut.j, slut: true }
      : { rubrik: `Så ser figur ${nr} ut`, text: `${regler.length > 1 ? 'Alla reglerna tillsammans' : 'Regeln'} ger figur ${nr}.${ratt}${fasta ? ` ${fasta}` : ''}`, sist: true }
  );
  return ut;
}

/** Lösningen till klienten. `ratt`: det rätta alternativets visade plats. */
export function facit6(q: Fraga6, ratt: number | null): Facit6 {
  const steg = (forklara(q).steg as Steg6[]).map(({ rubrik, text, j, fast, slut }) => ({ rubrik, text, ...(j === undefined ? {} : { j }), ...(fast ? { fast } : {}), ...(slut ? { slut } : {}) }));
  const ordnad = !q.op && q.format !== 'klass';
  return {
    fs6: true,
    format: q.format,
    w: q.varld,
    val: q.val,
    k: nycklar(q),
    s: figurer(q),
    lucka: q.lucka ?? null,
    svar: q.rad ? q.svar! : q.lucka!,
    ska: q.format === 'bryter' ? lage(q, q.svar!) : null,
    steg,
    smal: smalaSteg(q, steg, ratt === null ? null : BOKSTAV[ratt]),
    delar: ordnad
      ? q.delar.map((d, j) => {
          const m = meta(q, d);
          const tva = d.r[0] === 'tva';
          return {
            hopp: m.typ === 'kat' || ['antal', 'plats', 'storlek'].includes(m.slag) || (q.varld === 'torn' && m.slag === 'skjut'),
            tva,
            tecken: tva || d.r[0] === 'fast' ? '' : tecken(m),
            r: d.r[0] === 'fast' ? [] : rorelse(q, j),
          };
        })
      : [],
  };
}

/** Hela lösningen som löptext, för mejl, admin och resultatlistor. */
export const regel6 = (q: Fraga6): string => (forklara(q).steg as Steg6[]).map((s) => s.text).join(' ');

/* ---------------------------------------------------------- Det egna svaret */

/** Varför figuren är fel, en mening per del som är fel. */
export function varforFel(q: Fraga6, s: number[]): string {
  if (q.op) return varfor(q, s[0]);
  return varfor(q, s);
}
/** Bygg själv: hur många delar som blev rätt. */
export const byggRatt = (q: Fraga6, s: number[]): number => q.delar.filter((_, j) => !feltext(q, j, s[j], q.lucka!)).length;
/** Åtta av nio figurer följer regeln; den valda är en av dem. */
export const foljerRegeln = (q: Fraga6): string => (q.format === 'klass' ? 'samma regel som de andra' : 'mönstret');

