/**
 * Dela ditt resultat (skissen C6, P6). Kortet visas när resultatsidan gett
 * vyn delningens data (polorden att välja bland och färgen); knappen
 * öppnar delningsdialogen (G1, G1b).
 */

import { DelaKort } from '../delning/DelaKnappar'
import type { VyDelning } from './vy'

export default function Dela({ delning }: { delning?: VyDelning }) {
  if (!delning) return null
  return <DelaKort delning={delning} />
}
