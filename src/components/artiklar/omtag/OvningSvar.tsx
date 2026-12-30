'use client'

/**
 * Klient-ön i övningskortet (Ovning.tsx), en per kort. Får bara skalära
 * props (V5): figurerna, alternativen och lösningen står redan i serverns
 * HTML. Ön ritar domplatsen (tom i serverns HTML, V4) och lyssnar på kortet:
 *
 *   ett tryck på en kloss   är svaret: klossarna får provets tillstånd
 *                           (tillstandFor), kortet får data-facit så att CSS
 *                           visar facit i luckan, domen skrivs i aria-live
 *   lösningen öppnas        knappen säger "Dölj lösning" (V6)
 *   bron klickas            mäts
 *
 * Två av fem tal (tva): första trycket är ruta 1, nästa ruta 2, och ett tryck
 * till på ett valt tal tar bort det. Domen kommer när båda är valda.
 *
 * Ett försök per uppgift, som i provet. Svaren går bara till PostHog via
 * den vanliga kön (V15), aldrig till prov_utfall eller sessionerna.
 *
 * Kort med flera påståenden (VerbalOvning) har en ö per del, [data-ov-del].
 *
 * LosningVakt gör samma sak för VisaLosning utan kort (våg B).
 */

import { useEffect, useRef, useState } from 'react'
import Marke from '@/components/session/Marke'
import { tillstandFor } from '@/components/session/Svarskort'
import { SESSION } from '@/components/session/copy'
import { PROV3 } from '@/components/publikt/prov/prov-copy'
import { capture } from '@/lib/analytics/events'
import { hallIhop } from '@/lib/talserierV1/m6/hall-ihop'

const BOKSTAV = (i: number) => String.fromCharCode(65 + i)
const TRE = ['sant', 'falskt', 'går inte att avgöra']
const VISA = 'Visa lösning'
const DOLJ = 'Dölj lösning'

/** Byter summaryns text (första textnoden) efter öppet läge. Bara standardtexten byts. */
function knappText(details: HTMLDetailsElement) {
  const t = details.querySelector(':scope > summary')?.firstChild
  if (!t || t.nodeType !== Node.TEXT_NODE) return
  if (t.nodeValue !== VISA && t.nodeValue !== DOLJ) return
  t.nodeValue = details.open ? DOLJ : VISA
}

interface Props {
  uppgiftId: string
  ratt: number
  form: string
  slug: string
  /** Varför varje svar är fel, i svarens ordning. */
  fel?: string[]
  /** Två av fem tal: platserna för talen i ruta 1 och ruta 2. */
  tva?: number[]
  /** Domen per ordnat par av platser, "0,3". */
  tvaFel?: Record<string, string>
}

export default function OvningSvar({ uppgiftId, ratt, form, slug, fel, tva, tvaFel }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const valtRef = useRef<number | null>(null)
  const [valt, setValt] = useState<number | null>(null)
  const [par, setPar] = useState<number[]>([])
  const parRef = useRef<number[]>([])
  const facitPar = tva?.join(',')

  useEffect(() => {
    const kort = ref.current?.closest<HTMLElement>('[data-ov-del], .ov')
    if (!kort) return
    const knappar = Array.from(kort.querySelectorAll<HTMLButtonElement>('[data-ov-alt]'))
    const details = kort.querySelector<HTMLDetailsElement>('details[data-losning]')
    let oppnad = false

    const svara = (i: number) => {
      valtRef.current = i
      knappar.forEach((b, j) => {
        const t = tillstandFor(j, i, ratt)
        b.setAttribute('data-tillstand', t)
        if (j === ratt && i !== ratt) b.setAttribute('data-efter-fel', '')
        b.setAttribute('aria-pressed', j === i ? 'true' : 'false')
        b.setAttribute('aria-disabled', 'true')
        if (b.getAttribute('aria-label')) {
          b.setAttribute('aria-label', `${form === 'udda' ? `Figur ${j + 1}` : `Alternativ ${BOKSTAV(j)}`}${t === 'ratt' ? ', rätt svar' : ''}${j === i ? ', ditt svar' : ''}`)
        }
        b.querySelector('.sess-tangent')?.setAttribute('data-tangent', t === 'dampad' ? 'neutral' : t)
      })
      kort.setAttribute('data-facit', BOKSTAV(ratt))
      setValt(i)
      capture('example_task_answered', { slug, uppgift_id: uppgiftId, ratt: i === ratt, typ: form })
    }

    const mal2 = facitPar?.split(',').map(Number)
    const valj = (i: number) => {
      const nu = parRef.current
      if (!mal2 || nu.length === 2) return
      const ny = nu.includes(i) ? nu.filter((x) => x !== i) : [...nu, i]
      parRef.current = ny
      const klar = ny.length === 2
      const helt = klar && ny.join() === mal2.join()
      knappar.forEach((b, j) => {
        const plats = ny.indexOf(j)
        const r = mal2.indexOf(j)
        const t = klar ? (r >= 0 ? 'ratt' : plats >= 0 ? 'fel' : 'dampad') : plats >= 0 ? 'vald' : 'neutral'
        const ruta = klar && r >= 0 ? r : plats
        b.setAttribute('data-tillstand', t)
        b.setAttribute('aria-pressed', plats >= 0 ? 'true' : 'false')
        b.querySelector('.sess-tangent')?.setAttribute('data-tangent', t === 'dampad' ? 'neutral' : t)
        if (ruta >= 0) b.setAttribute('data-ruta', String(ruta + 1))
        else b.removeAttribute('data-ruta')
        const tal = b.querySelector('.ov-text')?.textContent ?? ''
        if (ruta >= 0) b.setAttribute('aria-label', `${BOKSTAV(j)}. ${tal}, ruta ${ruta + 1}${klar && r >= 0 ? ', rätt svar' : ''}`)
        else b.removeAttribute('aria-label')
        if (klar) b.setAttribute('aria-disabled', 'true')
      })
      setPar(ny)
      if (!klar) return
      valtRef.current = ny[0]
      kort.setAttribute('data-facit', mal2.map(BOKSTAV).join(''))
      setValt(ny[0])
      capture('example_task_answered', { slug, uppgift_id: uppgiftId, ratt: helt, typ: form })
    }

    const onKlick = (e: MouseEvent) => {
      const mal = e.target as Element | null
      const knapp = mal?.closest<HTMLButtonElement>('[data-ov-alt]')
      if (knapp) {
        const i = knappar.indexOf(knapp)
        if (i >= 0 && valtRef.current === null) (mal2 ? valj : svara)(i)
        return
      }
      if (mal?.closest('a.ov-bro')) capture('example_bridge_clicked', { slug, uppgift_id: uppgiftId })
    }

    const onToggle = () => {
      if (!details) return
      knappText(details)
      if (details.open && !oppnad) {
        oppnad = true
        capture('example_solution_opened', { slug, uppgift_id: uppgiftId, efter_svar: valtRef.current !== null })
      }
    }

    kort.addEventListener('click', onKlick)
    details?.addEventListener('toggle', onToggle)
    return () => {
      kort.removeEventListener('click', onKlick)
      details?.removeEventListener('toggle', onToggle)
    }
  }, [uppgiftId, ratt, form, slug, facitPar])

  const etikett = (i: number) => (form === 'udda' ? `figur ${i + 1}` : form === 'pastaende' ? `${BOKSTAV(i)}, ${TRE[i] ?? ''}` : BOKSTAV(i))
  const rattSvar = valt !== null && (facitPar ? par.join() === facitPar : valt === ratt)
  const varfor = valt === null || rattSvar ? null : facitPar ? tvaFel?.[par.join()] : fel?.[valt]

  return (
    <div ref={ref} className="ov-dom" data-dom={valt === null ? 'tom' : rattSvar ? 'ratt' : 'fel'} aria-live="polite">
      {valt === null ? null : (
        <>
          <Marke typ={rattSvar ? 'ratt' : 'fel'} storlek={30} fylld pop />
          <span className="ov-dom-text">
            <span className="ov-d1">{rattSvar ? SESSION.forklaring.ratt : SESSION.forklaring.fel}</span>
            <span className="ov-d2">{facitPar ? (rattSvar ? 'Båda talen står i rätt ruta.' : 'Rätt tal är markerade med rutans nummer.') : rattSvar ? PROV3.dom.duValdeRatt(etikett(valt)) : PROV3.dom.duValde(etikett(valt), etikett(ratt))}</span>
            {varfor ? <span className="ov-d3">{hallIhop(varfor)}</span> : null}
          </span>
        </>
      )}
    </div>
  )
}

/**
 * VisaLosning utan kort (våg B och lösningarna utanför korten): byter
 * knappens text och mäter första öppningen. Ritar inget.
 */
export function LosningVakt({ slug }: { slug: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const details = ref.current?.closest<HTMLDetailsElement>('details')
    if (!details) return
    let oppnad = false
    const onToggle = () => {
      knappText(details)
      if (details.open && !oppnad) {
        oppnad = true
        const alla = Array.from(document.querySelectorAll('details[data-losning]'))
        capture('example_solution_opened', { slug, uppgift_id: `losning-${alla.indexOf(details) + 1}`, efter_svar: false })
      }
    }
    details.addEventListener('toggle', onToggle)
    return () => details.removeEventListener('toggle', onToggle)
  }, [slug])
  return <span ref={ref} hidden />
}
