// @vitest-environment jsdom
/**
 * checkout_started skjuts på raden före hoppet till Stripe. Den måste förbi
 * posthog-js kö och ut med sendBeacon, annars finns ingen sida kvar som
 * skickar den (adminens "Gick till kassan" visade 3 mot ungefär 5 köp,
 * 2026-12-04). Övriga händelser ska gå som förut.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { capture, SKICKAS_DIREKT } from '../events'

type Anrop = [string, Record<string, unknown> | undefined, unknown]

function sattKlient(captureFn: (...a: unknown[]) => void) {
  ;(window as unknown as { posthog?: unknown }).posthog = { __loaded: true, capture: captureFn, identify: () => {} }
}

describe('händelser som skickas direkt', () => {
  let anrop: Anrop[]

  beforeEach(() => {
    anrop = []
    sattKlient((e, p, o) => anrop.push([e as string, p as Record<string, unknown> | undefined, o]))
  })

  afterEach(() => {
    delete (window as unknown as { posthog?: unknown }).posthog
    vi.restoreAllMocks()
  })

  it('checkout_started går förbi kön med sendBeacon', () => {
    capture('checkout_started', { plan: 'all_month', length: 'månad', kampanj: null })

    expect(anrop).toHaveLength(1)
    const [handelse, egenskaper, val] = anrop[0]
    expect(handelse).toBe('checkout_started')
    expect(egenskaper).toMatchObject({ plan: 'all_month' })
    expect(val).toEqual({ send_instantly: true, transport: 'sendBeacon' })
  })

  it('andra händelser skickas utan särskilda val, som förut', () => {
    capture('consent_checked', { plan: 'all_month' })

    expect(anrop).toHaveLength(1)
    expect(anrop[0][0]).toBe('consent_checked')
    expect(anrop[0][2]).toBeUndefined()
  })

  it('ett fel i mätningen kastas aldrig vidare till köpet', () => {
    sattKlient(() => {
      throw new Error('blockerad')
    })

    expect(() => capture('checkout_started', { plan: 'all_month', length: 'månad', kampanj: null })).not.toThrow()
  })

  it('listan är kort och uttalad', () => {
    expect([...SKICKAS_DIREKT]).toEqual(['checkout_started'])
  })
})
