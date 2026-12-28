import type { Metadata } from 'next'

/**
 * Egen title och noindex, follow (teknisk SEO 2026-12-28, punkt 4): sidan
 * hade startsidans title och visades i sök, också som /register?borja=jobb.
 * Canonical utan frågesträng.
 */
export const metadata: Metadata = {
  title: 'Skapa konto | Jobbcoach.ai',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.jobbcoach.ai/register' },
}

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children
}
