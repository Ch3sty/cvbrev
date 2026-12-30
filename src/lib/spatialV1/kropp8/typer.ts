// Kropparna och de platta figurerna i bankversion 8 (2026-12-30). Ren typfil.
// Koordinater: x åt höger, y mot betraktaren (framsidan), z uppåt.

export type Sort8 = 'vrid' | 'udda' | 'vy' | 'vyer' | 'antal' | 'snitt' | 'fattas' | 'platt' | 'ihop';
export type Hall8 = 'upp' | 'fram' | 'hoger';

/** Klossar [x, y, z] eller platta rutor [kolumn, rad]. */
export type Klossar = number[][];

/** Det klienten får före svaret. */
export interface Kropp8Visad {
  sort: Sort8;
  /** Kroppen eller figuren i frågan (vrid, platt). */
  ref?: Klossar;
  /** Svaren: klossar, rutor, höjder per plats (vyer) eller tal (antal). */
  alt: (Klossar | number)[];
  /** Höjden per plats, h[y][x] (vy, antal, snitt). */
  h?: number[][];
  hall?: Hall8;
  /** Raden sågen går genom (snitt). */
  k?: number;
  /** Rutnätets kolumner och rader i svaren (vy, snitt). */
  nat?: number[];
  /** Plattans mått och högsta höjden (vyer). */
  nx?: number;
  ny?: number;
  H?: number;
  /** De tre färdiga bilderna (vyer), så att rätt kropp inte behöver skickas. */
  bilder?: Klossar[];
  /** Hålet i kuben (fattas). */
  hal?: Klossar;
  /** Delarna som ska läggas ihop (ihop). */
  delar?: Klossar[];
}

/** Hela uppgiften med facit: i banken, och hos klienten efter svaret. */
export interface Kropp8 extends Kropp8Visad {
  svar: number;
  /** Feltexter per svar, § står för svarets bokstav. De sorter som saknar fältet räknar texten ur bilden. */
  fel?: string[];
  /** Den avvikande kroppen är en spegelbild (udda). */
  sp?: boolean;
  /** Hållet biten skjuts in från (fattas). */
  in?: 'x' | 'y' | 'z';
  /** Delarnas lägen i den färdiga figuren (ihop). */
  lagg?: { q: number; c: Klossar }[];
}

/** Ett steg i förklaringen. Resten av fälten läser bara motorn. */
export interface Steg8 {
  typ: string;
  text: string;
  vag?: unknown[];
}
