// src/lib/admin/meny.ts
//
// Adminens meny, rum och aktiva rad (skissen 2026-12-29, godkänd av ägaren).
// Adressen är kvar från förra adminen, så sparade länkar fungerar: Kunder
// ligger på /admin/anvandare, Prenumerationer på /admin/intakter och Tester
// på /admin/fragor. Klientsäker: ren data och rena funktioner.

import type { Rum } from '@/lib/rum/rum'

export type AdminIkon = 'oversikt' | 'kunder' | 'pren' | 'vag' | 'trafik' | 'tester' | 'mejl' | 'drift' | 'mer'

export interface AdminSida {
  etikett: string
  href: string
  rum: Rum
  ikon: AdminIkon
}

/** Huvudsidorna, i menyns ordning. */
export const ADMIN_SIDOR: readonly AdminSida[] = [
  { etikett: 'Översikt', href: '/admin', rum: 'tran', ikon: 'oversikt' },
  { etikett: 'Användare', href: '/admin/anvandare', rum: 'cv', ikon: 'kunder' },
  { etikett: 'Prenumerationer', href: '/admin/intakter', rum: 'jobb', ikon: 'pren' },
  { etikett: 'Köp och avhopp', href: '/admin/resan', rum: 'jobb', ikon: 'vag' },
  { etikett: 'Trafik', href: '/admin/trafik', rum: 'brev', ikon: 'trafik' },
  { etikett: 'Tester', href: '/admin/fragor', rum: 'tran', ikon: 'tester' },
  { etikett: 'Mejl', href: '/admin/mejl', rum: 'neutral', ikon: 'mejl' },
  { etikett: 'Drift', href: '/admin/drift', rum: 'neutral', ikon: 'drift' },
]

/** Sidor som finns kvar i sin gamla form och nås längst ner i menyn. */
export const ADMIN_OVRIGT: ReadonlyArray<{ etikett: string; href: string }> = [
  { etikett: 'Köpvägen i detalj', href: '/admin/tratt' },
  { etikett: 'Innehåll', href: '/admin/innehall' },
  { etikett: 'Inställningar', href: '/admin/installningar' },
]

/** Sidorna i bottenmenyn på mobil. Resten ligger under Mer. */
export const ADMIN_MOBIL: readonly AdminSida[] = ADMIN_SIDOR.slice(0, 3)

/** Sidor som ritar sin egen vägg och därför får hela bredden av skalet. */
const EGEN_VAGG = ['/admin/anvandare', '/admin/intakter', '/admin/resan', '/admin/trafik', '/admin/fragor', '/admin/drift']

function ren(pathname: string | null | undefined): string {
  return (pathname ?? '/admin').split('?')[0].replace(/\/+$/, '') || '/admin'
}

/** Exakt träff på /admin, annars sidan eller något under den. */
export function arAktiv(pathname: string | null | undefined, href: string): boolean {
  const p = ren(pathname)
  return href === '/admin' ? p === '/admin' : p === href || p.startsWith(href + '/')
}

export function aktivSida(pathname: string | null | undefined): AdminSida | null {
  return ADMIN_SIDOR.find((s) => arAktiv(pathname, s.href)) ?? null
}

export function rumForAdmin(pathname: string | null | undefined): Rum {
  return aktivSida(pathname)?.rum ?? 'neutral'
}

export function harEgenVagg(pathname: string | null | undefined): boolean {
  const p = ren(pathname)
  return p === '/admin' || EGEN_VAGG.some((x) => p === x || p.startsWith(x + '/'))
}
