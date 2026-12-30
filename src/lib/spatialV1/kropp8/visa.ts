// Vad klienten får se av en uppgift i bankversion 8. Allt som avslöjar svaret
// (svar, fel, sp, in, lagg) stannar på servern tills hon har svarat.
import { vyC } from './motor';
import type { Hall8, Kropp8, Kropp8Visad } from './typer';

/** Hela uppgiften med svaren i visad ordning. */
export function vrid8(q: Kropp8, p: readonly number[]): Kropp8 {
  return { ...q, alt: p.map((o) => q.alt[o]), svar: p.indexOf(q.svar), ...(q.fel ? { fel: p.map((o) => q.fel![o]) } : {}) };
}

export function visa8(q: Kropp8, p: readonly number[]): Kropp8Visad {
  const { sort, ref, h, hall, k, nat, nx, ny, H, hal, delar } = q;
  const ut: Kropp8Visad = { sort, ref, alt: p.map((o) => q.alt[o]), h, hall, k, nat, nx, ny, H, hal, delar };
  if (sort === 'vyer') ut.bilder = (['upp', 'fram', 'hoger'] as Hall8[]).map((x) => vyC(q.alt[q.svar] as number[][], x, H!));
  return Object.fromEntries(Object.entries(ut).filter(([, v]) => v !== undefined)) as unknown as Kropp8Visad;
}
