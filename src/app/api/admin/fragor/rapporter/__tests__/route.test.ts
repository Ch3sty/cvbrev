// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'

const lage = vi.hoisted(() => ({
  behorig: true,
  las: { data: [] as unknown[] | null, error: null as { message: string } | null },
  skriv: { data: [] as unknown[] | null, error: null as { message: string } | null },
  skrivningar: [] as unknown[],
  logg: [] as { typ: string; metadata: unknown }[],
}))

vi.mock('@/lib/admin/requireSuperAdmin', () => ({
  requireSuperAdmin: async () =>
    lage.behorig ? { ok: true, userId: 'admin', email: null } : { ok: false, response: new Response(null, { status: 403 }) },
}))
vi.mock('@/lib/admin/atgardslogg.server', () => ({
  medLogg: async (_: unknown, a: { typ: string; metadata: unknown }, gor: () => Promise<unknown>) => {
    lage.logg.push(a)
    try {
      return { ok: true, varde: await gor() }
    } catch (e) {
      return { ok: false, fel: 'atgard', detalj: String(e) }
    }
  },
}))
vi.mock('@/lib/supabase/admin', () => ({
  getSupabaseAdmin: () => ({
    from: () => ({
      select: () => ({ in: async () => lage.las }),
      update: (v: unknown) => ({
        in: (_: string, ids: unknown) => ({
          is: () => ({
            select: async () => {
              lage.skrivningar.push({ v, ids })
              return lage.skriv
            },
          }),
        }),
      }),
    }),
  }),
}))

import { POST } from '../route'

const A = '11111111-1111-4111-8111-111111111111'
const B = '22222222-2222-4222-8222-222222222222'
const anrop = (b: unknown = { ids: [A, B], utfall: 'rattad', nyckel: 'nyckel-12345' }) =>
  POST(new Request('http://x', { method: 'POST', body: JSON.stringify(b) }))

beforeEach(() => {
  Object.assign(lage, {
    behorig: true,
    las: { data: [{ id: A, q_id: 'q1', hanterad_at: null }, { id: B, q_id: 'q1', hanterad_at: '2026-12-01' }], error: null },
    skriv: { data: [{ id: A }], error: null },
    skrivningar: [],
    logg: [],
  })
})

describe('markera rapport som hanterad', () => {
  it('kräver behörighet och giltigt anrop', async () => {
    lage.behorig = false
    expect((await anrop()).status).toBe(403)
    lage.behorig = true
    expect((await anrop({ ids: [A], utfall: 'x', nyckel: 'nyckel-12345' })).status).toBe(400)
    expect(lage.logg).toHaveLength(0)
  })

  it('ändrar bara de öppna och loggar utan kommentar', async () => {
    const r = await anrop()
    expect(await r.json()).toEqual({ ok: true, antal: 1 })
    expect(lage.skrivningar).toMatchObject([{ ids: [A], v: { hanterad_utfall: 'rattad' } }])
    expect(lage.logg[0]).toMatchObject({ typ: 'rapport_hanterad', metadata: { q_id: 'q1', utfall: 'rattad', antal: 1 } })
  })

  it('skriver ingenting när läsningen misslyckas, när allt är klart eller när frågorna är olika', async () => {
    lage.las = { data: null, error: { message: 'x' } }
    expect((await anrop()).status).toBe(500)
    lage.las = { data: [{ id: A, q_id: 'q1', hanterad_at: 'x' }], error: null }
    expect((await anrop()).status).toBe(409)
    lage.las = { data: [{ id: A, q_id: 'q1', hanterad_at: null }, { id: B, q_id: 'q2', hanterad_at: null }], error: null }
    expect((await anrop()).status).toBe(400)
    expect(lage.logg).toHaveLength(0)
    expect(lage.skrivningar).toHaveLength(0)
  })

  it('säger ifrån när ingen rad ändrades', async () => {
    lage.skriv = { data: [], error: null }
    expect((await anrop()).status).toBe(500)
  })
})
