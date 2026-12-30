// Signerad adress till bilden av en fråga i ett mejl. Bilden visar facit, så
// adressen ska inte gå att gissa för andra frågor.
import crypto from 'crypto';
import { unsubscribeSecret } from './unsubscribe';

export type FigurSort = 'matris' | 'figurserie' | 'spatial';

export const signeraFigur = (sort: string, id: string) =>
  crypto.createHmac('sha256', unsubscribeSecret()).update(`figur:${sort}:${id}`).digest('hex').slice(0, 32);

export const figurUrl = (sort: FigurSort, id: string) =>
  `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.jobbcoach.ai'}/api/email/figur/${sort}/${encodeURIComponent(id)}?s=${signeraFigur(sort, id)}`;
