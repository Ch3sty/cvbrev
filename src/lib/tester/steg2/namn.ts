// src/lib/tester/steg2/namn.ts
// =============================================================================
// Namnen på grupperna i "Var du tappar" för testplanens steg 2: talseriernas
// sorter och spatial förmågas uppgiftsformer (skissen, resultaten).
// Ren fil, får importeras från klienten.
// =============================================================================

import { GAMMAL_SORT, SORT } from '@/lib/talserierV1/m6/sorter';

/** De arton sorterna, och de gamla familjerna under sortens namn så att resultaten räknas ihop. */
export const FAMILJ_NAMN: Record<string, string> = {
  ...Object.fromEntries(Object.entries(GAMMAL_SORT).map(([f, s]) => [f, SORT[s]])),
  ...SORT,
};

export const FORM_NAMN = {
  A: 'Platta figurer',
  /** Form B utan klipp: vikt och stansat ark, välj hur det ser ut uppvikt. */
  B: 'Uppvikning',
  Bklipp: 'Pappersvikning med klipp',
  C: 'Tärningar och kroppar',
  /** Kropparna i bankversion 8. Tränas i form C. */
  Ckropp: 'Kroppar',
  /** Tärningarna i bankversion 6 räknas på felet de prövar. Tränas alla i form C. */
  Cordning: 'Tärningar, ordningen runt hörnet',
  Criktning: 'Tärningar, symbolens riktning',
  Cplats: 'Tärningar, två symboler på samma sida',
  Cmotstaende: 'Tärningar, motstående sidor',
  /** Form D: utvikt ark, välj hur det ser ut ihopvikt (I-provets deltest 2). */
  D: 'Pappersvikning',
} as const;

/**
 * Rubriken över uppgiften för de nya uppgiftstyperna i spatial förmåga
 * (bankversion 5, docs/fragebank/spatial-2026-11-19-omg3.md). De ligger inom
 * formerna A och C, så "Var du tappar" räknar dem som förut per form.
 */
export const SPATIAL_TYP_NAMN = {
  /** Form A med spegellinjer: spegling i två linjer. */
  spegling: 'Speglad figur',
  /** Form C med en kropp av kuber: vy eller snitt. */
  kropp: 'Kroppar',
  /** Rubriken för de äldre typerna, som inte har spegling eller kroppar. */
  vriden: 'Vriden figur',
  tarning: 'Tärningar',
} as const;

/** Passets namn per typ (hemvyn, toppraden). */
export const STEG2_PASS_NAMN = {
  talserie: 'Träna talserier',
  spatial: 'Träna spatial förmåga',
  ordforrad: 'Träna ordförråd',
} as const;

/** Ordförrådets fyra former i klartext. */
export const ORD_TYP_NAMN: Readonly<Record<string, string>> = { synonym: 'Synonymer', antonym: 'Motsatsord', ordmening: 'Ord i mening', ordpar: 'Ordpar' };
