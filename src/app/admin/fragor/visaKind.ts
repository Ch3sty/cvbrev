import 'server-only';

/**
 * Testtypen för en fråga som ska visas i adminen. Registret och kalibreringen
 * har fem typer; talserier, spatiala och ordförråd kommer till här. Rapporter
 * på dem sparas med test_kind matris, så id:t avgör.
 */

import { TEST_KIND_NAMN, arTestKind, kindForId, type TestKind } from '@/lib/fragor/register.server';

export type VisaKind = TestKind | 'talserie' | 'spatial' | 'ordforrad';

export const VISA_NAMN: Record<VisaKind, string> = {
  ...TEST_KIND_NAMN,
  talserie: 'Talserier',
  spatial: 'Spatiala',
  ordforrad: 'Ordförråd',
};

export const arVisaKind = (v: unknown): v is VisaKind => typeof v === 'string' && Object.prototype.hasOwnProperty.call(VISA_NAMN, v);

export function visaKind(testKind: unknown, qId: string): VisaKind {
  if (qId.startsWith('ts-')) return 'talserie';
  if (qId.startsWith('sp-')) return 'spatial';
  if (qId.startsWith('of-')) return 'ordforrad';
  if (/^fs(b|6)?-/.test(qId)) return 'figurserie';
  const fran = kindForId(qId);
  if (fran !== 'matris') return fran;
  return arTestKind(testKind) ? testKind : 'matris';
}
