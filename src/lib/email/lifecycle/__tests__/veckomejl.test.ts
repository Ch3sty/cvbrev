// Veckans mejl (2026-12-30): vem som får vad, och att spärren, valet om tips
// och takten håller. Databasen är en dubbel i minnet och Resend är utbytt.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ send: vi.fn(async (_: any) => ({ data: { id: 're' }, error: null })), jobb: vi.fn(async (): Promise<any[]> => []) }))
vi.mock('resend', () => ({ Resend: class { emails = { send: h.send } } }))
vi.mock('@/lib/admin/undantag', () => ({ hamtaUndantag: async () => ({ har: (id: string) => id === 'admin' }) }))
vi.mock('../veckans-jobb', () => ({ hittaVeckansJobb: h.jobb }))

import { fakeSupabase } from './fakeSupabase'
import { scheduleVeckomejl, valjVeckomejl, veckansVal, type VeckoProfil } from '../veckomejl'
import { runLifecycleEmails, scheduleFickDuJobbet, scheduleForeDragningen } from '../runner'
import { arAvstangd, genomKampanjsparren } from '../sparr'
import { foreDragningenMejl, veckansJobbMejl } from '../templates/veckomejl'
import { UPPGIFTER } from '@/lib/veckouppgift/bank'

const TIS = new Date('2027-01-12T06:00:30Z') // vecka 2, jämn
const sedan = (d: number, nu = TIS) => new Date(nu.getTime() - d * 86400000).toISOString()
const p = (id: string, x: Record<string, unknown> = {}): any => ({
  id, email: `${id}@exempel.se`, full_name: null, last_active: sedan(1), created_at: sedan(60),
  quota_emails_opt_out: null, weekly_digest_opt_out: false, erbjudanden_mejl: true, test_installningar: null,
  subscription_status: null, premium_until: null, current_period_end: null, ...x,
})
const ovning = (id: string) => ({ id: `o-${id}`, user_id: id, test_type: 'matrislogik-pass', completed_at: sedan(3) })
const JOBB = [1, 2].map((n) => ({ id: `${n}`, rubrik: `Lagerledare ${n}`, arbetsgivare: 'Bolaget', ort: 'Västerås', skal: 'Din roll matchar', sista: 'Sista dag 14 januari', url: 'https://arbetsformedlingen.se/x' }))

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(TIS)
  h.send.mockClear()
  h.jobb.mockReset()
  h.jobb.mockResolvedValue([])
})
afterEach(() => vi.useRealTimers())

const db = (profiles: any[], x: Record<string, any[]> = {}) =>
  fakeSupabase({
    profiles, email_log: [], email_events: [], email_schedule: [], logic_test_v4_sessions: profiles.map((r) => ovning(r.id)),
    test_nivapunkter: [], active_cv_for_matching: [], ...x,
  })
const typer = async (d: ReturnType<typeof fakeSupabase>, nu = TIS) => Object.fromEntries((await valjVeckomejl(d.client, nu)).map((u) => [u.userId, u.typ]))

describe('vem som får veckans uppgift', () => {
  it('den som övat och varit inne, men aldrig admin, avregistrerade eller den som sagt nej till tips', async () => {
    const d = db([
      p('a'), p('admin'), p('av', { quota_emails_opt_out: true }), p('veckav', { weekly_digest_opt_out: true }),
      p('nej', { erbjudanden_mejl: false }), p('nejmenja', { erbjudanden_mejl: false, test_installningar: { veckomejl_ja: true } }),
      p('gammal', { erbjudanden_mejl: null }), p('borta', { last_active: sedan(20) }), p('fel', { email: 'utan-toppdoman@gmail' }),
    ])
    expect(await typer(d)).toEqual({ a: 'veckans_uppgift', nejmenja: 'veckans_uppgift', gammal: 'veckans_uppgift' })
  })

  it('bara på tisdagar, och den som fått ett annat mejl i dag hoppas över', async () => {
    expect(await typer(db([p('a')]), new Date('2027-01-13T06:00:30Z'))).toEqual({})
    expect(await valjVeckomejl(db([p('a')]).client, TIS, ['a'])).toEqual([])
  })

  it('en ny uppgift varje gång, svårare för den som ligger högt, och inget när de är slut', async () => {
    const forst = UPPGIFTER.find((u) => u.niva === 1)!.id
    const fatt = (ids: string[]) => ids.map((u, i) => ({ id: `f${i}`, user_id: 'a', email_type: `veckans_uppgift_x${i}`, sent_at: sedan(100), metadata: { uppgift: u } }))
    const val = async (x: Record<string, any[]>) => (await valjVeckomejl(db([p('a')], x).client, TIS))[0]?.metadata.uppgift
    expect(await val({})).toBe(forst)
    expect(await val({ email_schedule: fatt([forst]) })).toBe(UPPGIFTER.filter((u) => u.niva === 1)[1].id)
    expect(await val({ test_nivapunkter: [{ user_id: 'a', niva: '6.4', skapad_at: sedan(3) }] })).toBe(UPPGIFTER.find((u) => u.niva === 2)!.id)
    expect(await val({ email_schedule: fatt(UPPGIFTER.map((u) => u.id)) })).toBeUndefined()
  })

  it('tyst efter två utan svar, och varannan vecka när personen valt det', () => {
    const bas = p('a', { last_active: sedan(20) }) as VeckoProfil
    const m = (d: number, klickat = false) => ({ typ: 'veckans_uppgift_x', sentAt: sedan(d), klickat })
    const x = (mejl: any[]) => ({ ovat: true, harCv: false, mejl })
    expect(veckansVal(bas, x([m(7), m(14)]), TIS)).toEqual([])
    // Den som klickar men aldrig loggar in är kvar.
    expect(veckansVal(bas, x([m(7, true)]), TIS)).toEqual(['uppgift'])
    const varannan = p('a', { test_installningar: { veckomejl_varannan: true } }) as VeckoProfil
    expect(veckansVal(varannan, x([m(7, true)]), TIS)).toEqual([])
    expect(veckansVal(varannan, x([m(14, true)]), TIS)).toEqual(['uppgift'])
  })

  it('en typ med för få klick stängs av', async () => {
    const logg = Array.from({ length: 120 }, (_, i) => ({ id: i, user_id: `z${i}`, email_type: 'veckans_uppgift_2027-01-05', sent_at: sedan(7), resend_id: `r${i}` }))
    const klick = (n: number) => Array.from({ length: n }, (_, i) => ({ id: i, resend_id: `r${i}`, event_type: 'clicked' }))
    expect(await arAvstangd(db([], { email_log: logg, email_events: klick(5) }).client, 'veckans_uppgift', TIS)).toBe(true)
    expect(await arAvstangd(db([], { email_log: logg, email_events: klick(6) }).client, 'veckans_uppgift', TIS)).toBe(false)
    expect(await arAvstangd(db([], { email_log: logg.slice(0, 99) }).client, 'veckans_uppgift', TIS)).toBe(false)
    expect(await typer(db([p('a')], { email_log: logg }))).toEqual({})
  })
})

describe('veckans jobb', () => {
  it('växlar med uppgiften, och uppgiften tar över när jobben är för få', async () => {
    const x = { active_cv_for_matching: [{ user_id: 'a' }] }
    h.jobb.mockResolvedValue(JOBB)
    expect(await typer(db([p('a')], x))).toEqual({ a: 'veckans_jobb' })
    expect(await typer(db([p('a')], x), new Date('2027-01-19T06:00:30Z'))).toEqual({ a: 'veckans_uppgift' })
    h.jobb.mockResolvedValue(JOBB.slice(1))
    expect(await typer(db([p('a')], x))).toEqual({ a: 'veckans_uppgift' })
    h.jobb.mockRejectedValue(new Error('nere'))
    expect(await typer(db([p('a')], { ...x, logic_test_v4_sessions: [] }))).toEqual({})
  })

  it('titlar från annonser kan inte bryta sig ur mejlet', async () => {
    const r = await veckansJobbMejl.render({ admin: {} as any, userId: 'a', profile: p('a'), metadata: { jobb: [{ ...JOBB[0], rubrik: '<img src=x>', url: 'javascript:alert(1)' }, JOBB[1]] } })
    expect(r.html).not.toContain('<img src=x>')
    expect(r.html).not.toContain('javascript:')
    expect(r.subject).toBe('Två nya jobb som passar ditt CV')
  })
})

describe('första uppgiften', () => {
  it('nytt konto som inte gjort något får den en gång, vilken dag som helst', async () => {
    const ons = new Date('2027-01-13T06:00:30Z')
    const ny = (id: string, d: number, x = {}) => p(id, { created_at: sedan(d, ons), last_active: null, ...x })
    const profiler = [ny('tre', 3), ny('i-gar', 1), ny('tio', 10), ny('gjort', 3), ny('redan', 8), ny('nej', 3, { erbjudanden_mejl: false })]
    const d = db(profiler, {
      logic_test_v4_sessions: [{ id: 'x', user_id: 'gjort', completed_at: null }],
      email_log: [{ id: 1, user_id: 'redan', email_type: 'forsta_uppgiften_2027-01-07', sent_at: sedan(8), resend_id: null }],
    })
    expect(await typer(d, ons)).toEqual({ tre: 'forsta_uppgiften' })
  })
})

describe('hela vägen genom runnern', () => {
  it('skickar en gång, och två körningar samma morgon ger ett mejl', async () => {
    const d = db([p('a')])
    for (let i = 0; i < 2; i++) {
      await scheduleVeckomejl(d.client, TIS)
      await runLifecycleEmails(d.client)
    }
    expect(h.send).toHaveBeenCalledTimes(1)
    const { html, subject } = h.send.mock.calls[0][0]
    expect(subject).toMatch(/^Veckans uppgift/)
    expect(html).toContain('/uppgift/tre-former?svar=0')
    expect(html).toContain('takt=varannan')
    expect(html).toContain('takt=aldrig')
    expect(html).toContain('/api/email/unsubscribe?uid=a')
    expect(html).not.toMatch(/[—–]/)
  })

  it('runnern stoppar det som spärren eller valet säger nej till, även om raden ligger i kön', async () => {
    const rad = (id: string, user_id: string) => ({ id, user_id, email_type: 'veckans_uppgift_2027-01-12', attempts: 0, metadata: { uppgift: 'dubbla' }, send_after: sedan(0), sent_at: null, canceled_at: null })
    const d = db([p('nyss'), p('nej', { erbjudanden_mejl: false })], {
      email_schedule: [rad('1', 'nyss'), rad('2', 'nej')],
      email_log: [{ id: 1, user_id: 'nyss', email_type: 'campaign:x', sent_at: sedan(2), resend_id: null }],
    })
    await runLifecycleEmails(d.client)
    expect(h.send).not.toHaveBeenCalled()
    expect(d.tables.email_schedule.map((r) => r.cancel_reason)).toEqual(['sparr_for_tatt', 'nej_till_tips'])
  })
})

describe('Fick du jobbet, kampanjer och före dragningen', () => {
  it('frågan ställs en enda gång, till den som varit borta i en månad', async () => {
    const d = db([
      p('borta', { last_active: sedan(31) }), p('lange', { last_active: sedan(50) }), p('inne'),
      p('fragad', { last_active: sedan(31) }), p('nej', { last_active: sedan(31), erbjudanden_mejl: false }),
    ], { email_log: [{ id: 1, user_id: 'fragad', email_type: 'winback_30', sent_at: sedan(200), resend_id: null }] })
    expect(await scheduleFickDuJobbet(d.client, TIS)).toBe(1)
    await runLifecycleEmails(d.client)
    expect(h.send.mock.calls.map((c) => c[0].to[0])).toEqual(['borta@exempel.se'])
    expect(h.send.mock.calls[0][0].html).toContain('/feedback/fick-jobbet?a=ja&amp;uid=borta&amp;sig=')
  })

  it('högst en kampanj på 28 dygn, och aldrig till den som slutat svara', async () => {
    const rad = (id: number, user_id: string, email_type: string, d: number) => ({ id, user_id, email_type, sent_at: sedan(d), resend_id: null })
    const d = db([], { email_log: [rad(1, 'nyss', 'campaign:x', 20), rad(2, 'tyst', 'veckans_jobb_1', 30), rad(3, 'tyst', 'veckans_jobb_2', 37), rad(4, 'ok', 'campaign:x', 40)] })
    const m = ['nyss', 'tyst', 'ok', 'ny'].map((id) => ({ id, last_active: id === 'tyst' ? sedan(60) : sedan(1) }))
    expect((await genomKampanjsparren(d.client, m, TIS)).map((x) => x.id)).toEqual(['ok', 'ny'])
  })

  it('beskedet före dragningen är avstängt', async () => {
    const betalar = p('b', { subscription_status: 'active', current_period_end: sedan(-2.5) })
    const d = db([betalar])
    expect(await scheduleForeDragningen(d.client, TIS)).toBe(0)
    expect(d.tables.email_schedule).toEqual([])
    expect(await foreDragningenMejl.shouldSend({ admin: d.client, userId: 'b', profile: betalar, metadata: {} })).toBe(false)
  })
})
