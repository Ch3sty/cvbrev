'use client'

/**
 * Mäthakar för prisytor (2026-12-04): när en yta faktiskt är ritad och när
 * den kommer i bild. Ingenting här ändrar vad som ritas; hakarna läser bara
 * elementet de får en ref till.
 *
 *   ritad    elementet har en layoutruta (inte display:none, varken själv
 *            eller genom en förälder). För ytor som monteras två gånger med
 *            en kopia dold per skärmbredd: bara den som syns räknas.
 *   i bild   minst halva elementet, eller halva fönstret när elementet är
 *            högre än så, ligger inom synfältet (IntersectionObserver, även
 *            inne i en rullande behållare). En gång per montering.
 *
 * Mätning får aldrig hindra ett flöde: observatörerna skapas i try/catch,
 * inget väntar på dem, och capture() kastar aldrig. Saknar webbläsaren
 * IntersectionObserver skjuts ingen i bild-händelse (vi vet inte att ytan
 * syntes). Saknar den ResizeObserver räknas en ritad yta vid monteringen
 * som förut, och en dold aldrig.
 */

import { useEffect, useRef, type RefObject } from 'react'
import { capture, type BetalvaggExponering } from '@/lib/analytics/events'

/** Hur stor del av ytan (eller av fönstret, för höga ytor) som ska synas. */
export const I_BILD_ANDEL = 0.5

/** Sant när elementet har en layoutruta, alltså inte är dolt med display:none. */
export function arRitad(el: Element | null | undefined): boolean {
  if (!el) return false
  try {
    return el.getClientRects().length > 0
  } catch {
    return false
  }
}

/**
 * Kör cb en gång när elementet är ritat: direkt om det redan är det, annars
 * när det får en ruta (ResizeObserver). Returnerar städningen.
 */
export function vidRitad(el: Element, cb: () => void): () => void {
  if (arRitad(el)) {
    cb()
    return () => {}
  }
  if (typeof ResizeObserver === 'undefined') return () => {}
  let klar = false
  const ro = new ResizeObserver(() => {
    if (klar || !arRitad(el)) return
    klar = true
    ro.disconnect()
    cb()
  })
  ro.observe(el)
  return () => {
    klar = true
    ro.disconnect()
  }
}

/** Sant när en IntersectionObserver-post räknas som i bild (se I_BILD_ANDEL). */
export function postIBild(e: Pick<IntersectionObserverEntry, 'isIntersecting' | 'boundingClientRect' | 'intersectionRect' | 'rootBounds'>): boolean {
  if (!e.isIntersecting) return false
  const hojd = e.boundingClientRect.height
  const synlig = e.intersectionRect.height
  if (!(hojd > 0) || !(synlig > 0)) return false
  const fonster = e.rootBounds?.height ?? (typeof window !== 'undefined' ? window.innerHeight : hojd)
  return synlig >= Math.min(hojd, fonster) * I_BILD_ANDEL
}

/** Kör cb en gång när elementet kommer i bild. Returnerar städningen. */
export function vidIBild(el: Element, cb: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => {}
  let klar = false
  const io = new IntersectionObserver(
    (poster) => {
      if (klar) return
      if (!poster.some(postIBild)) return
      klar = true
      io.disconnect()
      cb()
    },
    { threshold: [0, 0.25, 0.5, 0.75, 1] }
  )
  io.observe(el)
  return () => {
    klar = true
    io.disconnect()
  }
}

type ElementRef = RefObject<Element | null>

/** Den senaste callbacken, utan att effekten behöver köras om när den byts. */
function useSenaste<T>(v: T): RefObject<T> {
  const r = useRef(v)
  useEffect(() => {
    r.current = v
  })
  return r
}

/** cb en gång per montering när ytan är ritad. aktiv=false gör ingenting. */
export function useNarRitad(ref: ElementRef, aktiv: boolean, cb: () => void): void {
  const skickad = useRef(false)
  const senaste = useSenaste(cb)
  useEffect(() => {
    if (!aktiv || skickad.current) return
    const el = ref.current
    if (!el) return
    try {
      return vidRitad(el, () => {
        if (skickad.current) return
        skickad.current = true
        senaste.current()
      })
    } catch {
      return
    }
  }, [aktiv, ref, senaste])
}

/** cb en gång per montering när ytan kommer i bild. aktiv=false gör ingenting. */
export function useIBild(ref: ElementRef, aktiv: boolean, cb: () => void): void {
  const skickad = useRef(false)
  const senaste = useSenaste(cb)
  useEffect(() => {
    if (!aktiv || skickad.current) return
    const el = ref.current
    if (!el) return
    try {
      return vidIBild(el, () => {
        if (skickad.current) return
        skickad.current = true
        senaste.current()
      })
    } catch {
      return
    }
  }, [aktiv, ref, senaste])
}

/** betalvagg_i_bild en gång per montering, med egenskaperna ytan har när den kommer i bild. */
export function useBetalvaggIBild(ref: ElementRef, egenskaper: BetalvaggExponering, aktiv = true): void {
  useIBild(ref, aktiv, () => capture('betalvagg_i_bild', egenskaper))
}

/**
 * betalvagg_visad en gång per montering när ytan är ritad, och
 * betalvagg_i_bild när den kommer i bild. För prisytor utan egen vägg som
 * kan stå dold med CSS (en kopia per skärmbredd).
 */
export function useBetalvaggSynlig(ref: ElementRef, egenskaper: BetalvaggExponering, aktiv = true): void {
  useNarRitad(ref, aktiv, () => capture('betalvagg_visad', egenskaper))
  useBetalvaggIBild(ref, egenskaper, aktiv)
}
