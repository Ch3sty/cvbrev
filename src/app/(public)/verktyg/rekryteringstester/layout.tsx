import type { Metadata } from 'next'
import { GRUNDNIVAN_ALLA } from '@/lib/plans/gratis-copy'

export const metadata: Metadata = {
  title:
    'Rekryteringstester och begåvningstest: öva gratis online',
  description:
    // Titel och description enligt SEO-avstämningen 1.4. Titeln bytt 2026-12-15 på ägarens beslut.
    'Öva på rekryteringstester gratis: gör ett begåvningstest direkt på sidan utan konto och se nivå och andel rätt. Matris, verbalt, numeriskt med flera.',
  keywords: [
    'rekryteringstester',
    'logiska tester',
    'logiska tester gratis',
    'matrislogik',
    'verbalt resonemang test',
    'numeriskt resonemang test',
    'öva rekryteringstester',
    'shl test',
    'cut-e test',
    'assessio',
    'logiskt tänkande test',
    'tester vid rekrytering',
  ],
  openGraph: {
    title:
      'Rekryteringstester gratis: matrislogik, verbalt och numeriskt resonemang',
    description:
      `Träna på rekryteringstester i samma format som SHL och Cut-e. Gratis: ${GRUNDNIVAN_ALLA}, rapport direkt efter varje pass.`,
    url: 'https://www.jobbcoach.ai/verktyg/rekryteringstester',
    siteName: 'Jobbcoach.ai',
    type: 'website',
    locale: 'sv_SE',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Rekryteringstester gratis: matrislogik, verbalt och numeriskt resonemang',
    description:
      `Träna på rekryteringstester i samma format som SHL och Cut-e. Gratis: ${GRUNDNIVAN_ALLA}.`,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.jobbcoach.ai/verktyg/rekryteringstester',
  },
}

export default function RekryteringstesterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
