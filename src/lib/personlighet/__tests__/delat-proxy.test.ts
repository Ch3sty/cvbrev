/**
 * Proxyn för delningssidan (P6): 410 för borttagen länk, 404 för okänd,
 * samma sida; alltid noindex och ingen cache; ingen Set-Cookie, inte heller
 * attributionscookien när besökaren kommer från LinkedIn.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

const m = vi.hoisted(() => ({ status: 'aktiv' as 'aktiv' | 'borttagen' | 'saknas', session: vi.fn() }))
vi.mock('@/lib/personlighet/delning-rad', () => ({ delningStatus: async () => m.status }))
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => ({}) }))
vi.mock('@/lib/supabase/middleware', () => ({ updateSession: m.session }))

import { proxy } from '@/proxy'

const TOKEN = 'abcdefghijklmnopqrstuv'
const begaran = (extra: Record<string, string> = {}) =>
  new NextRequest(`https://www.jobbcoach.ai/personlighet/delat/${TOKEN}`, {
    headers: { 'sec-fetch-dest': 'document', referer: 'https://www.linkedin.com/', ...extra },
  })

describe('proxyn för /personlighet/delat', () => {
  beforeEach(() => m.session.mockClear())

  it('aktiv länk: släpps fram utan session och utan cookie, noindex och no-store', async () => {
    m.status = 'aktiv'
    const res = await proxy(begaran())
    expect(res.status).toBe(200)
    expect(res.headers.get('X-Robots-Tag')).toBe('noindex')
    expect(res.headers.get('Cache-Control')).toContain('no-store')
    expect(res.headers.get('set-cookie')).toBeNull()
    expect(m.session).not.toHaveBeenCalled()
  })

  it('borttagen länk ger 410, okänd 404, samma sida', async () => {
    m.status = 'borttagen'
    const borta = await proxy(begaran())
    expect(borta.status).toBe(410)
    expect(borta.headers.get('x-middleware-rewrite')).toContain(`/personlighet/delat/${TOKEN}`)
    m.status = 'saknas'
    const okand = await proxy(begaran())
    expect(okand.status).toBe(404)
    expect(okand.headers.get('X-Robots-Tag')).toBe('noindex')
    expect(okand.headers.get('set-cookie')).toBeNull()
  })

  it('RSC-hämtningar får ingen status', async () => {
    m.status = 'borttagen'
    const res = await proxy(begaran({ 'sec-fetch-dest': 'empty' }))
    expect(res.status).toBe(200)
  })
})
