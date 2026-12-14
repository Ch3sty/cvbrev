/**
 * Titlar, H1 och beskrivningar för brevexemplen per yrke
 * (/personligt-brev-exempel/[yrke]), SEO-svepet december 2026
 * (docs/seo-avstamning-2026-12-14.md, avsnitt 3.1 och 3.3). Motsvarigheten
 * till CV-delen i cv-kluster.ts: titlarna genereras här, inte ur datan, och
 * testet mäter samma text som sidorna skriver.
 */
import { BESKRIVNING_MAX, SITUATION, TITEL_MAX, titelYrke } from './cv-kluster'

function forstaSomRyms(kandidater: string[], max: number): string {
  return kandidater.find((k) => k.length <= max) ?? kandidater[kandidater.length - 1]
}

export function brevYrkesTitel(slug: string, yrke: string): string {
  const y = titelYrke(slug, yrke)
  const s = SITUATION[slug]
  const kandidater = s
    ? [`Personligt brev ${y}: exempel ${s.brev}`, `Personligt brev ${y}: exempel och tips`, `Personligt brev ${y}: exempel`]
    : [`Personligt brev ${y}: exempel och tips`, `Personligt brev ${y}: exempel`]
  return forstaSomRyms(kandidater, TITEL_MAX)
}

export function brevYrkesH1(slug: string, yrke: string): string {
  return `Personligt brev för ${titelYrke(slug, yrke)}: exempel`
}

/** Beskrivningar som är skrivna för hand i avstämningen (3.1). */
const BREV_BESKRIVNING_EGEN: Record<string, string> = {
  student:
    'Personligt brev för student som söker extrajobb vid sidan av studierna: färdigt exempel med rekryterarens kommentarer och tips om hur kurser blir erfarenhet.',
}

export function brevYrkesBeskrivning(slug: string, yrke: string, detalj: string): string {
  if (BREV_BESKRIVNING_EGEN[slug]) return BREV_BESKRIVNING_EGEN[slug]
  const y = titelYrke(slug, yrke)
  return forstaSomRyms(
    [
      `Personligt brev för ${y}: färdigt exempel som visar ${detalj}, med rekryterarens kommentarer och tips för din egen ansökan.`,
      `Personligt brev för ${y}: färdigt exempel som visar ${detalj}, med rekryterarens kommentarer och tips.`,
      `Personligt brev för ${y}: exempel som visar ${detalj}, med rekryterarens kommentarer.`,
    ],
    BESKRIVNING_MAX,
  )
}
