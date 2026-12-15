/**
 * Delningsrutten (docs/plan-personlighet-resultat-2026-12.md P6): andras
 * polord avvisas, fyra ord avvisas, ord åt fel sida avvisas, en aktiv länk
 * per konto, borttagning nollar orden och färgen och behåller token.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { resultatUrZ, SARA_Z } from '@/components/personlighet/resultat/__tests__/personer'

type Rad = Record<string, unknown>

const m = vi.hoisted(() => ({
  user: null as { id: string } | null,
  shares: [] as Array<Record<string, unknown>>,
  sessioner: [] as Array<Record<string, unknown>>,
}))

/** En liten tabell i minnet med de kedjor rutten använder. */
function tabell(rader: () => Rad[]) {
  return () => {
    let op: 'select' | 'insert' | 'update' = 'select'
    let payload: Rad | null = null
    const filter: Array<(r: Rad) => boolean> = []
    const traffar = () => rader().filter((r) => filter.every((f) => f(r)))
    const b: Record<string, unknown> = {
      select: () => b,
      insert: (p: Rad) => {
        op = 'insert'
        payload = p
        return b
      },
      update: (p: Rad) => {
        op = 'update'
        payload = p
        return b
      },
      eq: (k: string, v: unknown) => {
        filter.push((r) => r[k] === v)
        return b
      },
      is: (k: string, v: unknown) => {
        filter.push((r) => (r[k] ?? null) === v)
        return b
      },
      order: () => b,
      limit: () => b,
      maybeSingle: async () => ({ data: traffar()[0] ?? null, error: null }),
      single: async () => {
        if (op === 'insert' && payload) {
          if (rader().some((r) => r.user_id === payload!.user_id && r.revoked_at == null)) return { data: null, error: { code: '23505', message: 'unik' } }
          const ny = { ...payload, created_at: '2026-12-15T10:00:00Z', revoked_at: null }
          rader().push(ny)
          return { data: ny, error: null }
        }
        return { data: traffar()[0] ?? null, error: null }
      },
      then: (res: (v: unknown) => unknown) => {
        if (op === 'update' && payload) {
          const t = traffar()
          for (const r of t) Object.assign(r, payload)
          return Promise.resolve({ data: t, error: null }).then(res)
        }
        return Promise.resolve({ data: traffar(), error: null }).then(res)
      },
    }
    return b
  }
}

vi.mock('next/headers', () => ({ cookies: async () => ({}) }))
vi.mock('@/lib/supabase/verifierad-anvandare', () => ({ hamtaVerifieradAnvandare: async () => m.user }))
vi.mock('@/lib/supabase/server', () => ({
  createServerClient: () => ({ from: (t: string) => (t === 'personality_test_sessions' ? tabell(() => m.sessioner)() : tabell(() => [])()) }),
}))
vi.mock('@/lib/tests/skrivKlient', () => ({
  testSkrivKlient: () => ({ from: (t: string) => (t === 'personality_shares' ? tabell(() => m.shares)() : tabell(() => [])()) }),
}))

import { DELETE, GET, POST } from '../route'

const SESSION = '11111111-2222-4333-8444-555555555555'
const ANNANS = '99999999-2222-4333-8444-555555555555'
const post = (body: unknown) => POST(new Request('http://x/api/personlighet/delning', { method: 'POST', body: JSON.stringify(body) }))

describe('/api/personlighet/delning', () => {
  beforeEach(() => {
    m.user = { id: 'u1' }
    m.shares = []
    m.sessioner = [
      { id: SESSION, user_id: 'u1', completed_at: '2026-12-14T10:00:00Z', resultat: resultatUrZ(SARA_Z) },
      { id: ANNANS, user_id: 'u2', completed_at: '2026-12-14T10:00:00Z', resultat: resultatUrZ({ ...SARA_Z, openness: 1.2 }) },
    ]
  })

  it('401 utan inloggning', async () => {
    m.user = null
    expect((await post({ sessionId: SESSION, kind: 'color' })).status).toBe(401)
    expect((await GET()).status).toBe(401)
    expect((await DELETE()).status).toBe(401)
  })

  it('404 för någon annans session', async () => {
    expect((await post({ sessionId: ANNANS, kind: 'color' })).status).toBe(404)
    expect(m.shares).toHaveLength(0)
  })

  it('avvisar polord som inte är personens, fyra ord och ord åt fel sida', async () => {
    expect((await post({ sessionId: SESSION, kind: 'words', words: ['openness:mer', 'agreeableness:mer'] })).status).toBe(400)
    expect((await post({ sessionId: SESSION, kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre', 'conscientiousness:mer', 'stability:mindre'] })).status).toBe(400)
    expect((await post({ sessionId: SESSION, kind: 'words', words: ['agreeableness:mindre', 'extraversion:mindre'] })).status).toBe(400)
    expect(m.shares).toHaveLength(0)
  })

  it('skapar länken med bara det valda, en aktiv per konto', async () => {
    const forsta = await post({ sessionId: SESSION, kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre'] })
    expect(forsta.status).toBe(201)
    const data = await forsta.json()
    expect(data.delning.href).toMatch(/^\/personlighet\/delat\/[A-Za-z0-9_-]{22}$/)
    expect(m.shares[0]).toMatchObject({ user_id: 'u1', session_id: SESSION, kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre'], color: null })
    expect(Object.keys(m.shares[0]).sort()).toEqual(['color', 'created_at', 'kind', 'revoked_at', 'session_id', 'token', 'user_id', 'words'])

    const andra = await post({ sessionId: SESSION, kind: 'color' })
    expect(andra.status).toBe(200)
    expect((await andra.json()).befintlig).toBe(true)
    expect(m.shares).toHaveLength(1)
    expect((await (await GET()).json()).delning.token).toBe(data.delning.token)
  })

  it('färgen tas ur resultatet', async () => {
    await post({ sessionId: SESSION, kind: 'color', color: 'rod' })
    expect(m.shares[0]).toMatchObject({ kind: 'color', words: null, color: 'gron' })
  })

  it('borttagning nollar orden och färgen och behåller token', async () => {
    await post({ sessionId: SESSION, kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre'] })
    const token = m.shares[0].token
    const res = await DELETE()
    expect(await res.json()).toEqual({ borttagen: true, kind: 'words' })
    expect(m.shares[0]).toMatchObject({ token, words: null, color: null })
    expect(m.shares[0].revoked_at).toBeTruthy()
    expect((await (await GET()).json()).delning).toBeNull()
    // Efter borttagningen går det att dela igen.
    expect((await post({ sessionId: SESSION, kind: 'color' })).status).toBe(201)
  })

  it('svaren cachas aldrig', async () => {
    expect((await GET()).headers.get('Cache-Control')).toContain('no-store')
  })
})
