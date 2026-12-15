// @vitest-environment node
/**
 * Serversidan av de publika proven, omgång 2 steg C. Ombyggnaden av
 * vyerna får inte ändra vad som lämnar servern före claim:
 *
 *  - POST /api/public/test-session: starten ger uppgifterna utan facit,
 *    { typ, artikel } ger artikelns uppgift 1 först (samma som i HTML:en),
 *    rättningen svarar { score, total, fel, percentile } och sedan omgång 3
 *    { variant, antal_fel, oppet_facit } (en uppgift, oppet-facit-kontrakt),
 *    ett hämtat prov rättas inte om, och gränsen ger 429 med registerHref.
 *  - hamtaProvResultat (registreringens panel): bara { ratt, totalt, fel, typ }.
 *  - POST /api/public/personlighetsprov: profilen utan råpoäng och
 *    kravprofiler, href bara för inloggad.
 *  - Registreringens adresser /register?test=<token> och
 *    /register?personlighet=<token> blir smakprov som sparas i fliken.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest'

/* ------------------------------------------------------------ fejkad databas */

type Rad = Record<string, unknown>
const db = {
  anonSession: null as Rad | null,
  personlighetFinns: null as Rad | null,
  rateAllowed: true,
  user: null as { id: string } | null,
  uppdateringar: [] as Array<{ table: string; payload: Rad }>,
}
const TOKEN = '33333333-4444-4555-8666-777777777777'

function fakeAdmin() {
  return {
    from(table: string) {
      const q: { op: string | null; payload: Rad | null } = { op: null, payload: null }
      const svar = () => {
        if (q.op === 'insert' && table === 'anon_test_sessions') {
          return { data: { token: TOKEN, expires_at: '2026-11-27T00:00:00Z', meta: q.payload?.meta ?? null }, error: null }
        }
        if (q.op === 'insert' && table === 'anon_personality_samples') {
          return { data: { token: q.payload?.token, expires_at: db.user ? null : '2026-11-27T00:00:00Z' }, error: null }
        }
        if (table === 'anon_personality_samples') return { data: db.personlighetFinns, error: null }
        return { data: null, error: null }
      }
      const b: Record<string, unknown> = {
        insert: (p: Rad) => ((q.op = 'insert'), (q.payload = p), b),
        update: (p: Rad) => {
          q.op = 'update'
          q.payload = p
          db.uppdateringar.push({ table, payload: p })
          return b
        },
        select: () => b,
        eq: () => b,
        is: () => b,
        order: () => b,
        limit: () => b,
        single: () => Promise.resolve(svar()),
        maybeSingle: () => Promise.resolve(svar()),
        then: (res: (v: unknown) => unknown, rej?: (e: unknown) => unknown) => Promise.resolve({ data: null, error: null }).then(res, rej),
      }
      return b
    },
  }
}

vi.mock('server-only', () => ({}))
// Rutten räknar ut token före raden (slutkontrollen omgång 2). Fast token
// håller urvalet deterministiskt: ordförrådets ord "regel" träffar annars FACIT.
vi.mock('node:crypto', async (orig) => {
  const m = await orig<typeof import('node:crypto')>()
  return { ...m, default: m, randomUUID: () => '33333333-4444-4555-8666-777777777777' }
})
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => fakeAdmin() }))
vi.mock('@/lib/supabase/server', () => ({
  createServerClient: () => ({ auth: { getUser: async () => ({ data: { user: db.user } }) } }),
}))
vi.mock('next/headers', () => ({ cookies: async () => ({ getAll: () => [], get: () => undefined, set: () => {} }) }))
vi.mock('@/lib/rate-limit/ip', () => ({
  getClientIp: () => '127.0.0.1',
  hashIp: () => 'hash',
  checkIpRateLimit: async () => ({ allowed: db.rateAllowed, resetAt: '2026-11-21T00:00:00Z', remaining: 0 }),
}))
vi.mock('@/lib/tests/prov-utfall.server', () => ({ sparaProvUtfall: async () => {}, sparaProvUtfallTyp: async () => {} }))
vi.mock('@/lib/tests/prova-percentil.server', () => ({ hamtaProvUtfall: async () => null }))
vi.mock('@/lib/tests/anon-session', async (orig) => ({
  ...(await orig<typeof import('@/lib/tests/anon-session')>()),
  getAnonSession: async () => db.anonSession,
}))
// Claim: anspråket prövas i smakprov-rad; här bara vart det leder.
vi.mock('@/lib/personlighet/smakprov-rad', () => ({
  hamtaEllerGorAnsprak: async (_a: unknown, token: string) => (db.user ? { token, source_slug: 'map-test-personlighetstest' } : null),
}))
vi.mock('@/lib/activation-tracking', () => ({ logActivityServer: async () => {} }))

import { POST as testSession } from '@/app/api/public/test-session/route'
import { POST as personlighetsprov } from '@/app/api/public/personlighetsprov/route'
import { POST as personlighetsprovClaim } from '@/app/api/public/personlighetsprov/claim/route'
import { FARGER, MITTEMELLAN, FRAGOR } from '@/lib/personlighet/innehall'
import { hamtaProvResultat } from '@/lib/tests/prov-resultat.server'
import { artikelUppgift, valjProv, genomgaProv, rattaSvar } from '@/lib/tests/prov-typer.server'
import { SMAKPROV_PASTAENDEN } from '@/lib/personlighet/smakprov-pastaenden'
import { registerIngang, smakprovUrParams } from '@/components/registrering/intent'

const FACIT = /correctAnswer|correctAnswerId|"rattVisat"|"regel"|"rule"|"explanation"|"forklaring"|"losning"|"misstag"|"genomgang"|"correct"|"stod":|"narmast":|"slutsats":|"anvander":|"termnamn":|"atomnamn":|"ledNamn":|"vnFacit":|"roller":|"formell":/

function req(body?: unknown) {
  return new Request('http://localhost/api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
}

beforeEach(() => {
  db.anonSession = null
  db.personlighetFinns = null
  db.rateAllowed = true
  db.user = null
  db.uppdateringar = []
})

describe('POST /api/public/test-session, starten', () => {
  it('matrisen utan kropp: token, fem frågor med rutnät och alternativ, inget facit', async () => {
    const res = await testSession(req())
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.token).toBe(TOKEN)
    expect(data.total).toBe(5)
    expect(data.questions).toHaveLength(5)
    for (const q of data.questions) expect(Object.keys(q).sort()).toEqual(['grid', 'id', 'options'])
    expect(JSON.stringify(data)).not.toMatch(FACIT)
  })

  it.each(['figurserie', 'verbal', 'numerisk', 'deduktiv', 'spatial', 'talserie', 'ordforrad', 'iprov'])('typen %s: uppgifterna utan facit', async (typ) => {
    const res = await testSession(req({ typ }))
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data).toMatchObject({ token: TOKEN, typ })
    expect(data.uppgifter.length).toBe(data.total)
    expect(JSON.stringify(data)).not.toMatch(FACIT)
  })

  it.each<[string, string]>([
    ['talserie', 'talserier'],
    ['verbal', 'verbalt-test-guide'],
    ['iprov', 'i-prov'],
    ['spatial', 'rotation-test-guide'],
  ])('{ typ: %s, artikel }: uppgift 1 är artikelns serverrenderade uppgift', async (typ, artikel) => {
    const res = await testSession(req({ typ, artikel }))
    const data = await res.json()
    const forsta = artikelUppgift(typ as never, artikel)!
    expect(data.uppgifter[0].nyckel).toBe(forsta.uppgift.nyckel)
    expect(data.uppgifter[0]).toEqual(forsta.uppgift)
    expect(JSON.stringify(data)).not.toMatch(FACIT)
  })

  it('gränsen: 429 med meddelande och registerHref', async () => {
    db.rateAllowed = false
    const res = await testSession(req({ typ: 'talserie', artikel: 'talserier' }))
    expect(res.status).toBe(429)
    const data = await res.json()
    expect(data).toMatchObject({ error: 'rate_limited', registerHref: '/register' })
    expect(typeof data.message).toBe('string')
  })
})

// Omgång 3, beslut A: rättningen bär sedan dess också variant, antal_fel och
// oppet_facit (exakt en uppgift). Regeln prövas för alla typer och varianter i
// oppet-facit-kontrakt.test.ts; här låses bara nycklarna.
const RATTNINGENS_NYCKLAR = ['antal_fel', 'fel', 'oppet_facit', 'percentile', 'score', 'total', 'variant']

describe('POST /api/public/test-session, rättningen', () => {
  it('typerna: score, total, fel, percentile och ett öppet facit', async () => {
    const refs = valjProv('talserie', TOKEN, TOKEN)
    db.anonSession = { token: TOKEN, test_kind: 'talserie', questions: refs, answers: null, score: null, claimed_by: null, meta: {} }
    const facit = genomgaProv(refs, refs.map(() => ({ svar: null, selected: -1, correct: false })))
    const ratt = facit.map((g) => String((g.genomgang as { rattVisat: number }).rattVisat))
    ratt[2] = ratt[2] === '0' ? '1' : '0'
    expect(rattaSvar(refs[2], ratt[2]).correct).toBe(false)
    const res = await testSession(req({ token: TOKEN, answers: ratt }))
    const data = await res.json()
    expect(Object.keys(data).sort()).toEqual(RATTNINGENS_NYCKLAR)
    expect(data).toMatchObject({ score: 4, total: 5, fel: [2], percentile: null, variant: 'en', antal_fel: 1 })
    // En miss: facit öppnas på första uppgiften hon klarade, missen förblir låst.
    expect(data.oppet_facit.index).toBe(0)
  })

  it('matrisen: score, total, fel, percentile och ett öppet facit', async () => {
    db.anonSession = { token: TOKEN, questions: [], answers: null, score: null, claimed_by: null, meta: { alternativ_blandade: true, bank_version: 2 } }
    const res = await testSession(req({ token: TOKEN, answers: [0, 0, 0, 0, 0] }))
    const data = await res.json()
    expect(Object.keys(data).sort()).toEqual(RATTNINGENS_NYCKLAR)
    expect(data.total).toBe(5)
  })

  it('ett hämtat prov rättas inte om (404)', async () => {
    db.anonSession = { token: TOKEN, questions: [], answers: [0], score: 1, claimed_by: 'user-1', meta: {} }
    const res = await testSession(req({ token: TOKEN, answers: [0, 0, 0, 0, 0] }))
    expect(res.status).toBe(404)
  })
})

describe('registreringens panel (hamtaProvResultat)', () => {
  it('bara ratt, totalt, fel och typ, aldrig facit eller frågorna', async () => {
    const refs = valjProv('numerisk', TOKEN, TOKEN)
    db.anonSession = {
      token: TOKEN,
      test_kind: 'numerisk',
      questions: refs,
      answers: refs.map((_, i) => ({ svar: 'x', selected: 0, correct: i !== 1 })),
      score: 4,
      claimed_by: null,
      meta: {},
    }
    const r = await hamtaProvResultat(fakeAdmin() as never, TOKEN, '127.0.0.1')
    expect(r).toEqual({ ratt: 4, totalt: 5, fel: [1], typ: 'numerisk' })
  })

  it('ett hämtat prov ger null (panelen utan tal)', async () => {
    db.anonSession = { token: TOKEN, questions: [], answers: [0], score: 1, claimed_by: 'user-1', meta: {} }
    expect(await hamtaProvResultat(fakeAdmin() as never, TOKEN, '127.0.0.1')).toBeNull()
  })
})

describe('POST /api/public/personlighetsprov', () => {
  const kropp = (token: string) => ({
    token,
    answers: SMAKPROV_PASTAENDEN.map((p) => ({ id: p.id, value: 4 })),
    slug: 'map-test-personlighetstest',
  })

  /** Svar som ger utslag: omväxlande ytterlägen, så att något sticker ut. */
  const spridd = (token: string) => ({
    ...kropp(token),
    answers: SMAKPROV_PASTAENDEN.map((p, i) => ({ id: p.id, value: [5, 1, 5, 2, 4][i % 5] })),
  })

  /** Allt som skulle avslöja färgen, djuret, en hel fråga eller ett yrkesutfall. */
  function lasta(data: unknown): string[] {
    const text = JSON.stringify(data)
    const fynd: string[] = []
    for (const f of Object.values(FARGER)) for (const s of [f.namn, f.typnamn, f.djur, f.djurObestamd, f.kort]) if (text.includes(s)) fynd.push(s)
    for (const s of [MITTEMELLAN.typnamn, MITTEMELLAN.djur]) if (text.includes(s)) fynd.push(s)
    for (const drag of Object.values(FRAGOR.drag)) for (const sida of Object.values(drag)) for (const q of sida) if (text.includes(q.text)) fynd.push(q.text)
    if (/"(farg|djur|inslag|zE|zA|typ|utfall|svarRedoFras|ouppfyllda|krav|scores|answers)"/.test(text)) fynd.push('nyckel')
    if (/En styrka här|Ha ett svar redo/.test(text)) fynd.push('utfall')
    return fynd
  }

  it.each([
    ['jämna svar', kropp('44444444-5555-4666-8777-888888888888')],
    ['spridda svar', spridd('44444444-5555-4666-8777-888888888889')],
  ])('besökaren, %s: tre lägen, inga låsta fält, ingen färg och inget djur', async (_n, k) => {
    const res = await personlighetsprov(req(k))
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(Object.keys(data).sort()).toEqual(['band', 'drag', 'expiresAt', 'fargDold', 'fraga', 'jamforelse', 'rubrik', 'token', 'yrken'])
    expect(data.jamforelse).toBe('svenska')
    expect(data.token).toBe(k.token)
    expect(data.fargDold).toBe(true)
    expect(data.rubrik).toMatch(/^Troligen /)
    expect(data.drag).toHaveLength(5)
    for (const d of data.drag) {
      expect(Object.keys(d).sort()).toEqual(['key', 'namn', 'niva', 'nivaOrd', 'polord', 'rad', 'stickerUt', 'undertext', 'z'])
      expect(['troligenMindre', 'troligenSomDeFlesta', 'troligenMer']).toContain(d.niva)
      expect(d.nivaOrd).toMatch(/^Troligen /)
      expect(d.rad).toMatch(/^Kan läsas som /)
    }
    // Frågan: högst fyra ord och antalet ord, aldrig hela.
    if (data.fraga) {
      expect(Object.keys(data.fraga).sort()).toEqual(['antalOrd', 'borjan'])
      expect(data.fraga.borjan.split(/\s+/).length).toBeLessThanOrEqual(4)
      expect(data.fraga.antalOrd).toBeGreaterThan(4)
    }
    // Tre yrkesområden, bara namnen.
    expect(data.yrken).toHaveLength(3)
    for (const y of data.yrken) expect(typeof y).toBe('string')
    expect(lasta(data)).toEqual([])
    expect(JSON.stringify(data)).not.toMatch(/av 100|%/)
    expect(data.href).toBeUndefined()
  })

  it('spridda svar: något sticker ut, med chip i listan och i rubriken', async () => {
    const data = await (await personlighetsprov(req(spridd('44444444-5555-4666-8777-88888888888a')))).json()
    const ut = data.drag.filter((d: { stickerUt: boolean }) => d.stickerUt)
    expect(ut.length).toBeGreaterThan(0)
    expect(ut.length).toBeLessThanOrEqual(3)
    // De som sticker ut står först.
    expect(data.drag.slice(0, ut.length).every((d: { stickerUt: boolean }) => d.stickerUt)).toBe(true)
  })

  it('inloggad: href till startskärmen med provet, fortfarande utan färg', async () => {
    db.user = { id: 'user-1' }
    const t = '55555555-6666-4777-8888-999999999999'
    const data = await (await personlighetsprov(req(kropp(t)))).json()
    expect(data.href).toBe(`/dashboard/tester/personlighet-grund?fran=${t}`)
    expect(lasta(data)).toEqual([])
  })

  it('claim leder till startskärmen för personlighetstestet', async () => {
    db.user = { id: 'user-1' }
    const t = '55555555-6666-4777-8888-99999999999a'
    const res = await personlighetsprovClaim(req({ token: t }))
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ redirect: `/dashboard/tester/personlighet-grund?fran=${t}` })
  })

  it('ogiltig kropp (fel antal svar) ger 400', async () => {
    const t = '66666666-7777-4888-8999-aaaaaaaaaaaa'
    const res = await personlighetsprov(req({ ...kropp(t), answers: kropp(t).answers.slice(1) }))
    expect(res.status).toBe(400)
  })

  it('gränsen: 429 med registerHref', async () => {
    db.rateAllowed = false
    const res = await personlighetsprov(req(kropp('77777777-8888-4999-8aaa-bbbbbbbbbbbb')))
    expect(res.status).toBe(429)
    expect(await res.json()).toMatchObject({ error: 'rate_limited', registerHref: '/register' })
  })
})

describe('registreringens adresser', () => {
  const ur = (q: string) => {
    const p = new URLSearchParams(q)
    return (n: string) => p.get(n)
  }

  it('/register?test=<token> och /register?personlighet=<token> blir smakprov', () => {
    expect(smakprovUrParams(ur(`test=${TOKEN}`))).toEqual({ typ: 'test', token: TOKEN })
    expect(smakprovUrParams(ur(`personlighet=${TOKEN}`))).toEqual({ typ: 'personlighet', token: TOKEN })
    expect(registerIngang(ur(`test=${TOKEN}`)).lage).toBe('smakprov')
    expect(registerIngang(ur(`personlighet=${TOKEN}`)).lage).toBe('smakprov')
  })
})
