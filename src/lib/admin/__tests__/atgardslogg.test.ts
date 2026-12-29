import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
import { medLogg, type Atgard } from '../atgardslogg.server'

const A: Atgard = { adminId: 'a', typ: 'aterbetalning', userId: 'u', beskrivning: 'Betalade tillbaka 149 kr', nyckel: 'nyckel-123' }

function klient(insertFel: { code?: string; message: string } | null = null) {
  const steg: string[] = []
  const k = {
    from: () => ({
      insert: (r: { status: string }) => {
        steg.push(`insert ${r.status}`)
        return { select: () => ({ single: async () => ({ data: insertFel ? null : { id: '1' }, error: insertFel }) }) }
      },
      update: (r: { status: string }) => ({ eq: async () => (steg.push(`update ${r.status}`), { error: null }) }),
    }),
  }
  return { k: k as never, steg }
}

describe('medLogg', () => {
  it('skriver raden före åtgärden och utfallet efter', async () => {
    const { k, steg } = klient()
    const r = await medLogg(k, A, async () => (steg.push('gör'), 7))
    expect(r).toEqual({ ok: true, varde: 7 })
    expect(steg).toEqual(['insert paborjad', 'gör', 'update klar'])
  })

  it('samma tryck två gånger gör inte åtgärden igen', async () => {
    const gor = vi.fn()
    expect(await medLogg(klient({ code: '23505', message: 'dup' }).k, A, gor)).toMatchObject({ ok: false, fel: 'dubbel' })
    expect(gor).not.toHaveBeenCalled()
  })

  it('utan loggrad görs inget', async () => {
    const gor = vi.fn()
    expect(await medLogg(klient({ message: 'nere' }).k, A, gor)).toMatchObject({ ok: false, fel: 'logg' })
    expect(await medLogg(klient().k, { ...A, nyckel: 'x' }, gor)).toMatchObject({ ok: false, fel: 'logg' })
    expect(gor).not.toHaveBeenCalled()
  })

  it('ett fel i åtgärden syns som misslyckad', async () => {
    const { k, steg } = klient()
    expect(await medLogg(k, A, async () => { throw new Error('Stripe') })).toEqual({ ok: false, fel: 'atgard', detalj: 'Stripe' })
    expect(steg.at(-1)).toBe('update misslyckad')
  })
})
