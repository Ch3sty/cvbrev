'use client'

/**
 * En vanlig tärning med ettan uppåt och tvåan mot dig. Knappen vänder den ett
 * halvt varv så att undersidan kommer upp, med tvåan kvar mot dig. Samma
 * ritning och vridning som testens tärningar.
 */

import { useEffect, useRef, useState } from 'react'
import { capture } from '@/lib/analytics/events'
import { delvis, iKropp, ritaKropp, type M3, type Sida, type V3 } from '@/lib/spatialV1/tarning'

const FRAMSIDOR = iKropp({ t: { symbol: 'ett', riktning: 0 }, l: { symbol: 'tva', riktning: 0 }, r: { symbol: 'tre', riktning: 0 } })
const MOTSATT = { ett: 'sex', tva: 'fem', tre: 'fyror' } as const
/** Motstående sidor blir sju tillsammans. */
export const KROPP: Sida[] = [...FRAMSIDOR, ...FRAMSIDOR.map((x): Sida => ({ n: x.n.map((v) => -v) as V3, s: MOTSATT[x.s as keyof typeof MOTSATT], upp: x.upp }))]
const mot = FRAMSIDOR.find((x) => x.s === 'tva')!.n
/** Ett halvt varv runt tvåans sida: ettan hamnar under och sexan överst. */
export const VAND = [0, 1, 2].map((i) => [0, 1, 2].map((j) => 2 * mot[i] * mot[j] - (i === j ? 1 : 0))) as M3

const TID = 1500
const mjuk = (x: number) => x * x * (3 - 2 * x)

export default function TarningVand() {
  const [t, setT] = useState(0)
  const ram = useRef(0)
  const matt = useRef(false)
  useEffect(() => () => cancelAnimationFrame(ram.current), [])
  const vand = t > 0.5
  const spela = () => {
    if (!matt.current) {
      matt.current = true
      capture('example_steps_played', { slug: 'rotation-test-guide', uppgift_id: 'tarning-motsatt', typ: 'tarning', steg_sedda: 1, steg_totalt: 1 })
    }
    cancelAnimationFrame(ram.current)
    const [a, b] = vand ? [1, 0] : [0, 1]
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setT(b)
    let start: number | null = null
    const bild = (nu: number) => {
      start ??= nu
      const x = Math.min(1, (nu - start) / TID)
      setT(a + (b - a) * mjuk(x))
      if (x < 1) ram.current = requestAnimationFrame(bild)
    }
    ram.current = requestAnimationFrame(bild)
  }
  return (
    <div className="not-prose tarn-brade my-4 max-w-[300px] text-center" data-tarning-vand>
      <svg
        viewBox="0 0 100 100"
        role="img"
        aria-label={vand ? 'Tärningen vänd: sexan överst och tvåan mot dig' : 'Tärning med ettan överst och tvåan mot dig'}
        className="mx-auto block w-full max-w-[200px]"
        dangerouslySetInnerHTML={{ __html: ritaKropp(KROPP, delvis(VAND, t), t > 0.995 ? { sex: 'lika' } : {}) }}
      />
      <button type="button" className="tarn-flik mt-2" onClick={spela}>
        {vand ? 'Vänd tillbaka' : 'Vänd på tärningen'}
      </button>
    </div>
  )
}
