/**
 * Premium-ön i ordinarie läge (släpp 2, utlatande-seo-ordinarie-premium-2026-11-23):
 *
 *   villkor 1  mellanrum mellan textbitarna i prisraden och lappens topp
 *   villkor 4  en enda ordinarie variant i HTML, utan data-kv när ingen
 *              kampanj finns kvar
 *   villkor 5  PrisRad utan form är som förut (/cv-mallar), bara med mellanrum
 *   villkor 6  inga nya rubrikelement, inga nya länkar, remsan aria-hidden
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))

import { PremiumO, PrisRad, Knapp, TextLank } from '@/components/publikt/v3'

function dom(html: string) {
  const d = document.createElement('div')
  d.innerHTML = html
  return d
}

afterEach(() => vi.useRealTimers())

// Efter sista kampanjen: inga varianter (kampanj.ts, kampanjerKvar tom).
function utanKampanj() {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-02T10:00:00+01:00'))
}

describe('PrisRad', () => {
  it('lappens form läses med mellanrum och står utan data-kv', () => {
    utanKampanj()
    const d = dom(renderToStaticMarkup(<PrisRad form="ob" />))
    expect(d.textContent).toBe('149 kr i månaden Ingen bindningstid')
    expect(d.querySelector('[data-kv]')).toBeNull()
    expect(d.querySelectorAll('.ob')).toHaveLength(1)
  })

  it('på väggen med uppsägningen bär pillen "Säg upp när du vill"', () => {
    utanKampanj()
    const d = dom(renderToStaticMarkup(<PrisRad form="ob" vagg uppsagning />))
    expect(d.querySelector('.ob.ob-vagg')).not.toBeNull()
    expect(d.textContent).toBe('149 kr i månaden Säg upp när du vill')
  })

  it('dagens form är kvar, nu med mellanrum före perioden', () => {
    utanKampanj()
    const d = dom(renderToStaticMarkup(<PrisRad />))
    expect(d.querySelector('.ob')).toBeNull()
    expect(d.querySelector('small')?.textContent).toBe('i månaden')
    expect(d.textContent).toBe('149 kr i månaden')
  })
})

describe('PremiumO med lapp', () => {
  it('ordningen är topp, pris, knapp, talong, och inga nya rubriker eller länkar', () => {
    utanKampanj()
    const fore = dom(
      renderToStaticMarkup(
        <PremiumO rubrik="Allt i Premium" knapp={{ text: 'Köp Premium, 149 kr i månaden', href: '/priser' }} punkter={['En rad']} />
      )
    )
    const efter = dom(
      renderToStaticMarkup(
        <PremiumO lapp rubrik="Allt i Premium" knapp={{ text: 'Köp Premium, 149 kr i månaden', href: '/priser' }} punkter={['En rad']} />
      )
    )
    const rubriker = (d: HTMLElement) => d.querySelectorAll('h1, h2, h3, h4, h5, h6').length
    const lankar = (d: HTMLElement) => [...d.querySelectorAll('a')].map((a) => `${a.getAttribute('href')} ${a.textContent}`)
    expect(rubriker(efter)).toBe(rubriker(fore))
    expect(lankar(efter)).toEqual(lankar(fore))
    expect(efter.querySelector('[data-kv]')).toBeNull()

    const kop = efter.querySelector('.p3-premium.ob-o .p3-premium-kop') as HTMLElement
    const barn = [...kop.children].map((c) => c.className)
    expect(barn).toEqual(['ob-topp', 'p3-pris', 'p3-knapprad', 'ob-delar'])
    expect(kop.querySelector('.ob-topp')?.textContent).toBe('Jobbcoach Premium Säg upp när du vill')
    expect(kop.querySelector('.ob-delar')?.textContent).toBe(
      'Alla fyra delarna ingår Rekryteringstester, CV, personliga brev och Jobbsöket'
    )
    expect(kop.querySelector('.ob-remsa')?.getAttribute('aria-hidden')).toBe('true')
    expect(kop.querySelector('.ob-topp b')).not.toBeNull()
  })

  it('gratisvarianten: knappraden utanför lappen, lappen utan knapp och länk', () => {
    utanKampanj()
    const d = dom(
      renderToStaticMarkup(
        <PremiumO
          lapp
          gratis
          rubrik="Hitta ditt nästa jobb automatiskt."
          knapp={
            <>
              <Knapp href="/register?borja=jobb">Hitta jobb gratis</Knapp>
              <TextLank href="/cv-exempel">Se CV-exempel först</TextLank>
            </>
          }
          punkter={['De 25 bästa träffarna']}
        />
      )
    )
    const o = d.querySelector('.p3-premium.ob-o.ob-gratis') as HTMLElement
    expect(o.querySelector('.p3-premium-text > .p3-knapprad')?.textContent).toBe('Hitta jobb gratisSe CV-exempel först')
    const lapp = o.querySelector('.ob-sida > .p3-premium-kop') as HTMLElement
    expect(lapp.querySelector('a, button')).toBeNull()
    expect(o.querySelector('.ob-sida > .p3-bockar')).not.toBeNull()
    expect(o.querySelector('.p3-ey')?.textContent).toBe('Jobbcoach Premium')
  })
})

describe('PremiumO under en kampanj', () => {
  it('lappens topp och talong finns bara som ordinarie variant', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-25T10:00:00+01:00'))
    const d = dom(renderToStaticMarkup(<PremiumO lapp rubrik="Allt i Premium" />))
    const topp = d.querySelector('.ob-topp') as HTMLElement
    expect(topp.parentElement?.getAttribute('data-kv')).toBe('ord')
    expect(d.querySelectorAll('[data-kv="black-week-2026"] .ob-topp')).toHaveLength(0)
    expect(d.querySelector('.ob-delar')?.parentElement?.getAttribute('data-kv')).toBe('ord')
  })
})
