/**
 * Sidan mottagaren landar på (P6, skissen G4 och G7): bara det som delats,
 * inga nivåer, mätare eller tal, noindex i metadata och G7 för borttagen och
 * okänd länk. Länken till publika testsidan syns.
 */
import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const m = vi.hoisted(() => ({ status: null as unknown }))
const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a) }))
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => ({}) }))
vi.mock('@/lib/personlighet/delning.server', () => ({ lasDelad: async () => m.status }))

import DelatSida, { generateMetadata } from '@/app/(public)/personlighet/delat/[token]/page'
import { delatInnehall } from '@/lib/personlighet/delning'

const TOKEN = 'abcdefghijklmnopqrstuv'
const sida = async () => render(await DelatSida({ params: Promise.resolve({ token: TOKEN }) }))

beforeEach(() => capture.mockClear())
afterEach(cleanup)

describe('delningssidan', () => {
  it('ord: rubriken, orden med vad de betyder, inga tal eller nivåer', async () => {
    m.status = { status: 'aktiv', innehall: delatInnehall({ kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre', 'conscientiousness:mer'], color: null }) }
    const { container } = await sida()
    const text = container.textContent ?? ''
    expect(text).toContain('Någon delade sina styrkor i jobbet')
    expect(text).toContain('Omtänksam.')
    expect(text).toContain('Märker hur andra har det och gör det lätt att samarbeta.')
    expect(text).toContain('Gör testet själv, gratis')
    expect(text).toContain('jobbcoach.ai/verktyg/personlighetstest')
    // Inga tal utom "20 påståenden" och "tre minuter" i knappens text, inga nivåord, inga mätare.
    expect(text.replace('20 påståenden', '')).not.toMatch(/\d/)
    expect(text).not.toMatch(/än de flesta|tydligt|något mer|något mindre|Stabilitet|Vänlighet/)
    expect(container.querySelector('.pers-matare, [data-matare]')).toBeNull()
    expect(container.querySelector('a[href="/verktyg/personlighetstest"]')).toBeTruthy()
    expect(capture).toHaveBeenCalledWith('share_page_viewed', { kind: 'words' })
  })

  it('färg: färgkortet med djuret och vad färgen betyder', async () => {
    m.status = { status: 'aktiv', innehall: delatInnehall({ kind: 'color', words: null, color: 'gron' }) }
    const { container } = await sida()
    const text = container.textContent ?? ''
    expect(text).toContain('Någon delade sin färg och sitt djur')
    expect(text).toContain('Grön, Lyssnaren')
    expect(text).toContain('Mitt djur: golden retrievern')
    expect(text).not.toContain('Ditt djur')
  })

  it('G7 för borttagen och okänd länk, utan uppgift om vem som delade', async () => {
    for (const status of [{ status: 'borttagen' }, { status: 'saknas' }]) {
      m.status = status
      const { container, unmount } = await sida()
      const text = container.textContent ?? ''
      expect(text).toContain('Den här delningen är borttagen.')
      expect(text).toContain('Se vad som utmärker dig på jobbet')
      expect(text).toContain('20 påståenden utan konto, ungefär tre minuter.')
      expect(text).toContain('Gör testet själv')
      expect(container.querySelector('a[href="/verktyg/personlighetstest"]')).toBeTruthy()
      unmount()
    }
    expect(capture).toHaveBeenCalledWith('share_page_viewed', { kind: 'borttagen' })
  })

  it('noindex i metadata, og:image 1200 × 630 för en aktiv länk', async () => {
    m.status = { status: 'aktiv', innehall: delatInnehall({ kind: 'color', words: null, color: 'gron' }) }
    const meta = await generateMetadata({ params: Promise.resolve({ token: TOKEN }) })
    expect(meta.robots).toMatchObject({ index: false })
    const og = meta.openGraph as { images: Array<{ url: string; width: number; height: number }> }
    expect(og.images[0]).toMatchObject({ url: `/api/og/personlighet/${TOKEN}?format=link`, width: 1200, height: 630 })
    m.status = { status: 'borttagen' }
    const borta = await generateMetadata({ params: Promise.resolve({ token: TOKEN }) })
    expect(borta.robots).toMatchObject({ index: false })
    expect(borta.openGraph).toBeUndefined()
  })
})
