import type { Metadata } from 'next'

/**
 * Appens startskärm, ingen sida att ranka på: noindex, follow
 * (teknisk SEO 2026-12-28, punkt 4).
 */
export const metadata: Metadata = {
  robots: { index: false, follow: true },
}

export default function AppStartLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
