// src/lib/deduktivV1/select.ts
// =============================================================================
// Urvalet: 12 uppgifter ur nivåns pool, seedad Fisher-Yates på sessionId
// (samma mekanik som matriserna och figurserierna). Test- och resultatsida
// härleder samma urval. Poolen en session drar ur får aldrig ändras; nya
// uppgifter läggs i en ny meta.deduktiv_version.
//
// Poolen är bankfilerna. De är tomma tills testansvarig godkänt kandidaterna
// och scripts/befordra-deduktiv.mjs fyllt dem; kandidatkatalogen importeras
// aldrig av appen. Bara serverkod: bankerna har facit.
// =============================================================================

import grund from './bankGrund.json';
import avancerad from './bankAvancerad.json';
import expert from './bankExpert.json';
import { hashString, mulberry32 } from '@/lib/logicTestV7/blanda';
import { FRAGOR6 } from './d6/till';
import type { DeduktivFraga, DeduktivNiva } from './types';
import { nivatest6 } from './urval6';

export const FRAGOR_PER_SESSION = 12;
/**
 * Bankversion 2 (testplanen steg 1, 2026-11-09): uppgifter som fälls av DD7
 * eller DD8 har pensionerad_fran 2 och ersätts av lagade kopior med
 * fran_version 2 (scripts/laga-deduktiv-v2.mjs). Gamla sessioner utan
 * meta.deduktiv_version läser version 1.
 *
 * Bankversion 3 (frågebanken 2026-11-19): 100 nya uppgifter med
 * fran_version 3 (38 grund, 37 avancerad, 25 expert). Sessioner med
 * version 2 drar ur samma pool som förut. Godkänd av testansvarig
 * (docs/fragebank/deduktiv-2026-11-19-granskning.md).
 */
export const DEDUKTIV_VERSION = 6;
/**
 * Version 4 (frågebanken 2026-11-19, omgång 2) ligger i bankfilerna men är
 * inte aktiv: DEDUKTIV_VERSION höjs först efter testansvarigs granskning.
 *
 * Version 5 (omgång 3, docs/fragebank/deduktiv-2026-11-19-omg3.md): 100 nya
 * uppgifter av typen D4 med fran_version 5, fem nya familjer. Ligger i
 * bankfilerna men är inte aktiv förrän DEDUKTIV_VERSION höjs till 5.
 *
 * Version 6 (2026-12-30): 758 frågor i bank6.json, 675 nya och 83 behållna med
 * tydligare text. Poolen är bara den filen. Urvalet finns i urval6.ts och
 * sparas i sessionens meta.fragor.
 */
export type DeduktivVersion = 1 | 2 | 3 | 4 | 5 | 6;

/** Sessionens bankversion ur meta; saknas den gäller version 1. */
export function deduktivVersion(meta: unknown): DeduktivVersion {
  const v = (meta as { deduktiv_version?: unknown } | null)?.deduktiv_version;
  return v === 6 ? 6 : v === 5 ? 5 : v === 4 ? 4 : v === 3 ? 3 : v === 2 ? 2 : 1;
}
/** 18 minuter för hela testet, alla nivåer. */
export const TIDSGRANS_S = 18 * 60;

const BANK: Record<DeduktivNiva, DeduktivFraga[]> = {
  grund: grund as unknown as DeduktivFraga[],
  avancerad: avancerad as unknown as DeduktivFraga[],
  expert: expert as unknown as DeduktivFraga[],
};

const POOL6: Record<DeduktivNiva, DeduktivFraga[]> = {
  grund: FRAGOR6.filter((q) => q.niva === 'grund'),
  avancerad: FRAGOR6.filter((q) => q.niva === 'avancerad'),
  expert: FRAGOR6.filter((q) => q.niva === 'expert'),
};

export const pool6 = (niva: DeduktivNiva): DeduktivFraga[] => POOL6[niva];

/** Nivåns pool i en bankversion: uppgifterna som finns från versionen och inte är pensionerade i den. */
export function poolFor(niva: DeduktivNiva, version: DeduktivVersion = 1): DeduktivFraga[] {
  if (version >= 6) return POOL6[niva];
  return BANK[niva].filter((q) => q.fran_version <= version && !(q.pensionerad_fran != null && q.pensionerad_fran <= version));
}

/** Alla uppgifter i alla versioner, för uppslag och rättning (gamla sessioner pekar på pensionerade). */
export function allaFragor(): DeduktivFraga[] {
  return [...(['grund', 'avancerad', 'expert'] as const).flatMap((n) => BANK[n]), ...FRAGOR6];
}

export function valjFragor(niva: DeduktivNiva, sessionId: string, antal = FRAGOR_PER_SESSION, version: DeduktivVersion = 1): DeduktivFraga[] {
  if (version >= 6) return nivatest6(pool6(niva), antal, sessionId);
  const a = [...poolFor(niva, version)];
  const rng = mulberry32(hashString(sessionId));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, Math.min(antal, a.length));
}
