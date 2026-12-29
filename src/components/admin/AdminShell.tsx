'use client'

/**
 * Adminskalet (skissen 2026-12-29, godkänd av ägaren).
 *
 * Samma formspråk som inloggat: 248 px sidomeny på papper, sidans rum som
 * data-rum och en vägg överst. Omritade sidor ritar väggen själva
 * (AdminVagg) och får hela bredden. De andra får en liten vägg med sidans
 * namn och en kolumn på 960 px, så att de ser hela ut tills de görs om.
 *
 * Under lg finns en bottenmeny med de tre viktigaste sidorna och Mer, som
 * öppnar hela menyn som ett ark.
 *
 * Behörigheten kontrolleras i layouten, på servern, innan något renderas.
 */

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import Sheet from '@/components/shell/Sheet'
import Vagg from '@/components/rum/Vagg'
import AdminIkonen from './ny/Ikoner'
import LamnaAdmin from './ny/LamnaAdmin'
import { ADMIN_MOBIL, ADMIN_OVRIGT, ADMIN_SIDOR, aktivSida, arAktiv, harEgenVagg, rumForAdmin } from '@/lib/admin/meny'

const RAD = 'flex h-12 items-center gap-3 rounded-xl px-3 text-[15px] font-semibold'
const SMA = 'flex h-11 items-center rounded-xl px-3 text-sm font-medium'

function Meny({ pathname, onNavigera }: { pathname: string; onNavigera?: () => void }) {
  return (
    <nav aria-label="Adminmeny" className="flex flex-1 flex-col gap-1">
      {ADMIN_SIDOR.map((s) => {
        const aktiv = arAktiv(pathname, s.href)
        return (
          <Link
            key={s.href}
            href={s.href}
            prefetch={false}
            onClick={onNavigera}
            aria-current={aktiv ? 'page' : undefined}
            className={`${RAD} ${aktiv ? 'bg-ton text-ton-ink' : 'text-ink-1 hover:bg-papper-2'}`}
          >
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-[10px] ${
                aktiv ? 'bg-rum text-white' : 'bg-papper-2 text-ink-3'
              }`}
            >
              <AdminIkonen namn={s.ikon} />
            </span>
            {s.etikett}
          </Link>
        )
      })}
      <div className="mt-6 flex flex-col gap-0.5">
        {ADMIN_OVRIGT.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            prefetch={false}
            onClick={onNavigera}
            aria-current={arAktiv(pathname, s.href) ? 'page' : undefined}
            className={`${SMA} ${arAktiv(pathname, s.href) ? 'bg-ton text-ton-ink' : 'text-ink-2 hover:bg-papper-2'}`}
          >
            {s.etikett}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/admin'
  const [menyOppen, setMenyOppen] = useState(false)
  const sida = aktivSida(pathname)
  const namn = sida?.etikett ?? ADMIN_OVRIGT.find((s) => arAktiv(pathname, s.href))?.etikett ?? 'Admin'
  const iMobilmenyn = ADMIN_MOBIL.some((s) => arAktiv(pathname, s.href))

  // Ett sidbyte stänger arket, även när någon backar i webbläsaren.
  useEffect(() => setMenyOppen(false), [pathname])

  return (
    <div data-rum={rumForAdmin(pathname)} className="flex h-dvh overflow-hidden bg-golv text-ink-1">
      <aside className="hidden w-[248px] shrink-0 flex-col overflow-y-auto border-r border-kant bg-papper p-3 lg:flex">
        <p className="flex items-center gap-2 px-3 pb-5 pt-2.5">
          <span className="font-display text-lg font-extrabold tracking-[-.02em]">Jobbcoach.ai</span>
          <span className="rounded-lg bg-papper-2 px-2 py-0.5 text-xs font-semibold text-ink-2">Admin</span>
        </p>
        <Link
          href="/dashboard"
          prefetch={false}
          className="mb-4 flex h-11 items-center gap-2.5 rounded-xl border border-kant px-3 text-sm font-semibold text-ink-1 hover:bg-papper-2"
        >
          <AdminIkonen namn="ut" size={18} />
          Lämna admin
        </Link>
        <Meny pathname={pathname} />
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto pb-[calc(var(--bottom-nav-h)+16px)] lg:pb-10">
        {harEgenVagg(pathname) ? (
          children
        ) : (
          <>
            <Vagg tat>
              <div className="flex h-[60px] items-center justify-between gap-4 lg:h-[72px]">
                <p className="min-w-0 truncate font-display text-[15px] font-bold tracking-[-.01em] text-vagg-ink">{namn}</p>
                <LamnaAdmin />
              </div>
            </Vagg>
            <div className="mx-auto w-full max-w-[960px] px-4 py-6 sm:px-8 sm:py-8">{children}</div>
          </>
        )}
      </main>

      <nav
        aria-label="Adminmeny"
        className="fixed inset-x-0 bottom-0 z-40 grid h-[var(--bottom-nav-h)] grid-cols-4 border-t border-kant bg-papper px-1 pb-[env(safe-area-inset-bottom)] pt-1.5 lg:hidden"
      >
        {ADMIN_MOBIL.map((s) => {
          const aktiv = arAktiv(pathname, s.href)
          return (
            <Link
              key={s.href}
              href={s.href}
              prefetch={false}
              aria-current={aktiv ? 'page' : undefined}
              className={`flex flex-col items-center gap-[3px] text-[11px] leading-[13px] ${aktiv ? 'font-semibold text-ink-1' : 'font-medium text-ink-3'}`}
            >
              <span className={`inline-flex h-[30px] w-14 items-center justify-center rounded-full ${aktiv ? 'bg-ton text-ton-ink' : ''}`}>
                <AdminIkonen namn={s.ikon} size={22} />
              </span>
              {s.etikett}
            </Link>
          )
        })}
        <button
          type="button"
          onClick={() => setMenyOppen(true)}
          aria-expanded={menyOppen}
          className={`flex flex-col items-center gap-[3px] text-[11px] leading-[13px] ${iMobilmenyn ? 'font-medium text-ink-3' : 'font-semibold text-ink-1'}`}
        >
          <span className={`inline-flex h-[30px] w-14 items-center justify-center rounded-full ${iMobilmenyn ? '' : 'bg-ton text-ton-ink'}`}>
            <AdminIkonen namn="mer" size={22} />
          </span>
          Mer
        </button>
      </nav>

      <Sheet open={menyOppen} onClose={() => setMenyOppen(false)} title="Meny">
        <Meny pathname={pathname} onNavigera={() => setMenyOppen(false)} />
      </Sheet>
    </div>
  )
}
