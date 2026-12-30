'use client'

/**
 * Spelar lösningen på brädet i KroppOvning. Motorn hämtas när lösningen
 * öppnas. Knappen står alltid på sin plats, så att inget hoppar.
 */
import { useEffect, useRef, useState } from 'react'
import { capture } from '@/lib/analytics/events'
import type { Kropp8 } from '@/lib/spatialV1/kropp8/typer'

const TID = 1700
const PAUS = 1300

export default function KroppSpel({ k, uppgiftId, slug }: { k: Kropp8; uppgiftId: string; slug: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const stopp = useRef<() => void>(() => {})
  const matt = useRef(false)
  const spelaRef = useRef<() => void>(() => {})
  const [lage, setLage] = useState<'' | 'gar' | 'klar'>('')

  useEffect(() => {
    const details = ref.current?.closest('details')
    const kort = ref.current?.closest('.ov')
    const bild = kort?.querySelector('[data-kropp-brade] .k8-bild')
    if (!details || !kort || !bild) return
    let av = false
    const spela = async () => {
      stopp.current()
      let slut = false
      let ram = 0
      let klocka: ReturnType<typeof setTimeout> | undefined
      stopp.current = () => {
        slut = true
        cancelAnimationFrame(ram)
        clearTimeout(klocka)
      }
      setLage('gar')
      let M: typeof import('@/lib/spatialV1/kropp8/motor')
      try {
        M = await import('@/lib/spatialV1/kropp8/motor')
      } catch {
        if (!slut && !av) setLage('')
        return
      }
      if (slut || av) return
      const S = M.steg(k)
      const rader = Array.from(kort.querySelectorAll<HTMLElement>('.ov-los-kropp > ol > li'))
      const lugn = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (!matt.current) {
        matt.current = true
        capture('example_steps_played', { slug, uppgift_id: uppgiftId, typ: 'kropp', steg_sedda: S.length, steg_totalt: S.length })
      }
      const ett = (i: number) => {
        rader.forEach((r, j) => r.toggleAttribute('data-nu', j === i))
        const klart = () => {
          bild.innerHTML = M.brade(k, i, 1)
          if (i < S.length - 1) klocka = setTimeout(() => ett(i + 1), PAUS)
          else setLage('klar')
        }
        if (lugn) return klart()
        let t0: number | null = null
        const rita = (nu: number) => {
          if (slut) return
          t0 ??= nu
          const t = (nu - t0) / TID
          if (t >= 1) return klart()
          bild.innerHTML = M.brade(k, i, t)
          ram = requestAnimationFrame(rita)
        }
        ram = requestAnimationFrame(rita)
      }
      ett(0)
    }
    spelaRef.current = () => void spela()
    let oppnad = false
    const onToggle = () => {
      if (!details.open || oppnad) return
      oppnad = true
      void spela()
    }
    details.addEventListener('toggle', onToggle)
    return () => {
      av = true
      stopp.current()
      details.removeEventListener('toggle', onToggle)
    }
  }, [k, slug, uppgiftId])

  const visa = () => {
    ref.current?.closest('.ov')?.querySelector('[data-kropp-brade]')?.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
    spelaRef.current()
  }
  return (
    <div ref={ref} className="ov-spel">
      <button type="button" className="tarn-flik" onClick={visa} disabled={lage === 'gar'} data-kropp-spel="">
        {lage === 'gar' ? 'Visas på brädet' : 'Visa på brädet igen'}
      </button>
    </div>
  )
}
