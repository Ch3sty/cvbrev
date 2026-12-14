'use client'

/**
 * Filtren över ett mallgalleri (skissen del B, SEO-avstämningen 2.2 punkt 4).
 * Bara de filter som har en egen sida är länkar (Word, Foto och Enkla, till
 * stilsidorna under /cv-mallar). Övriga är knappar utan adress som döljer
 * kort i listan med id listaId: inga ?filter=-adresser uppstår.
 * Ett filter med antalet 0 visas inte.
 */
import Link from 'next/link'
import { useEffect, useState } from 'react'
import './galleri.css'

export interface FilterVal {
  id: string
  namn: string
  antal: number
  /** Egen sida: filtret blir en länk dit. */
  href?: string
}

export function GalleriFilter({
  val,
  listaId,
  etikett = 'Filtrera mallarna',
  mork = true,
}: {
  val: readonly FilterVal[]
  listaId: string
  etikett?: string
  /** På sidans mörka vägg (hjälten). */
  mork?: boolean
}) {
  const [aktiv, setAktiv] = useState('alla')

  useEffect(() => {
    const lista = document.getElementById(listaId)
    if (!lista) return
    lista.querySelectorAll<HTMLElement>('[data-f]').forEach((el) => {
      el.hidden = aktiv !== 'alla' && !(el.dataset.f ?? '').split(' ').includes(aktiv)
    })
    lista.classList.toggle('gk-filtrerad', aktiv !== 'alla')
  }, [aktiv, listaId])

  return (
    <nav className={`gk-filter ${mork ? 'gk-filter-mork' : ''}`.trim()} aria-label={etikett}>
      {val
        .filter((f) => f.antal > 0)
        .map((f) =>
          f.href ? (
            <Link key={f.id} href={f.href} data-cta-klick={f.href}>
              {f.namn} <b>{f.antal}</b>
            </Link>
          ) : (
            <button
              key={f.id}
              type="button"
              aria-pressed={aktiv === f.id}
              onClick={() => {
                setAktiv(f.id)
                if (f.id !== 'alla') document.getElementById(listaId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              {f.namn} <b>{f.antal}</b>
            </button>
          ),
        )}
    </nav>
  )
}
