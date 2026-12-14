/**
 * Det som är gemensamt för yrkessidorna i SEO-svepet december 2026
 * (docs/seo-avstamning-2026-12-14.md, 3.3, 5.1, 5.3 och 5.7): titel, H1 och
 * description med backning per sida, frågorna, de sammanslagna yrkena och
 * sidornas ändringsdatum. Ren data och rena funktioner; testas i
 * src/lib/seo/__tests__/yrkessida.test.ts.
 */
import { cvYrkesBeskrivning, cvYrkesH1, cvYrkesTitel } from './cv-kluster'
import { brevYrkesBeskrivning, brevYrkesH1, brevYrkesTitel } from './brev-kluster'
import { backad } from './titel-undantag'
import { YRKES_TEXT } from './yrkessida-text'

export type Dok = 'cv' | 'brev'

/**
 * Sammanslagningarna (5.1): källan omdirigeras till målet i ett hopp och har
 * ingen egen sida, ingen sajtkartepost och ingen exempeldata kvar.
 */
export const SAMMANSLAGNA_YRKEN: Record<Dok, Record<string, string>> = {
  cv: { hemtjanst: 'hemtjanstpersonal', kundtjanst: 'kundtjanstmedarbetare', stadare: 'lokalvardare' },
  brev: { hemtjanst: 'hemtjanstpersonal', kundtjanst: 'kundtjanstmedarbetare', stadare: 'lokalvardare' },
}

/**
 * Yrkessidornas ändringsdatum: dagen då svepet skrev om sidorna. Samma datum
 * står på förtroenderaden, i Article-schemats dateModified och i sajtkartans
 * lastModified. Sätts om till pushdagen om pushen sker senare än så.
 */
export const YRKESSIDOR_ANDRAD = '2026-12-15'

export interface Rubriker {
  titel: string
  h1: string
  beskrivning: string
}

export function cvRubriker(slug: string, yrke: string): Rubriker {
  const b = backad('cv', slug)
  if (b) return b
  const t = YRKES_TEXT[slug]
  return {
    titel: cvYrkesTitel(slug, yrke),
    h1: cvYrkesH1(slug, yrke),
    beskrivning: cvYrkesBeskrivning(slug, yrke, t?.cvDetalj ?? 'rekryterarens kommentarer'),
  }
}

export function brevRubriker(slug: string, yrke: string): Rubriker {
  const b = backad('brev', slug)
  if (b) return b
  const t = YRKES_TEXT[slug]
  return {
    titel: brevYrkesTitel(slug, yrke),
    h1: brevYrkesH1(slug, yrke),
    beskrivning: brevYrkesBeskrivning(slug, yrke, t?.brevDetalj ?? 'hur du skriver för yrket'),
  }
}

// ── Frågorna (5.3) ──────────────────────────────────────────────────────

export interface Fraga {
  q: string
  a: string
}

/** Fyra per CV-sida, tre per brevsida. */
export const FAQ_ANTAL: Record<Dok, number> = { cv: 4, brev: 3 }

/**
 * Frågor som ställs likadant för alla yrken: längd, foto, luckor, personuppgifter,
 * rekryteringssystem och nyckelord, brevet som sådant, lön och referenser. De
 * hör hemma i guiderna, inte på 178 yrkessidor (avstämningen 5.3).
 */
const ALLMAN = new RegExp(
  [
    'hur l[åa]ngt?\\b',
    'hur lång ',
    'hur många sidor',
    'profilbild',
    '\\bfoto\\b',
    '\\bbild\\b',
    'luckor',
    'personlig information',
    'personnummer',
    '\\bats\\b',
    'rekryteringssystem',
    'nyckelord',
    'löneförväntning',
    'lönekrav',
    '\\blön\\b',
    'referenser',
    'behöver jag (ett )?personligt brev',
    'lista alla arbetsgivare',
    'varför jag lämnar',
    'vad ska (finnas|stå) med',
    'mall\\b',
    'mallen',
    'word',
    'pdf',
  ].join('|'),
  'i',
)

export function arAllmanFraga(q: string): boolean {
  return ALLMAN.test(q)
}

function normalisera(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

/**
 * Frågorna på sidan: yrkets egna ur exempeldatan först, sedan mallsidans,
 * utan allmänna frågor och utan dubbletter. Har yrket färre egna frågor än
 * antalet får sidan färre (5.3: "Har ett yrke inget eget att fråga om får
 * det färre").
 */
export function valjFragor(typ: Dok, ...kallor: Fraga[][]): Fraga[] {
  const ut: Fraga[] = []
  const sett = new Set<string>()
  for (const f of kallor.flat()) {
    if (!f.q?.trim() || !f.a?.trim()) continue
    const n = normalisera(f.q)
    if (sett.has(n) || arAllmanFraga(f.q)) continue
    sett.add(n)
    ut.push(f)
    if (ut.length === FAQ_ANTAL[typ]) break
  }
  return ut
}
