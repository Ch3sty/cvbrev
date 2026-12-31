'use client'

/**
 * Lösningen på en kropp av kuber: brädet spelar stegen när läsaren har svarat
 * eller valt Visa lösningen. Motorn hämtas först då. Stegen står alltid som text.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { capture } from '@/lib/analytics/events'
import type { Kropp8 } from '@/lib/spatialV1/kropp8/typer'
import { useOv } from '../delar'

const TID = 1700
const PAUS = 1300

export default function KroppSteg({ k, steg }: { k: Kropp8; steg: string[] }) {
  const { lage, id, slug } = useOv()
  const ref = useRef<HTMLDivElement>(null)
  const stopp = useRef<() => void>(() => {})
  const matt = useRef(false)
  const [nu, setNu] = useState<number | null>(null)
  const [gar, setGar] = useState(false)

  const spela = useCallback(async () => {
    const bild = ref.current?.closest('.yt-ov')?.querySelector('[data-kropp-brade] .k8-bild')
    if (!bild) return
    stopp.current()
    let slut = false
    let ram = 0
    let klocka: ReturnType<typeof setTimeout> | undefined
    stopp.current = () => {
      slut = true
      cancelAnimationFrame(ram)
      clearTimeout(klocka)
    }
    setGar(true)
    let M: typeof import('@/lib/spatialV1/kropp8/motor')
    try {
      M = await import('@/lib/spatialV1/kropp8/motor')
    } catch {
      setGar(false)
      return
    }
    if (slut) return
    const antal = M.steg(k).length
    const lugn = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!matt.current) {
      matt.current = true
      capture('example_steps_played', { slug, uppgift_id: id, typ: 'kropp', steg_sedda: antal, steg_totalt: antal })
    }
    const ett = (i: number) => {
      setNu(i)
      const klart = () => {
        bild.innerHTML = M.brade(k, i, 1)
        if (i < antal - 1) klocka = setTimeout(() => ett(i + 1), PAUS)
        else setGar(false)
      }
      if (lugn) return klart()
      let t0: number | null = null
      const rita = (tid: number) => {
        if (slut) return
        t0 ??= tid
        const t = (tid - t0) / TID
        if (t >= 1) return klart()
        bild.innerHTML = M.brade(k, i, t)
        ram = requestAnimationFrame(rita)
      }
      ram = requestAnimationFrame(rita)
    }
    ett(0)
  }, [k, id, slug])

  useEffect(() => {
    if (lage) void spela()
    return () => stopp.current()
  }, [lage, spela])

  return (
    <div ref={ref} className="yt-kroppsteg">
      <ol className="yt-steg">
        {steg.map((s, i) => (
          <li key={i} data-nu={nu === i ? '' : undefined}>
            {s}
          </li>
        ))}
      </ol>
      <button type="button" className="yt-visa" onClick={() => void spela()} disabled={gar}>
        {gar ? 'Visas på brädet' : 'Visa lösningen igen'}
      </button>
    </div>
  )
}
