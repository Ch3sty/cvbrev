'use client'

/**
 * Exemplet att bläddra i (skissen, avsnitt 6): Saras sidor som bilder ur
 * rapportmallen. Två sidor i taget på desktop med pilar, en sida och svep på
 * mobil, miniatyrer av alla sidor under. Spåret är ett vanligt rullfält med
 * scroll-snap, så det fungerar utan JavaScript; skriptet lägger bara till
 * pilarna, räknaren och vilken miniatyr som är vald.
 *
 * Bilderna är lata utom de två första, och miniatyrerna är egna små filer
 * (200 px), så att bandet inte laddar elva helsidor i onödan.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { EXEMPEL_BILD_MATT, TUMME_MATT, tummeFil, type ExempelBild } from '@/lib/personlighet/rapport/exempelbilder'

function Pil({ bak = false }: { bak?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style={bak ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Bok({ bilder }: { bilder: readonly ExempelBild[] }) {
  const sparRef = useRef<HTMLDivElement>(null)
  const [nu, setNu] = useState(0)

  const sidor = useCallback(() => Array.from(sparRef.current?.querySelectorAll<HTMLElement>('[data-bok-sida]') ?? []), [])

  // Vilken sida som står först i spåret, ur rullningen.
  useEffect(() => {
    const spar = sparRef.current
    if (!spar) return
    let ram = 0
    const las = () => {
      cancelAnimationFrame(ram)
      ram = requestAnimationFrame(() => {
        const vanster = spar.getBoundingClientRect().left
        let bast = 0
        let minst = Infinity
        sidor().forEach((el, i) => {
          const d = Math.abs(el.getBoundingClientRect().left - vanster)
          if (d < minst) {
            minst = d
            bast = i
          }
        })
        setNu(bast)
      })
    }
    spar.addEventListener('scroll', las, { passive: true })
    return () => {
      spar.removeEventListener('scroll', las)
      cancelAnimationFrame(ram)
    }
  }, [sidor])

  const ga = useCallback(
    (i: number) => {
      const spar = sparRef.current
      const el = sidor()[Math.max(0, Math.min(bilder.length - 1, i))]
      if (!spar || !el) return
      spar.scrollTo({ left: el.offsetLeft - spar.offsetLeft, behavior: 'smooth' })
    },
    [bilder.length, sidor]
  )

  // Desktop visar två sidor i taget: steget är två där det får plats.
  const steg = () => {
    const spar = sparRef.current
    const forsta = sidor()[0]
    if (!spar || !forsta) return 1
    return Math.max(1, Math.round(spar.clientWidth / forsta.clientWidth))
  }

  return (
    <div className="pt-bok" aria-roledescription="bläddring" aria-label="Exemplet, Sara är påhittad">
      <div className="pt-bok-ram">
        <button type="button" className="pt-bok-pil pt-bak" aria-label="Föregående uppslag" onClick={() => ga(nu - steg())} disabled={nu === 0}>
          <Pil bak />
        </button>
        <div ref={sparRef} className="pt-bok-spar" tabIndex={0} aria-label="Sidorna i exemplet">
          {bilder.map((b, i) => (
            <figure key={b.fil} className="pt-bok-sida" data-bok-sida="" aria-label={`Sida ${i + 1}: ${b.text}`}>
              <img
                src={`/personlighet/${b.fil}`}
                alt={b.alt}
                width={EXEMPEL_BILD_MATT.bredd}
                height={EXEMPEL_BILD_MATT.hojd}
                loading={i < 2 ? undefined : 'lazy'}
                decoding="async"
              />
              <figcaption>{b.text}</figcaption>
            </figure>
          ))}
        </div>
        <button
          type="button"
          className="pt-bok-pil pt-fram"
          aria-label="Nästa uppslag"
          onClick={() => ga(nu + steg())}
          disabled={nu >= bilder.length - 1}
        >
          <Pil />
        </button>
      </div>
      <div className="pt-bok-fot">
        <span aria-live="polite">
          Sida <b>{nu + 1}</b> av {bilder.length} i exemplet
        </span>
        <span className="pt-bok-pilar">
          <button type="button" aria-label="Föregående sida" onClick={() => ga(nu - 1)} disabled={nu === 0}>
            <Pil bak />
          </button>
          <button type="button" aria-label="Nästa sida" onClick={() => ga(nu + 1)} disabled={nu >= bilder.length - 1}>
            <Pil />
          </button>
        </span>
      </div>
      <div className="pt-tummar">
        {bilder.map((b, i) => (
          <button key={b.fil} type="button" className={`pt-tumme ${b.utvald ? 'pt-utvald' : ''}`.trim()} aria-current={i === nu} onClick={() => ga(i)}>
            <img src={`/personlighet/${tummeFil(b.fil)}`} alt="" width={TUMME_MATT.bredd} height={TUMME_MATT.hojd} loading="lazy" decoding="async" />
            {b.text}
          </button>
        ))}
      </div>
    </div>
  )
}
