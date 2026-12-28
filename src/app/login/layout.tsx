import type { Metadata } from 'next'

/**
 * Egen title och noindex, follow (teknisk SEO 2026-12-28, punkt 4): sidan
 * hade startsidans title och visades i sök. Inloggningen är ingen sida att
 * ranka på, men länkarna på den följs.
 */
export const metadata: Metadata = {
  title: 'Logga in | Jobbcoach.ai',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.jobbcoach.ai/login' },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children
}
