import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ADMIN, Databas, KUND, KUND2, NYCKEL, begaran } from '@/lib/admin/kunder/__tests__/attrapp'
import { kundRad } from '@/lib/admin/kunder/__tests__/rad'
import type { KundRad } from '@/lib/admin/kunder/urval'

const vakt = vi.fn()
const omgang = vi.fn()
let db: Databas
let alla: KundRad[] = []
vi.mock('@/lib/admin/requireSuperAdmin', () => ({ requireSuperAdmin: () => vakt() }))
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => db }))
vi.mock('resend', () => ({ Resend: class {} }))
vi.mock('@/lib/email/campaign-kampanj', () => ({
  avregistreraErbjudandenUrl: (id: string) => `https://exempel.se/avregistrera/${id}`,
  kampanjHuvuden: () => ({}),
}))
vi.mock('@/lib/email/omgang', async (orig) => ({
  ...(await orig<typeof import('@/lib/email/omgang')>()),
  skickaOmgang: (...a: unknown[]) => omgang(...a),
}))
vi.mock('@/lib/admin/kop', () => ({
  hamtaKopLiggare: async () => ({
    fel: null,
    rader: [
      { id: 'ch_1', userId: KUND, aterbetalning: false, beloppOre: 14900, tid: '2026-12-14T10:00:00Z' },
      { id: 're_1', userId: KUND, aterbetalning: true, beloppOre: -14900, tid: '2026-12-15T10:00:00Z' },
    ],
  }),
}))
vi.mock('@/lib/admin/kunder/lista.server', async () => {
  const u = await import('@/lib/admin/kunder/urval')
  return {
    hamtaKunder: async () => alla,
    filtreradeKunder: async (f: Parameters<typeof u.matchar>[1], nu: number) => u.sortera(alla.filter((r) => u.matchar(r, f, nu)), f.sortering, nu),
  }
})

import { POST as mejl } from '../mejl/route'
import { GET as exportera } from '../export/route'
import { GET as antal } from '../antal/route'
import { GET as sok } from '../sok/route'

const skicka = async (body: Record<string, unknown> = {}, huvuden?: Record<string, string>) => {
  const svar = await mejl(begaran({ nyckel: NYCKEL, ids: [KUND], amne: 'Hej', text: 'En rad\n\nEn till', ...body }, huvuden) as never)
  return { status: svar.status, data: await svar.json().catch(() => ({})) }
}
const hamta = (rutt: (r: never) => Promise<Response>, q = '') => rutt(new Request(`https://admin.example/api${q}`) as never)

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  db = new Databas()
  db.tabeller.profiles = [
    { id: KUND, email: 'anna@exempel.se', full_name: 'Anna <b>X</b>', quota_emails_opt_out: null, erbjudanden_mejl: null },
    { id: KUND2, email: 'bo@exempel.se', full_name: 'Bo', quota_emails_opt_out: true, erbjudanden_mejl: null },
  ]
  alla = [
    kundRad({ id: KUND, namn: '=HYPERLINK("http://x")', epost: '+anna@exempel.se', status: 'active', periodSlut: '2099-01-01T00:00:00Z' }),
    kundRad({ id: KUND2, namn: 'Bo; "B"', epost: 'bo@exempel.se' }),
    kundRad({ id: ADMIN, namn: 'Admin', epost: 'admin@exempel.se', undantag: 'admin' }),
  ]
  vakt.mockReset().mockResolvedValue({ ok: true, userId: ADMIN })
  omgang.mockReset().mockImplementation(async (_r: unknown, m: unknown[]) => m.map((_, i) => ({ ok: true, id: `m${i}` })))
})

describe('mejl', () => {
  it('hoppar över den som tackat nej, även om listan skickade med den', async () => {
    const r = await skicka({ ids: [KUND, KUND2] })
    expect(r.data).toMatchObject({ skickade: 1, avbojda: [KUND2] })
    const brev = omgang.mock.calls[0][1]
    expect(brev).toHaveLength(1)
    expect(brev[0].to).toEqual(['anna@exempel.se'])
    expect(brev[0].html).toContain('/avregistrera/')
  })

  it('bara avböjda: inget skickas', async () => {
    expect((await skicka({ ids: [KUND2] })).status).toBe(400)
    expect(omgang).not.toHaveBeenCalled()
  })

  it('förhandsgranskningen skickar inget och skriver ingen logg', async () => {
    const r = await skicka({ granska: true, text: '<script>x</script>' })
    expect(r.data.html).toContain('&lt;script&gt;')
    expect(r.data.html).not.toContain('<script>x')
    expect(omgang).not.toHaveBeenCalled()
    expect(db.skrivet).toEqual([])
  })

  it('ämnet är en rad, och varken ämne eller text finns i loggen', async () => {
    await skicka({ amne: 'Hemligt\r\nBcc: x@y.se', text: 'Privat text' })
    expect(omgang.mock.calls[0][1][0].subject).toBe('Hemligt Bcc: x@y.se')
    expect(JSON.stringify(db.tabeller.admin_actions)).not.toMatch(/Hemligt|Privat|exempel\.se/)
  })

  it('högst 50 mottagare, och ämne och text krävs', async () => {
    const ids = Array.from({ length: 51 }, (_, i) => `00000000-0000-4000-8000-0000000002${String(i).padStart(2, '0')}`)
    expect((await skicka({ ids })).status).toBe(400)
    expect((await skicka({ amne: ' ' })).status).toBe(400)
    expect((await skicka({ text: '' })).status).toBe(400)
    expect(omgang).not.toHaveBeenCalled()
  })

  it('dubbeltryck skickar en gång', async () => {
    const svar = await Promise.all([skicka(), skicka()])
    expect(svar.map((s) => s.status).sort()).toEqual([200, 409])
    expect(omgang).toHaveBeenCalledTimes(1)
  })

  it('utan logg, behörighet eller rätt ursprung skickas inget', async () => {
    db.fel['admin_actions.insert'] = { message: 'saknas', code: '42703' }
    expect((await skicka()).status).toBe(503)
    expect((await skicka({}, { origin: 'https://annan.example' })).status).toBe(403)
    vakt.mockResolvedValue({ ok: false, response: new Response(null, { status: 401 }) })
    expect((await skicka()).status).toBe(401)
    expect(omgang).not.toHaveBeenCalled()
  })
})

describe('export, antal och sök', () => {
  it('kräver behörighet', async () => {
    vakt.mockResolvedValue({ ok: false, response: new Response(null, { status: 403 }) })
    for (const r of [exportera, antal, sok]) expect((await hamta(r, '?q=anna')).status).toBe(403)
  })

  it('en formel i namnet blir text i filen', async () => {
    const svar = await hamta(exportera)
    const csv = await svar.text()
    expect(svar.headers.get('content-disposition')).toMatch(/anvandare-\d{4}-\d\d-\d\d\.csv/)
    expect(csv).toContain(`"'=HYPERLINK(""http://x"")"`)
    expect(csv).toContain(`"'+anna@exempel.se"`)
    expect(csv).toContain('"Bo; ""B"""')
  })

  it('filen har samma användare som filtret, och bara de markerade med ids', async () => {
    const rader = async (q: string) => (await (await hamta(exportera, q)).text()).trim().split('\r\n').length - 1
    expect(await rader('')).toBe(2)
    expect(await rader('?grupp=betalar')).toBe(1)
    expect(await rader(`?ids=${KUND2}`)).toBe(1)
    expect((await (await hamta(antal, '?grupp=betalar')).json()).antal).toBe(1)
  })

  it('söket ger användare och deras kvitton, även på belopp', async () => {
    const a = await (await hamta(sok, '?q=anna')).json()
    expect(a.kunder.map((k: { id: string }) => k.id)).toEqual([KUND])
    expect(a.kvitton.map((k: { id: string }) => k.id)).toEqual(['ch_1'])
    expect((await (await hamta(sok, '?q=149')).json()).kvitton).toHaveLength(1)
    expect((await (await hamta(sok, '?q=a')).json()).kunder).toEqual([])
  })
})
