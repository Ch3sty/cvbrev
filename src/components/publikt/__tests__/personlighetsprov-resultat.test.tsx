/**
 * Personlighetstest Snabbtest på /verktyg/personlighetstest (P2, skissen B1
 * och B2).
 *
 * Hela sidan renderas, så att ingressen och h1 går att kontrollera i
 * resultatläget. Vaktar det som inte får stå publikt: intervjuråden
 * (INTERVJU), kravprofilernas "väger tungt", de omvända påståendena, hela
 * frågor, yrkesutfall, färgen och djuret. Och att resultatet har de fem
 * personlighetsdragen med "troligen" och rekryterarraden, de som sticker ut
 * först med chip, att ingressen och den enda h1:an står kvar och att det
 * fasta arket bär vägen till kontot.
 */

import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn(), identifyUser: vi.fn() }))
vi.mock('@/components/auth/RedirectLoggedIn', () => ({ default: () => null }))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/verktyg/personlighetstest',
  useSearchParams: () => new URLSearchParams(),
}))

import PersonlighetstestSida from '@/app/(public)/verktyg/personlighetstest/page'
import { ANTAL_PASTAENDEN } from '@/lib/personlighet/smakprov-pastaenden'
import { INTERVJU, KRAVPROFILER } from '@/lib/personlighet/smakprov-tolkning'
import { FARGER, FRAGOR, NIVAER } from '@/lib/personlighet/innehall'
import { provSvar } from '@/lib/personlighet/prov-svar'
import { raknaFarg } from '@/lib/personlighet/farg'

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

const INGRESS = 'Tjugo påståenden på samma modell som MAP och de flesta test i svensk rekrytering. Du får din profil direkt och en rad per faktor om hur en rekryterare läser den.'

/** Ett riktigt serversvar (provSvar) för en profil där Vänlighet, Utåtriktning och Samvetsgrannhet sticker ut. */
const SVAR = provSvar({
  normVersion: 'prior-2026-12a',
  drag: {
    agreeableness: { z: 1.1, niva: 'troligenMer' },
    extraversion: { z: -0.8, niva: 'troligenMindre' },
    conscientiousness: { z: 0.6, niva: 'troligenMer' },
    openness: { z: 0.1, niva: 'troligenSomDeFlesta' },
    stability: { z: -0.3, niva: 'troligenSomDeFlesta' },
  },
  stickerUt: ['agreeableness', 'extraversion', 'conscientiousness'],
  farg: raknaFarg(-0.8, 1.1, { prov: true }),
})

function json(status: number, data: unknown) {
  return Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(data) } as Response)
}

const vanta = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms)
  })

beforeEach(() => {
  cleanup()
  vi.useFakeTimers({ shouldAdvanceTime: true })
  sessionStorage.clear()
  vi.stubGlobal(
    'fetch',
    vi.fn((_url: string, init?: RequestInit) => {
      const { token } = JSON.parse(String(init?.body))
      return json(200, { token, ...SVAR, expiresAt: '2026-11-27T00:00:00Z' })
    })
  )
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('snabbtestets resultat på verktygssidan', () => {
  it('fem personlighetsdrag med troligen, de som sticker ut först, inget låst publikt, ingressen kvar', async () => {
    const { container } = render(<PersonlighetstestSida />)
    const provet = container.querySelector('#provet')!
    // Före: en h1, ingressen, inga rubriker i provrutan.
    expect(container.querySelectorAll('h1')).toHaveLength(1)
    expect(provet.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0)

    for (let i = 0; i < ANTAL_PASTAENDEN; i++) {
      const lagen = screen.getAllByRole('radio')
      fireEvent.click(lagen[3])
      await vanta(200)
    }
    await vanta(600)
    await waitFor(() => expect(container.querySelector('[data-personlighet-profil]')).not.toBeNull(), { timeout: 3000 })

    // Rubriken med troligen, polorden för de tre som sticker ut.
    expect(container.querySelector('[data-prov-rubrik]')!.textContent).toBe('Troligen omtänksam, eftertänksam och strukturerad')

    // De fem i serverns ordning, var och en med läget i ord, mätaren och rekryterarraden.
    const rader = [...container.querySelectorAll<HTMLElement>('[data-drag]')]
    expect(rader.map((r) => r.getAttribute('data-drag'))).toEqual(['agreeableness', 'extraversion', 'conscientiousness', 'stability', 'openness'])
    rader.forEach((r, i) => {
      const d = SVAR.drag[i]
      expect(r.textContent).toContain(d.namn)
      expect(r.textContent).toContain(d.nivaOrd)
      expect(r.querySelector('[data-matare]')).not.toBeNull()
      expect(r.querySelector('[data-lasning]')!.textContent).toBe(d.rad)
      expect(r.textContent!.includes('Sticker ut')).toBe(i < 3)
    })
    expect(rader[0].textContent).toContain(NIVAER.agreeableness.troligen.mer.rubrik)

    // Förhandsvisningen: suddat färgkort, frågan som fyra ord, tre namn, kontoknappen.
    const sparr = container.querySelector<HTMLElement>('[data-personlighet-sparr]')!
    expect(sparr.textContent).toContain('Svara på 30 till, så får du ett resultat du kan lita på')
    expect(sparr.querySelector('[data-fargkort-suddat]')).not.toBeNull()
    expect(sparr.querySelector('a[data-cta="personlighetsprov-gate"]')).not.toBeNull()
    const glimt = sparr.querySelector<HTMLElement>('[data-prov-fraga] .pers-glimt-forsta span')!
    expect(glimt.textContent!.replace('”', '').split(/\s+/).length).toBeLessThanOrEqual(4)
    expect([...sparr.querySelectorAll('[data-prov-yrken] li')]).toHaveLength(3)
    // P5: länken öppnar exempelrapportens visning, med ytan för mätningen.
    expect(sparr.querySelector('a[data-exempelrapport]')?.getAttribute('href')).toBe('/personlighet/exempelrapport?fran=snabbtest_resultat')

    // Inget som hör till kontot står publikt.
    const sidtext = container.textContent ?? ''
    for (const k of KRAVPROFILER) expect(sidtext).not.toContain(k.vagerTungt)
    for (const band of Object.values(INTERVJU)) for (const text of Object.values(band)) expect(sidtext).not.toContain(text)
    // Undantag: de två exempelfrågorna i Frågor rekryteraren lär ställa (SEO-rättelse F9 i den godkända skissen).
    const exempelfragor = [FRAGOR.drag.conscientiousness.mer[0].text, FRAGOR.drag.extraversion.mindre[0].text]
    for (const drag of Object.values(FRAGOR.drag)) for (const sida of Object.values(drag)) for (const q of sida) if (!exempelfragor.includes(q.text)) expect(sidtext).not.toContain(q.text)
    for (const f of Object.values(FARGER)) {
      expect(provet.textContent).not.toContain(f.typnamn)
      expect(provet.textContent).not.toContain(`Ditt djur: ${f.djur}`)
    }
    expect(provet.querySelector('[data-fargkort]')).toBeNull()
    expect(provet.textContent).not.toMatch(/omvända|En styrka här|Ha ett svar redo|av 100/)
    expect(sidtext).not.toMatch(/Passar profilen|Räkna med en fråga om|Kräver ett bra svar om/)

    // Ingressen och h1 står kvar i resultatläget, inga rubriker i provrutan.
    expect(container.querySelectorAll('h1')).toHaveLength(1)
    const ingresser = [...container.querySelectorAll('p')].filter((p) => p.textContent?.includes(INGRESS))
    expect(ingresser).toHaveLength(1)
    // P5, beslut-premium 5.1: tre minuter.
    expect(ingresser[0].textContent).toContain('Inget konto, ungefär tre minuter.')
    expect(provet.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0)

    // Det fasta arket på telefonen bär samma väg till kontot.
    const ark = container.querySelector('[data-personlighet-ark] a[data-cta="personlighetsprov-gate"]')
    expect(ark?.getAttribute('href')).toMatch(/^\/register\?personlighet=/)
  }, 20000)
})
