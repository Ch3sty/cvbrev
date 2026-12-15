/**
 * Delningsdialogen (P6, skissen G1, G1b, G6): förvalda ord, högst tre,
 * raden, Kopiera länk skapar länken, en befintlig länk visar G1b och tas
 * bort där. Inget namn, inga nivåer.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resultatUrZ, SARA_Z } from '../../resultat/__tests__/personer'
import { delningsFarg, fargInnehall, ordVal } from '@/lib/personlighet/delning'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a) }))

import Delningsdialog from '../Delningsdialog'

const r = resultatUrZ({ ...SARA_Z, openness: 0.5 })
const props = { sessionId: '11111111-2222-4333-8444-555555555555', ord: ordVal(r), farg: fargInnehall(delningsFarg(r))! }

let aktiv: { href: string; kind: string; token: string } | null
const anrop: Array<{ url: string; method: string; body?: unknown }> = []

beforeEach(() => {
  aktiv = null
  anrop.length = 0
  capture.mockClear()
  window.scrollTo = (() => {}) as typeof window.scrollTo
  Object.assign(navigator, { clipboard: { writeText: vi.fn(async () => {}) } })
  global.fetch = vi.fn(async (url: string, init?: RequestInit) => {
    const method = init?.method ?? 'GET'
    const body = init?.body ? JSON.parse(String(init.body)) : undefined
    anrop.push({ url, method, body })
    if (method === 'GET') return new Response(JSON.stringify({ delning: aktiv }), { status: 200 })
    if (method === 'POST') {
      aktiv = { href: '/personlighet/delat/abcdefghijklmnopqrstuv', kind: body.kind, token: 'abcdefghijklmnopqrstuv' }
      return new Response(JSON.stringify({ delning: aktiv, befintlig: false }), { status: 201 })
    }
    aktiv = null
    return new Response(JSON.stringify({ borttagen: true, kind: 'words' }), { status: 200 })
  }) as unknown as typeof fetch
})
afterEach(cleanup)

describe('Delningsdialogen', () => {
  it('G1: förvalda ord, högst tre, raden och två knappar', async () => {
    render(<Delningsdialog open onClose={() => {}} start="words" {...props} />)
    await screen.findByText('Dela ditt resultat')
    expect(screen.getByText('Bara det du valt syns. Du kan ta bort länken när du vill.')).toBeTruthy()
    const valda = screen.getAllByRole('button', { pressed: true }).map((b) => b.textContent)
    expect(valda).toEqual(['Omtänksam', 'Eftertänksam', 'Strukturerad'])
    // Fjärde ordet går inte att välja förrän ett är bortvalt.
    const nytankande = screen.getByRole('button', { name: 'Nytänkande' })
    expect((nytankande as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Strukturerad' }))
    expect((screen.getByRole('button', { name: 'Nytänkande' }) as HTMLButtonElement).disabled).toBe(false)
    expect(screen.getByText('Spara bild')).toBeTruthy()
    expect(screen.getByText('Kopiera länk')).toBeTruthy()
    expect(document.body.textContent).not.toMatch(/än de flesta|\d/)
  })

  it('Kopiera länk skapar länken med bara nycklarna och visar G1b', async () => {
    render(<Delningsdialog open onClose={() => {}} start="words" {...props} />)
    await screen.findByText('Kopiera länk')
    await act(async () => {
      fireEvent.click(screen.getByText('Kopiera länk'))
    })
    await screen.findByText('Länken är klar.')
    const post = anrop.find((a) => a.method === 'POST')
    expect(post?.body).toEqual({ sessionId: props.sessionId, kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre', 'conscientiousness:mer'] })
    expect(capture).toHaveBeenCalledWith('share_created', { kind: 'words' })
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(expect.stringContaining('/personlighet/delat/abcdefghijklmnopqrstuv'))
  })

  it('färgkortets knapp öppnar med färg och djur förvalt', async () => {
    render(<Delningsdialog open onClose={() => {}} start="color" {...props} />)
    await screen.findByText('Kopiera länk')
    expect(screen.getByRole('tab', { selected: true }).textContent).toBe('Min färg och mitt djur')
    expect(document.querySelector('[data-forhand="color"]')).toBeTruthy()
  })

  it('en befintlig länk visar G1b, och där tas den bort (G6)', async () => {
    aktiv = { href: '/personlighet/delat/abcdefghijklmnopqrstuv', kind: 'words', token: 'abcdefghijklmnopqrstuv' }
    render(<Delningsdialog open onClose={() => {}} start="words" {...props} />)
    await screen.findByText('Länken är klar.')
    fireEvent.click(screen.getByText('Ta bort länken'))
    expect(screen.getByText('Ta bort länken?')).toBeTruthy()
    await act(async () => {
      fireEvent.click(screen.getByText('Ta bort'))
    })
    await waitFor(() => expect(screen.getByText('Kopiera länk')).toBeTruthy())
    expect(anrop.some((a) => a.method === 'DELETE')).toBe(true)
    expect(capture).toHaveBeenCalledWith('share_revoked', { kind: 'words' })
  })
})
