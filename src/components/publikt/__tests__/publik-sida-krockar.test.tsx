/**
 * /verktyg/personlighetstest efter P5 (beslut-premium avsnitt 5.1 till 5.4,
 * skissen I1 till I3): de beslutade ersättningarna finns och de gamla
 * meningarna inte, tilläggen finns, och allt annat som rankar står kvar
 * (H1, FAQ-frågorna, rubrikerna).
 */
import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn(), identifyUser: vi.fn() }))
vi.mock('@/components/auth/RedirectLoggedIn', () => ({ default: () => null }))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/verktyg/personlighetstest',
  useSearchParams: () => new URLSearchParams(),
}))

import PersonlighetstestSida from '@/app/(public)/verktyg/personlighetstest/page'
import { PERSONLIGHET_PROV_MINUTER, TESTTAL } from '@/components/publikt/testtal'
import { jamforelseKalla, provJamforelse } from '@/lib/personlighet/jamforelse'
import { priorVersion } from '@/lib/personlighet/norm'
import { ANTAL_YRKESOMRADEN } from '@/lib/personlighet/innehall'

globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver
globalThis.IntersectionObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
} as unknown as typeof IntersectionObserver

afterEach(cleanup)

function sida() {
  const { container } = render(<PersonlighetstestSida />)
  const text = (container.textContent ?? '').replace(/\s+/g, ' ')
  const ld = [...container.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent ?? '{}'))
  const faq = ld.find((d) => d['@type'] === 'FAQPage') as { mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> }
  return { container, text, faq }
}

const GAMLA_FRAGOR = [
  'Är personlighetstestet gratis?',
  'Vilken modell bygger testet på?',
  'Räcker tjugo påståenden för en profil?',
  'Vad är omvända påståenden?',
  'Kan jag öva inför ett skarpt personlighetstest?',
  'Vad ingår om jag betalar?',
  'Hur lång tid tar personlighetstestet?',
  'Vad ser rekryteraren av mitt resultat?',
  'Varifrån kommer påståendena?',
  'Kan jag göra testet flera gånger?',
  'Vad är skillnaden mellan provet och hela testet?',
]

describe('publika sidan: de beslutade ersättningarna', () => {
  it('tiden är tre minuter i hjälten, faktaraden och trappan', () => {
    const { text, container } = sida()
    expect(PERSONLIGHET_PROV_MINUTER).toBe(3)
    expect(text).toContain('Inget konto, ungefär tre minuter.')
    expect(text).not.toContain('ungefär två minuter')
    expect(text).toContain('Tre minuter. Profilen direkt')
    expect(text).not.toContain('Två minuter.')
    const brickor = [...container.querySelectorAll('*')].map((e) => e.textContent).filter((t) => t === '3 min' || t === '2 min')
    expect(brickor).toContain('3 min')
    expect(brickor).not.toContain('2 min')
    expect(text).toContain(`${TESTTAL.personlighetGrund.minuter} minuter. Profilen sparas i ditt konto`)
    expect(text).toContain(`${TESTTAL.personlighetFordjupad.minuter} minuter, 30 delfaktorer`)
  })

  it('trappans stegrubriker heter Snabbtest, Personlighetstest och Fördjupat', () => {
    const { container } = sida()
    const namn = [...container.querySelectorAll('.pt-steg-namn')].map((e) => (e.firstChild?.textContent ?? '').trim())
    expect(namn).toEqual(['Snabbtest', 'Personlighetstest', 'Fördjupat'])
  })

  it('"ett tal av 100" är borta, också i FAQ-svaret och FAQPage', () => {
    const { text, faq } = sida()
    expect(text).not.toMatch(/tal av 100/)
    expect(text).toContain('visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta')
    const svar = faq.mainEntity.find((q) => q.name === 'Vad är skillnaden mellan provet och hela testet?')!.acceptedAnswer.text
    expect(svar).toContain('visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta')
    expect(JSON.stringify(faq)).not.toMatch(/tal av 100/)
  })

  it('meningen om rekryterarens intervjuguide är bytt på båda ställena', () => {
    const { text } = sida()
    expect(text).not.toMatch(/intervjuguide/)
    expect(text).toContain('får du också fler frågor din profil sannolikt väcker, och vad rekryteraren lyssnar efter.')
    expect(text).toContain('Din arbetsstil och fler frågor din profil väcker.')
  })

  it('steg 2 säger att profilen sparas i kontot', () => {
    const { text } = sida()
    expect(text).not.toContain('Profilen du kan ta med dig till intervjun')
    expect(text).toContain('Profilen sparas i ditt konto, så du kan läsa den igen.')
  })
})

describe('publika sidan: det som rankar står kvar', () => {
  it('H1 och alla befintliga FAQ-frågor finns kvar, i texten och i schemat', () => {
    const { container, faq } = sida()
    expect(container.querySelector('h1')?.textContent).toBe('Personlighetstest, gratis och utan konto')
    const namn = faq.mainEntity.map((q) => q.name)
    expect(namn.slice(0, GAMLA_FRAGOR.length)).toEqual(GAMLA_FRAGOR)
  })

  it('befintliga rubriker står kvar', () => {
    const { container } = sida()
    const rubriker = [...container.querySelectorAll('h2, h3')].map((h) => h.textContent)
    for (const r of [
      'Exempel på påståenden i testet',
      'Så fungerar det',
      'Bygger på femfaktormodellen (Big Five)',
      'De fem faktorerna och vad rekryteraren ser i dem',
      'Frågor rekryteraren lär ställa',
      'Vad resultatet säger om dig',
      'I hela testet får du också',
      'I det fördjupade testet',
      'Femtio påståenden, gratis i kontot',
      'Det här sparas, och det här ser ingen annan',
      'Personlighetstestet du får i en rekrytering',
      'Vanliga frågor om personlighetstestet',
    ]) {
      expect(rubriker).toContain(r)
    }
  })
})

describe('publika sidan: tilläggen', () => {
  it('färg och djur i Det här får du', () => {
    const { text } = sida()
    expect(text).toContain('Din färg och ditt djurRäknas fram ur dina svar och syns när du skapar ett gratiskonto.')
  })

  it('exempelresultatet efter snabbtestet, med en sann jämförelse och utan färg', () => {
    const { text, container } = sida()
    expect(text).toContain('Så kan resultatet se ut efter snabbtestet')
    expect(text).toContain('Troligen omtänksam, eftertänksam och strukturerad')
    expect(text).toContain(provJamforelse(jamforelseKalla(priorVersion('prov'))))
    const ex = container.querySelector('#exempelresultat')!
    expect(ex.textContent).not.toMatch(/Grön|Lyssnaren|golden/i)
  })

  it('trappans rad, banden och Vad du ser i varje steg', () => {
    const { text, container } = sida()
    expect(text).toContain('Ju fler påståenden du svarar på, desto säkrare och utförligare blir resultatet.')
    expect(container.querySelectorAll('.pt-band svg').length).toBe(3)
    expect(text).toContain('Vad du ser i varje steg')
    expect(text).toContain(`Alla ${ANTAL_YRKESOMRADEN} yrkesområden`)
  })

  it('exempelrapporten direkt efter trappan: fyra uppslag och bläddringen, ingen nedladdning', () => {
    const { container } = sida()
    const ex = container.querySelector('#exempelrapport')!
    expect(ex.textContent).toContain('Så ser rapporten från det fördjupade testet ut')
    expect(ex.querySelectorAll('img').length).toBe(4)
    const lank = ex.querySelector('a[href="/personlighet/exempelrapport?fran=publik_sida"]')
    expect(lank?.textContent).toContain('Bläddra i hela exemplet')
    expect(ex.querySelector('a[download], a[href$=".pdf"]')).toBeNull()
    // Direkt efter trappans sektion.
    const trappan = container.querySelector('.pt-femtio')!.closest('section')!
    expect(trappan.nextElementSibling).toBe(ex)
  })

  it('två FAQ-frågor sist, också i FAQPage', () => {
    const { faq } = sida()
    const namn = faq.mainEntity.map((q) => q.name)
    expect(namn.slice(-2)).toEqual(['Hur många påståenden behöver jag svara på?', 'Vad är min färg och mitt djur?'])
  })
})
