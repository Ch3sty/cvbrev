/**
 * Premiumkortet (skissen C6, C7): paketnamn och pris ur PLANS via
 * paketMedPris, aldrig skrivna i komponenten; köpknappen till köpsteget med
 * platsen; mätningen som PaywallCard; Premiumanvändaren utan pris.
 */

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a), identifyUser: vi.fn() }))

import { paketMedPris, SALD_PLAN } from '@/lib/plans/plans'
import Premiumkort from '../Premiumkort'
import { byggResultatVy } from '../vy'
import { sara } from './personer'

afterEach(() => {
  cleanup()
  capture.mockClear()
})

const kort = (premium: boolean) =>
  byggResultatVy({ resultat: sara(), testType: 'personlighet-grund', completedAt: null, premium }).premiumkort!

describe('Premiumkortet', () => {
  it('prisraden är paketMedPris ur PLANS', () => {
    const { container } = render(<Premiumkort kort={kort(false)} />)
    expect(container.querySelector('[data-prisrad]')?.textContent).toBe(`Ingår i ${paketMedPris(SALD_PLAN)}`)
  })

  it('komponenterna har inga hårdkodade priser eller paketnamn', () => {
    for (const fil of ['Premiumkort.tsx', 'resultat-copy.ts', 'vy.ts', 'Matning.tsx']) {
      const src = readFileSync(join(__dirname, '..', fil), 'utf8')
      expect(src).not.toMatch(/\d+\s?kr\b/)
      expect(src).not.toMatch(/Jobbcoach Premium/)
    }
  })

  it('köpknappen mäter trycket med platsen och går till köpsteget', () => {
    const plats = { href: '' }
    Object.defineProperty(window, 'location', { value: plats, writable: true })
    const { container } = render(<Premiumkort kort={kort(false)} />)
    fireEvent.click(container.querySelector('[data-cta="personlighet-kop"]')!)
    expect(capture).toHaveBeenCalledWith('paywall_cta_clicked', expect.objectContaining({ surface: 'personlighet_resultat_kort', plats: 'personlighet_resultat_kort', cta: 'primary' }))
    expect(plats.href).toContain('plats=personlighet_resultat_kort')
  })

  it('Premiumanvändaren efter 50: ingen pris, knappen till det fördjupade testet', () => {
    const { container } = render(<Premiumkort kort={kort(true)} />)
    expect(container.querySelector('[data-prisrad]')).toBeNull()
    expect(container.querySelector('[data-cta="personlighet-fordjupat"]')?.getAttribute('href')).toBe('/dashboard/tester/personlighet-avancerad')
    expect(container.textContent).not.toContain(paketMedPris(SALD_PLAN))
  })

  it('förhandsvisningen av frågorna har bara fyra ord per fråga', () => {
    const k = kort(false)
    const { container } = render(<Premiumkort kort={k} />)
    const glimtar = [...container.querySelectorAll('.pers-sudd-fraga .pers-glimt-forsta span')].map((s) => s.textContent ?? '')
    expect(glimtar).toHaveLength(2)
    for (const g of glimtar) expect(g.replace('”', '').trim().split(/\s+/).length).toBeLessThanOrEqual(4)
  })
})
