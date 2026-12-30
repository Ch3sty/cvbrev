'use client'

/**
 * Sökfältet i kundlistan (id="sok", dit väggens sökknapp på mobil leder).
 * Visar träffar medan man skriver. Enter visar hela listan.
 */

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminIkonen from '@/components/admin/ny/Ikoner'
import KundAvatar from '@/components/admin/ny/KundAvatar'
import { datumKort, kronor } from '@/lib/admin/tomt'

interface Traffar {
  kunder: { id: string; namn: string | null; epost: string | null }[]
  kvitton: { id: string; kund: string; namn: string | null; tid: string; belopp: number }[]
  kvittonFel: boolean
}

export default function SokFalt({ sok }: { sok: string }) {
  const router = useRouter()
  const [text, setText] = useState(sok)
  const [traffar, setTraffar] = useState<Traffar | null>(null)
  const [fel, setFel] = useState(false)
  const [oppen, setOppen] = useState(false)
  const ram = useRef<HTMLDivElement>(null)

  useEffect(() => setText(sok), [sok])

  useEffect(() => {
    const q = text.trim()
    if (!oppen || q.length < 2) {
      setTraffar(null)
      return
    }
    const avbryt = new AbortController()
    const t = setTimeout(() => {
      fetch(`/api/admin/kunder/sok?q=${encodeURIComponent(q)}`, { signal: avbryt.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((d: Traffar) => {
          setTraffar(d)
          setFel(false)
        })
        .catch((e: unknown) => {
          if ((e as { name?: string }).name !== 'AbortError') setFel(true)
        })
    }, 250)
    return () => {
      clearTimeout(t)
      avbryt.abort()
    }
  }, [text, oppen])

  const visa = oppen && text.trim().length >= 2 && (traffar !== null || fel)

  return (
    <div
      ref={ram}
      className="relative"
      onBlur={(e) => {
        if (!ram.current?.contains(e.relatedTarget as Node | null)) setOppen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOppen(false)
      }}
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          setOppen(false)
          const q = text.trim()
          router.push(q ? `/admin/anvandare?sok=${encodeURIComponent(q)}` : '/admin/anvandare')
        }}
      >
        <label className="flex h-12 items-center gap-2.5 rounded-xl border border-kant-stark bg-papper px-3.5 text-ink-3 focus-within:border-rum focus-within:ring-1 focus-within:ring-[color:var(--rum)]">
          <AdminIkonen namn="sok" size={18} />
          <span className="sr-only">Sök på namn, e-post eller belopp</span>
          <input
            id="sok"
            type="search"
            value={text}
            autoComplete="off"
            onFocus={() => setOppen(true)}
            onChange={(e) => {
              setText(e.target.value)
              setOppen(true)
            }}
            placeholder="Sök på namn, e-post eller belopp"
            className="w-full min-w-0 scroll-mt-24 bg-transparent text-[15px] text-ink-1 placeholder:text-ink-3 focus:outline-none"
          />
        </label>
      </form>

      {visa ? (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-20 max-h-[60dvh] overflow-y-auto rounded-2xl border border-kant bg-papper p-4 shadow-svav">
          {fel || !traffar ? (
            <p className="text-sm text-ink-2">Sökningen svarade inte. Tryck Enter för att söka i listan.</p>
          ) : (
            <>
              <p className="text-[13px] font-semibold text-ink-3">Användare</p>
              {traffar.kunder.length === 0 ? <p className="mt-1.5 text-sm text-ink-2">Inga träffar</p> : null}
              <ul>
                {traffar.kunder.map((k) => (
                  <li key={k.id}>
                    <Link href={`/admin/anvandare/${k.id}`} prefetch={false} className="-mx-2 flex min-h-14 items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-papper-2">
                      <KundAvatar id={k.id} namn={k.namn} epost={k.epost} storlek={36} />
                      <span className="min-w-0">
                        <span className="block truncate font-display text-[15px] font-bold text-ink-1">{k.namn || k.epost || 'Utan namn'}</span>
                        {k.namn ? <span className="block truncate text-[13px] text-ink-2">{k.epost}</span> : null}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13px] font-semibold text-ink-3">Kvitton, 90 dagar</p>
              {traffar.kvitton.length === 0 ? (
                <p className="mt-1.5 text-sm text-ink-2">{traffar.kvittonFel ? 'Stripe svarar inte just nu' : 'Inga träffar'}</p>
              ) : null}
              <ul>
                {traffar.kvitton.map((k) => (
                  <li key={k.id}>
                    <Link href={`/admin/anvandare/${k.kund}#kop`} prefetch={false} className="-mx-2 flex min-h-14 items-center justify-between gap-3 rounded-xl px-2 py-1.5 hover:bg-papper-2">
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold text-ink-1">{datumKort(k.tid)}</span>
                        <span className="block truncate text-[13px] text-ink-2">{k.namn}</span>
                      </span>
                      <span className="shrink-0 font-display text-tal-rad text-ink-1">{kronor(k.belopp)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : null}
    </div>
  )
}
