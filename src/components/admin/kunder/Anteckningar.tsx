'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { datumKort } from '@/lib/admin/tomt'
import { FALT, KNAPP, KortRubrik, Notis } from './delar'
import { useAtgard } from './useAtgard'

export interface Anteckning {
  id: string
  text: string
  tid: string
  egen: boolean
}

export default function Anteckningar({ id, rader }: { id: string; rader: Anteckning[] | null }) {
  // Fältet börjar om efter varje sparad anteckning, med en ny nyckel.
  const [omgang, setOmgang] = useState(0)
  const router = useRouter()
  return (
    <section aria-label="Anteckningar" className="rounded-2xl border border-kant bg-papper p-4 lg:p-6">
      <KortRubrik>Anteckningar</KortRubrik>
      {rader === null ? (
        <div className="mt-4">
          <Notis>Anteckningarna gick inte att läsa just nu.</Notis>
        </div>
      ) : (
        <>
          {rader.length ? (
            <ul className="mt-4 flex max-h-80 flex-col gap-2.5 overflow-y-auto">
              {rader.map((a) => (
                <li key={a.id} className="rounded-xl bg-papper-2 px-3.5 py-3">
                  <p className="whitespace-pre-wrap break-words text-sm leading-[22px] text-ink-1">{a.text}</p>
                  <p className="mt-1 text-[13px] text-ink-2">
                    {a.egen ? 'Du' : 'En annan administratör'}, {datumKort(a.tid)}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
          <NyAnteckning
            key={omgang}
            id={id}
            klar={() => {
              setOmgang((n) => n + 1)
              router.refresh()
            }}
          />
        </>
      )}
    </section>
  )
}

function NyAnteckning({ id, klar }: { id: string; klar: () => void }) {
  const [text, setText] = useState('')
  const { kor, vantar, fel } = useAtgard()
  return (
    <form
      className="mt-4 flex flex-col items-start gap-3"
      onSubmit={async (e) => {
        e.preventDefault()
        if ((await kor(`/api/admin/users/${id}/anteckning`, { text })).ok) klar()
      }}
    >
      <label className="block w-full text-sm text-ink-2">
        Ny anteckning
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          rows={3}
          placeholder="Skriv här"
          className={`${FALT} mt-1.5 !bg-papper-2 py-3`}
        />
      </label>
      {fel ? <Notis ton="rod">{fel}</Notis> : null}
      <button type="submit" disabled={vantar || !text.trim()} className={KNAPP}>
        {vantar ? 'Vänta' : 'Spara'}
      </button>
    </form>
  )
}
