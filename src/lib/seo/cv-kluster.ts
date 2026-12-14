/**
 * Titlar och beskrivningar för CV-klustret (docs/plan-seo-cv-kluster-2026-11-17.md,
 * B3, B5 och B6). Reglerna står på ett ställe så att testet
 * (src/lib/seo/__tests__/cv-kluster.test.ts) mäter samma text som sidorna
 * skriver: title högst 60 tecken, description 110 till 158, inga tankstreck,
 * talen ur katalogen.
 */
import { FREE_TEMPLATE_COUNT, TEMPLATE_COUNT, WORD_TEMPLATE_COUNT } from '@/lib/cv/template-antal'
import { MALL_KATALOG } from '@/lib/cv/mallar/katalog'
import type { MallKort } from '@/lib/cv/mallar/kontrakt'

export const TITEL_MAX = 60
export const BESKRIVNING_MIN = 110
export const BESKRIVNING_MAX = 158

/** Första kandidaten som ryms, annars den sista. */
function forstaSomRyms(kandidater: string[], max: number): string {
  return kandidater.find((k) => k.length <= max) ?? kandidater[kandidater.length - 1]
}

/**
 * Yrket i löptext: gemener, men förkortningar står kvar (IT-tekniker,
 * LSS-handläggare, projektledare IT).
 */
export function yrkeILopptext(yrke: string): string {
  return yrke
    .split(/([\s-]+)/)
    .map((del) => (/^[A-ZÅÄÖ]{2,}$/.test(del) ? del : del.toLowerCase()))
    .join('')
}

// ── /cv-mallar/[yrke] (B6) ─────────────────────────────────────────────

export function yrkesmallTitel(namnBestamd: string): string {
  return forstaSomRyms(
    [
      `CV-mall för ${namnBestamd}: välj mall och fyll i, ${FREE_TEMPLATE_COUNT} gratis`,
      `CV-mall för ${namnBestamd}, ${FREE_TEMPLATE_COUNT} gratis`,
      `CV-mall för ${namnBestamd}`,
    ],
    TITEL_MAX,
  )
}

export function yrkesmallBeskrivning(namnBestamd: string): string {
  const bas = `CV-mall för ${namnBestamd} med rubriker för yrket: ${TEMPLATE_COUNT} mallar som läses rätt av rekryteringssystem, ${FREE_TEMPLATE_COUNT} gratis som PDF eller Word.`
  return forstaSomRyms([`${bas} Se vad rekryterare letar efter.`, bas], BESKRIVNING_MAX)
}

// ── /cv-exempel/[yrke] (B6) och piloten (B3) ───────────────────────────

export function exempelTitel(yrke: string): string {
  const y = yrkeILopptext(yrke)
  return forstaSomRyms([`CV-exempel ${y}: färdigt CV att utgå från`, `CV-exempel ${y}: färdigt CV`], TITEL_MAX)
}

export function pilotTitel(yrke: string): string {
  return `CV för ${yrkeILopptext(yrke)}: exempel och mall att fylla i`
}

export function pilotBeskrivning(yrke: string): string {
  const y = yrkeILopptext(yrke)
  const svans = 'Se vad rekryterare letar efter, välj mall och ladda ner gratis som PDF eller Word.'
  return forstaSomRyms(
    [`Färdigt CV-exempel för ${y} och mallar att fylla i. ${svans}`, `CV-exempel för ${y} och mallar att fylla i. ${svans}`],
    BESKRIVNING_MAX,
  )
}

// ── Stilsidorna (B5) ───────────────────────────────────────────────────

export type Stil = 'word' | 'foto' | 'enkla'

/** Mallarna med egenskapen, i katalogens ordning (gratismallarna först). */
export function stilMallar(stil: Stil): readonly MallKort[] {
  if (stil === 'word') return MALL_KATALOG.filter((m) => m.word)
  if (stil === 'foto') return MALL_KATALOG.filter((m) => m.foto)
  return MALL_KATALOG.filter((m) => m.familj === 'en-spalt')
}

export const ANTAL_FOTO = stilMallar('foto').length
export const ANTAL_EN_SPALT = stilMallar('enkla').length
export const ANTAL_FOTO_MED_WORD = stilMallar('foto').filter((m) => m.word).length

export const STIL_SIDOR: Record<Stil, { path: string; titel: string; beskrivning: string; h1: string; kort: string }> = {
  word: {
    path: '/cv-mallar/word',
    titel: `CV-mall i Word: ${WORD_TEMPLATE_COUNT} mallar att fylla i och ladda ner`,
    beskrivning: `CV-mallar i Word med dina uppgifter redan på plats: ${WORD_TEMPLATE_COUNT} mallar som .docx, Linne och Björk gratis. Fyll i online, ladda ner Word-filen och ändra vidare.`,
    h1: 'CV-mallar i Word att fylla i och ladda ner',
    kort: 'CV-mallar i Word',
  },
  foto: {
    path: '/cv-mallar/foto',
    titel: `CV-mall med bild: ${ANTAL_FOTO} mallar med plats för foto`,
    beskrivning: `CV-mallar med bild: ${ANTAL_FOTO} mallar med fotoplats, Björk gratis. Fyll i CV:t online, lägg till ditt foto i kontot och ladda ner som PDF${
      ANTAL_FOTO_MED_WORD > 0 ? ' eller Word' : ''
    }.`,
    h1: 'CV-mallar med plats för bild',
    kort: 'CV-mallar med bild',
  },
  enkla: {
    path: '/cv-mallar/enkla',
    titel: `Enkel CV-mall: ${ANTAL_EN_SPALT} lugna mallar i en spalt, ${FREE_TEMPLATE_COUNT} gratis`,
    beskrivning: `Enkla CV-mallar i en spalt som rekryteringssystemen läser rätt: ${ANTAL_EN_SPALT} mallar med standardrubriker, Linne och Björk gratis som PDF eller Word.`,
    h1: 'Enkla CV-mallar i en spalt',
    kort: 'Enkla CV-mallar',
  },
}

// ── /cv-mallar (B4) och /exempel (B7) ──────────────────────────────────

export const CV_MALLAR_BESKRIVNING = `CV-mallar för svenska jobb: ${TEMPLATE_COUNT} mallar att fylla i och ladda ner som PDF eller Word, ${FREE_TEMPLATE_COUNT} av dem gratis. Ladda upp ditt CV och se det i mallarna direkt.`

// ── Yrkessidorna i SEO-svepet december 2026 (avstämningen avsnitt 3.3) ──

/**
 * Yrket som det står i titel och H1, när datans namn inte är det folk söker
 * på: sammanslagna synonymer (5.1), äldreboende som tar äldrevården (4.3) och
 * namn med versaler som inte är förkortningar.
 */
export const TITEL_YRKE: Record<string, string> = {
  hemtjanstpersonal: 'hemtjänst',
  kundtjanstmedarbetare: 'kundtjänst',
  aldreboende: 'äldreboende och äldrevård',
  'servitris-restaurangbitrade': 'servitris och restaurangbiträde',
  boendestod: 'boendestödjare',
  'devops-engineer': 'DevOps engineer',
}

/** Yrket i titel, H1 och löptext för en slug. */
export function titelYrke(slug: string, yrke: string): string {
  return TITEL_YRKE[slug] ?? yrkeILopptext(yrke)
}

/** Situationssidorna (3.3): titeln får ett tillägg som säger situationen. */
export const SITUATION: Record<string, { cv: string; brev: string }> = {
  student: { cv: 'för extrajobb', brev: 'och tips för extrajobb' },
  gymnasieelev: { cv: 'för första jobbet', brev: 'för första jobbet' },
}

export function cvYrkesTitel(slug: string, yrke: string): string {
  const y = titelYrke(slug, yrke)
  const s = SITUATION[slug]
  if (s) return forstaSomRyms([`CV för ${y}: exempel och mall ${s.cv}`, `CV för ${y}: exempel och mall`], TITEL_MAX)
  return forstaSomRyms([`CV för ${y}: exempel och mall att fylla i`, `CV för ${y}: exempel och mall`], TITEL_MAX)
}

export function cvYrkesH1(slug: string, yrke: string): string {
  return `CV för ${titelYrke(slug, yrke)}: exempel och mall`
}

/** Beskrivningar som är skrivna för hand i avstämningen (3.2). */
const CV_BESKRIVNING_EGEN: Record<string, string> = {
  larare:
    'CV för lärare med legitimation, ämnen och årskurser överst. Färdigt exempel med rekryterarens kommentarer, välj mall och ladda ner gratis som PDF eller Word.',
}

/** 110 till 158 tecken, yrket i första halvan, en detalj ur exemplet. */
export function cvYrkesBeskrivning(slug: string, yrke: string, detalj: string): string {
  if (CV_BESKRIVNING_EGEN[slug]) return CV_BESKRIVNING_EGEN[slug]
  const y = titelYrke(slug, yrke)
  return forstaSomRyms(
    [
      `CV för ${y} med ${detalj}. Färdigt exempel med rekryterarens kommentarer, välj mall och ladda ner gratis som PDF eller Word.`,
      `CV för ${y} med ${detalj}. Färdigt exempel med rekryterarens kommentarer, välj mall och ladda ner som PDF eller Word.`,
      `CV för ${y} med ${detalj}. Färdigt exempel med rekryterarens kommentarer och mallar att fylla i.`,
    ],
    BESKRIVNING_MAX,
  )
}
