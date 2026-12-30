// src/lib/numericalTestExpert/selectPassages.ts
// Deterministiskt urval för numerisk Expert. Drar 8 passager ur 12-poolen, seedat
// på sessionId. Speglar numericalTest/selectPassages.ts.

import { getAllPassages } from './validator';
import type { Passage } from '@/lib/numericalTest/types';
import type { UnderlagVersion } from '@/lib/tester/underlagVersion';
import { underlagFor6 } from '@/lib/numeriskV6/urval';
import { blandaPassagernasAlternativ } from '@/lib/numericalTest/blandaAlternativ';

/** Version 1 till 5: fem underlag med fyra frågor. Version 6: fyra med fem (numeriskV6/bank.ts). */
export const PASSAGES_PER_SESSION = 5; // Kortat 2026-10-11 (riktlinjer-tester-v2 2.5).
export const QUESTIONS_PER_PASSAGE = 4;
export const TOTAL_QUESTIONS = PASSAGES_PER_SESSION * QUESTIONS_PER_PASSAGE;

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

export function selectPassagesForSession(
  sessionId: string,
  count: number = PASSAGES_PER_SESSION,
  version: UnderlagVersion = 1,
  delar?: readonly string[] | null
): Passage[] {
  // Version 6: rätt svars plats är utjämnad i banken, så svaren blandas inte.
  if (version >= 6) return underlagFor6('expert', sessionId, delar) as unknown as Passage[];
  const shuffled = [...getAllPassages()];
  const rng = mulberry32(hashString(sessionId));
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  // Alternativen blandas per session och fråga; svaren lagras som id, så
  // rättningen påverkas inte (src/lib/numericalTest/blandaAlternativ.ts).
  return blandaPassagernasAlternativ(
    shuffled.slice(0, Math.min(count, shuffled.length)),
    sessionId
  );
}
