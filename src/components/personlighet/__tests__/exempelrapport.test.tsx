/**
 * Exempelrapportens visning (P5, skissen I4 och I5): bandet, en sida i taget
 * på telefon, pilar och prickar, ingen nedladdning, mätningen med ytan.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a) }))

import Exempelrapport from '../Exempelrapport'
import { RAPPORT_CSS, rapportSidorHtml } from '@/lib/personlighet/rapport/mall'
import { saraRapportIndata } from '@/lib/personlighet/rapport/exempel'

const { html } = rapportSidorHtml({ ...saraRapportIndata(), exempel: true })

beforeEach(() => {
  capture.mockClear()
  window.matchMedia = ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia
})
afterEach(cleanup)

describe('Exempelrapport', () => {
  it('visar bandet, en sida i taget och bläddrar med pilarna', () => {
    const { container, unmount } = render(<Exempelrapport sidor={html} css={RAPPORT_CSS} kalla="premiumkort" stangHref="/verktyg/personlighetstest" />)
    expect(screen.getAllByText('Exempel. Sara är påhittad.').length).toBeGreaterThan(0)
    expect(container.querySelectorAll('section.rp')).toHaveLength(1)
    expect(container.querySelector('section.rp')?.getAttribute('data-sida')).toBe('1')
    fireEvent.click(screen.getByLabelText('Nästa sida'))
    expect(container.querySelector('section.rp')?.getAttribute('data-sida')).toBe('2')
    fireEvent.click(screen.getByLabelText(`Sida ${html.length}`))
    expect(screen.getByText(`${html.length} / ${html.length}`)).toBeTruthy()
    expect(container.querySelector('a[download], a[href$=".pdf"]')).toBeNull()
    expect(capture).toHaveBeenCalledWith('report_example_opened', { surface: 'premiumkort' })
    unmount()
    expect(capture).toHaveBeenCalledWith('report_example_pages', { surface: 'premiumkort', pages_viewed: 3 })
  })

  it('börjar på ?sida och håller sig inom rapporten', () => {
    const { container } = render(<Exempelrapport sidor={html} css={RAPPORT_CSS} kalla="direkt" start={99} stangHref="/" />)
    expect(container.querySelector('section.rp')?.getAttribute('data-sida')).toBe(String(html.length))
    expect((screen.getByLabelText('Nästa sida') as HTMLButtonElement).disabled).toBe(true)
  })
})
