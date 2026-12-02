/**
 * SEO-villkor 2 (utlatande-seo-ordinarie-premium-2026-11-23): prissidans h1
 * har textinnehållet exakt paketMedPris(SALD_PLAN), med mellanrummet efter
 * kommat och utan <br>, fast priset står i egna spann för radbrytningen.
 */
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Hjalte } from '@/components/publikt/v3'
import { SALD_PLAN, paketMedPris } from '@/lib/plans/plans'
import PrisH1 from '../PrisH1'

function h1Av(html: string) {
  const d = document.createElement('div')
  d.innerHTML = html
  const h1s = d.querySelectorAll('h1')
  expect(h1s).toHaveLength(1)
  return h1s[0]
}

describe('prissidans h1', () => {
  it('textinnehållet är exakt paketMedPris(SALD_PLAN)', () => {
    const h1 = h1Av(renderToStaticMarkup(<Hjalte h1={<PrisH1 />} />))
    expect(h1.textContent).toBe(paketMedPris(SALD_PLAN))
    expect(h1.textContent).toBe('Jobbcoach Premium, 149 kr i månaden')
    expect(h1.querySelector('br')).toBeNull()
  })

  it('priset är ett block och bara beloppet står utan radbrytning', () => {
    const h1 = h1Av(renderToStaticMarkup(<Hjalte h1={<PrisH1 />} />))
    expect(h1.querySelector('.pr-h1-pris')?.textContent).toBe('149 kr i månaden')
    expect(h1.querySelector('.pr-h1-belopp')?.textContent).toBe('149 kr')
  })
})
