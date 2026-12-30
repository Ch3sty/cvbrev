// src/lib/ordforradV1/status.ts
// =============================================================================
// Om ordförrådet får visas. Briefen kräver minst 40 verifierade uppgifter per
// nivå och typ (240) före live. Vyn ska fråga ordforradRedo() och dölja
// testet (och I-prov-provets två orddeltest) tills banken räcker. Bara
// serverkod: läser bankerna.
// =============================================================================

import { poolFor } from './select';
import type { OrdNiva, OrdTyp } from './types';

export const MINST_PER_NIVA_OCH_TYP = 40;
/**
 * Expert (ägarens beslut 2026-11-09): svåra ord saknar ofta ett entydigt
 * motsatsord, så expert får färre motsatsord om nivån totalt har minst 40
 * uppgifter. Det som fattas fylls med svåra synonymer.
 */
export const EXPERT_MINST_TOTALT = 40;
export const EXPERT_MINST_MOTSATS = 5;

/** Antal aktiva uppgifter per nivå och typ (inlagda men ännu inte aktiverade versioner räknas inte). */
export function ordforradAntal(): Record<OrdNiva, Record<OrdTyp, number>> {
  const r = (n: OrdNiva, t: OrdTyp) => poolFor(n).filter((q) => q.typ === t).length;
  const rad = (n: OrdNiva) => ({ synonym: r(n, 'synonym'), antonym: r(n, 'antonym'), ordmening: r(n, 'ordmening'), ordpar: r(n, 'ordpar') });
  return { grund: rad('grund'), avancerad: rad('avancerad'), expert: rad('expert') };
}

/** Kravet för en nivå: grund och avancerad 40 av varje typ, expert 40 totalt och minst 5 motsatsord. */
export function nivaRedo(n: OrdNiva, a: Pick<Record<OrdTyp, number>, 'synonym' | 'antonym'>): boolean {
  if (n === 'expert') return a.synonym + a.antonym >= EXPERT_MINST_TOTALT && a.antonym >= EXPERT_MINST_MOTSATS;
  return a.synonym >= MINST_PER_NIVA_OCH_TYP && a.antonym >= MINST_PER_NIVA_OCH_TYP;
}

/** Sant när nivån når sitt krav. Utan nivå: alla tre nivåerna. */
export function ordforradRedo(niva?: OrdNiva): boolean {
  const a = ordforradAntal();
  const nivaer = niva ? [niva] : (['grund', 'avancerad', 'expert'] as const);
  return nivaer.every((n) => nivaRedo(n, a[n]));
}
