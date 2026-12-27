/**
 * Testtyperna i artikelarkivet (2026-12-27). Testartiklarna har sökords-
 * etiketter som inte delas mellan artiklarna, så de automatiska ämnes-
 * knapparna fick aldrig någon knapp för testerna. Fältet `testtyp` i
 * artikelns frontmatter ger en fast rad knappar i arkivet och ett filter
 * med ?testtyp=.
 *
 * Fältet läses bara här, av arkivet. Artikelsidan läser det inte och det
 * följer inte med i getAllPostsMeta, så inget på artikelsidorna ändras.
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export const TESTTYPER = ['logiktest', 'personlighetstest', 'numeriskt-verbalt', 'myndighetsprov', 'resultat'] as const
export type Testtyp = (typeof TESTTYPER)[number]

export function arTesttyp(v: unknown): v is Testtyp {
  return typeof v === 'string' && (TESTTYPER as readonly string[]).includes(v)
}

export const TESTTYP_INFO: Readonly<Record<Testtyp, { namn: string; ingress: string; lank: { text: string; href: string } }>> = {
  logiktest: {
    namn: 'Logiktest och matriser',
    ingress:
      'Matriser, figurserier och slutledning, och hur logiktesten från Assessio, Alva Labs, Aon och Talogy är uppbyggda.',
    lank: { text: 'Prova fem matrisuppgifter', href: '/verktyg/rekryteringstester/prova' },
  },
  personlighetstest: {
    namn: 'Personlighetstest',
    ingress:
      'MAP, Alva Labs och Aons personlighetstest, femfaktormodellen och färgmodellerna. Vad testen mäter och vad arbetsgivaren får se av dina svar.',
    lank: { text: 'Gör personlighetstestet', href: '/verktyg/personlighetstest' },
  },
  'numeriskt-verbalt': {
    namn: 'Numeriskt, verbalt och spatialt',
    ingress:
      'Talserier, tabeller och procent, ordförståelse och läsförståelse, och rotationsuppgifter där du vrider former i huvudet.',
    lank: { text: 'Prova fem numeriska uppgifter', href: '/verktyg/rekryteringstester/prova?typ=numerisk' },
  },
  myndighetsprov: {
    namn: 'Myndighetsprov',
    ingress:
      'I-provet vid mönstringen och antagningen till polisutbildningen, kraven för att bli polis och testerna som statliga arbetsgivare använder.',
    lank: { text: 'Prova en uppgift ur varje deltest i I-provet', href: '/verktyg/rekryteringstester/prova?typ=iprov' },
  },
  resultat: {
    namn: 'Resultat och tolkning',
    ingress:
      'Var testerna kommer in i en rekrytering, vad stanine och percentil betyder och vad du kan fråga rekryteraren om ditt resultat.',
    lank: { text: 'Se alla prov i testhubben', href: '/verktyg/rekryteringstester' },
  },
}

const artiklar = path.join(process.cwd(), 'content/artiklar')

/** Slug till testtyp för artiklarna som har fältet. */
export function testtypPerSlug(): Record<string, Testtyp> {
  const ut: Record<string, Testtyp> = {}
  try {
    for (const fil of fs.readdirSync(artiklar)) {
      if (!fil.endsWith('.mdx')) continue
      const { data } = matter(fs.readFileSync(path.join(artiklar, fil), 'utf8'))
      if (arTesttyp(data.testtyp)) ut[fil.replace(/\.mdx$/, '')] = data.testtyp
    }
  } catch (error) {
    console.error('Kunde inte läsa testtyperna:', error)
  }
  return ut
}
