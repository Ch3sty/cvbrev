'use client'

/**
 * Lösningen regel för regel i övningskortet: samma knappar och samma text som
 * i testens genomgång (RegelSteg), spelade på kortets eget bräde. Texten står
 * i serverns HTML. Brädet är ritat på servern och ritas aldrig om: ön sätter
 * bara attribut och märken på de rutor som redan finns, som OvningSvar gör.
 */

import { useEffect, useRef } from 'react'
import { lyser, RegelSteg, strukna, useRegelLage } from '@/components/session/matris/regelspel'
import type { MatrisRegler } from '@/lib/logicTestV7/layered.v7'
import { capture } from '@/lib/analytics/events'

function marke(klass: string, text: string, ax?: string) {
  const e = document.createElement('span')
  e.className = klass
  e.textContent = text
  e.setAttribute('data-ov-regel', '')
  if (ax) e.setAttribute('data-ax', ax)
  return e
}

export default function OvningRegler({ nyckel, regler, slug }: { nyckel: string; regler: MatrisRegler; slug: string }) {
  const lage = useRegelLage(nyckel)
  const ref = useRef<HTMLDivElement>(null)
  const fraga = useRef<string | null>(null)
  const sedda = useRef(new Set<number>())
  const skickad = useRef(false)

  useEffect(() => {
    const kort = ref.current?.closest<HTMLElement>('.ov')
    const brade = kort?.querySelector<HTMLElement>('.ov-brade')
    if (!kort || !brade) return
    const s = lage.steg === null ? null : regler.steg[lage.steg]
    brade.querySelectorAll('[data-ov-regel]').forEach((e) => e.remove())
    const visade = s && lage.steg !== null ? regler.steg.slice(0, lage.steg + (lage.klar ? 1 : 0)) : []
    ;[...brade.children].forEach((ruta, i) => {
      const lys = lyser(regler, lage, i)
      if (s) ruta.setAttribute('data-lys', lys ? 'ja' : 'nej')
      else ruta.removeAttribute('data-lys')
      ruta.querySelectorAll('g[data-a]').forEach((g) => {
        if (s && !g.getAttribute('data-a')!.split(' ').includes(s.attr)) g.setAttribute('opacity', '0.13')
        else g.removeAttribute('opacity')
      })
      if (!s) return
      if (i === 8) {
        // Svaret växer fram i luckan, en egenskap i taget.
        for (const v of visade) {
          const t = v.kort ?? v.chip
          const e = marke('ov-regel-svar', t)
          if (t.length < 3) e.setAttribute('data-tecken', '')
          ruta.append(e)
        }
        if (!visade.length) ruta.append(marke('ov-regel-svar', '?'))
        return
      }
      const plats = s.ax === 'r' ? i % 3 : Math.floor(i / 3)
      const m = lys ? s.marken?.[Math.floor(i / 3)]?.[i % 3] : null
      const t = lys && !s.schack && plats < 2 ? s.tecken?.[plats] : null
      if (m) ruta.append(marke('m8-marke', m))
      if (t) ruta.append(marke('m8-tecken', t, s.ax))
    })
    brade.toggleAttribute('data-regel', !!s)
    const ut = strukna(regler, lage)
    kort.querySelectorAll('[data-ov-alt]').forEach((b, i) => {
      if (ut) b.setAttribute('data-regel-ut', ut[i] ? 'ja' : 'nej')
      else b.removeAttribute('data-regel-ut')
    })
    // Regelns namn står under brädet medan den visas, där blicken redan är.
    const p = kort.querySelector<HTMLElement>('.ov-fraga')
    if (p) {
      fraga.current ??= p.textContent
      p.setAttribute('aria-live', 'polite')
      const nytt = s ? `${regler.steg.length > 1 ? `Regel ${lage.steg! + 1} av ${regler.steg.length}. ` : ''}${s.rubrik}` : fraga.current
      if (p.textContent !== nytt) p.textContent = nytt
    }
  }, [lage, regler])

  // En gång per uppgift: när sista regeln är visad, eller när lösningen stängs.
  useEffect(() => {
    const skicka = () => {
      if (skickad.current || !sedda.current.size) return
      skickad.current = true
      capture('example_steps_played', { slug, uppgift_id: nyckel, typ: 'matris', steg_sedda: sedda.current.size, steg_totalt: regler.steg.length })
    }
    if (lage.steg !== null && lage.klar) {
      sedda.current.add(lage.steg)
      if (sedda.current.size === regler.steg.length) skicka()
    }
    const details = ref.current?.closest('details')
    const onToggle = () => {
      if (!details?.open) skicka()
    }
    details?.addEventListener('toggle', onToggle)
    return () => details?.removeEventListener('toggle', onToggle)
  }, [lage, regler, slug, nyckel])

  return (
    <div ref={ref} className="ov-regler">
      <RegelSteg nyckel={nyckel} regler={regler} />
    </div>
  )
}
