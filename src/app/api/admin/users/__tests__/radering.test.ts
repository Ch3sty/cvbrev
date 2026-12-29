import { beforeEach, describe, expect, it, vi } from 'vitest'

const raderaKonto = vi.fn()
const vakt = vi.fn()
vi.mock('@/lib/konto/raderaKonto.server', () => ({ raderaKonto: (...a: unknown[]) => raderaKonto(...a) }))
vi.mock('@/lib/admin/requireSuperAdmin', () => ({ requireSuperAdmin: () => vakt() }))
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => 'klient' }))
vi.mock('@/lib/stripe/grantPremiumDays', () => ({ grantPremiumDays: vi.fn() }))

import { DELETE } from '../[id]/route'
import { POST } from '../bulk/route'

const radera = (id: string) => DELETE({} as never, { params: Promise.resolve({ id }) })
const bulk = (userIds: string[]) => POST({ json: async () => ({ action: 'delete', userIds }) } as never)

beforeEach(() => {
  raderaKonto.mockReset().mockResolvedValue({ ok: true })
  vakt.mockReset().mockResolvedValue({ ok: true, userId: 'admin' })
})

describe('adminens radering', () => {
  it('går samma väg som användarens egen radering, utan avslutsrad', async () => {
    expect((await radera('u1')).status).toBe(200)
    expect(raderaKonto.mock.calls).toEqual([['klient', 'u1']])
  })

  it('svarar 502 när Stripe inte kan avsluta prenumerationen', async () => {
    raderaKonto.mockResolvedValue({ ok: false, fel: 'stripe', detalj: 'nere' })
    const svar = await radera('u1')
    expect(svar.status).toBe(502)
    expect((await svar.json()).error).toContain('kontot är kvar')
  })

  it('svarar 500 vid andra fel', async () => {
    raderaKonto.mockResolvedValue({ ok: false, fel: 'radering', detalj: 'boom' })
    expect((await radera('u1')).status).toBe(500)
  })

  it('raderar inget utan behörighet och aldrig det egna kontot', async () => {
    expect((await radera('admin')).status).toBe(400)
    expect((await bulk(['u1', 'admin'])).status).toBe(400)
    vakt.mockResolvedValue({ ok: false, response: new Response(null, { status: 403 }) })
    expect((await radera('u1')).status).toBe(403)
    expect((await bulk(['u1'])).status).toBe(403)
    expect(raderaKonto).not.toHaveBeenCalled()
  })

  it('flera konton: ett fel i Stripe stoppar inte de andra', async () => {
    raderaKonto.mockResolvedValueOnce({ ok: false, fel: 'stripe', detalj: 'nere' })
    const data = await (await bulk(['u1', 'u2'])).json()
    expect(data).toMatchObject({ success: false, succeeded: ['u2'], failed: [{ id: 'u1' }] })
  })

  it('högst 20 konton per radering', async () => {
    expect((await bulk(Array.from({ length: 21 }, (_, i) => `u${i}`))).status).toBe(400)
    expect(raderaKonto).not.toHaveBeenCalled()
  })
})
