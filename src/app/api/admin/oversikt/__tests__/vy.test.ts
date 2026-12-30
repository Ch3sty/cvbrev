import { describe, it, expect } from 'vitest';
import type { DagligaMetrik } from '@/lib/admin/collect';
import {
  axelSteg,
  axelText,
  behoverRader,
  garTal,
  googleVeckor,
  kopDag,
  kurvForm,
  kurvSerie,
  periodFranSok,
  slutarRubrik,
  trattBana,
  trattHojder,
  trattVecka,
  uppsagtText,
  veckonummer,
  flyttaDag,
  type BehoverUnderlag,
  type KopUnderlag,
} from '../vy';

// toLocaleString ger hårt mellanslag. Testerna läser texten som en människa.
const rent = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ');
const rad = (dag: string, v: Partial<DagligaMetrik> = {}) => ({ dag, ...v }) as DagligaMetrik;
const IDAG = '2026-12-29';

describe('uppsagt', () => {
  it('säger hur många, hur mycket som är kvar och när', () => {
    expect(rent(uppsagtText(5, 1341, '2027-01-14'))).toBe(
      'Fem har sagt upp. Om ingen ny köper är det 1 341 kr kvar den 14 januari.'
    );
    expect(uppsagtText(0, 2086, null)).toMatch(/^Ingen har sagt upp/);
    expect(uppsagtText(1, null, null)).toBe('En har sagt upp. Stripe svarade inte, så beloppet saknas just nu.');
  });

  it('nämner månaden bara när alla slutar i samma', () => {
    expect(slutarRubrik(['2027-01-04', '2027-01-14'])).toBe('Två användare slutar i januari');
    expect(slutarRubrik(['2027-01-04'])).toBe('En användare slutar i januari');
    expect(slutarRubrik(['2027-01-30', '2027-02-02'])).toBe('Två användare slutar snart');
    expect(slutarRubrik([])).toBe('Ingen användare slutar just nu');
  });
});

describe('kurvan', () => {
  it('ritar inget före mätstart och hoppar över dagar utan mätning', () => {
    const s = kurvSerie(
      [
        rad(IDAG, { mrr_ore: 208600 }),
        rad('2026-12-28', { mrr_ore: null }),
        rad('2026-12-27', { mrr_ore: 178800 }),
        rad('2026-09-14', { mrr_ore: 44700 }),
      ],
      IDAG,
      365,
      2086
    );
    expect(s).toEqual([
      { dag: '2026-12-27', kr: 1788 },
      { dag: IDAG, kr: 2086 },
    ]);
  });

  const m = { bredd: 100, hojd: 100, vanster: 0, hoger: 100, topp: 0, botten: 100 };
  const serie = [
    { dag: '2026-12-19', kr: 1000 },
    { dag: IDAG, kr: 2000 },
  ];

  it('trappar ner vid varje slutdatum och landar på det som är kvar', () => {
    const f = kurvForm(serie, [{ dag: '2027-01-08', kr: 500 }, { dag: '2027-01-04', kr: 500 }], '2027-01-08', m)!;
    expect(f.slut?.kr).toBe(1000);
    expect(f.prognos?.match(/V/g)).toHaveLength(2);
    expect(f.prognos?.endsWith('H100')).toBe(true);
  });

  it('står still när prognosen kommer efter kurvan', () => {
    const utan = kurvForm(serie, [], '2027-01-08', m)!;
    const med = kurvForm(serie, [{ dag: '2027-01-08', kr: 500 }], '2027-01-08', m)!;
    expect(utan.linje).toBe(med.linje);
    expect(utan.nu).toEqual(med.nu);
    expect(utan.prognos).toBeNull();
  });

  it('klarar en ensam dag, noll kronor och väljer jämna axelsteg', () => {
    expect(kurvForm([serie[0]], [], null, m)).toBeNull();
    expect(kurvForm([{ dag: '2026-12-28', kr: 0 }, { dag: IDAG, kr: 0 }], [], null, m)?.linje).not.toMatch(/NaN/);
    expect([axelSteg(2086), axelSteg(250), axelSteg(12000)]).toEqual([1000, 100, 5000]);
    expect([axelText(500), axelText(1000), axelText(1500)]).toEqual(['500', '1 k', '1,5 k']);
  });

  it('läser perioden ur adressen', () => {
    expect(periodFranSok('1ar').dagar).toBe(365);
    expect(periodFranSok('skräp').nyckel).toBe('3m');
    expect(periodFranSok(undefined).nyckel).toBe('3m');
  });
});

describe('i går', () => {
  const rader = [
    rad(IDAG, { new_accounts: 0, tests_completed: 1, active_users: 0 }),
    rad('2026-12-28', { new_accounts: 6, tests_completed: 26, active_users: 7 }),
    rad('2026-12-21', { new_accounts: 2, tests_completed: 7, active_users: 6 }),
  ];

  it('jämför gårdagen med samma veckodag veckan före', () => {
    const g = garTal(rader, IDAG)!;
    expect([g.dag, g.arIgar, g.jamfor]).toEqual(['2026-12-28', true, 'Jämfört med förra måndagen']);
    expect(g.tester).toEqual({ nu: 26, da: 7 });
  });

  it('säger vilken dag det gäller när gårdagen saknas', () => {
    const g = garTal([rad('2026-12-28', { new_accounts: null }), rad('2026-12-27', { new_accounts: 1 })], IDAG)!;
    expect([g.dag, g.arIgar, g.konton.da]).toEqual(['2026-12-27', false, null]);
    expect(garTal([], IDAG)).toBeNull();
  });

  it('räknar inte förnyelser, återbetalningar eller egna konton som köp', () => {
    const k = (v: Partial<KopUnderlag>): KopUnderlag => ({
      tid: '2026-12-28T12:00:00Z', beloppOre: 14900, typ: 'lopande', ny: true, aterbetalning: false, internt: false, ...v,
    });
    expect(
      kopDag(
        [k({}), k({ typ: 'engangs', ny: false, beloppOre: 4900 }), k({ ny: false }), k({ internt: true }),
         k({ aterbetalning: true, beloppOre: -14900 }), k({ tid: '2026-12-28T23:30:00Z' })],
        '2026-12-28'
      )
    ).toEqual({ antal: 2, ore: 19800, fornyelser: 1 });
  });
});

describe('veckorna', () => {
  it('följer ISO-veckan över årsskiftet', () => {
    expect(['2026-12-21', '2026-12-28', '2027-01-03', '2027-01-04'].map(veckonummer)).toEqual([52, 53, 53, 1]);
  });

  it('visar senaste hela veckan mot veckan före', () => {
    const t = trattVecka(
      [
        { vecka: '2026-12-28', steg: 'pageview', antal: 77 },
        { vecka: '2026-12-21', steg: 'pageview', antal: 449 },
        { vecka: '2026-12-14', steg: 'pageview', antal: 559 },
      ],
      [rad('2026-12-28', { new_accounts: 6 }), rad('2026-12-27', { new_accounts: 1, new_paying: 1 }), rad('2026-12-21', { new_accounts: 2, new_paying: 0 })],
      IDAG
    );
    expect([t.vecka, t.foreVecka]).toEqual([52, 51]);
    expect(t.steg.map((s) => [s.nu, s.fore])).toEqual([[449, 559], [3, null], [null, null], [1, null]]);
  });

  it('jämför bara hela veckor från Google', () => {
    const v = (fran: string, n: number, klick: number) =>
      Array.from({ length: n }, (_, i) => rad(flyttaDag(fran, i), { gsc_clicks: klick }));
    expect(googleVeckor([...v('2026-12-21', 5, 1), ...v('2026-12-14', 7, 30), ...v('2026-12-07', 7, 60)])).toEqual({
      vecka: 51, foreVecka: 50, klick: 210, fore: 420,
    });
    expect(googleVeckor(v('2026-12-14', 7, 30))).toBeNull();
  });

  it('ger tratten en form utan hål', () => {
    const h = trattHojder([449, 13, 1, 1]);
    expect(h[0]).toBe(140);
    expect(h[1]).toBeGreaterThan(h[2]);
    expect(Math.min(...trattHojder([0, null, 0, 0]))).toBeGreaterThan(0);
    expect(trattBana(h, 1060, 75)).toMatch(/^M0 5 .*Z$/);
  });
});

describe('Behöver dig', () => {
  const tomt: BehoverUnderlag = {
    idag: IDAG, tysta: [], obetalda: [], misslyckade7: 0, google: null,
    rapporter: { antal: 0, felFacit: 0 }, svar: [], fel24: 0, timmarSedanInsamling: 20,
  };

  it('är tom när inget behöver göras', () => {
    expect(behoverRader(tomt)).toEqual([]);
    expect(behoverRader({ ...tomt, google: { vecka: 51, foreVecka: 50, klick: 400, fore: 451 } })).toEqual([]);
  });

  it('skriver raderna som i skissen', () => {
    const r = behoverRader({
      ...tomt,
      tysta: [{ id: 'a', dag: '2026-12-30' }, { id: 'b', dag: '2026-12-30' }],
      google: { vecka: 51, foreVecka: 50, klick: 248, fore: 451 },
      rapporter: { antal: 6, felFacit: 3 },
      svar: ['c', 'd'],
    });
    expect(r.map((x) => [x.rubrik, x.text])).toEqual([
      ['2 förnyas i morgon', 'Har inte varit inne på två veckor'],
      ['Google: 451 till 248 klick', 'Vecka 51 mot vecka 50'],
      ['6 rapporter om testfrågor', 'Tre säger att facit är fel'],
      ['2 användare har skrivit varför', 'Läs vad de svarade'],
    ]);
  });

  it('sätter obetalt och driftfel först och länkar en ensam användare till kortet', () => {
    const r = behoverRader({ ...tomt, obetalda: ['x'], misslyckade7: 2, fel24: 1, timmarSedanInsamling: 40, svar: ['y'] });
    expect(r.map((x) => x.nyckel)).toEqual(['obetalda', 'insamling', 'fel', 'svar']);
    expect(r[0].href).toBe('/admin/anvandare/x');
    expect(r[3].href).toBe('/admin/anvandare/y');
  });

  it('säger inom tre dagar när förnyelserna ligger på olika dagar', () => {
    const r = behoverRader({ ...tomt, tysta: [{ id: 'a', dag: '2026-12-30' }, { id: 'b', dag: '2026-12-31' }] });
    expect(r[0].rubrik).toBe('2 förnyas inom tre dagar');
  });
});
