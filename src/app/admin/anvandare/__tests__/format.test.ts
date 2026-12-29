/**
 * Paketetiketten och formateringen under Kunder. Filtren och rutorna prövas
 * i lib/admin/kunder/__tests__/urval.test.ts.
 */

import { describe, it, expect } from 'vitest';
import {
  datumEllerOrsak,
  gallerTill,
  kallaText,
  kortDatum,
  paketEtikett,
  sedan,
  statusText,
  tal,
  visningsnamn,
  type PaketUnderlag,
} from '../format';

const NU = Date.parse('2026-09-22T18:00:00Z');
const OM_EN_DAG = '2026-09-23T12:14:51Z';
const I_GAR = '2026-09-21T10:00:00Z';

function rad(over: Partial<PaketUnderlag> = {}): PaketUnderlag {
  return {
    undantag: null,
    subscription_status: null,
    premium_source: null,
    premium_scope: null,
    premium_until: null,
    planKey: null,
    ...over,
  };
}

describe('paketEtikett', () => {
  it('kallar dagspasset Dagspasset och betalande (gomer 22 sep)', () => {
    const e = paketEtikett(
      rad({ premium_source: 'onetime_1d', premium_until: OM_EN_DAG }),
      NU
    );
    expect(e).toMatchObject({ grupp: 'betalande', namn: 'Dagspasset', lopande: false });
  });

  it('ett utgånget dagspass ar gratis', () => {
    const e = paketEtikett(rad({ premium_source: 'onetime_1d', premium_until: I_GAR }), NU);
    expect(e).toMatchObject({ grupp: 'gratis', namn: 'Gratis' });
  });

  it('namnger lopande prenumerationer ur priset', () => {
    expect(
      paketEtikett(rad({ subscription_status: 'active', planKey: 'all_month', premium_scope: 'allt' }), NU)
    ).toMatchObject({ grupp: 'betalande', namn: 'Jobbcoach Premium, en månad', lopande: true });
    expect(
      paketEtikett(rad({ subscription_status: 'active', planKey: 'all_quarter' }), NU).namn
    ).toBe('Jobbcoach Premium, ett kvartal');
    expect(paketEtikett(rad({ subscription_status: 'past_due', planKey: 'all_week' }), NU).grupp).toBe(
      'betalande'
    );
  });

  it('faller tillbaka pa behorigheten nar priset ar okant', () => {
    expect(paketEtikett(rad({ subscription_status: 'active', premium_scope: 'cv' }), NU).namn).toBe(
      'CV-paketet'
    );
    expect(paketEtikett(rad({ subscription_status: 'active', premium_scope: 'tester' }), NU).namn).toBe(
      'Träningspaketet'
    );
    expect(paketEtikett(rad({ subscription_status: 'active', premium_scope: 'allt' }), NU).namn).toBe(
      'Jobbcoach Premium, okänd längd'
    );
  });

  it('skiljer pagaende provperiod fran utgangen', () => {
    expect(
      paketEtikett(rad({ premium_source: 'signup_trial', premium_until: OM_EN_DAG }), NU)
    ).toMatchObject({ grupp: 'provperiod', namn: 'Provperiod' });
    expect(
      paketEtikett(rad({ premium_source: 'oauth_signup_trial', premium_until: I_GAR }), NU)
    ).toMatchObject({ grupp: 'provperiod_slut', namn: 'Provperiod slut' });
    // De tolv kontona som stod som Trial: kallan kvar, tiden slut.
    expect(
      paketEtikett(rad({ premium_source: 'signup_trial', premium_scope: 'allt', premium_until: I_GAR }), NU).grupp
    ).toBe('provperiod_slut');
  });

  it('en Stripe-trial ar provperiod', () => {
    expect(paketEtikett(rad({ subscription_status: 'trialing' }), NU).grupp).toBe('provperiod');
  });

  it('en betald prenumeration vinner over en gammal provperiodskalla', () => {
    expect(
      paketEtikett(rad({ subscription_status: 'active', premium_source: 'signup_trial', planKey: 'all_week' }), NU)
    ).toMatchObject({ grupp: 'betalande', namn: 'Jobbcoach Premium, en vecka' });
  });

  it('premium fran admin ar tilldelad, inte betalande', () => {
    expect(paketEtikett(rad({ premium_source: 'admin' }), NU)).toMatchObject({
      grupp: 'tilldelad',
      namn: 'Tilldelad av admin',
    });
    expect(paketEtikett(rad({ premium_source: 'admin', premium_until: I_GAR }), NU).grupp).toBe('gratis');
  });

  it('undantagna ar Admin eller Testkonto oavsett vad de har', () => {
    expect(
      paketEtikett(rad({ undantag: 'admin', subscription_status: 'active', premium_source: 'admin' }), NU)
    ).toMatchObject({ grupp: 'undantagen', namn: 'Admin', undantag: 'admin' });
    expect(
      paketEtikett(rad({ undantag: 'test', subscription_status: 'active', premium_scope: 'cv' }), NU)
    ).toMatchObject({ grupp: 'undantagen', namn: 'Testkonto', undantag: 'test' });
  });

  it('allt annat ar gratis, aven uppsagda', () => {
    expect(paketEtikett(rad({ subscription_status: 'canceled' }), NU).namn).toBe('Gratis');
    expect(paketEtikett(rad(), NU).namn).toBe('Gratis');
  });
});

describe('gallerTill', () => {
  it('skriver lopande sedan startdagen, eller bara lopande', () => {
    const e = paketEtikett(rad({ subscription_status: 'active', planKey: 'all_month' }), NU);
    expect(gallerTill(e, rad(), '2025-12-24T10:00:00Z')).toBe('löpande sedan 24 dec');
    expect(gallerTill(e, rad())).toBe('löpande');
  });

  it('skriver tidpunkten for engangs och provperiod', () => {
    const r = rad({ premium_source: 'onetime_1d', premium_until: '2026-09-23T12:14:00Z' });
    expect(gallerTill(paketEtikett(r, NU), r)).toBe('23 sep kl. 14.14');
  });

  it('har aldrig ett streck', () => {
    const fall = [
      rad(),
      rad({ premium_source: 'signup_trial', premium_until: I_GAR }),
      rad({ premium_source: 'admin' }),
      rad({ undantag: 'test' }),
    ];
    for (const r of fall) {
      const text = gallerTill(paketEtikett(r, NU), r);
      expect(text).not.toMatch(/[–—]/);
      expect(text.length).toBeGreaterThan(0);
    }
  });
});

describe('format', () => {
  it('skriver tal med svenska tusental och noll for null', () => {
    // Svensk gruppering anvander smalt mellanslag, inte vanligt mellanslag.
    expect(tal(1234)).toMatch(/^1\s234$/);
    expect(tal(null)).toBe('0');
    expect(tal(0)).toBe('0');
  });

  it('skriver relativ tid pa svenska', () => {
    const nu = Date.parse('2026-09-14T12:00:00Z');
    expect(sedan(new Date(nu - 30_000).toISOString(), nu)).toBe('Nyss');
    expect(sedan(new Date(nu - 5 * 60_000).toISOString(), nu)).toBe('5 min sedan');
    expect(sedan(new Date(nu - 3 * 3_600_000).toISOString(), nu)).toBe('3 h sedan');
    expect(sedan(new Date(nu - 86_400_000).toISOString(), nu)).toBe('1 dag sedan');
    expect(sedan(new Date(nu - 4 * 86_400_000).toISOString(), nu)).toBe('4 dagar sedan');
    expect(sedan(null, nu)).toBe('Aldrig');
  });

  it('tal skrap i datumfalten utan att kasta och utan streck', () => {
    expect(sedan('inte ett datum')).toBe('Aldrig');
    expect(kortDatum('inte ett datum')).toBe('okänt datum');
    expect(kortDatum(null)).toBe('okänt datum');
  });

  it('skiljer aldrig fran okant fore matstart', () => {
    expect(datumEllerOrsak(null, '2026-08-01T10:00:00Z', '2026-09-15')).toBe('okänt, före 15 sep');
    expect(datumEllerOrsak(null, '2026-09-20T10:00:00Z', '2026-09-15')).toBe('aldrig');
    expect(datumEllerOrsak(null, null, '2026-09-15')).toBe('okänt, före 15 sep');
    expect(datumEllerOrsak('2026-09-20T10:00:00Z', '2026-08-01T10:00:00Z', '2026-09-15')).not.toMatch(
      /okänt|aldrig/
    );
  });

  it('byter raa systemvarden mot svenska ord', () => {
    expect(kallaText('onetime_1d')).toBe('Engångsköp, Dagspasset');
    expect(kallaText('signup_trial')).toBe('Provperiod vid registrering');
    expect(kallaText(null)).toBe('ingen');
    expect(statusText('active')).toBe('aktiv');
    expect(statusText(null)).toBe('ingen prenumeration');
  });

  it('faller tillbaka pa e-postens forsta del utan namn', () => {
    expect(visningsnamn(null, 'anna.svensson@example.com')).toBe('anna.svensson');
    expect(visningsnamn('  Anna  ', 'a@b.se')).toBe('Anna');
    expect(visningsnamn(null, null)).toBe('Namnlos');
  });
});
