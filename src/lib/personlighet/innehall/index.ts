/**
 * Personlighetsresultatets innehåll. Datan genereras ur innehållsfilerna
 * (scripts/personlighet/importera-innehall.ts); den här filen bara samlar.
 */

export * from './typer'
export { NIVAER, ANDRA_SIDAN_SOM_DE_FLESTA } from './nivaer.data'
export { FRAGOR } from './fragor.data'
export { FARGER, MITTEMELLAN, TVA_FARGER, DELAR, SKILJER_KORT } from './farger.data'
export { YRKESOMRADEN, DRAG_FRASER, DEL_SVARREDO_FRASER, GRATIS_MAPPNING } from './yrkesomraden.data'

import { YRKESOMRADEN } from './yrkesomraden.data'

/** Antalet yrkesområden med källa. Talet {21} i texterna läses alltid härifrån. */
export const ANTAL_YRKESOMRADEN = YRKESOMRADEN.length

/** Under 15 visas inte Premiumlöfte 2 (spec 3.10). */
export const VISA_YRKESLOFTE = ANTAL_YRKESOMRADEN >= 15
