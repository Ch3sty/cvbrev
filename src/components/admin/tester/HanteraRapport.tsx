'use client'

/** Markera rapporterna på en fråga som klara. */

import { useRouter } from 'next/navigation'
import { useRef, useState, useTransition } from 'react'
import { KNAPP_PRIMAR } from '@/components/shell/knappar'
import { UTFALL, type Utfall } from './berakning'

export default function HanteraRapport({ ids }: { ids: string[] }) {
  const router = useRouter()
  const [utfall, setUtfall] = useState<Utfall | null>(null)
  const [sparar, setSparar] = useState(false)
  const [fel, setFel] = useState<string | null>(null)
  const [laddar, startaLaddning] = useTransition()
  // Samma nyckel när servern inte svarade, så att ett sparat tryck inte görs
  // om. Ett tydligt nej från servern eller ett nytt val ger en ny.
  const nyckel = useRef<string | null>(null)

  async function spara() {
    if (!utfall || sparar) return
    setSparar(true)
    setFel(null)
    nyckel.current ??= crypto.randomUUID()
    try {
      const svar = await fetch('/api/admin/fragor/rapporter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids, utfall, nyckel: nyckel.current }),
      })
      if (svar.ok) {
        startaLaddning(() => router.refresh())
      } else {
        const data = (await svar.json().catch(() => null)) as { error?: string } | null
        nyckel.current = null
        setFel(data?.error ?? 'Det gick inte att spara. Försök igen.')
      }
    } catch {
      setFel('Servern svarade inte. Försök igen.')
    } finally {
      setSparar(false)
    }
  }

  const upptagen = sparar || laddar
  return (
    <form
      className="mt-3"
      onSubmit={(e) => {
        e.preventDefault()
        void spara()
      }}
    >
      <fieldset disabled={upptagen}>
        <legend className="text-[15px] font-semibold text-ink-1">Hur blev det med frågan?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {UTFALL.map((u) => (
            <label
              key={u.nyckel}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2 text-sm font-medium text-ink-1 ${
                utfall === u.nyckel ? 'border-ton-ink bg-ton' : 'border-kant-stark'
              }`}
            >
              <input
                type="radio"
                name="utfall"
                value={u.nyckel}
                checked={utfall === u.nyckel}
                onChange={() => {
                  setUtfall(u.nyckel)
                  nyckel.current = null
                }}
                className="h-5 w-5 shrink-0"
                style={{ accentColor: 'var(--ton-ink)' }}
              />
              {u.text}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
        <button type="submit" disabled={!utfall || upptagen} aria-describedby="hantera-besked" className={`${KNAPP_PRIMAR} sm:w-auto`}>
          {upptagen ? 'Sparar' : 'Markera som hanterad'}
        </button>
        <p id="hantera-besked" role="status" className={`text-sm ${fel ? 'text-fel' : 'text-ink-2'}`}>
          {fel ??
            (utfall
              ? `${ids.length > 1 ? `Gäller alla ${ids.length} öppna rapporter på frågan. ` : ''}Själva frågan ändras inte här.`
              : 'Välj hur det blev först.')}
        </p>
      </div>
    </form>
  )
}
