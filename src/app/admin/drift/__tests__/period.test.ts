import { describe, it, expect } from 'vitest';
import {
  felDagText,
  felPerDag,
  felPerPlats,
  felRubrik,
  insamladText,
  loggCsv,
  loggRad,
  loggUtfall,
  periodFranSok,
  statusRubrik,
  statusrutor,
  type FelPost,
} from '../period';
import { delstegStatus } from '../status';

const IDAG = '2026-12-29';
const fel = (v: Partial<FelPost> = {}): FelPost => ({
  kalla: 'cron', rutt: null, meddelande: 'tog för lång tid', antal: 1, tid: '2026-12-01T00:00:10Z', ...v,
});

describe('Drift, fel per dag', () => {
  it('har en ruta per dag och lägger felet på den svenska dagen', () => {
    // 23.30 UTC den 30 november är den 1 december i Sverige.
    const d = felPerDag([fel({ tid: '2026-11-30T23:30:00Z' })], IDAG, 30);
    expect([d.length, d[0].dag, d[29].dag]).toEqual([30, '2026-11-30', IDAG]);
    expect(d.filter((x) => x.antal).map((x) => x.dag)).toEqual(['2026-12-01']);
    expect(felDagText(d[1])).toBe('1 dec: ett nattjobb misslyckades');
  });

  it('släpper fel utanför perioden och summerar antal', () => {
    const d = felPerDag([fel(), fel({ tid: '2026-12-28T10:00:00Z', antal: 3, kalla: 'route' })], IDAG, 7);
    expect(d.reduce((s, x) => s + x.antal, 0)).toBe(3);
    expect(felDagText(d[5])).toBe('28 dec: 3 fel');
  });

  it('skriver rubriken i ord', () => {
    expect([felRubrik(0, 7), felRubrik(1, 30), felRubrik(3, 90)]).toEqual([
      'Inga fel på 7 dagar', 'Ett fel på 30 dagar', 'Tre fel på 90 dagar',
    ]);
    expect([periodFranSok('90'), periodFranSok('12'), periodFranSok(undefined)]).toEqual([90, 30, 30]);
  });

  it('grupperar per plats med senaste meddelandet', () => {
    const g = felPerPlats([
      fel({ rutt: '/api/a', kalla: 'route', tid: '2026-12-02T10:00:00Z', meddelande: 'gammalt' }),
      fel({ rutt: '/api/a', kalla: 'route', tid: '2026-12-03T10:00:00Z', meddelande: 'nytt' }),
      fel(),
    ]);
    expect(g.map((x) => [x.plats, x.antal, x.meddelande])).toEqual([
      ['/api/a', 2, 'nytt'], ['Nattjobbet', 1, 'tog för lång tid'],
    ]);
  });
});

describe('Drift, källorna', () => {
  const rad = (dag: string, mrr: number | null, klick: number | null) => ({
    dag, uppdaterad: '2026-12-29T01:32:26Z', mrr_ore: mrr, gsc_clicks: klick, new_accounts: 1,
  });

  it('skriver tid och dag som i skissen', () => {
    const r = statusrutor(delstegStatus([rad(IDAG, 1, null), rad('2026-12-25', 1, 18)], '2026-12-28', IDAG), '2026-12-29T01:32:26Z', IDAG);
    expect(r.map((x) => [x.namn, x.text, x.lage])).toEqual([
      ['Stripe', 'I natt kl. 02.32', 'ok'],
      ['Konton och tester', 'I natt kl. 02.32', 'ok'],
      ['Besök', '28 december', 'ok'],
      ['Google', '25 december, fyra dagar efter', 'ok'],
      ['Kassan', 'Rapporterar inte fel än', 'saknas'],
      ['CV och brev', 'Rapporterar inte fel än', 'saknas'],
    ]);
    expect(statusRubrik(r, 20)).toBe('Siffrorna är uppdaterade');
    expect(statusRubrik(r, 40)).toBe('Siffrorna är inte uppdaterade');
  });

  it('säger vilken källa som saknas och när den senast svarade', () => {
    const r = statusrutor(delstegStatus([rad(IDAG, null, 3), rad('2026-12-27', 1, 3)], '2026-12-28', IDAG), null, IDAG);
    expect(r[0]).toEqual({ namn: 'Stripe', text: 'Senast 27 december', lage: 'fel' });
    expect(statusRubrik(r, 3)).toBe('Siffror saknas från Stripe');
    expect(insamladText('2026-12-28T13:10:00Z', IDAG)).toBe('28 dec kl. 14.10');
  });
});

describe('Drift, vad du har gjort', () => {
  it('klarar rader från före migreringen', () => {
    const r = loggRad({ id: 1, action_type: 'mejl', target_user_id: null, description: null, created_at: '2026-12-28T10:00:00Z' });
    expect([r.status, r.beskrivning, r.userId]).toEqual(['klar', 'Skickade mejl', null]);
    expect(loggUtfall('misslyckad').text).toBe('Misslyckades');
    expect(loggUtfall('paborjad').text).toBe('Påbörjad');
  });

  it('gör en fil där en beskrivning aldrig blir en formel', () => {
    const csv = loggCsv([
      loggRad({ id: 1, action_type: 'x', description: '=1+1;"a"', target_user_id: 'u', created_at: '2026-12-28T10:00:00Z', status: 'klar' }),
    ]);
    expect(csv).toContain(`"2026-12-28 11.00";"'=1+1;""a""";"u";"Klar"`);
    expect(csv.startsWith('\uFEFF"Tid"')).toBe(true);
  });
});
