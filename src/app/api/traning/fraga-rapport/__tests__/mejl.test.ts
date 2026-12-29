import { beforeEach, describe, expect, it, vi } from 'vitest';

const { mejla, insert, antal } = vi.hoisted(() => ({
  mejla: vi.fn(async () => true),
  insert: vi.fn(),
  antal: { varde: 0 },
}));
vi.mock('next/server', async (orig) => ({ ...(await orig<typeof import('next/server')>()), after: (f: () => unknown) => f() }));
vi.mock('@/lib/analytics/server', () => ({ captureServer: vi.fn() }));
vi.mock('@/lib/logicTestV7/selectQuestions.v7', () => ({ BANK_VERSION: 7 }));
vi.mock('@/lib/email/fragaRapportMejl', async (orig) => ({
  ...(await orig<typeof import('@/lib/email/fragaRapportMejl')>()),
  skickaFragaRapportMejl: mejla,
}));
vi.mock('@/lib/traning/rutt.server', () => ({
  lasKropp: (r: Request) => r.json(),
  fel: (status: number, kod: string) => Response.json({ kod }, { status }),
  inloggad: async () => ({
    ok: true,
    userId: 'konto-1',
    admin: {
      from: () => ({
        select: () => ({ eq: () => ({ gte: async () => ({ count: antal.varde, error: null }) }) }),
        insert: (rad: unknown) => ({ select: () => ({ maybeSingle: () => insert(rad) }) }),
      }),
    },
  }),
}));

import { genereraFragaRapportMejl } from '@/lib/email/fragaRapportMejl';
import { POST } from '../route';

const rapport = { q_id: 'dd-12', test_kind: 'deduktiv', orsak: 'ratt_svar_fel', kommentar: 'B stämmer <också>' };
const skicka = (kropp: unknown = rapport) => POST(new Request('http://x', { method: 'POST', body: JSON.stringify(kropp) }));

describe('rapporten om en testfråga når oss', () => {
  beforeEach(() => {
    mejla.mockClear();
    insert.mockReset().mockResolvedValue({ data: { id: 'r1' }, error: null });
    antal.varde = 0;
  });

  it('mejlar med rapportens id', async () => {
    expect((await skicka()).status).toBe(200);
    expect(mejla.mock.calls).toEqual([[expect.objectContaining({ q_id: 'dd-12' }), 'r1']]);
  });
  it('behåller testtypen i mejlet när databasen sparar den som matris', async () => {
    insert.mockResolvedValueOnce({ data: null, error: { code: '23514' } }).mockResolvedValueOnce({ data: { id: 'r2' }, error: null });
    await skicka();
    expect(mejla.mock.calls).toEqual([[expect.objectContaining({ test_kind: 'deduktiv' }), 'r2']]);
  });
  it('mejlar även när rapporten inte gick att spara', async () => {
    insert.mockResolvedValue({ data: null, error: { code: 'XX000' } });
    expect((await skicka()).status).toBe(200);
    expect(mejla.mock.calls).toEqual([[expect.anything(), null]]);
  });
  it('mejlar inte över dygnsgränsen eller vid fel fält', async () => {
    antal.varde = 10;
    expect((await skicka()).status).toBe(429);
    expect((await skicka({ orsak: 'x' })).status).toBe(400);
    expect(mejla).not.toHaveBeenCalled();
  });
  it('bär länk och kommentar, utan att kunna smuggla in html', () => {
    const m = genereraFragaRapportMejl({ ...rapport, session_id: null, bank_version: null } as never, 'r1');
    expect(m.subject).toBe('Rapporterad testfråga: Rätt svar verkar fel (Deduktivt)');
    expect(m.html).toContain('/admin/fragor?rapport=r1');
    expect(m.html).toContain('B stämmer &lt;också&gt;');
    expect(m.html).not.toContain('konto-1');
  });
});
