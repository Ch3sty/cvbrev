import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ADMIN, Databas, KUND, NYCKEL, begaran, medId } from '@/lib/admin/kunder/__tests__/attrapp'

const raderaKonto = vi.fn()
const vakt = vi.fn()
let db: Databas
vi.mock('@/lib/konto/raderaKonto.server', () => ({ raderaKonto: (...a: unknown[]) => raderaKonto(...a) }))
vi.mock('@/lib/admin/requireSuperAdmin', () => ({ requireSuperAdmin: () => vakt() }))
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => db }))
vi.mock('@/lib/admin/kunder/cache.server', () => ({ rensaAdminCache: vi.fn() }))

import { DELETE } from '../[id]/route'

const radera = (id: string, body: Record<string, unknown> = {}, huvuden?: Record<string, string>) =>
  DELETE(begaran({ nyckel: NYCKEL, epost: 'Anna@Exempel.se ', ...body }, huvuden) as never, medId(id))

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  db = new Databas()
  db.tabeller.profiles = [{ id: KUND, email: 'anna@exempel.se' }, { id: ADMIN, email: 'admin@exempel.se' }]
  raderaKonto.mockReset().mockResolvedValue({ ok: true })
  vakt.mockReset().mockResolvedValue({ ok: true, userId: ADMIN })
})

describe('adminens radering', () => {
  it('går samma väg som användarens egen radering, utan avslutsrad', async () => {
    expect((await radera(KUND)).status).toBe(200)
    expect(raderaKonto.mock.calls).toEqual([[db, KUND]])
    expect(db.tabeller.admin_actions[0]).toMatchObject({ action_type: 'radera', status: 'klar' })
    expect(JSON.stringify(db.tabeller.admin_actions)).not.toContain('exempel.se')
  })

  it('kräver rätt adress, kontrollerad på servern', async () => {
    expect((await radera(KUND, { epost: 'annan@exempel.se' })).status).toBe(400)
    expect((await radera(KUND, { epost: undefined })).status).toBe(400)
    expect(raderaKonto).not.toHaveBeenCalled()
  })

  it('ett konto utan adress bekräftas med början av id, aldrig med ett tomt fält', async () => {
    db.tabeller.profiles = [{ id: KUND, email: null }]
    expect((await radera(KUND, { epost: '' })).status).toBe(400)
    expect((await radera(KUND, { epost: KUND.slice(0, 8) })).status).toBe(200)
  })

  it('svarar 502 när Stripe inte kan avsluta prenumerationen', async () => {
    raderaKonto.mockResolvedValue({ ok: false, fel: 'stripe', detalj: 'nere' })
    const svar = await radera(KUND)
    expect(svar.status).toBe(502)
    expect((await svar.json()).error).toContain('kontot är kvar')
    expect(db.tabeller.admin_actions[0].status).toBe('misslyckad')
  })

  it('svarar 500 vid andra fel', async () => {
    raderaKonto.mockResolvedValue({ ok: false, fel: 'radering', detalj: 'boom' })
    expect((await radera(KUND)).status).toBe(500)
  })

  it('raderar inget utan behörighet, från en annan webbplats eller det egna kontot', async () => {
    expect((await radera(ADMIN, { epost: 'admin@exempel.se' })).status).toBe(400)
    expect((await radera(KUND, {}, { origin: 'https://annan.example' })).status).toBe(403)
    vakt.mockResolvedValue({ ok: false, response: new Response(null, { status: 403 }) })
    expect((await radera(KUND)).status).toBe(403)
    expect(raderaKonto).not.toHaveBeenCalled()
  })

  it('raderar inget när loggen inte går att skriva', async () => {
    db.fel['admin_actions.insert'] = { message: 'column "status" does not exist', code: '42703' }
    expect((await radera(KUND)).status).toBe(503)
    expect(raderaKonto).not.toHaveBeenCalled()
  })
})
