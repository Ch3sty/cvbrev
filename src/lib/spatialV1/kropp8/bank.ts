// Bankversion 8: 900 kroppar och platta figurer, 300 per nivå, byggda och
// kontrollerade av scripts/kroppar8 (docs i README där). Sju sorter kroppar
// ligger i form C och två sorter platta figurer i form A, så statistik och
// riktade pass per form fungerar som förut. Bara serverkod: filerna har facit.
import grund from './bank-grund.json';
import avancerad from './bank-avancerad.json';
import expert from './bank-expert.json';
import { FRAGA, felText, steg } from './motor';
import type { Kropp8, Sort8 } from './typer';
import type { SpatialFraga, SpatialNiva } from '../types';

type Rad = Kropp8 & { id: string };

export const PLATTA8: readonly Sort8[] = ['platt', 'ihop'];
export const KROPPAR8: readonly Sort8[] = ['vrid', 'udda', 'vy', 'vyer', 'antal', 'snitt', 'fattas'];

/** Väntad andel rätt innan frågan har egna svar. */
const P_PRIOR: Record<SpatialNiva, number> = { grund: 0.78, avancerad: 0.62, expert: 0.46 };
const DIFFICULTY: Record<SpatialNiva, 1 | 2 | 3 | 4> = { grund: 2, avancerad: 3, expert: 4 };

/** Vad felet handlar om, till statistiken. */
function feltyp(t: string): string {
  if (/spegel/.test(t)) return 'spegelbild';
  if (/främsta raden|raden (framför|bakom)|hela kroppen/.test(t)) return 'fel rad';
  if (/från höger\. Pilen|framifrån\. Pilen/.test(t)) return 'fel håll';
  if (/bara klossarna som syns/.test(t)) return 'dolda klossar glömda';
  if (/för (lite|mycket)/.test(t)) return 'felräknat';
  if (/vänder/.test(t)) return 'del vänd upp och ned';
  if (/kloss för|kolumn|Höjderna/.test(t)) return 'fel höjd';
  if (/stämmer/.test(t)) return 'en bild glömd';
  return 'annan form';
}

function tillFraga({ id, ...k }: Rad, niva: SpatialNiva): SpatialFraga {
  const misstag = k.alt.map((_, i) => (i === k.svar ? '' : felText(k, i)));
  return {
    id,
    niva,
    form: PLATTA8.includes(k.sort) ? 'A' : 'C',
    difficulty: DIFFICULTY[niva],
    p_prior: P_PRIOR[niva],
    fraga: FRAGA[k.sort](k),
    kropp8: k,
    options: k.alt.map((a) => (typeof a === 'number' ? { kind: 'text', text: `${a} klossar` } : { kind: 'kropp8' })),
    correctAnswer: k.svar,
    typer: misstag.map((t) => (t ? feltyp(t) : '')),
    misstag,
    forklaring: steg(k).map((s) => s.text).join(' '),
    fran_version: 8,
  };
}

const las = (rader: unknown, niva: SpatialNiva) => (rader as Rad[]).map((r) => tillFraga(r, niva));

export const KROPP8_BANK: Record<SpatialNiva, SpatialFraga[]> = {
  grund: las(grund, 'grund'),
  avancerad: las(avancerad, 'avancerad'),
  expert: las(expert, 'expert'),
};
