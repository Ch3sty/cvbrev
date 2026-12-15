'use client'

/**
 * Bläddra i exempelrapporten (docs/plan-personlighet-resultat-2026-12.md P5,
 * skissen I4 och I5). Saras rapport ur samma mall som den riktiga PDF:en,
 * en sida i taget på telefonen (arket, I4) och två sidor bredvid varandra
 * från 1024 px (dialogen, I5). Svep, pilar och piltangenter, prickar för var
 * man är. Bandet "Exempel. Sara är påhittad." står i arket och på varje sida.
 * Ingen spara-knapp, ingen nedladdning.
 *
 * Mätning: report_example_opened när visningen öppnas och
 * report_example_pages med antalet olika sidor när den stängs.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { capture } from '@/lib/analytics/events'

export type ExempelKalla = 'publik_sida' | 'snabbtest_resultat' | 'premiumkort' | 'personlighet_start' | 'direkt'

export interface ExempelrapportProps {
  /** Varje sida som html ur rapportmallen (section.rp). */
  sidor: readonly string[]
  /** Mallens css med typsnitten. */
  css: string
  kalla: ExempelKalla
  /** Första sidan som visas, 1-baserad. */
  start?: number
  /** Dit Stäng leder när det inte finns någon sida att gå tillbaka till. */
  stangHref: string
}

const BAND = 'Exempel. Sara är påhittad.'

const STIL = `
.exr{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,12,30,.62)}
.exr-ark{width:100%;max-height:100dvh;height:calc(100dvh - 24px);display:flex;flex-direction:column;gap:10px;background:var(--papper,#fff);border-radius:22px 22px 0 0;padding:10px 14px 14px;color:var(--ink-1,#14141A)}
.exr-handtag{width:44px;height:5px;border-radius:3px;background:var(--kant-stark,#C9C6BF);margin:0 auto}
.exr-topp{display:flex;align-items:center;justify-content:space-between;gap:12px}
.exr-topp b{font-size:15px;font-weight:800;color:#6B4E0A;background:#FFF1C9;border:1.5px solid #EBD48A;border-radius:999px;padding:5px 12px}
.exr-stang{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;border:2px solid var(--kant-stark,#C9C6BF);color:inherit;background:transparent}
.exr-yta{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:16px;touch-action:pan-y}
.exr-sida{height:100%;max-width:100%;aspect-ratio:210/297;display:flex;align-items:center}
.exr-sida .rpt{width:100%;display:block}
.exr-sida .rp{box-shadow:0 1px 0 rgba(0,0,0,.05),0 18px 36px -20px rgba(10,12,30,.55);border:1px solid #E6E3DD;border-radius:3px}
.exr-andra{display:none}
.exr-nav{display:grid;grid-template-columns:48px 1fr 48px;align-items:center;gap:10px}
.exr-pil{display:grid;place-items:center;width:48px;height:48px;border-radius:14px;border:2px solid var(--kant-stark,#C9C6BF);box-shadow:0 3px 0 var(--kant-stark,#C9C6BF);background:var(--papper,#fff);color:inherit}
.exr-pil:disabled{opacity:.35;box-shadow:none}
.exr-prickar{display:flex;flex-wrap:wrap;justify-content:center;gap:2px}
.exr-prickar button{width:22px;height:28px;display:grid;place-items:center;background:transparent;border:0;padding:0}
.exr-prickar i{width:8px;height:8px;border-radius:50%;background:var(--kant-stark,#C9C6BF)}
.exr-prickar button[aria-current="true"] i{background:#E07A2F;width:10px;height:10px}
.exr-nr{text-align:center;font-size:13px;font-weight:700;color:var(--ink-3,#6E6E78)}
@media (min-width:1024px){
  .exr{align-items:center;padding:32px 48px}
  .exr-ark{max-width:1120px;height:calc(100dvh - 64px);border-radius:24px;padding:18px 24px 22px}
  .exr-handtag{display:none}
  .exr-topp b{font-size:18px}
  .exr-andra{display:flex}
  .exr-sida{height:100%;max-width:calc(50% - 8px)}
}
@media (prefers-color-scheme:dark){.exr-ark{background:#1B1D2A;color:#F2F2F6}}
`

export default function Exempelrapport({ sidor, css, kalla, start = 1, stangHref }: ExempelrapportProps) {
  const antal = sidor.length
  const [bred, setBred] = useState(false)
  const [nr, setNr] = useState(() => Math.min(Math.max(1, start), antal))
  const sedda = useRef(new Set<number>())
  const skickad = useRef(false)
  const svep = useRef<number | null>(null)

  // Två sidor från 1024 px. Uppslaget börjar alltid på en udda sida, som i en bok.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const satt = () => setBred(mq.matches)
    satt()
    mq.addEventListener('change', satt)
    return () => mq.removeEventListener('change', satt)
  }, [])
  const steg = bred ? 2 : 1
  const vanster = bred ? nr - ((nr - 1) % 2) : nr
  const hoger = bred && vanster + 1 <= antal ? vanster + 1 : null

  useEffect(() => {
    sedda.current.add(vanster)
    if (hoger) sedda.current.add(hoger)
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('sida', String(vanster))
      window.history.replaceState(window.history.state, '', url.toString())
    } catch {
      /* adressen är bara en bekvämlighet */
    }
  }, [vanster, hoger])

  const skickaSidor = useCallback(() => {
    if (skickad.current) return
    skickad.current = true
    capture('report_example_pages', { surface: kalla, pages_viewed: sedda.current.size })
  }, [kalla])

  useEffect(() => {
    capture('report_example_opened', { surface: kalla })
    const vidStang = () => skickaSidor()
    window.addEventListener('pagehide', vidStang)
    return () => {
      window.removeEventListener('pagehide', vidStang)
      skickaSidor()
    }
  }, [kalla, skickaSidor])

  const ga = useCallback((d: number) => setNr((n) => Math.min(antal, Math.max(1, (bred ? n - ((n - 1) % 2) : n) + d * steg))), [antal, bred, steg])

  const stang = useCallback(() => {
    skickaSidor()
    try {
      const fran = document.referrer ? new URL(document.referrer) : null
      if (fran && fran.origin === window.location.origin && window.history.length > 1) {
        window.history.back()
        return
      }
    } catch {
      /* faller tillbaka på länken */
    }
    window.location.href = stangHref
  }, [skickaSidor, stangHref])

  useEffect(() => {
    const tangent = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') ga(1)
      else if (e.key === 'ArrowLeft') ga(-1)
      else if (e.key === 'Escape') stang()
    }
    window.addEventListener('keydown', tangent)
    return () => window.removeEventListener('keydown', tangent)
  }, [ga, stang])

  const sidnr = hoger ? `${vanster} och ${hoger} av ${antal}` : `${vanster} / ${antal}`

  return (
    <div className="exr" role="dialog" aria-modal="true" aria-label={BAND} data-exempelrapport-visning={kalla}>
      <style dangerouslySetInnerHTML={{ __html: STIL + css }} />
      <div className="exr-ark">
        <span className="exr-handtag" aria-hidden="true" />
        <div className="exr-topp">
          <b>{BAND}</b>
          <button type="button" className="exr-stang" onClick={stang} aria-label="Stäng exemplet">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div
          className="exr-yta"
          onTouchStart={(e) => {
            svep.current = e.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(e) => {
            const x0 = svep.current
            svep.current = null
            const x1 = e.changedTouches[0]?.clientX
            if (x0 === null || x1 === undefined) return
            if (Math.abs(x1 - x0) > 48) ga(x1 < x0 ? 1 : -1)
          }}
        >
          <div className="exr-sida" aria-live="polite">
            <div className="rpt" dangerouslySetInnerHTML={{ __html: sidor[vanster - 1] ?? '' }} />
          </div>
          {hoger ? (
            <div className="exr-sida exr-andra">
              <div className="rpt" dangerouslySetInnerHTML={{ __html: sidor[hoger - 1] ?? '' }} />
            </div>
          ) : null}
        </div>
        <div className="exr-nav">
          <button type="button" className="exr-pil" onClick={() => ga(-1)} disabled={vanster <= 1} aria-label={bred ? 'Föregående uppslag' : 'Föregående sida'}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: 'rotate(180deg)' }}>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div>
            <div className="exr-prickar">
              {sidor.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Sida ${i + 1}`}
                  aria-current={i + 1 === vanster || i + 1 === hoger ? 'true' : undefined}
                  onClick={() => setNr(i + 1)}
                >
                  <i />
                </button>
              ))}
            </div>
            <div className="exr-nr">{sidnr}</div>
          </div>
          <button type="button" className="exr-pil" onClick={() => ga(1)} disabled={(hoger ?? vanster) >= antal} aria-label={bred ? 'Nästa uppslag' : 'Nästa sida'}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
