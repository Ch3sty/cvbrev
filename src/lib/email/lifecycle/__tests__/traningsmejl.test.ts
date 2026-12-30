// Träningsmejlen (riktlinjer tester v2, "Ägarbeslut 2026-10-11 kväll"):
// pass_dag2 och dagen_fore_provet, omskrivna 2026-12-30. Mallarna renderas mot en
// Supabase-dubbel i minnet; inga mejl skickas (Resend är utbytt).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const h = vi.hoisted(() => ({
  send: vi.fn(async (_: any) => ({ data: { id: 're_1' }, error: null })),
  cancel: vi.fn(async (_: string) => ({ data: { id: 're_1' }, error: null }) as any),
}));

vi.mock('resend', () => ({
  Resend: class {
    emails = { send: h.send, cancel: h.cancel };
  },
}));

import { fakeSupabase } from './fakeSupabase';
import type { LifecycleContext } from '../types';
import { resolveLifecycleEmail } from '../registry';
import { passDag2Mejl, dagenForeProvetMejl } from '../templates/traning';
import { hittaMissad } from '../missad.server';
import { raknaForberedelse } from '../forberedelse';
import talserier from '@/lib/talserierV1/bankGrund.json';
import { stockholmKlockslag, valjTraningsmejl, avbrytSchemalagtPassmejl, NIVAKOLL_KIND } from '../traningsmejl';
import { scheduleTraningsmejl, runLifecycleEmails, schemalaggTill } from '../runner';

const IDAG = '2026-10-12'; // måndag, sommartid
const NU = new Date('2026-10-12T06:00:00.000Z'); // morgonslotten, 08:00 svensk tid
const IGAR = '2026-10-11';
const VECKA_SEDAN = '2026-10-05';
const IMORGON = '2026-10-13';

/** Ett ögonblick mitt på en svensk dag (12:00 sommartid). */
const mitt = (dag: string) => `${dag}T10:00:00.000Z`;

function profil(id: string) {
  return {
    id,
    email: `${id}@exempel.se`,
    full_name: 'Anna Berg',
    subscription_tier: null,
    subscription_status: null,
    current_period_end: null,
    premium_until: null,
    premium_source: null,
    quota_emails_opt_out: false,
    weekly_digest_opt_out: false,
    last_active: null,
    created_at: null,
  };
}

function ctx(db: ReturnType<typeof fakeSupabase>, userId: string, metadata: Record<string, unknown>): LifecycleContext {
  return { admin: db.client, userId, profile: profil(userId) as any, metadata };
}

/** En användare som gjorde Nivåkollen i går och valde tid. */
function grund(opts: { passTid?: string | null; provdatum?: string | null; utanKolumn?: boolean; forsta?: string } = {}) {
  const forsta = opts.forsta ?? IGAR;
  const plan: Record<string, unknown> = {
    user_id: 'u1',
    testtyper: ['matris'],
    leverantor: 'matrigma',
    variant: null,
    provdatum: opts.provdatum ?? null,
  };
  if (!opts.utanKolumn) plan.pass_tid = opts.passTid === undefined ? 'morgon' : opts.passTid;
  return fakeSupabase({
    test_planer: [plan],
    test_nivapunkter: [{ user_id: 'u1', test_kind: 'matris', dag: forsta, typ: 'matning', niva: 5.4, skapad_at: mitt(forsta) }],
    logic_test_v4_sessions: [{ id: 's1', user_id: 'u1', test_type: 'matrislogik-matning', completed_at: mitt(forsta) }],
    email_schedule: [],
    email_log: [],
  });
}

function utanTalstreck(...texter: string[]) {
  for (const t of texter) {
    expect(t).not.toContain(String.fromCharCode(0x2014));
    expect(t).not.toContain(String.fromCharCode(0x2013));
  }
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(NU);
  h.send.mockClear();
  h.cancel.mockClear();
});
afterEach(() => {
  vi.useRealTimers();
});

describe('svensk tid', () => {
  it.each([
    ['2026-10-12', '07:00', '2026-10-12T05:00:00.000Z'],
    ['2026-10-12', '11:30', '2026-10-12T09:30:00.000Z'],
    ['2026-10-12', '18:00', '2026-10-12T16:00:00.000Z'],
    ['2026-10-12', '08:00', '2026-10-12T06:00:00.000Z'],
    // Vintertid börjar 25 oktober 03:00.
    ['2026-10-24', '07:00', '2026-10-24T05:00:00.000Z'],
    ['2026-10-25', '07:00', '2026-10-25T06:00:00.000Z'],
    ['2026-10-25', '00:00', '2026-10-24T22:00:00.000Z'],
    ['2026-10-26', '08:00', '2026-10-26T07:00:00.000Z'],
    ['2026-11-03', '18:00', '2026-11-03T17:00:00.000Z'],
    // Sommartid börjar 29 mars 02:00.
    ['2026-03-28', '18:00', '2026-03-28T17:00:00.000Z'],
    ['2026-03-29', '00:00', '2026-03-28T23:00:00.000Z'],
    ['2026-03-29', '08:00', '2026-03-29T06:00:00.000Z'],
    ['2026-03-29', '11:30', '2026-03-29T09:30:00.000Z'],
  ])('%s %s svensk tid är %s', (dag, klocka, iso) => {
    expect(stockholmKlockslag(dag, klocka).toISOString()).toBe(iso);
  });

  it('runnern lämnar en framtida tid till Resend och skickar en passerad direkt', () => {
    expect(schemalaggTill('2026-10-12T16:00:00.000Z', NU)).toBe('2026-10-12T16:00:00.000Z');
    expect(schemalaggTill('2026-10-12T05:00:00.000Z', NU)).toBeUndefined();
    expect(schemalaggTill('2026-10-12T06:00:30.000Z', NU)).toBeUndefined();
    expect(schemalaggTill(undefined, NU)).toBeUndefined();
  });
});

describe('registret', () => {
  it('hittar mallarna ur dagsuffixet', () => {
    expect(resolveLifecycleEmail(`pass_dag2_${IDAG}`)?.type).toBe('pass_dag2');
    expect(resolveLifecycleEmail(`dagen_fore_provet_${IDAG}`)?.type).toBe('dagen_fore_provet');
  });
});

describe('pass_dag2', () => {
  const bank = (Array.isArray(talserier) ? talserier : Object.values(talserier as any).find(Array.isArray)) as any[];
  const fraga = bank.find((q) => q.options[q.correctAnswer].length === 1);
  const fel = fraga.misstag.findIndex((m: string, i: number) => m && i !== fraga.correctAnswer);
  const svar = (ratt: number, felen: number) => [
    ...Array.from({ length: ratt }, () => ({ q_id: 'x', correct: true, selected: 0, time_spent: 30 })),
    ...Array.from({ length: felen }, () => ({ q_id: fraga.id, correct: false, selected: fel, time_spent: 70 })),
  ];
  const talDb = (answers: unknown) =>
    fakeSupabase({
      test_planer: [],
      test_nivapunkter: [],
      logic_test_v4_sessions: [{ id: 's1', user_id: 'u1', test_type: 'talserie-nivakoll', completed_at: mitt(IGAR), answers }],
      email_schedule: [],
      email_log: [],
    });

  it('visar frågan som blev fel, med regeln och bankens förklaring till just det svaret', async () => {
    const r = await passDag2Mejl.render(ctx(talDb(svar(4, 5)), 'u1', { dag: IDAG }));
    expect(r.subject).toBe('Den här missade du i går');
    expect(hittaMissad('talserie', svar(4, 5)).missad?.misstag).toBe(fraga.misstag[fel]);
    expect(r.html).toContain(`>${fraga.options[fraga.correctAnswer][0]}</td>`);
    expect(r.html).toContain('Fyra andra uppgifter blev också fel.');
    expect(r.html).toContain('Se de fyra andra');
    expect(r.html).toContain('https://www.jobbcoach.ai/dashboard/tester/pass/s1?utm_source=lifecycle');
    expect(r.html).toContain('/api/email/unsubscribe?uid=u1');
    // Genomgången är gratis för alla: mejlet säljer inget.
    expect(r.html).not.toMatch(/Premium|149 kr/);
    utanTalstreck(r.subject, r.preheader, r.html);
  });

  it('en enda miss och alla rätt får rätt ord', async () => {
    const en = await passDag2Mejl.render(ctx(talDb(svar(8, 1)), 'u1', { dag: IDAG }));
    expect(en.html).not.toContain('blev också fel');
    expect(en.html).toContain('Visa genomgången');
    const alla = await passDag2Mejl.render(ctx(talDb(svar(9, 0)), 'u1', { dag: IDAG }));
    expect(alla.subject).toBe('Du hade alla rätt i går');
    expect(alla.html).toContain('9 av 9 rätt');
  });

  it('utan svar att visa leder mejlet till genomgången', async () => {
    const r = await passDag2Mejl.render(ctx(grund(), 'u1', { dag: IDAG }));
    expect(r.subject).toBe('Din genomgång av Nivåkollen är klar');
    expect(r.html).toContain('/dashboard/tester/pass/s1?utm_source=lifecycle');
  });

  it.each([
    ['morgon', IDAG, '2026-10-12T05:00:00.000Z'],
    ['kvall', IDAG, '2026-10-12T05:00:00.000Z'],
    [null, IDAG, '2026-10-12T05:00:00.000Z'],
    ['lunch', '2026-11-03', '2026-11-03T06:00:00.000Z'],
    [null, '2026-11-10', '2026-11-10T06:00:00.000Z'],
  ])('07:00 svensk tid oavsett passval (%s) den %s: %s', async (passTid, dag, iso) => {
    const r = await passDag2Mejl.render(ctx(grund({ passTid }), 'u1', { dag }));
    expect(r.skickaVid).toBe(iso);
  });

  it('skickas dag 2 när passet inte är gjort, med eller utan vald tidpunkt', async () => {
    expect(await passDag2Mejl.shouldSend(ctx(grund(), 'u1', { dag: IDAG }))).toBe(true);
    expect(await passDag2Mejl.shouldSend(ctx(grund({ passTid: null }), 'u1', { dag: IDAG }))).toBe(true);
    expect(await passDag2Mejl.shouldSend(ctx(grund({ utanKolumn: true }), 'u1', { dag: IDAG }))).toBe(true);
  });

  it('tyst när dagens pass redan är gjort', async () => {
    const db = grund();
    db.tables.logic_test_v4_sessions.push({ id: 's2', user_id: 'u1', test_type: 'matrislogik-pass', completed_at: '2026-10-12T05:30:00.000Z' });
    expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(false);
  });

  it('ett pass i går räknas inte som dagens', async () => {
    const db = grund();
    db.tables.logic_test_v4_sessions.push({ id: 's2', user_id: 'u1', test_type: 'matrislogik-pass', completed_at: '2026-10-11T21:30:00.000Z' });
    expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(true);
  });

  it('tyst när Nivåkollen inte var i går', async () => {
    expect(await passDag2Mejl.shouldSend(ctx(grund({ forsta: '2026-10-10' }), 'u1', { dag: IDAG }))).toBe(false);
  });

  it('tyst för en rad som gäller en annan dag än i dag', async () => {
    expect(await passDag2Mejl.shouldSend(ctx(grund({ forsta: '2026-10-10' }), 'u1', { dag: IGAR }))).toBe(false);
  });

  it('högst två: tyst när två träningsmejl redan gått, och när passmejlet redan gått', async () => {
    const db = grund();
    db.tables.email_schedule.push(
      { user_id: 'u1', email_type: 'dagen_fore_provet_2026-09-01', sent_at: '2026-09-01T06:00:00Z', canceled_at: null },
      { user_id: 'u1', email_type: 'pass_dag2_2026-09-20', sent_at: '2026-09-20T06:00:00Z', canceled_at: null }
    );
    expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(false);

    const db2 = grund();
    db2.tables.email_schedule.push({ user_id: 'u1', email_type: 'pass_dag2_2026-09-01', sent_at: '2026-09-01T06:00:00Z', canceled_at: null });
    expect(await passDag2Mejl.shouldSend(ctx(db2, 'u1', { dag: IDAG }))).toBe(false);

    // Andra mejl räknas inte, och inte heller ett avbrutet passmejl.
    const db3 = grund();
    db3.tables.email_schedule.push(
      { user_id: 'u1', email_type: 'komigang_2026-10-01', sent_at: '2026-10-01T06:00:00Z', canceled_at: null },
      { user_id: 'u1', email_type: 'komigang_2026-10-02', sent_at: '2026-10-02T06:00:00Z', canceled_at: null },
      { user_id: 'u1', email_type: 'pass_dag2_2026-09-01', sent_at: '2026-09-01T06:00:00Z', canceled_at: '2026-09-01T07:00:00Z' }
    );
    expect(await passDag2Mejl.shouldSend(ctx(db3, 'u1', { dag: IDAG }))).toBe(true);
  });
});

describe('pass_dag2 för alla testtyper (beslut 3, 2026-11-10)', () => {
  function typDb(opts: { mittTest?: string | null; punkter?: Record<string, unknown>[]; sessioner?: Record<string, unknown>[] }) {
    return fakeSupabase({
      test_planer: [{ user_id: 'u1', testtyper: [], leverantor: null, variant: null, provdatum: null, mitt_test: opts.mittTest ?? null, pass_tid: null }],
      test_nivapunkter: opts.punkter ?? [],
      logic_test_v4_sessions: opts.sessioner ?? [],
      email_schedule: [],
      email_log: [],
    });
  }

  it('första Nivåkollen i figurserier utlöser mejlet', async () => {
    const db = typDb({
      punkter: [{ user_id: 'u1', test_kind: 'figurserie', dag: IGAR, typ: 'matning', niva: 4.2, skapad_at: mitt(IGAR) }],
      sessioner: [{ id: 'f1', user_id: 'u1', test_type: 'figurserie-nivakoll', completed_at: mitt(IGAR) }],
    });
    expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(true);
  });

  it('känner Nivåkollen i alla åtta typer (etapp 7): test_type till typ', () => {
    expect(Object.values(NIVAKOLL_KIND).sort()).toEqual(['deduktiv', 'figurserie', 'matris', 'numerisk', 'ordforrad', 'spatial', 'talserie', 'verbal']);
    expect(NIVAKOLL_KIND['talserie-nivakoll']).toBe('talserie');
    expect(NIVAKOLL_KIND['spatial-nivakoll']).toBe('spatial');
    expect(NIVAKOLL_KIND['ordforrad-nivakoll']).toBe('ordforrad');
  });

  for (const [kind, namn] of [
    ['talserie', 'talserier'],
    ['spatial', 'spatial förmåga'],
    ['ordforrad', 'ordförråd'],
  ] as const) {
    it(`första Nivåkollen i ${namn} utlöser mejlet utan valet I-prov, med länken till genomgången`, async () => {
      const db = typDb({
        sessioner: [{ id: `n-${kind}`, user_id: 'u1', test_type: `${kind}-nivakoll`, completed_at: mitt(IGAR) }],
      });
      expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(true);
      const r = await passDag2Mejl.render(ctx(db, 'u1', { dag: IDAG }));
      expect(r.html).toContain(`/dashboard/tester/pass/n-${kind}`);
      utanTalstreck(r.subject, r.html);
    });
  }

  it('en Nivåkoll i en ny typ efter den första ger inget mejl', async () => {
    const db = typDb({
      punkter: [
        { user_id: 'u1', test_kind: 'matris', dag: '2026-10-01', typ: 'matning', niva: 5, skapad_at: mitt('2026-10-01') },
        { user_id: 'u1', test_kind: 'deduktiv', dag: IGAR, typ: 'matning', niva: 6, skapad_at: mitt(IGAR) },
      ],
    });
    expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(false);
  });

  it('I-prov: första grundtestet i spatial förmåga utlöser mejlet', async () => {
    const db = typDb({
      mittTest: 'iprov',
      sessioner: [{ id: 'g1', user_id: 'u1', test_type: 'spatial-grund', completed_at: mitt(IGAR) }],
    });
    expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(true);
    const r = await passDag2Mejl.render(ctx(db, 'u1', { dag: IDAG }));
    expect(r.html).toContain('för att du gjorde grundtestet i går');
    expect(r.html).toContain('/dashboard/tester/spatial-grund');
    utanTalstreck(r.subject, r.html);
  });

  it('grundtestet räknas inte för konton utan valet I-prov', async () => {
    const db = typDb({
      mittTest: 'matrigma',
      sessioner: [{ id: 'g1', user_id: 'u1', test_type: 'spatial-grund', completed_at: mitt(IGAR) }],
    });
    expect(await passDag2Mejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(false);
  });

  it('urvalet tar figurserier och I-provets grundtest, och taket gäller som förut', async () => {
    const db = fakeSupabase({
      test_planer: [
        { user_id: 'x', testtyper: [], provdatum: null, mitt_test: null },
        { user_id: 'y', testtyper: [], provdatum: null, mitt_test: 'iprov' },
        { user_id: 'z', testtyper: [], provdatum: null, mitt_test: 'iprov' },
      ],
      test_nivapunkter: [{ user_id: 'x', test_kind: 'figurserie', dag: IGAR, typ: 'matning', niva: 4, skapad_at: mitt(IGAR) }],
      logic_test_v4_sessions: [
        { id: 'y1', user_id: 'y', test_type: 'ordforrad-grund', completed_at: mitt(IGAR) },
        { id: 'z1', user_id: 'z', test_type: 'talserier-grund', completed_at: mitt(IGAR) },
      ],
      email_schedule: [
        { user_id: 'z', email_type: 'pass_dag2_2026-09-01', sent_at: '2026-09-01T06:00:00Z', canceled_at: null },
        { user_id: 'z', email_type: 'dagen_fore_provet_2026-09-02', sent_at: '2026-09-02T06:00:00Z', canceled_at: null },
      ],
      email_log: [],
    });
    const urval = await valjTraningsmejl(db.client, NU);
    const per = Object.fromEntries(urval.map((u) => [u.userId, u.metadata]));
    expect(per).toEqual({
      x: { dag: IDAG, kind: 'figurserie', via: 'nivakoll' },
      y: { dag: IDAG, kind: 'ordforrad', via: 'grundtest' },
    });
  });
});

describe('dagen_fore_provet', () => {
  it('lugn text utan köp, med personens egna siffror', async () => {
    const db = grund({ provdatum: IMORGON });
    const svar = (ratt: number, tid: number, tidFel: number) =>
      Array.from({ length: 9 }, (_, i) => ({ correct: i < ratt, time_spent: i < ratt ? tid : tidFel }));
    db.tables.logic_test_v4_sessions = [
      { id: 'a', user_id: 'u1', test_type: 'talserie-pass', completed_at: mitt(IGAR), answers: svar(8, 40, 95) },
      { id: 'b', user_id: 'u1', test_type: 'matrislogik-pass', completed_at: mitt('2026-10-10'), answers: svar(4, 40, 95) },
    ];
    const r = await dagenForeProvetMejl.render(ctx(db, 'u1', { dag: IDAG, provdatum: IMORGON }));
    expect(r.subject).toBe('I morgon är det dags. Två saker att ha med dig.');
    expect(r.preheader).toBe('Du är bäst på talserier.');
    expect(r.html).toContain('8 av 9');
    expect(r.html).toContain('Du har övat två gånger');
    expect(r.html).toContain('i snitt suttit 95 sekunder med uppgiften, mot 40 när du svarar rätt.');
    expect(r.html).not.toMatch(/Premium|149 kr|Köp/);
    expect(r.html).toContain('/api/email/unsubscribe?uid=u1');
    expect(r.skickaVid).toBe('2026-10-12T06:00:00.000Z');
    utanTalstreck(r.subject, r.preheader, r.html);
  });

  it('påstår inget som siffrorna inte bär', async () => {
    expect(raknaForberedelse([])).toEqual({ omgangar: 0, bast: null, langsammaFel: null });
    // Under 60 procent rätt är inget att lyfta fram, och lika snabba fel säger inget.
    const svar = Array.from({ length: 12 }, (_, i) => ({ correct: i < 6, time_spent: 40 }));
    expect(raknaForberedelse([{ test_type: 'talserie-pass', completed_at: mitt(IGAR), answers: svar }])).toEqual({ omgangar: 1, bast: null, langsammaFel: null });
    const r = await dagenForeProvetMejl.render(ctx(grund({ provdatum: IMORGON }), 'u1', { dag: IDAG }));
    expect(r.html).toContain('Lycka till i morgon');
    expect(r.html).not.toContain('sekunder');
  });

  it('08:00 svensk tid även på vintern', async () => {
    const r = await dagenForeProvetMejl.render(ctx(grund({ provdatum: '2026-11-04' }), 'u1', { dag: '2026-11-03' }));
    expect(r.skickaVid).toBe('2026-11-03T07:00:00.000Z');
  });

  it('skickas när datumet är i morgon, tyst när det flyttats eller tagits bort', async () => {
    expect(await dagenForeProvetMejl.shouldSend(ctx(grund({ provdatum: IMORGON }), 'u1', { dag: IDAG }))).toBe(true);
    expect(await dagenForeProvetMejl.shouldSend(ctx(grund({ provdatum: '2026-10-20' }), 'u1', { dag: IDAG }))).toBe(false);
    expect(await dagenForeProvetMejl.shouldSend(ctx(grund({ provdatum: null }), 'u1', { dag: IDAG }))).toBe(false);
  });

  it('gäller även gratis utan Nivåkoll, men högst två', async () => {
    const db = fakeSupabase({
      test_planer: [{ user_id: 'u1', testtyper: [], leverantor: null, variant: null, provdatum: IMORGON }],
      email_schedule: [],
    });
    expect(await dagenForeProvetMejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(true);
    db.tables.email_schedule.push(
      { user_id: 'u1', email_type: 'pass_dag2_2026-10-01', sent_at: '2026-10-01T06:00:00Z', canceled_at: null },
      { user_id: 'u1', email_type: 'dagen_fore_provet_2026-10-06', sent_at: '2026-10-06T06:00:00Z', canceled_at: null }
    );
    expect(await dagenForeProvetMejl.shouldSend(ctx(db, 'u1', { dag: IDAG }))).toBe(false);
  });
});

describe('urvalet i morgonslotten', () => {
  function urvalsDb() {
    const punkt = (user_id: string, dag: string, typ = 'matning') => ({ user_id, test_kind: 'matris', dag, typ, niva: 5, skapad_at: mitt(dag) });
    const plan = (user_id: string, extra: Record<string, unknown> = {}) => ({
      user_id,
      testtyper: ['matris'],
      leverantor: null,
      variant: null,
      provdatum: null,
      pass_tid: null,
      ...extra,
    });
    return fakeSupabase({
      test_nivapunkter: [
        punkt('a', IGAR), // dag 2, vald tid: pass_dag2
        punkt('b', IGAR), // dag 2, ingen tid: pass_dag2 (sedan 2026-11-09)
        punkt('c', VECKA_SEDAN), // dag 7: inget
        punkt('d', VECKA_SEDAN),
        punkt('d', '2026-10-09', 'ommatning'), // ny nivåkoll: inget
        punkt('f', IGAR), // dag 2 och provet i morgon: bara dagen_fore_provet
        punkt('g', VECKA_SEDAN), // två mejl redan: inget
        punkt('i', '2026-10-08'), // dag 4: inget
        punkt('j', VECKA_SEDAN), // datum inlagt efter dag 2: inget i dag
      ],
      logic_test_v4_sessions: [
        // h: Nivåkoll i går utan punkt, men en tidigare session: ny nivåkoll, inget
        { id: 'h1', user_id: 'h', test_type: 'matrislogik-matning', completed_at: mitt('2026-10-01') },
        { id: 'h2', user_id: 'h', test_type: 'matrislogik-matning', completed_at: mitt(IGAR) },
        // k: Nivåkoll i går bara som session (ingen punkt), vald tid: pass_dag2
        { id: 'k1', user_id: 'k', test_type: 'matrislogik-matning', completed_at: '2026-10-11T21:30:00.000Z' },
      ],
      test_planer: [
        plan('a', { pass_tid: 'lunch' }),
        plan('b'),
        plan('c'),
        plan('d'),
        plan('e', { provdatum: IMORGON }), // bara datum: dagen_fore_provet
        plan('f', { pass_tid: 'kvall', provdatum: IMORGON }),
        plan('g'),
        plan('h', { pass_tid: 'morgon' }),
        plan('j', { provdatum: '2026-10-20' }),
        plan('k', { pass_tid: 'kvall' }),
      ],
      email_schedule: [
        { user_id: 'g', email_type: 'pass_dag2_2026-09-30', sent_at: '2026-09-30T06:00:00Z', canceled_at: null },
        { user_id: 'g', email_type: 'dagen_fore_provet_2026-10-02', sent_at: '2026-10-02T06:00:00Z', canceled_at: null },
      ],
    });
  }

  it('väljer dag 2 och dagen före, ett mejl per användare', async () => {
    const urval = await valjTraningsmejl(urvalsDb().client, NU);
    const per = Object.fromEntries(urval.map((u) => [u.userId, u.emailType]));
    expect(per).toEqual({
      a: `pass_dag2_${IDAG}`,
      b: `pass_dag2_${IDAG}`,
      e: `dagen_fore_provet_${IDAG}`,
      f: `dagen_fore_provet_${IDAG}`,
      k: `pass_dag2_${IDAG}`,
    });
  });

  it('scheduleTraningsmejl lägger raderna till nu och returnerar vilka som fick ett', async () => {
    const db = urvalsDb();
    const r = await scheduleTraningsmejl(db.client, NU);
    expect(r).toMatchObject({ pass_dag2: 3, dagen_fore_provet: 2 });
    expect([...r.anvandare].sort()).toEqual(['a', 'b', 'e', 'f', 'k']);
    const nya = db.tables.email_schedule.filter((x) => x.sent_at === null);
    expect(nya).toHaveLength(5);
    for (const rad of nya) expect(rad.send_after).toBe(NU.toISOString());
    expect(nya.find((x) => x.user_id === 'a')?.metadata).toEqual({ dag: IDAG, kind: 'matris', via: 'nivakoll' });

    // Omkörning samma morgon ger inga dubbletter.
    await scheduleTraningsmejl(db.client, NU);
    expect(db.tables.email_schedule.filter((x) => x.sent_at === null)).toHaveLength(5);
  });
});

describe('sändningen', () => {
  it('runnern skickar passmejlet med scheduledAt 07:00 när körningen går före sju', async () => {
    const tidigt = new Date('2026-10-12T04:30:00.000Z'); // 06:30 svensk tid
    vi.setSystemTime(tidigt);
    const db = grund({ passTid: 'kvall' });
    db.tables.profiles = [profil('u1')];
    db.tables.email_schedule.push({
      id: 'r1',
      user_id: 'u1',
      email_type: `pass_dag2_${IDAG}`,
      send_after: tidigt.toISOString(),
      sent_at: null,
      canceled_at: null,
      attempts: 0,
      metadata: { dag: IDAG },
    });
    const res = await runLifecycleEmails(db.client);
    expect(res.sent).toBe(1);
    expect(h.send).toHaveBeenCalledTimes(1);
    const arg = h.send.mock.calls[0][0];
    expect(arg.scheduledAt).toBe('2026-10-12T05:00:00.000Z');
    expect(arg.subject).toBe('Din genomgång av Nivåkollen är klar');
    expect(db.tables.email_log[0]).toMatchObject({ resend_id: 're_1', email_type: `pass_dag2_${IDAG}` });
  });

  it('dagen före provet på sommaren: 08:00 har redan slagit, mejlet går direkt', async () => {
    const db = grund({ provdatum: IMORGON });
    db.tables.profiles = [profil('u1')];
    db.tables.email_schedule.push({
      id: 'r2',
      user_id: 'u1',
      email_type: `dagen_fore_provet_${IDAG}`,
      send_after: NU.toISOString(),
      sent_at: null,
      canceled_at: null,
      attempts: 0,
      metadata: { dag: IDAG },
    });
    await runLifecycleEmails(db.client);
    expect(h.send).toHaveBeenCalledTimes(1);
    expect(h.send.mock.calls[0][0].scheduledAt).toBeUndefined();
  });

  it('avregistrerad får inget', async () => {
    const db = grund();
    db.tables.profiles = [{ ...profil('u1'), quota_emails_opt_out: true }];
    db.tables.email_schedule.push({
      id: 'r3',
      user_id: 'u1',
      email_type: `pass_dag2_${IDAG}`,
      send_after: NU.toISOString(),
      sent_at: null,
      canceled_at: null,
      attempts: 0,
      metadata: { dag: IDAG },
    });
    const res = await runLifecycleEmails(db.client);
    expect(res.canceled).toBe(1);
    expect(h.send).not.toHaveBeenCalled();
  });
});

describe('avbrytSchemalagtPassmejl', () => {
  function skickatDb() {
    return fakeSupabase({
      email_schedule: [
        { id: 'r1', user_id: 'u1', email_type: `pass_dag2_${IDAG}`, sent_at: NU.toISOString(), canceled_at: null },
      ],
      email_log: [{ user_id: 'u1', email_type: `pass_dag2_${IDAG}`, resend_id: 're_77' }],
    });
  }

  it('avbryter dagens schemalagda passmejl hos Resend och slutar räkna det', async () => {
    const db = skickatDb();
    const ok = await avbrytSchemalagtPassmejl(db.client, 'u1');
    expect(ok).toBe(true);
    expect(h.cancel).toHaveBeenCalledWith('re_77');
    expect(db.tables.email_schedule[0].canceled_at).toBeTruthy();
  });

  it('en osänd rad avbryts i email_schedule', async () => {
    const db = fakeSupabase({
      email_schedule: [{ id: 'r1', user_id: 'u1', email_type: `pass_dag2_${IDAG}`, sent_at: null, canceled_at: null }],
      email_log: [],
    });
    expect(await avbrytSchemalagtPassmejl(db.client, 'u1')).toBe(false);
    expect(db.tables.email_schedule[0].canceled_at).toBeTruthy();
    expect(h.cancel).not.toHaveBeenCalled();
  });

  it('kastar aldrig: Resend-fel, Resend som kastar och trasig databas ger false', async () => {
    h.cancel.mockResolvedValueOnce({ data: null, error: { message: 'Email already sent' } });
    const db = skickatDb();
    expect(await avbrytSchemalagtPassmejl(db.client, 'u1')).toBe(false);
    expect(db.tables.email_schedule[0].canceled_at).toBeNull();

    h.cancel.mockRejectedValueOnce(new Error('nätverk'));
    expect(await avbrytSchemalagtPassmejl(skickatDb().client, 'u1')).toBe(false);

    const trasig = { from: () => { throw new Error('nere'); } } as any;
    expect(await avbrytSchemalagtPassmejl(trasig, 'u1')).toBe(false);
  });

  it('rör bara dagens mejl', async () => {
    const db = skickatDb();
    expect(await avbrytSchemalagtPassmejl(db.client, 'u1', { now: new Date('2026-10-13T08:00:00Z') })).toBe(false);
    expect(h.cancel).not.toHaveBeenCalled();
  });
});
