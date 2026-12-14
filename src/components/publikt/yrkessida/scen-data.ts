/**
 * Mallarna i yrkessidans remsa, räknade på servern ur katalogen
 * (src/lib/cv/mallar/katalog.ts). Samma 40 för CV och brev; brevet har sina
 * egna miniatyrer. Remsans sex följer skissen: Linne och Björk först.
 */
import { MALL_KATALOG, FORVALD_MALL_ID, mallBild } from '@/lib/cv/mallar/katalog'
import { MINIATYR_BREDD, MINIATYR_HOJD, brevMiniatyrSrc } from '@/components/publikt/brevmallar'
import type { ScenMall } from './YrkesScen'

export const URVAL = ['linne', 'bjork', 'kalksten', 'koppar', 'granit', 'terrakotta'] as const

export const FORVAL = FORVALD_MALL_ID

export function scenMallar(typ: 'cv' | 'brev'): ScenMall[] {
  return MALL_KATALOG.map((m) => ({
    id: m.id,
    namn: m.namn,
    niva: m.niva,
    word: m.word,
    bild: typ === 'brev' ? brevMiniatyrSrc(m.id) : mallBild(m.id).stor,
    bredd: typ === 'brev' ? MINIATYR_BREDD : 300,
    hojd: typ === 'brev' ? MINIATYR_HOJD : 424,
  }))
}
