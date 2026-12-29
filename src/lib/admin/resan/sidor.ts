// src/lib/admin/resan/sidor.ts
//
// Läser alla rader, sida för sida. Supabase svarar med högst 1000 rader och
// säger inte att resten saknas.

export interface Sidsvar {
  data?: unknown
  error?: { message?: string } | null
}

export const SIDA = 1000
/** Ett tak, så att ett fel i en fråga aldrig blir en ändlös läsning. */
const MAX_SIDOR = 100

export async function allaSidor<T>(las: (fran: number, till: number) => PromiseLike<Sidsvar>): Promise<T[]> {
  const ut: T[] = []
  for (let i = 0; i < MAX_SIDOR; i++) {
    const { data, error } = await las(i * SIDA, (i + 1) * SIDA - 1)
    if (error) throw new Error(error.message ?? 'okänt fel')
    const rader = (data ?? []) as T[]
    ut.push(...rader)
    if (rader.length < SIDA) return ut
  }
  // Hellre ett fel än ett tal som saknar rader.
  throw new Error(`fler än ${MAX_SIDOR * SIDA} rader`)
}

export function idelar<T>(lista: readonly T[], storlek: number): T[][] {
  const ut: T[][] = []
  for (let i = 0; i < lista.length; i += storlek) ut.push(lista.slice(i, i + storlek))
  return ut
}
