'use client'

import { useCallback, useRef, useState } from 'react'

export function nyNyckel(): string {
  return crypto.randomUUID()
}

export interface AtgardSvar {
  ok: boolean
  status: number
  /** Svarets kropp. */
  data: Record<string, unknown>
}

/**
 * Ett tryck, en nyckel. Nyckeln skapas när dialogen öppnas och skickas med
 * varje försök, så att två tryck aldrig blir två återbetalningar.
 *
 * Sidan läses om när dialogen stängs (Atgardsknapp), inte här: annars kan
 * raden dialogen hör till försvinna innan den hunnit säga hur det gick.
 *
 * nyttForsok: när servern säger att åtgärden inte blev av får nästa försök en
 * ny nyckel. Av för fler dagar, där ett tappat svar kan dölja att de gick in.
 */
export function useAtgard({ nyttForsok = true }: { nyttForsok?: boolean } = {}) {
  const nyckel = useRef<string>('')
  const upptagen = useRef(false)
  const [vantar, setVantar] = useState(false)
  const [fel, setFel] = useState<string | null>(null)

  const kor = useCallback(
    async (url: string, body: Record<string, unknown>, method: 'POST' | 'DELETE' = 'POST'): Promise<AtgardSvar> => {
      if (upptagen.current) return { ok: false, status: 0, data: {} }
      upptagen.current = true
      if (!nyckel.current) nyckel.current = nyNyckel()
      setVantar(true)
      setFel(null)
      try {
        const svar = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...body, nyckel: nyckel.current }),
        })
        const data = (await svar.json().catch(() => ({}))) as Record<string, unknown>
        if (!svar.ok) {
          setFel(typeof data.error === 'string' ? data.error : 'Servern svarade inte som väntat. Ladda om sidan och kontrollera kontot.')
          if (nyttForsok && data.kod === 'atgard') nyckel.current = nyNyckel()
        }
        return { ok: svar.ok, status: svar.status, data }
      } catch {
        // Svaret tappades. Nyckeln behålls, så att samma försök inte görs om.
        setFel('Svaret från servern tappades. Ladda om sidan och kontrollera hur det gick innan du försöker igen.')
        return { ok: false, status: 0, data: {} }
      } finally {
        upptagen.current = false
        setVantar(false)
      }
    },
    [nyttForsok]
  )

  return { kor, vantar, fel, setFel }
}
