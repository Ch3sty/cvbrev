'use client'

/**
 * En figur i artiklarnas figurserier. Ritas på servern som vanligt, men som
 * klientkomponent får sidans data bara figurens form i stället för hela bilden
 * en gång till. Det halverar figurernas vikt i artikeln.
 */

import { ritaFs6 } from '@/lib/figurserierV1/f6/rita'
import type { Fs6Cell } from '@/lib/logicTestV7/types.v7'

export default function Fs6Figur({ c }: { c: Fs6Cell }) {
  return <svg viewBox="0 0 100 100" className="block h-full w-full" data-fs6="" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: ritaFs6(c) }} />
}
