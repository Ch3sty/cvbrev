'use client'

/**
 * Vald mall på yrkessidan (skissen gallerisystem vy E). Ett litet lager i
 * webbläsaren som remsan, hjältens knapp och den fasta raden läser.
 *
 * Valet sparas i sessionStorage och läses av nästa yrkessida, så att växeln
 * mellan CV och brev kan vara en ren länk utan ?mall= (avstämningen 2.2
 * punkt 1 och 2). Servern läser aldrig valet: första visningen är alltid
 * förvalsmallen, och sidan är densamma för alla och för Google.
 */
import { useSyncExternalStore } from 'react'

const NYCKEL = 'yrkessida-mall'
let vald: string | null = null
const lyssnare = new Set<() => void>()

function las(): string | null {
  try {
    return window.sessionStorage.getItem(NYCKEL)
  } catch {
    return null
  }
}

export function sattMall(id: string): void {
  vald = id
  try {
    window.sessionStorage.setItem(NYCKEL, id)
  } catch {
    /* privat läge: valet gäller bara den här sidan */
  }
  lyssnare.forEach((l) => l())
}

function prenumerera(l: () => void): () => void {
  lyssnare.add(l)
  return () => lyssnare.delete(l)
}

/**
 * Den valda mallen, eller förval när inget är valt eller när det sparade
 * id:t inte finns bland sidans mallar. Servern och första målningen ser
 * alltid förvalet.
 */
export function useValdMall(forval: string, giltiga: readonly string[]): string {
  const id = useSyncExternalStore(
    prenumerera,
    () => vald ?? (vald = las()),
    () => null,
  )
  return id && giltiga.includes(id) ? id : forval
}
