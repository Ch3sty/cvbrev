// Resends hastighetsgräns i morgonkörningen. 2026-12-02 föll fem schemalagda
// mejl (komigang och pass_dag2) med "Too many requests. You can only make 10
// requests per second": runnern skickade tio rader åt gången med Promise.all.
// Nu går sändningarna i takt (högst fem i sekunden), ett 429-svar prövas igen
// högst två gånger, och en dagsrad från i går avbryts i stället för att gå ut
// en dag för sent. Resend är en mock och databasen en dubbel i minnet.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const h = vi.hoisted(() => ({
  send: vi.fn(async (_: any): Promise<{ data: any; error: any }> => ({ data: { id: 're_1' }, error: null })),
  tider: [] as number[],
}))

vi.mock('resend', () => ({
  Resend: class {
    emails = {
      send: (arg: any) => {
        h.tider.push(Date.now())
        return h.send(arg)
      },
    }
  },
}))
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => null }))
// En mall som alltid vill skickas, så att testet mäter runnern och inte mallarnas spärrar.
vi.mock('../registry', () => ({
  WEEKLY_DIGEST_TYPE: 'weekly_digest',
  KOMIGANG_TYPE: 'komigang',
  PAKET_FORNYAS_TYPE: 'paket_fornyas',
  resolveLifecycleEmail: () => ({
    type: 'test',
    shouldSend: async () => true,
    render: async () => ({ subject: 'Ämne', preheader: '', html: '<p>hej</p>' }),
  }),
}))

import { fakeSupabase } from './fakeSupabase'
import { runLifecycleEmails, inaktuellDag } from '../runner'
import { arHastighetsfel, skapaTakt, skickaMedForsok } from '../../resendTakt'

const RATE = { statusCode: 429, name: 'rate_limit_exceeded', message: 'Too many requests. You can only make 10 requests per second.' }
const NU = new Date('2026-12-02T06:00:30Z') // 07.00 svensk tid
const IDAG = '2026-12-02'
const IGAR = '2026-12-01'

function profil(id: string) {
  return {
    id,
    email: `${id}@exempel.se`,
    full_name: null,
    subscription_tier: 'premium',
    subscription_status: 'active',
    current_period_end: null,
    premium_until: null,
    premium_source: null,
    quota_emails_opt_out: false,
    weekly_digest_opt_out: false,
    last_active: NU.toISOString(),
    created_at: '2026-09-01T00:00:00Z',
  }
}

function rad(id: string, userId: string, emailType: string, attempts = 0) {
  return { id, user_id: userId, email_type: emailType, attempts, metadata: {}, send_after: '2026-12-02T06:00:00Z', sent_at: null, canceled_at: null }
}

async function kor(db: ReturnType<typeof fakeSupabase>) {
  const lofte = runLifecycleEmails(db.client)
  await vi.runAllTimersAsync()
  return lofte
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(NU)
  h.send.mockReset()
  h.send.mockImplementation(async () => ({ data: { id: 're_1' }, error: null }))
  h.tider.length = 0
})
afterEach(() => vi.useRealTimers())

describe('arHastighetsfel', () => {
  it('känner igen Resends 429 i alla former SDK:n ger', () => {
    expect(arHastighetsfel(RATE)).toBe(true)
    expect(arHastighetsfel({ name: 'rate_limit_exceeded', message: '' })).toBe(true)
    expect(arHastighetsfel({ message: 'Too many requests.' })).toBe(true)
  })
  it('andra fel är inte hastighetsfel', () => {
    expect(arHastighetsfel(null)).toBe(false)
    expect(arHastighetsfel({ statusCode: 422, name: 'validation_error', message: 'Invalid `to` field.' })).toBe(false)
  })
})

describe('skickaMedForsok', () => {
  it('prövar igen efter 429 och returnerar det lyckade svaret', async () => {
    const skicka = vi.fn()
      .mockResolvedValueOnce({ data: null, error: RATE })
      .mockResolvedValueOnce({ data: { id: 're_2' }, error: null })
    const lofte = skickaMedForsok(skicka)
    await vi.runAllTimersAsync()
    expect(await lofte).toEqual({ data: { id: 're_2' }, error: null })
    expect(skicka).toHaveBeenCalledTimes(2)
  })
  it('högst två nya försök, sedan det sista felet', async () => {
    const skicka = vi.fn().mockResolvedValue({ data: null, error: RATE })
    const lofte = skickaMedForsok(skicka)
    await vi.runAllTimersAsync()
    expect((await lofte).error).toBe(RATE)
    expect(skicka).toHaveBeenCalledTimes(3)
  })
  it('andra fel prövas inte igen', async () => {
    const skicka = vi.fn().mockResolvedValue({ data: null, error: { statusCode: 422, name: 'validation_error', message: 'x' } })
    const lofte = skickaMedForsok(skicka)
    await vi.runAllTimersAsync()
    await lofte
    expect(skicka).toHaveBeenCalledTimes(1)
  })
})

describe('skapaTakt', () => {
  it('släpper parallella anrop med minst mellanrummet mellan starterna', async () => {
    const takt = skapaTakt(200)
    const starter: number[] = []
    const alla = Promise.all(Array.from({ length: 6 }, () => takt().then(() => starter.push(Date.now()))))
    await vi.runAllTimersAsync()
    await alla
    for (let i = 1; i < starter.length; i++) expect(starter[i] - starter[i - 1]).toBeGreaterThanOrEqual(200)
  })
})

describe('runnern mot Resend', () => {
  it('tjugo förfallna rader: aldrig fler än fem sändningar på en sekund', async () => {
    const ids = Array.from({ length: 20 }, (_, i) => `u${i}`)
    const db = fakeSupabase({
      profiles: ids.map(profil),
      email_schedule: ids.map((u, i) => rad(`s${i}`, u, `komigang_${IDAG}`)),
    })
    const res = await kor(db)
    expect(res).toMatchObject({ due: 20, sent: 20, failed: 0 })
    for (const t of h.tider) {
      const inomSekunden = h.tider.filter((u) => u >= t && u < t + 1000).length
      expect(inomSekunden).toBeLessThanOrEqual(5)
    }
  })

  it('ett 429 prövas igen och raden skickas', async () => {
    h.send.mockResolvedValueOnce({ data: null, error: RATE })
    const db = fakeSupabase({ profiles: [profil('u1')], email_schedule: [rad('s1', 'u1', `pass_dag2_${IDAG}`)] })
    const res = await kor(db)
    expect(res).toMatchObject({ sent: 1, failed: 0 })
    expect(h.send).toHaveBeenCalledTimes(2)
    expect(db.tables.email_schedule[0].sent_at).toBeTruthy()
    expect(db.tables.email_schedule[0].attempts).toBe(0)
  })

  it('tre 429 i rad: raden står kvar med ett försök och felet, som förut', async () => {
    h.send.mockResolvedValue({ data: null, error: RATE })
    const db = fakeSupabase({ profiles: [profil('u1')], email_schedule: [rad('s1', 'u1', `komigang_${IDAG}`)] })
    const res = await kor(db)
    expect(res).toMatchObject({ sent: 0, failed: 1 })
    expect(h.send).toHaveBeenCalledTimes(3)
    expect(db.tables.email_schedule[0].attempts).toBe(1)
    expect(db.tables.email_schedule[0].last_error).toMatch(/Too many requests/)
  })
})

describe('dagsmejl från i går', () => {
  it('inaktuellDag ser bara datumsuffix', () => {
    expect(inaktuellDag(`komigang_${IGAR}`, NU)).toBe(true)
    expect(inaktuellDag(`komigang_${IDAG}`, NU)).toBe(false)
    expect(inaktuellDag(`paket_fornyas_${IGAR}`, NU)).toBe(true)
    expect(inaktuellDag('weekly_digest_2026w49', NU)).toBe(false)
    expect(inaktuellDag('receipt_evt_1ABC', NU)).toBe(false)
    expect(inaktuellDag('winback_14', NU)).toBe(false)
  })

  it('räknar dagen i svensk tid: 23.30 UTC den 1 december är redan den 2 december', () => {
    expect(inaktuellDag(`komigang_${IDAG}`, new Date('2026-12-01T23:30:00Z'))).toBe(false)
  })

  it('gårdagens komigang som föll på 429 avbryts nästa morgon och skickas inte bredvid dagens', async () => {
    const db = fakeSupabase({
      profiles: [profil('u1')],
      email_schedule: [rad('s1', 'u1', `komigang_${IGAR}`, 1), rad('s2', 'u1', `komigang_${IDAG}`)],
    })
    const res = await kor(db)
    expect(res).toMatchObject({ due: 2, sent: 1, canceled: 1 })
    expect(h.send).toHaveBeenCalledTimes(1)
    const [gammal, ny] = db.tables.email_schedule
    expect(gammal.cancel_reason).toBe('inaktuell_dag')
    expect(gammal.sent_at).toBeNull()
    expect(ny.sent_at).toBeTruthy()
  })
})
