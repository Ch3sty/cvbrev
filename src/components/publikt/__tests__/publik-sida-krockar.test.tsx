/**
 * /verktyg/personlighetstest efter P5 (beslut-premium avsnitt 5.1 till 5.4,
 * skissen I1 till I3): de beslutade ersättningarna finns och de gamla
 * meningarna inte, tilläggen finns, och allt annat som rankar står kvar
 * (H1, FAQ-frågorna, rubrikerna).
 *
 * Omritningen 2026-12-15 (personlighetsklustrets plan R3, R4, 4.5, 4.6 fråga 2):
 * Fördjupat säger vad man får i stället för "30 delfaktorer" och "arbetsstil",
 * exempelrapporten heter "Så ser dina resultat från det fördjupade testet ut"
 * och visar elva sidor, och sex nya FAQ-frågor står sist.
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
    // R3: inga delfaktorer som köpargument i trappan.
    expect(text).toContain(`${TESTTAL.personlighetFordjupad.minuter} minuter. Alla frågor din profil väcker, var den är en styrka i alla ${ANTAL_YRKESOMRADEN} yrkesområden och dina resultat att ladda ned.`)
    expect(text).not.toContain('30 delfaktorer. Din arbetsstil')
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
    expect(text).not.toContain('Din arbetsstil och fler frågor din profil väcker.')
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
    // Omtaget v3 (plan 5.3, ägarbeslut 4): ord tillagda i H1, två FAQ-frågor tillagda efter modellfrågan.
    expect(container.querySelector('h1')?.textContent).toBe('Personlighetstest enligt Big Five, gratis och utan konto')
    const namn = faq.mainEntity.map((q) => q.name)
    const tillagda = ['Är Big Five samma sak som femfaktormodellen?', 'Vad står OCEAN för?']
    expect(namn.filter((n) => !tillagda.includes(n)).slice(0, GAMLA_FRAGOR.length)).toEqual(GAMLA_FRAGOR)
    for (const t of tillagda) expect(namn).toContain(t)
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
    // Tre i trappan och tre i Hur säkert är ett personlighetstest?
    expect(container.querySelectorAll('.pt-trio .pt-band svg').length).toBe(3)
    expect(container.querySelectorAll('.pt-saker .pt-band svg').length).toBe(3)
    expect(text).toContain('Tre frågor du sannolikt får på en intervju')
    expect(text).toContain('Vad du ser i varje steg')
    expect(text).toContain(`Alla ${ANTAL_YRKESOMRADEN} yrkesområden`)
  })

  it('exempelrapporten direkt efter exemplet: elva sidor att bläddra i, ingen nedladdning', () => {
    const { container } = sida()
    const ex = container.querySelector('#exempelrapport')!
    // Planen 4.6 fråga 2: H2-bytet.
    expect(ex.querySelector('h2')?.textContent).toBe('Så ser dina resultat från det fördjupade testet ut')
    expect(ex.querySelectorAll('.pt-bok-sida img').length).toBe(11)
    // Köpknappen under exemplet (planen 4.6).
    expect(ex.textContent).toMatch(/Köp Premium/)
    const lank = ex.querySelector('a[href="/personlighet/exempelrapport?fran=publik_sida"]')
    expect(lank?.textContent).toContain('Bläddra i hela exemplet')
    expect(ex.querySelector('a[download], a[href$=".pdf"]')).toBeNull()
    // Direkt efter exemplet efter snabbtestet, som står direkt efter trappan.
    const trappan = container.querySelector('#hela-testet')!
    expect(trappan.nextElementSibling).toBe(container.querySelector('#exempelresultat'))
    expect(container.querySelector('#exempelresultat')!.nextElementSibling).toBe(ex)
  })

  it('P5:s två FAQ-frågor och omritningens sex nya sist, också i FAQPage', () => {
    const { faq, container } = sida()
    const namn = faq.mainEntity.map((q) => q.name)
    expect(namn.slice(-8)).toEqual([
      'Hur många påståenden behöver jag svara på?',
      'Vad är min färg och mitt djur?',
      'Finns det ett gratis Big Five-test på svenska?',
      'Är det här samma sak som 16 personligheter eller Myers-Briggs?',
      'Kan ett personlighetstest visa vilket jobb som passar mig?',
      'Hur tillförlitligt är ett personlighetstest?',
      'Kan man misslyckas på ett personlighetstest?',
      'Kan jag ladda ned mitt resultat?',
    ])
    // FAQ och FAQPage följer varandra.
    const synliga = [...container.querySelectorAll('.p3-faq summary')].map((s) => s.textContent)
    expect(synliga).toEqual(namn)
  })

  it('ingen SVT-uppgift på sidan (ägaren 2026-12-15)', () => {
    const { text, container, faq } = sida()
    expect(text).not.toMatch(/SVT|Stiftelsen för tillämpad psykologi/)
    expect(container.querySelector('a[href*="svt.se"]')).toBeNull()
    expect(JSON.stringify(faq)).not.toMatch(/SVT/)
    expect(text).toContain('Ett test är aldrig säkrare än påståendena och jämförelsen bakom det')
  })
})
