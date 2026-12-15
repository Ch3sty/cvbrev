/**
 * Rapportens PDF-rutt (docs/plan-personlighet-resultat-2026-12.md P5):
 * behörigheten kontrolleras på servern. Utan inloggning 401, annans eller
 * okänd session 404, ett 50-resultat 404, gratiskonto 403, Premium 200 med
 * PDF, filnamn utan namn och ingen cache.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { saraResultat } from '@/lib/personlighet/rapport/exempel'

const m = vi.hoisted(() => ({
  user: null as { id: string } | null,
  las: null as unknown,
  scope: null as unknown,
  pdf: vi.fn(async () => Buffer.from('%PDF-1.7 test')),
  html: vi.fn(() => '<html></html>'),
}))

vi.mock('next/headers', () => ({ cookies: async () => ({}) }))
vi.mock('@/lib/supabase/verifierad-anvandare', () => ({ hamtaVerifieradAnvandare: async () => m.user }))
vi.mock('@/lib/supabase/server', () => ({
  createServerClient: () => ({
    from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { full_name: 'Kim Testsson' } }) }) }) }),
  }),
}))
vi.mock('@/lib/supabase/premiumAccess', () => ({ getUserScope: async () => m.scope }))
vi.mock('@/lib/tests/skrivKlient', () => ({ testSkrivKlient: () => ({}) }))
vi.mock('@/lib/personlighet/resultat.server', () => ({
  lasOchFrys: vi.fn(async (_a: unknown, _b: unknown, id: string, userId: string, testType: string) =>
    id === 'min-session' && userId === 'u1' && testType === 'personlighet-avancerad' ? m.las : null
  ),
}))
vi.mock('@/lib/access/features', () => ({ scopeHasFeature: (scope: unknown, f: string) => f === 'tests_above_base' && scope === 'tester' }))
vi.mock('@/lib/personlighet/rapport/pdf.server', () => ({ rapportPdf: m.pdf }))
vi.mock('@/lib/personlighet/rapport/typsnitt.server', () => ({ rapportFontFaceInbaddad: () => '' }))
vi.mock('@/lib/personlighet/rapport/mall', () => ({ rapportHtml: m.html }))

import { GET } from '../[sessionId]/route'

const anrop = (id: string) => GET(new Request(`http://x/api/personlighet/rapport/${id}`), { params: Promise.resolve({ sessionId: id }) })
const rad = { completed_at: '2026-12-14T10:00:00.000Z', scores: null, facet_scores: null }

describe('GET /api/personlighet/rapport/[sessionId]', () => {
  beforeEach(() => {
    m.user = { id: 'u1' }
    m.las = { rad, resultat: saraResultat() }
    m.scope = 'tester'
    m.pdf.mockClear()
    m.html.mockClear()
  })

  it('401 utan inloggning', async () => {
    m.user = null
    expect((await anrop('min-session')).status).toBe(401)
    expect(m.pdf).not.toHaveBeenCalled()
  })

  it('404 för någon annans eller en okänd session', async () => {
    expect((await anrop('annans-session')).status).toBe(404)
    m.user = { id: 'u2' }
    expect((await anrop('min-session')).status).toBe(404)
    expect(m.pdf).not.toHaveBeenCalled()
  })

  it('404 för ett resultat efter 50 påståenden', async () => {
    m.las = { rad, resultat: { ...saraResultat(), antal: 50 } }
    expect((await anrop('min-session')).status).toBe(404)
  })

  it('403 för ett gratiskonto, och ingen PDF skapas', async () => {
    m.scope = null
    const svar = await anrop('min-session')
    expect(svar.status).toBe(403)
    expect(m.pdf).not.toHaveBeenCalled()
    expect(m.html).not.toHaveBeenCalled()
  })

  it('200 med PDF för Premium: filnamn med datum och utan namn, ingen cache, noindex', async () => {
    const svar = await anrop('min-session')
    expect(svar.status).toBe(200)
    expect(svar.headers.get('Content-Type')).toBe('application/pdf')
    const cd = svar.headers.get('Content-Disposition') ?? ''
    expect(cd).toContain('Personlighetsrapport-2026-12-14.pdf')
    expect(cd).not.toMatch(/Kim|Testsson/)
    expect(svar.headers.get('Cache-Control')).toBe('private, no-store')
    expect(svar.headers.get('X-Robots-Tag')).toBe('noindex')
    const inn = (m.html.mock.calls[0] as unknown as [{ profil: { namn: string }; exempel?: boolean }])[0]
    expect(inn.profil.namn).toBe('Kim Testsson')
    expect(inn.exempel).toBeFalsy()
  })
})
