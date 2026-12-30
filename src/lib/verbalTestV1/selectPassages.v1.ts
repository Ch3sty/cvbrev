// src/lib/verbalTestV1/selectPassages.v1.ts
// =============================================================================
// Deterministiskt urval av passager ur banken, seedat på sessionId. Samma
// sessionId → samma passager i samma ordning (stabilt mellan test-sidan,
// resultat-sidan och scoring). Olika sessionId → ny uppsättning, så "gör om
// testet" ger andra passager. Speglar logicTestV7/selectQuestions.v7.ts.
// =============================================================================

import questionBank from './questionBank.json';
import parti02 from './underlagParti02.json';
import parti04 from './underlagParti04.json';
import type { UnderlagVersion } from '@/lib/tester/underlagVersion';
import type { Question } from './types.v1';
import { GRUND5, TEXTER_PER_TEST5 } from '@/lib/verbalV5/bank';
import { texterFor5 } from '@/lib/verbalV5/urval';

export const POOL = questionBank as Question[];
/** Version 2 (src/lib/tester/underlagVersion.ts): de frysta texterna plus parti 02. */
export const POOL_V2 = [...POOL, ...(parti02 as unknown as Question[])];
/** Version 3: grund har inget parti 03, så samma som version 2. */
export const POOL_V3 = POOL_V2;
/** Version 4: plus parti 04 (två påståenden av samma typ per text). */
export const POOL_V4 = [...POOL_V3, ...(parti04 as unknown as Question[])];
/** Version 5: banken i src/lib/verbalV5, de äldre texterna är ur bruk. */
export const POOL_V5 = GRUND5 as unknown as Question[];

// Antal passager som dras per session. Hålls konstant så maxpoäng inte
// varierar med bankens storlek (4 påståenden × PASSAGES_PER_SESSION).
export const PASSAGES_PER_SESSION = TEXTER_PER_TEST5;
/** Version 1 till 4 (kortat 2026-10-11, riktlinjer-tester-v2 2.5). */
export const TEXTER_FORE_V5 = 10;
export const STATEMENTS_PER_PASSAGE = 4;
export const TOTAL_STATEMENTS = PASSAGES_PER_SESSION * STATEMENTS_PER_PASSAGE;

function hashString(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Drar PASSAGES_PER_SESSION passager ur banken, seedat på sessionId.
 * Faller tillbaka på hela banken om den är mindre än så.
 */
export function selectPassagesForSession(
  sessionId: string,
  count: number = TEXTER_FORE_V5,
  version: UnderlagVersion = 1,
  delar?: readonly string[] | null
): Question[] {
  if (version === 5) return texterFor5(POOL_V5, 'grund', sessionId, delar);
  const shuffled = [...(version === 4 ? POOL_V4 : version === 3 ? POOL_V3 : version === 2 ? POOL_V2 : POOL)];
  const rng = mulberry32(hashString(sessionId));
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
